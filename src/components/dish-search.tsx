import { Search } from 'lucide-react'
import { BASE_PATH, STATIC_SITE } from '@/lib/site'
import Link from 'next/link'
import { buttonClass } from './ui'

const IDEAS = ['Pâtes carbonara', 'Bœuf bourguignon', 'Pad Thaï', 'Poulet yassa', 'Moussaka']

export function DishSearch({ defaultValue }: { defaultValue?: string }) {
  return (
    <div>
      <form action={`${BASE_PATH}/plat${STATIC_SITE ? '/' : ''}`} className="flex gap-2 rounded-2xl border border-line bg-paper p-2 focus-within:border-tomato">
        <input name="q" key={defaultValue} defaultValue={defaultValue} required maxLength={80} aria-label="Nom du plat" placeholder="De quoi as-tu envie ?" autoComplete="off"
          className="min-h-11 min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted" />
        <button className={buttonClass('primary', 'rounded-xl px-4')}><Search className="size-4" aria-hidden /><span className="max-sm:sr-only">Chercher</span></button>
      </form>
      <div className="flex flex-wrap gap-2 pt-3">
        {IDEAS.map((i) => <Link key={i} href={`/plat?q=${encodeURIComponent(i)}`} className="inline-flex min-h-9 items-center rounded-full border border-dashed border-line px-3 text-sm text-muted hover:border-tomato hover:text-tomato">{i}</Link>)}
      </div>
    </div>
  )
}
