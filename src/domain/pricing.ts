import type { AdaptedLine } from './adapt'
import type { Ingredient, Price } from './types'
import { toBase } from './units'

export type PricedLine = AdaptedLine & {
  price?: Price
  others: Price[]
  /** Coût de la quantité utilisée. undefined = prix inconnu, jamais 0. */
  used?: number
  /** Coût en caisse, paquets entiers. */
  checkout?: number
  packs?: number
  pantry: boolean
}

export type Totals = { used: number; checkout: number; perServing: number; unknown: number }

export function priceLine(line: AdaptedLine, prices: Price[], ingredients: ReadonlyMap<string, Ingredient>): PricedLine {
  const p = line.product
  const ing = line.ingredientId ? ingredients.get(line.ingredientId) : undefined
  const pantry = !!ing?.pantry
  const sorted = [...prices].sort((a, b) => a.amount - b.amount)
  const price = sorted[0]
  const others = sorted.slice(1)
  if (!p || !price || line.quantity === undefined || !line.unit) return { ...line, price, others, pantry }
  const need = toBase(line.quantity, line.unit, ingredients.get(p.ingredientId))
  if (need === undefined) return { ...line, price, others, pantry }
  const used = (need / p.packSize) * price.amount
  const packs = p.bulk ? undefined : Math.max(1, Math.ceil(need / p.packSize - 1e-9))
  return { ...line, price, others, pantry, used, packs, checkout: packs ? packs * price.amount : used }
}

/** owned : lignes déjà à la maison. Elles comptent dans le coût du plat, pas en caisse. */
export function totals(lines: PricedLine[], servings: number, owned: ReadonlySet<string> = new Set()): Totals {
  let used = 0
  let checkout = 0
  let unknown = 0
  for (const l of lines) {
    if (l.used === undefined) unknown++
    else used += l.used
    if (l.checkout !== undefined && !owned.has(l.key)) checkout += l.checkout
  }
  return { used, checkout, perServing: used / Math.max(1, servings), unknown }
}
