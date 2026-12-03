import 'server-only'
import { findIngredient } from '@/data/catalogue'
import { locateCuisine } from '@/data/countries'
import type { Recipe } from '@/domain/types'
import { env, getJson } from '@/lib/server'
import type { RecipeProvider } from './provider'

type Hit = {
  uri: string; label: string; image?: string; source?: string; url?: string; yield?: number; totalTime?: number; cuisineType?: string[]
  ingredients: { food: string; weight?: number }[]
}
const get = <T>(path: string, q: Record<string, string>) =>
  getJson<T>(`https://api.edamam.com/api/recipes/v2${path}?` +
    new URLSearchParams({ type: 'public', app_id: env('EDAMAM_APP_ID') ?? '', app_key: env('EDAMAM_APP_KEY') ?? '', ...q }))

/** Edamam ne fournit pas les étapes : la fiche renvoie vers la source. */
function toRecipe(r: Hit): Recipe {
  return {
    id: `edamam-${r.uri.split('#recipe_')[1]}`, title: r.label, source: 'edamam', sourceUrl: r.url, ...locateCuisine(r.cuisineType?.[0]),
    minutes: r.totalTime || undefined, servings: r.yield || 4, language: 'en', steps: [],
    image: r.image ? { url: r.image, credit: r.source ?? 'Edamam' } : undefined,
    ingredients: r.ingredients.map((x, i) => {
      const known = findIngredient(x.food)
      return { ingredientId: known?.id, label: known?.name ?? x.food, quantity: x.weight || undefined, unit: x.weight ? 'g' : undefined, role: i < 2 ? 'essentiel' : 'important' }
    }),
  }
}
const search = async (q: string, limit: number) => (await get<{ hits: { recipe: Hit }[] }>('', { q })).hits.slice(0, limit).map((h) => toRecipe(h.recipe))

export const edamam: RecipeProvider = {
  source: 'edamam',
  prefix: 'edamam-',
  enabled: () => !!env('EDAMAM_APP_ID') && !!env('EDAMAM_APP_KEY'),
  byIngredients: (owned, limit) => search(owned.filter((i) => !i.pantry).slice(0, 4).map((i) => i.english).join(' '), limit),
  byTitle: search,
  async byId(id) {
    return /^[a-z0-9]+$/i.test(id) ? toRecipe((await get<{ recipe: Hit }>(`/${id}`, {})).recipe) : undefined
  },
}
