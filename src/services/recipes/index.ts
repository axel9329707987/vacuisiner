import 'server-only'
import { ingredientById } from '@/data/catalogue'
import { dedupe } from '@/domain/dedupe'
import { scoreAll } from '@/domain/matching'
import type { Recipe, ScoredRecipe, SourceStatus } from '@/domain/types'
import { withImages } from '@/services/images'
import { ai } from './ai'
import { edamam } from './edamam'
import { local, nearby } from './local'
import type { RecipeProvider } from './provider'
import { spoonacular } from './spoonacular'
import { allMeals, themealdb } from './themealdb'

/** L'ordre donne la priorité en cas de doublon. */
const providers: RecipeProvider[] = [local, spoonacular, edamam, themealdb]

/** Interroge toutes les sources actives. Une source en panne n'empêche pas les autres de répondre. */
async function gather(active: RecipeProvider[], ask: (p: RecipeProvider) => Promise<Recipe[]>) {
  const sources: SourceStatus[] = []
  const lists = await Promise.all(active.map(async (p) => {
    try {
      const found = await ask(p)
      sources.push({ source: p.source, state: 'ok', count: found.length })
      return found
    } catch (e) {
      console.error(`[recettes] ${p.source} :`, e instanceof Error ? e.message : e)
      sources.push({ source: p.source, state: 'erreur', count: 0 })
      return []
    }
  }))
  return { recipes: dedupe(lists.flat()), sources }
}

const enabled = (withAi: boolean) => [...providers, ...(withAi ? [ai] : [])].filter((p) => p.enabled())

export async function searchByIngredients(ids: string[], o: { assumePantry: boolean; ai: boolean }): Promise<{ recipes: ScoredRecipe[]; sources: SourceStatus[]; aiAvailable: boolean }> {
  const owned = ids.flatMap((id) => ingredientById.get(id) ?? [])
  const { recipes, sources } = await gather(enabled(o.ai), (p) => p.byIngredients(owned, p.source === 'ia' ? 5 : 16))
  const scored = scoreAll(recipes, new Set(owned.map((i) => i.id)), ingredientById, o).slice(0, 120).map((r) => ({ ...r, steps: [] }))
  return { recipes: await withImages(scored), sources, aiAvailable: ai.enabled() }
}

export async function searchByTitle(query: string, withAi: boolean) {
  const { recipes, sources } = await gather(enabled(withAi), (p) => p.byTitle(query, p.source === 'themealdb' ? 60 : 12))
  return {
    recipes: await withImages(recipes.slice(0, 80)), sources, aiAvailable: ai.enabled(),
    nearby: recipes.length ? [] : nearby(query, 6),
  }
}

/** Tous les plats consultables sans recherche. Sans réseau, il reste les recettes locales. */
export async function browse(): Promise<Recipe[]> {
  const online = themealdb.enabled() ? await allMeals().catch(() => []) : []
  return dedupe([...(await local.byIngredients([], 0)), ...online])
}

export async function getRecipe(id: string): Promise<Recipe | undefined> {
  const provider = [themealdb, spoonacular, edamam, ai].find((p) => id.startsWith(p.prefix)) ?? local
  if (!provider.enabled()) return undefined
  const recipe = await provider.byId(id.slice(provider.prefix.length))
  return recipe && (await withImages([recipe]))[0]
}
