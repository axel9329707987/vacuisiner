'use client'
import { useId, useMemo, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { findIngredient, ingredientById, ingredients } from '@/data/catalogue'
import { CATEGORIES, type Category } from '@/domain/types'
import { cn } from '@/lib/cn'
import { normalize } from '@/lib/text'
import { Chip } from './ui'
import { useFridge } from './use-fridge'

const index = ingredients.map((i) => ({ i, names: [i.name, ...i.aliases, i.english].map(normalize) }))

function suggest(q: string, owned: string[]) {
  const n = normalize(q)
  if (!n) return []
  return index
    .filter(({ i }) => !owned.includes(i.id))
    .flatMap(({ i, names }) => {
      const score = names.some((x) => x === n) ? 0 : names[0]!.startsWith(n) ? 1 : names.some((x) => x.startsWith(n)) ? 2 : names.some((x) => x.includes(` ${n}`)) ? 3 : 9
      return score < 9 ? [{ i, score }] : []
    })
    .sort((a, b) => a.score - b.score || a.i.name.localeCompare(b.i.name))
    .slice(0, 7).map((x) => x.i)
}

export function FridgeInput() {
  const { ids, add, toggle, clear } = useFridge()
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const [cat, setCat] = useState<Category>('legumes')
  const [unknown, setUnknown] = useState<string[]>([])
  const listId = useId()
  const options = useMemo(() => suggest(q, ids), [q, ids])
  const open = q.trim() !== '' && options.length > 0

  const pick = (id: string) => { add(id); setQ(''); setCursor(0); setUnknown([]) }

  /** Une liste collée « tomates, œufs, riz » est ajoutée d'un coup. */
  const submit = () => {
    if (!q.trim()) return
    if (!/[,;\n]/.test(q)) {
      const hit = options[cursor] ?? findIngredient(q)
      if (hit) pick(hit.id)
      else setUnknown([q.trim()])
      return
    }
    const misses: string[] = []
    for (const part of q.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean)) {
      const hit = findIngredient(part)
      if (hit) add(hit.id)
      else misses.push(part)
    }
    setQ('')
    setUnknown(misses)
  }

  return (
    <div>
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-paper p-2.5 focus-within:border-tomato">
          {ids.map((id) => (
            <button key={id} type="button" onClick={() => toggle(id)} aria-label={`Retirer ${ingredientById.get(id)!.name}`}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-olive px-3 text-sm font-medium text-white hover:bg-ink">
              {ingredientById.get(id)!.name}<X className="size-3.5" aria-hidden />
            </button>
          ))}
          <input
            value={q} onChange={(e) => { setQ(e.target.value); setCursor(0); setUnknown([]) }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return
              if (e.key === 'ArrowDown' && open) { e.preventDefault(); setCursor((c) => (c + 1) % options.length) }
              else if (e.key === 'ArrowUp' && open) { e.preventDefault(); setCursor((c) => (c - 1 + options.length) % options.length) }
              else if (e.key === 'Enter' || (e.key === ',' && options.length > 0)) { e.preventDefault(); submit() }
              else if (e.key === 'Escape') setQ('')
              else if (e.key === 'Backspace' && !q && ids.length) toggle(ids.at(-1)!)
            }}
            role="combobox" aria-expanded={open} aria-controls={listId} aria-autocomplete="list"
            aria-activedescendant={open ? `${listId}-${cursor}` : undefined}
            aria-label="Ajouter un ingrédient" placeholder={ids.length ? 'Ajouter…' : 'Poulet, riz, citron…'} autoComplete="off"
            className="min-h-10 min-w-40 flex-1 bg-transparent px-2 text-base outline-none placeholder:text-muted" />
        </div>
        {open && (
          <ul id={listId} role="listbox" aria-label="Suggestions" className="absolute inset-x-0 top-full z-20 mt-1 overflow-hidden rounded-xl border border-line bg-paper py-1 shadow-xl">
            {options.map((i, n) => (
              <li key={i.id} id={`${listId}-${n}`} role="option" aria-selected={n === cursor} onMouseDown={(e) => { e.preventDefault(); pick(i.id) }} onMouseMove={() => setCursor(n)}
                className={cn('flex min-h-11 cursor-pointer items-center justify-between px-4 text-left', n === cursor && 'bg-sand')}>
                {i.name}<span className="text-xs text-muted">{CATEGORIES[i.category]}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      <p role="status" className="min-h-5 pt-1 text-sm text-tomato">{unknown.length > 0 && `Pas reconnu : ${unknown.join(', ')}. Essaie un nom plus simple.`}</p>

      <div className="scroll-x flex gap-2 py-2">
        {(Object.keys(CATEGORIES) as Category[]).map((c) => <Chip key={c} active={c === cat} onClick={() => setCat(c)}>{CATEGORIES[c]}</Chip>)}
      </div>
      <div className="flex flex-wrap gap-2 pt-1">
        {ingredients.filter((i) => i.category === cat && !i.pantry && !ids.includes(i.id)).slice(0, 14).map((i) => (
          <button key={i.id} type="button" onClick={() => add(i.id)} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-dashed border-line px-3 text-sm text-muted hover:border-olive hover:text-olive">
            <Plus className="size-3.5" aria-hidden />{i.name}
          </button>
        ))}
      </div>
      {ids.length > 0 && <button type="button" onClick={clear} className="mt-3 text-sm text-muted underline hover:text-tomato">Vider mon frigo</button>}
    </div>
  )
}
