export const PROFILES = ['economique', 'superieure', 'gourmand', 'dietetique'] as const
export type Profile = (typeof PROFILES)[number]

export const PROFILE_INFO: Record<Profile, { label: string; hint: string }> = {
  economique: { label: 'Économique', hint: 'Le meilleur rapport qualité/prix' },
  superieure: { label: 'Qualité supérieure', hint: 'AOP, bio, fermier, artisans' },
  gourmand: { label: 'Gourmand', hint: 'Riche, affiné, généreux' },
  dietetique: { label: 'Diététique', hint: 'Plus léger, toujours fidèle' },
}

export const CATEGORIES = {
  legumes: 'Légumes',
  fruits: 'Fruits',
  viandes: 'Viandes',
  poissons: 'Poissons',
  cremerie: 'Crèmerie & œufs',
  feculents: 'Féculents',
  epicerie: 'Épicerie',
  herbes: 'Herbes & épices',
} as const
export type Category = keyof typeof CATEGORIES

export type Unit = 'g' | 'ml' | 'piece'
export type Role = 'essentiel' | 'important' | 'secondaire'
export type Source = 'local' | 'themealdb' | 'spoonacular' | 'edamam' | 'ia'

export const REGIONS = ['Europe', 'Asie', 'Afrique', 'Moyen-Orient', 'Amériques', 'Océanie'] as const
export type Region = (typeof REGIONS)[number]

export type Ingredient = {
  id: string
  name: string
  category: Category
  /** Nom anglais, utilisé pour interroger les API internationales. */
  english: string
  aliases: string[]
  /** Poids moyen d'une pièce, en grammes. */
  pieceGrams?: number
  /** Supposé présent dans toute cuisine (sel, huile…). */
  pantry?: boolean
}

export type Variant = { productId: string; factor?: number; note?: string }

export type RecipeIngredient = {
  ingredientId?: string
  label: string
  quantity?: number
  unit?: Unit
  role: Role
  variants?: Partial<Record<Profile, Variant>>
}

export type Recipe = {
  id: string
  title: string
  aliases?: string[]
  source: Source
  sourceUrl?: string
  country: string
  region?: Region
  minutes?: number
  difficulty?: 1 | 2 | 3
  servings: number
  image?: { url: string; credit?: string; creditUrl?: string }
  ingredients: RecipeIngredient[]
  steps: string[]
  language: 'fr' | 'en'
  /** Profils rédigés à la main. */
  curated?: boolean
}

export type Price = { store: string; amount: number; date: string; origin: 'estimation' | 'open-prices' }

export type Product = {
  id: string
  ingredientId: string
  name: string
  labels: string[]
  packSize: number
  unit: Unit
  /** Vendu au poids : on n'achète que la quantité utile. */
  bulk: boolean
  tiers: Profile[]
  /** Remplace l'ingrédient par un autre : note obligatoire. */
  substitution: boolean
  note?: string
  barcode?: string
  prices: Price[]
}

export type Match = { owned: string[]; missing: string[]; total: number; ratio: number }
export type ScoredRecipe = Recipe & { match: Match }
export type SourceStatus = { source: Source; state: 'ok' | 'erreur'; count: number }
