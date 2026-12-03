'use client'
import { useEffect, useMemo, useState } from 'react'
import { Info, Leaf, Minus, Plus, ReceiptText, Store } from 'lucide-react'
import { Badge } from '@/components/ui'
import { ingredientById } from '@/data/catalogue'
import { totals, type PricedLine } from '@/domain/pricing'
import { productIngredients, shoppingList } from '@/domain/shopping'
import { PROFILE_INFO, PROFILES, type Profile, type Recipe, type Unit } from '@/domain/types'
import { cn } from '@/lib/cn'
import type { PriceReference } from '@/services/prices/provider'

const money = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' })
const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
const euro = (n: number) => (n > 0 && n < 0.01 ? '< 0,01 €' : money.format(n))

export function amount(q: number, unit: Unit) {
  if (unit === 'piece') return number.format(q)
  if (q >= 1000) return `${number.format(q / 1000)} ${unit === 'g' ? 'kg' : 'l'}`
  return `${q < 10 ? number.format(q) : Math.round(q)} ${unit}`
}

export function Shopping({ recipe, references }: { recipe: Recipe; references?: Record<string, PriceReference> }) {
  const [profile, setProfile] = useState<Profile>('economique')
  const [servings, setServings] = useState(recipe.servings)
  const [owned, setOwned] = useState<ReadonlySet<string>>(new Set())
  const [refs, setRefs] = useState<Record<string, PriceReference>>(references ?? {})

  const byProfile = useMemo(() => Object.fromEntries(PROFILES.map((p) => [p, shoppingList(recipe, p, servings)])) as Record<Profile, PricedLine[]>, [recipe, servings])
  const lines = byProfile[profile]
  const t = totals(lines, servings, owned)

  useEffect(() => {
    if (references) return
    const stop = new AbortController()
    const ids = productIngredients(recipe)
    if (!ids.length) return
    fetch(`/api/prix?i=${ids.join(',')}`, { signal: stop.signal }).then((r) => (r.ok ? r.json() : {})).then(setRefs).catch(() => {})
    return () => stop.abort()
  }, [recipe, references])

  const flip = (key: string) => setOwned((s) => {
    const n = new Set(s)
    if (!n.delete(key)) n.add(key)
    return n
  })

  return (
    <section className="pt-10" aria-labelledby="courses">
      <h2 id="courses" className="scroll-mt-20 pb-4 text-3xl font-semibold">Ta liste de courses</h2>
      <div role="radiogroup" aria-label="Profil d’ingrédients" className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {PROFILES.map((p) => {
          const total = totals(byProfile[p], servings)
          return (
            <label key={p} className={cn('cursor-pointer rounded-2xl border p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-tomato sm:p-4', p === profile ? 'border-tomato bg-paper ring-1 ring-tomato' : 'border-line hover:border-ink')}>
              <input type="radio" name="profil" value={p} checked={p === profile} onChange={() => setProfile(p)} className="sr-only" />
              <span className="block font-semibold leading-tight">{PROFILE_INFO[p].label}</span>
              <span className="block pt-0.5 text-xs text-muted sm:text-sm">{PROFILE_INFO[p].hint}</span>
              <span className={cn('block pt-2 font-display text-lg font-semibold', p === profile && 'text-tomato')}>{total.unknown ? 'dès ' : ''}{euro(total.perServing)} <span className="font-sans text-xs font-normal text-muted">/ portion</span></span>
            </label>
          )
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 py-5">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Une portion de moins" disabled={servings <= 1} onClick={() => setServings(servings - 1)} className="grid size-11 place-items-center rounded-full border border-line bg-paper disabled:opacity-40"><Minus className="size-4" /></button>
          <span className="min-w-24 text-center font-semibold" aria-live="polite">{servings} portion{servings > 1 && 's'}</span>
          <button type="button" aria-label="Une portion de plus" disabled={servings >= 20} onClick={() => setServings(servings + 1)} className="grid size-11 place-items-center rounded-full border border-line bg-paper disabled:opacity-40"><Plus className="size-4" /></button>
        </div>
        <p className="text-sm text-muted">Coche ce que tu as déjà.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
          {lines.map((l) => <Line key={l.key} l={l} owned={owned.has(l.key)} flip={() => flip(l.key)} reference={l.product ? refs[l.product.ingredientId] : undefined} />)}
        </ul>
        <aside className="h-fit space-y-4 rounded-2xl bg-ink p-6 text-cream max-lg:sticky max-lg:bottom-2 max-lg:z-20 max-lg:p-4 max-lg:shadow-xl lg:sticky lg:top-20" aria-label="Coûts">
          <dl className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-4">
            <div><dt className="text-xs opacity-80 lg:text-sm">Coût du plat</dt><dd className="font-display text-xl font-semibold lg:text-4xl">{euro(t.used)}</dd></div>
            <div><dt className="text-xs opacity-80 lg:text-sm">Par portion</dt><dd className="font-display text-xl font-semibold text-saffron lg:text-2xl">{euro(t.perServing)}</dd></div>
            <div><dt className="text-xs opacity-80 lg:text-sm">En caisse</dt><dd className="font-display text-xl font-semibold lg:text-2xl">{euro(t.checkout)}</dd></div>
          </dl>
          {t.unknown > 0 && <p className="text-xs text-saffron lg:text-sm">{t.unknown} ingrédient{t.unknown > 1 && 's'} sans prix : le vrai total est plus élevé.</p>}
          <p className="flex gap-2 text-sm opacity-80 max-lg:hidden"><ReceiptText className="mt-0.5 size-4 shrink-0" aria-hidden />« Coût du plat » compte ce que tu utilises. « En caisse » compte les paquets entiers à acheter.</p>
        </aside>
      </div>
    </section>
  )
}

function Line({ l, owned, flip, reference }: { l: PricedLine; owned: boolean; flip: () => void; reference?: PriceReference }) {
  const p = l.product
  const replaced = p && p.ingredientId !== l.ingredientId
  return (
    <li className={cn('flex gap-3 p-4', owned && 'opacity-60')}>
      <input type="checkbox" checked={owned} onChange={flip} aria-label={`J’ai déjà : ${p?.name ?? l.label}`} className="mt-1 size-5 shrink-0 accent-olive" />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-sm text-muted">
          {replaced ? <><s>{l.label}</s> → {ingredientById.get(p.ingredientId)?.name}</> : l.label}
          {l.quantity !== undefined && l.unit && ` · ${amount(l.quantity, l.unit)}`}
        </p>
        {p && <p className="flex flex-wrap items-center gap-1.5 font-semibold leading-snug">{p.name}{p.labels.map((x) => <Badge key={x} className="bg-olive-soft text-olive"><Leaf className="size-3" aria-hidden />{x}</Badge>)}</p>}
        {l.price && p ? (
          <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span className="inline-flex items-center gap-1 font-medium text-ink"><Store className="size-3.5" aria-hidden />{l.price.store}</span>
            <span>{euro(l.price.amount)} {p.bulk ? `/ ${amount(p.packSize, p.unit)}` : `les ${amount(p.packSize, p.unit)}`}{l.packs && l.packs > 1 ? ` × ${l.packs}` : ''}</span>
            {l.others[0] && <span>· aussi {l.others[0].store} {euro(l.others[0].amount)}</span>}
            <span>· {l.price.origin === 'estimation' ? 'estimé' : `relevé le ${l.price.date}`}</span>
          </p>
        ) : <p className="text-sm text-muted">Pas encore dans notre base de prix.</p>}
        {reference && (
          <p className="text-xs text-olive">Relevé {reference.stores.length ? `(${reference.stores.join(', ')}…) ` : ''}: {euro(reference.perKilo)}/kg en médiane, {reference.count} prix, dernier le {new Date(reference.latest).toLocaleDateString('fr-FR', { timeZone: 'UTC' })}</p>
        )}
        {l.note && <p className="flex gap-2 rounded-lg bg-saffron-soft px-3 py-2 text-sm"><Info className="mt-0.5 size-4 shrink-0" aria-hidden />{l.note}</p>}
      </div>
      <p className="shrink-0 pt-0.5 text-right font-semibold tabular-nums">{l.used === undefined ? <span className="text-sm font-normal text-muted">{l.price && l.quantity === undefined ? 'quantité libre' : 'prix inconnu'}</span> : euro(l.used)}</p>
    </li>
  )
}
