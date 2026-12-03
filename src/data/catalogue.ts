import { CATEGORIES, type Category, type Ingredient, type Product, type Profile, type Unit } from '@/domain/types'
import { normalize } from '@/lib/text'
import { CATALOGUE } from './catalogue.txt'

/** Date de saisie des estimations. */
export const ESTIMATE_DATE = '2026-12-01'

const TIER: Record<string, Profile> = { E: 'economique', S: 'superieure', G: 'gourmand', D: 'dietetique' }

function parse() {
  const ingredients: Ingredient[] = []
  const products: Product[] = []
  for (const line of CATALOGUE.split(/\r?\n/)) {
    if (!line.trim()) continue
    if (!line.startsWith('  ')) {
      const [id, name, category, english, aliases = '', extra] = line.split('|')
      if (!id || !name || !english || !category || !(category in CATEGORIES)) throw new Error(`Ingrédient invalide : ${line}`)
      ingredients.push({
        id,
        name,
        category: category as Category,
        english,
        aliases: aliases.split(',').filter(Boolean),
        pieceGrams: extra && extra !== 'pantry' ? Number(extra) : undefined,
        pantry: extra === 'pantry',
      })
      continue
    }
    const owner = ingredients.at(-1)
    const m = line.trim().match(/^([ESGD]+)(\*?) ([^|]+)\|(~?)([\d.]+)(g|ml)\|([^|]+)\|?([^|]*)\|?(.*)$/)
    if (!owner || !m) throw new Error(`Produit invalide : ${line}`)
    const [, tiers = '', star, name = '', bulk, size, unit, prices = '', labels = '', note] = m
    if (star && !note) throw new Error(`Substitution sans note : ${line}`)
    products.push({
      id: `${owner.id}.${tiers[0]}`,
      ingredientId: owner.id,
      name,
      labels: labels.split(',').map((s) => s.trim()).filter(Boolean),
      packSize: Number(size),
      unit: unit as Unit,
      bulk: !!bulk,
      tiers: [...tiers].map((t) => TIER[t]!),
      substitution: !!star,
      note: note || undefined,
      prices: prices.split(',').map((p) => {
        const pm = p.trim().match(/^(.+) ([\d.]+)$/)
        if (!pm) throw new Error(`Prix invalide : ${line}`)
        return { store: pm[1]!, amount: Number(pm[2]), date: ESTIMATE_DATE, origin: 'estimation' as const }
      }),
    })
  }
  return { ingredients, products }
}

export const { ingredients, products } = parse()
export const ingredientById = new Map(ingredients.map((i) => [i.id, i]))
export const productById = new Map(products.map((p) => [p.id, p]))

/** Singulier approximatif, suffisant pour comparer « tomatoes » et « tomato ». */
const stem = (w: string) => (/oes$/.test(w) ? w.slice(0, -2) : w.replace(/([^s])s$/, '$1'))
const key = (s: string) => normalize(s).split(' ').filter(Boolean).map(stem).join(' ')

const byName = new Map<string, Ingredient>()
for (const i of ingredients) {
  for (const n of [i.name, i.english, ...i.aliases]) if (!byName.has(key(n))) byName.set(key(n), i)
}

/** Reconnaît un ingrédient en français ou en anglais : plus long nom connu contenu dans le texte. */
export function findIngredient(text: string): Ingredient | undefined {
  const words = key(text).split(' ')
  for (let len = words.length; len > 0; len--) {
    for (let i = 0; i + len <= words.length; i++) {
      const hit = byName.get(words.slice(i, i + len).join(' '))
      if (hit) return hit
    }
  }
}
