'use client'
import { useCallback, useSyncExternalStore } from 'react'
import { ingredientById } from '@/data/catalogue'

const KEY = 'vacuisiner.frigo'
const listeners = new Set<() => void>()
let memory: string | null = null

const read = () => {
  if (memory === null) try { memory = localStorage.getItem(KEY) ?? '[]' } catch { memory = '[]' }
  return memory
}
const write = (ids: string[]) => {
  memory = JSON.stringify(ids)
  try { localStorage.setItem(KEY, memory) } catch { /* stockage indisponible : on garde en mémoire */ }
  listeners.forEach((l) => l())
}
const parse = (raw: string): string[] => {
  try {
    const v: unknown = JSON.parse(raw)
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && ingredientById.has(x)) : []
  } catch { return [] }
}

/** Contenu du frigo, mémorisé dans le navigateur. */
export function useFridge() {
  const raw = useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l) } }, read, () => '[]')
  const ids = parse(raw)
  const toggle = useCallback((id: string) => {
    const cur = parse(read())
    write(cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id])
  }, [])
  const add = useCallback((id: string) => { const cur = parse(read()); if (!cur.includes(id)) write([...cur, id]) }, [])
  const clear = useCallback(() => write([]), [])
  return { ids, toggle, add, clear }
}
