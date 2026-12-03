import 'server-only'
import { findIngredient } from '@/data/catalogue'
import { locateCuisine } from '@/data/countries'
import type { Recipe } from '@/domain/types'
import { parseMeasure } from '@/domain/units'
import { env, getJson } from '@/lib/server'
import type { RecipeProvider } from './provider'

type Info = {
  id: number; title: string; image?: string; readyInMinutes?: number; servings?: number; sourceUrl?: string; cuisines?: string[]; creditsText?: string
  extendedIngredients?: { name: string; amount?: number; unit?: string }[]
  analyzedInstructions?: { steps: { step: string }[] }[]
}
const get = <T>(path: string, q: Record<string, string>) =>
  getJson<T>(`https://api.spoonacular.com${path}?` + new URLSearchParams(q), { headers: { 'x-api-key': env('SPOONACULAR_API_KEY') ?? '' } })

function toRecipe(r: Info): Recipe {
  return {
    id: `spoon-${r.id}`, title: r.title, source: 'spoonacular', sourceUrl: r.sourceUrl, ...locateCuisine(r.cuisines?.[0]),
    minutes: r.readyInMinutes, servings: r.servings || 4, language: 'en',
    image: r.image ? { url: r.image, credit: r.creditsText ?? 'Spoonacular' } : undefined,
    ingredients: (r.extendedIngredients ?? []).map((x, i) => {
      const known = findIngredient(x.name)
      const m = parseMeasure(`${x.amount ?? ''} ${x.unit ?? ''}`)
      return { ingredientId: known?.id, label: known?.name ?? x.name, quantity: m?.quantity, unit: m?.unit, role: i < 2 ? 'essentiel' : 'important' }
    }),
    steps: (r.analyzedInstructions ?? []).flatMap((a) => a.steps.map((s) => s.step)),
  }
}

export const spoonacular: RecipeProvider = {
  source: 'spoonacular',
  prefix: 'spoon-',
  enabled: () => !!env('SPOONACULAR_API_KEY'),
  async byIngredients(owned, limit) {
    const r = await get<{ results: Info[] }>('/recipes/complexSearch', {
      includeIngredients: owned.filter((i) => !i.pantry).map((i) => i.english).join(','), sort: 'max-used-ingredients',
      addRecipeInformation: 'true', fillIngredients: 'true', number: String(limit),
    })
    return r.results.map(toRecipe)
  },
  async byTitle(query, limit) {
    const r = await get<{ results: Info[] }>('/recipes/complexSearch', { query, addRecipeInformation: 'true', fillIngredients: 'true', number: String(limit) })
    return r.results.map(toRecipe)
  },
  async byId(id) {
    return /^\d+$/.test(id) ? toRecipe(await get<Info>(`/recipes/${id}/information`, {})) : undefined
  },
}
