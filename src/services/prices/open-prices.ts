import 'server-only'
import { getJson, isOn } from '@/lib/server'
import type { PriceProvider, PriceReference } from './provider'

/** Ingrédient → catégorie Open Food Facts ayant assez de relevés en France. */
const CATEGORY: Record<string, string> = {
  spaghetti: 'spaghetti', pates: 'pastas', lasagne: 'lasagna-sheets', riz: 'basmati-rices', 'riz-rond': 'arborio-rices', beurre: 'butters',
  creme: 'creams', lait: 'milks', parmesan: 'parmigiano-reggiano', mozzarella: 'mozzarella', lardons: 'lardons', 'tomate-conserve': 'peeled-tomatoes',
  'lait-coco': 'coconut-milks', 'sauce-soja': 'soy-sauces', 'pois-chiche': 'chickpeas', 'haricot-rouge': 'red-beans', lentille: 'lentils',
  'huile-olive': 'olive-oils', farine: 'flours', sucre: 'sugars', 'beurre-cacahuete': 'peanut-butters', chocolat: 'dark-chocolates',
  thon: 'canned-tunas', 'boeuf-hache': 'ground-beef-steaks', reblochon: 'reblochon', feta: 'feta', moutarde: 'mustards', miel: 'honeys',
}

type Item = {
  price: number; price_is_discounted: boolean | null; date: string
  product: { product_quantity: number | null; product_quantity_unit: string | null } | null
  location: { osm_brand?: string | null; osm_name?: string | null } | null
}

export function summarize(ingredientId: string, items: Item[]): PriceReference | undefined {
  const usable = items.flatMap((i) => {
    const q = i.product?.product_quantity
    const unit = i.product?.product_quantity_unit
    return q && q >= 20 && (unit === 'g' || unit === 'ml') && !i.price_is_discounted ? [{ ...i, perKilo: (i.price / q) * 1000 }] : []
  })
  if (usable.length < 5) return undefined
  const sorted = usable.map((u) => u.perKilo).sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  const median = sorted.length % 2 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2
  return {
    ingredientId, perKilo: median, count: usable.length, origin: 'open-prices',
    latest: usable.map((u) => u.date).sort().at(-1)!,
    stores: [...new Set(usable.map((u) => u.location?.osm_brand ?? u.location?.osm_name).filter((s): s is string => !!s))].slice(0, 3),
  }
}

export const openPrices: PriceProvider = {
  enabled: () => isOn('OPEN_PRICES_ENABLED'),
  async reference(id) {
    const category = CATEGORY[id]
    if (!category) return undefined
    const q = new URLSearchParams({
      currency: 'EUR', size: '50', order_by: '-date', location__osm_address_country_code: 'FR', product__categories_tags__contains: `en:${category}`,
      date__gte: new Date(Date.now() - 548 * 86_400_000).toISOString().slice(0, 10),
    })
    const r = await getJson<{ items: Item[] }>(`https://prices.openfoodfacts.org/api/v1/prices?${q}`, { revalidate: 86400, timeout: 10_000 })
    return summarize(id, r.items)
  },
}
