import type { Ingredient, Product, Profile, RecipeIngredient } from './types'

export type AdaptedLine = {
  key: string
  ingredientId?: string
  label: string
  product?: Product
  /** Quantité à utiliser, dans l'unité de la recette. */
  quantity?: number
  unit?: RecipeIngredient['unit']
  note?: string
  changed: boolean
}

type Catalogue = {
  ingredients: ReadonlyMap<string, Ingredient>
  products: ReadonlyMap<string, Product>
  byIngredient: (id: string) => Product[]
}

const FALLBACK: Record<Profile, Profile[]> = {
  economique: ['economique', 'superieure'],
  superieure: ['superieure', 'economique'],
  gourmand: ['gourmand', 'superieure', 'economique'],
  dietetique: ['dietetique', 'economique', 'superieure'],
}

/** Réductions diététiques générales. Jamais appliquées à un ingrédient essentiel. */
const LIGHTER: Record<string, string> = {
  beurre: 'Un peu moins de beurre : le goût reste, le gras baisse.',
  creme: 'Crème réduite, la sauce reste liée.',
  'huile-olive': 'Un filet suffit avec une bonne poêle.',
  'huile-tournesol': 'Moins d’huile, avec une poêle antiadhésive.',
  sucre: 'Sucre réduit sans déséquilibrer le plat.',
}
const RICHER = new Set(['beurre', 'creme', 'parmesan', 'gruyere', 'cacahuete', 'amande'])

/** Applique un profil : variante rédigée à la main d'abord, règles générales ensuite. */
export function adapt(list: RecipeIngredient[], profile: Profile, cat: Catalogue): AdaptedLine[] {
  return list.map((ri, i) => {
    const base: AdaptedLine = {
      key: `${i}-${ri.ingredientId ?? ri.label}`, ingredientId: ri.ingredientId, label: ri.label,
      quantity: ri.quantity, unit: ri.unit, changed: false,
    }
    if (!ri.ingredientId) return base
    const id = ri.ingredientId

    const v = ri.variants?.[profile]
    if (v) {
      const product = cat.products.get(v.productId)
      if (!product) throw new Error(`Produit inconnu : ${v.productId}`)
      return convert({ ...base, product, note: v.note, changed: true }, id, v.factor ?? 1, cat)
    }

    const options = cat.byIngredient(id).filter((p) => !(p.substitution && ri.role === 'essentiel'))
    const product = FALLBACK[profile].map((t) => options.find((p) => p.tiers.includes(t))).find(Boolean) ?? options[0]
    let factor = 1
    let note = profile === 'dietetique' || profile === 'economique' || product?.substitution
      ? product?.tiers.includes(profile) ? product.note : undefined
      : undefined
    if (ri.role !== 'essentiel' && profile === 'dietetique' && LIGHTER[id]) {
      factor = 0.7
      note = note ? `${note} ${LIGHTER[id]}` : LIGHTER[id]
    }
    if (ri.role !== 'essentiel' && profile === 'gourmand' && RICHER.has(id)) {
      factor = 1.2
      note = 'Portion un peu plus généreuse.'
    }
    return convert({ ...base, product, note, changed: factor !== 1 || !!note }, id, factor, cat)
  })
}

/** Si le produit vient d'un autre ingrédient, on passe en grammes : 2 pièces de l'un ne valent pas 2 de l'autre. */
function convert(line: AdaptedLine, originalId: string, factor: number, cat: Catalogue): AdaptedLine {
  if (line.quantity === undefined) return line
  const original = cat.ingredients.get(originalId)
  if (line.product && line.product.ingredientId !== originalId && line.unit === 'piece' && original?.pieceGrams) {
    return { ...line, quantity: Math.round(line.quantity * original.pieceGrams * factor), unit: 'g' }
  }
  return { ...line, quantity: line.quantity * factor }
}
