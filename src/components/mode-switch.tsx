'use client'
import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Refrigerator, Soup } from 'lucide-react'
import { cn } from '@/lib/cn'
import { DishSearch } from './dish-search'
import { FridgeInput } from './fridge-input'
import { buttonClass } from './ui'
import { useFridge } from './use-fridge'

const MODES = [
  { id: 'frigo', label: 'Avec ce que j’ai', icon: Refrigerator, text: 'Dis ce que tu as. On trouve quoi en faire.' },
  { id: 'plat', label: 'J’ai envie de ce plat', icon: Soup, text: 'Choisis un plat. On prépare tes courses, avec les prix.' },
] as const

export function ModeSwitch() {
  const [mode, setMode] = useState<(typeof MODES)[number]['id']>('frigo')
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const { ids } = useFridge()
  return (
    <div className="rounded-3xl border border-line bg-cream p-4 shadow-xl shadow-ink/10 sm:p-6">
      <div role="tablist" aria-label="Choisir un mode" className="grid grid-cols-2 gap-1 rounded-2xl bg-sand p-1">
        {MODES.map((m, i) => (
          <button key={m.id} ref={(el) => { tabs.current[i] = el }} id={`tab-${m.id}`} type="button" role="tab" aria-selected={mode === m.id} aria-controls={`panel-${m.id}`} tabIndex={mode === m.id ? 0 : -1}
            onClick={() => setMode(m.id)}
            onKeyDown={(e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { setMode(MODES[1 - i]!.id); tabs.current[1 - i]?.focus() } }}
            className={cn('flex min-h-14 items-center justify-center gap-2 rounded-xl px-2 text-sm font-semibold leading-tight transition-colors sm:text-base', mode === m.id ? 'bg-paper text-tomato shadow-sm' : 'text-muted hover:text-ink')}>
            <m.icon className="size-5 shrink-0" aria-hidden />{m.label}
          </button>
        ))}
      </div>
      {MODES.map((m) => (
        <div key={m.id} id={`panel-${m.id}`} role="tabpanel" aria-labelledby={`tab-${m.id}`} hidden={mode !== m.id} className="pt-5">
          <p className="pb-3 text-muted">{m.text}</p>
          {m.id === 'frigo' ? (
            <>
              <FridgeInput />
              <Link href="/frigo" className={buttonClass('primary', 'mt-5 w-full')}>
                {ids.length ? `Voir les recettes (${ids.length} ingrédient${ids.length > 1 ? 's' : ''})` : 'Ouvrir mon frigo'}<ArrowRight className="size-4" aria-hidden />
              </Link>
            </>
          ) : <DishSearch />}
        </div>
      ))}
    </div>
  )
}
