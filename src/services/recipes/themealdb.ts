import 'server-only'
import { findIngredient } from '@/data/catalogue'
import { locate } from '@/data/countries'
import type { Recipe, RecipeIngredient } from '@/domain/types'
import { parseMeasure } from '@/domain/units'
import { env, getJson, isOn } from '@/lib/server'
import { normalize } from '@/lib/text'
import type { RecipeProvider } from './provider'

type Meal = Record<string, string | null>
const base = () => `https://www.themealdb.com/api/json/v1/${env('THEMEALDB_API_KEY') ?? '1'}`
const call = async (path: string) => (await getJson<{ meals: Meal[] | null | string }>(`${base()}/${path}`, { revalidate: 86400 })).meals
const list = (m: Meal[] | null | string) => (Array.isArray(m) ? m : [])

export function fromMeal(m: Meal): Recipe {
  const ingredients: RecipeIngredient[] = []
  for (let i = 1; i <= 20; i++) {
    const name = m[`strIngredient${i}`]?.trim()
    if (!name) continue
    const known = findIngredient(name)
    const measure = parseMeasure(m[`strMeasure${i}`] ?? '')
    ingredients.push({
      ingredientId: known?.id, label: known?.name ?? name,
      quantity: measure?.quantity, unit: measure?.unit,
      role: i <= 2 ? 'essentiel' : i <= 8 ? 'important' : 'secondaire',
    })
  }
  return {
    id: `mealdb-${m.idMeal}`, title: (m.strMeal ?? 'Recette').replace(/^./, (c) => c.toUpperCase()), source: 'themealdb',
    sourceUrl: `https://www.themealdb.com/meal/${m.idMeal}`,
    ...locate(m.strCountry ?? m.strArea), servings: 4,
    image: m.strMealThumb ? { url: m.strMealThumb, credit: 'TheMealDB' } : undefined,
    ingredients, language: 'en',
    steps: (m.strInstructions ?? '').split(/\r?\n+/).map((s) => s.replace(/^(step\s*)?\d+[.):]?\s*$/i, '').replace(/^\W*(step\s*)?\d+[.):]\s+/i, '').trim()).filter((s) => s.length > 2),
  }
}

const lookup = async (id: string) => list(await call(`lookup.php?i=${encodeURIComponent(id)}`))[0]

const DAY = 86_400_000
let catalogue: { recipes: Recipe[]; until: number } | undefined
let pending: Promise<Recipe[]> | undefined

async function download(): Promise<Recipe[]> {
  const letters = [...'abcdefghijklmnopqrstuvwxyz']
  const meals = new Map<string, Meal>()
  let failures = 0
  // Par petits groupes, pour ne pas surcharger un service gratuit.
  for (let i = 0; i < letters.length; i += 6) {
    const group = await Promise.allSettled(letters.slice(i, i + 6).map((l) => call(`search.php?f=${l}`)))
    for (const g of group) {
      if (g.status === 'rejected') failures++
      else for (const m of list(g.value)) if (m.idMeal) meals.set(m.idMeal, m)
    }
    if (failures === group.length && i === 0) break
  }
  if (!meals.size) {
    if (catalogue) return catalogue.recipes
    throw new Error('TheMealDB indisponible')
  }
  const recipes = [...meals.values()].map(fromMeal)
  // Chargement incomplet : on garde le meilleur des deux et on réessaie dans 5 minutes.
  const best = failures && catalogue && catalogue.recipes.length > recipes.length ? catalogue.recipes : recipes
  catalogue = { recipes: best, until: Date.now() + (failures ? 300_000 : DAY) }
  return best
}

/** Tout TheMealDB, gardé en mémoire un jour. Un seul téléchargement à la fois. */
export async function allMeals(): Promise<Recipe[]> {
  if (catalogue && catalogue.until > Date.now()) return catalogue.recipes
  pending ??= download().finally(() => { pending = undefined })
  return pending
}

/** Chaque mot peut être trouvé tel quel, ou par le nom anglais de l'ingrédient (« poulet » → « chicken »). */
export function searchMeals(all: Recipe[], query: string, limit: number): Recipe[] {
  const words = normalize(query).split(' ').filter((w) => w.length > 2 && !['des', 'les', 'aux', 'une', 'avec', 'the', 'and'].includes(w))
  if (!words.length) return []
  const options = words.map((w) => [w, normalize(findIngredient(w)?.english ?? w)])
  return all
    .filter((r) => {
      const h = ` ${normalize(`${r.title} ${r.country}`)}`
      return options.every((o) => o.some((x) => h.includes(` ${x}`)))
    })
    .slice(0, limit)
}

export const themealdb: RecipeProvider = {
  source: 'themealdb',
  prefix: 'mealdb-',
  enabled: () => isOn('THEMEALDB_ENABLED'),
  /** Tout est renvoyé : le classement se fait ensuite, sur l'ensemble des recettes. */
  byIngredients: () => allMeals(),
  byTitle: async (query, limit) => searchMeals(await allMeals(), query, limit),
  async byId(id) {
    if (!/^\d+$/.test(id)) return undefined
    const known = catalogue?.recipes.find((r) => r.id === `mealdb-${id}`)
    if (known) return known
    const m = await lookup(id)
    return m && fromMeal(m)
  },
}
