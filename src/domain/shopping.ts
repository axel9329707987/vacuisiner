import { ingredientById, productById, products } from '@/data/catalogue'
import { adapt } from './adapt'
import { priceLine, type PricedLine } from './pricing'
import { PROFILES, type Profile, type Recipe } from './types'

const byIngredient = (id: string) => products.filter((p) => p.ingredientId === id)

/** Liste de courses complète pour un profil et un nombre de portions. */
export function shoppingList(recipe: Recipe, profile: Profile, servings: number): PricedLine[] {
  const ratio = servings / recipe.servings
  const scaled = recipe.ingredients.map((i) => ({ ...i, quantity: i.quantity === undefined ? undefined : i.quantity * ratio }))
  return adapt(scaled, profile, { ingredients: ingredientById, products: productById, byIngredient })
    .map((l) => priceLine(l, l.product?.prices ?? [], ingredientById))
}

/** Ingrédients des produits proposés, tous profils confondus. */
export const productIngredients = (recipe: Recipe) =>
  [...new Set(PROFILES.flatMap((p) => shoppingList(recipe, p, recipe.servings).flatMap((l) => l.product?.ingredientId ?? [])))].sort()
