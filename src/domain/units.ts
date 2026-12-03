import type { Ingredient, Unit } from './types'

/** Convertit en g (ou ml, 1 ml ≈ 1 g). Inconnu plutôt que faux : renvoie undefined sans poids par pièce. */
export function toBase(quantity: number, unit: Unit, ing?: Pick<Ingredient, 'pieceGrams'>): number | undefined {
  if (unit !== 'piece') return quantity
  return ing?.pieceGrams ? quantity * ing.pieceGrams : undefined
}

const FRACTIONS: Record<string, number> = { '½': 0.5, '¼': 0.25, '¾': 0.75, '⅓': 1 / 3, '⅔': 2 / 3 }
const MEASURES: [RegExp, number, Unit][] = [
  [/^(kg|kilos?|kilograms?)\b/, 1000, 'g'],
  [/^(g|grams?|grammes?)\b/, 1, 'g'],
  [/^(lbs?|pounds?)\b/, 454, 'g'],
  [/^(oz|ounces?)\b/, 28, 'g'],
  [/^(ml|millilit\w+)\b/, 1, 'ml'],
  [/^(cl)\b/, 10, 'ml'],
  [/^(l|lit(er|re)s?)\b/, 1000, 'ml'],
  [/^(cups?)\b/, 240, 'ml'],
  [/^(tbsp?|tbs|tablespoons?|tblsp)\b/, 15, 'ml'],
  [/^(tsp|teaspoons?)\b/, 5, 'ml'],
  [/^(pinch(es)?|dash(es)?)\b/, 0.5, 'g'],
  [/^(cloves?|large|medium|small|whole|pieces?|chopped|sliced|diced|beaten|finely)\b/, 1, 'piece'],
]

/** Lit « 1 1/2 cups », « 200g », « 2 large ». Renvoie undefined si la mesure est floue. */
export function parseMeasure(text: string): { quantity: number; unit: Unit } | undefined {
  let s = text.toLowerCase().replace(/[½¼¾⅓⅔]/g, (c) => ` ${FRACTIONS[c]!.toFixed(3)} `).trim()
  let quantity = 0
  let found = false
  for (;;) {
    const m = s.match(/^(\d+)\s*\/\s*(\d+)\s*/) ?? s.match(/^(\d+(?:[.,]\d+)?)\s*/)
    if (!m) break
    if (m[2] === '0') return undefined
    quantity += m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1]!.replace(',', '.'))
    found = true
    s = s.slice(m[0].length).replace(/^-\s*\d+(?:[.,]\d+)?\s*/, '')
  }
  if (!s.length) return found ? { quantity, unit: 'piece' } : undefined
  for (const [re, factor, unit] of MEASURES) {
    if (!re.test(s)) continue
    if (!found && unit === 'piece') return undefined
    return { quantity: (found ? quantity : 1) * factor, unit }
  }
  return undefined
}
