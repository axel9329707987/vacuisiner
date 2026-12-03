import { recipeById, recipes } from '@/data/recipes'
import type { Recipe } from '@/domain/types'
import { normalize } from '@/lib/text'
import type { RecipeProvider } from './provider'

const haystack = (r: Recipe) => normalize([r.title, r.country, ...(r.aliases ?? [])].join(' '))

/** Classe par nombre de mots trouvés. Tous les mots doivent être présents, sauf s'il n'y a aucun résultat. */
export function searchLocal(query: string, limit: number): Recipe[] {
  const words = normalize(query).split(' ').filter((w) => w.length > 1 && !['de', 'du', 'des', 'la', 'le', 'les', 'au', 'aux', 'et', 'un', 'une'].includes(w))
  if (!words.length) return []
  return recipes
    .map((r) => {
      const h = ` ${haystack(r)}`
      return { r, hits: words.filter((w) => h.includes(` ${w}`)).length }
    })
    .filter((x) => x.hits === words.length)
    .slice(0, limit)
    .map((x) => x.r)
}

/** Suggestions proches : au moins un mot en commun. */
export function nearby(query: string, limit: number): Recipe[] {
  const words = normalize(query).split(' ').filter((w) => w.length > 3)
  return recipes.filter((r) => words.some((w) => haystack(r).includes(w.slice(0, 5)))).slice(0, limit)
}

export const local: RecipeProvider = {
  source: 'local',
  prefix: '',
  enabled: () => true,
  byIngredients: async () => recipes,
  byTitle: async (q, limit) => searchLocal(q, limit),
  byId: async (id) => recipeById.get(id),
}
