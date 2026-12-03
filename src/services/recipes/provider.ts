import type { Ingredient, Recipe, Source } from '@/domain/types'

/** Contrat commun : ajouter une source = ajouter un fichier qui le respecte. */
export interface RecipeProvider {
  source: Source
  /** Préfixe des identifiants publics, ex. « mealdb- ». */
  prefix: string
  enabled(): boolean
  byIngredients(owned: Ingredient[], limit: number): Promise<Recipe[]>
  byTitle(query: string, limit: number): Promise<Recipe[]>
  byId(externalId: string): Promise<Recipe | undefined>
}
