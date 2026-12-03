import 'server-only'
import { openPrices } from './open-prices'
import type { PriceReference } from './provider'

const providers = [openPrices]

/** Repères relevés, ingrédient par ingrédient. Une panne donne simplement moins de repères. */
export async function references(ids: string[]): Promise<Record<string, PriceReference>> {
  const active = providers.filter((p) => p.enabled())
  const found = await Promise.all(ids.map(async (id) => {
    for (const p of active) {
      const ref = await p.reference(id).catch(() => undefined)
      if (ref) return ref
    }
  }))
  return Object.fromEntries(found.flatMap((r) => (r ? [[r.ingredientId, r]] : [])))
}
