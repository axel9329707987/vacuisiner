import { normalize } from '@/lib/text'
import type { Recipe } from './types'

/** Retire les doublons entre sources. La première source de la liste gagne. */
export function dedupe<T extends Pick<Recipe, 'id' | 'title' | 'aliases'>>(recipes: T[]): T[] {
  const seen = new Set<string>()
  return recipes.filter((r) => {
    const names = [r.title, ...(r.aliases ?? [])].map((n) => normalize(n).replace(/ /g, ''))
    if (names.some((k) => seen.has(k))) return false
    names.forEach((k) => seen.add(k))
    return true
  })
}
