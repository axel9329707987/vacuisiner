import type { Ingredient, Match, Recipe, ScoredRecipe } from './types'

export type MatchOptions = { assumePantry: boolean }

/** Compte les ingrédients possédés. Les basiques (sel, huile…) sont ignorés si on les suppose présents. */
export function matchRecipe(
  recipe: Pick<Recipe, 'ingredients'>, owned: ReadonlySet<string>,
  catalogue: ReadonlyMap<string, Ingredient>, { assumePantry }: MatchOptions,
): Match {
  const have: string[] = []
  const missing: string[] = []
  const seen = new Set<string>()
  for (const ri of recipe.ingredients) {
    const ing = ri.ingredientId ? catalogue.get(ri.ingredientId) : undefined
    const key = ri.ingredientId ?? ri.label.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    if (ing?.pantry && assumePantry) continue
    if (ri.ingredientId && owned.has(ri.ingredientId)) have.push(ri.label)
    else missing.push(ri.label)
  }
  const total = have.length + missing.length
  return { owned: have, missing, total, ratio: total ? have.length / total : 0 }
}

/** Plus utile d'abord : part possédée, puis nombre possédé, puis moins de courses. */
export function rank<T extends { match: Match }>(list: T[]): T[] {
  const score = (m: Match) => m.ratio + Math.min(m.owned.length, 8) * 0.06
  return [...list].sort((a, b) => score(b.match) - score(a.match) || a.match.missing.length - b.match.missing.length)
}

export function scoreAll(recipes: Recipe[], owned: ReadonlySet<string>, catalogue: ReadonlyMap<string, Ingredient>, o: MatchOptions): ScoredRecipe[] {
  return rank(recipes.map((r) => ({ ...r, match: matchRecipe(r, owned, catalogue, o) })).filter((r) => r.match.owned.length > 0))
}
