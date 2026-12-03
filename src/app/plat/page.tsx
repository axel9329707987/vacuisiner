import type { Metadata } from 'next'
import Link from 'next/link'
import { Sparkles } from 'lucide-react'
import { DishSearch } from '@/components/dish-search'
import { GRID, RecipeCard } from '@/components/recipe-card'
import { Sources } from '@/components/sources'
import { buttonClass } from '@/components/ui'
import { REGIONS } from '@/domain/types'
import { cn } from '@/lib/cn'
import { browse, searchByTitle } from '@/services/recipes'

export const metadata: Metadata = { title: 'J’ai envie de ce plat' }

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const p = await searchParams
  const q = (typeof p.q === 'string' ? p.q : '').trim().slice(0, 80)
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-4xl font-semibold">J’ai envie de ce plat</h1>
      <p className="pb-5 pt-1 text-muted">Choisis un plat, puis ton profil de courses.</p>
      <DishSearch defaultValue={q} />
      {q ? <Results q={q} ai={p.ia === '1'} /> : <Browse region={REGIONS.find((r) => r === p.region)} page={Number(p.page) || 1} />}
    </div>
  )
}

async function Results({ q, ai }: { q: string; ai: boolean }) {
  const { recipes: found, sources, aiAvailable, nearby } = await searchByTitle(q, ai)
  return (
    <section className="pt-10">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
        <h2 className="text-2xl font-semibold">{found.length ? `${found.length} résultat${found.length > 1 ? 's' : ''} pour « ${q} »` : `Rien trouvé pour « ${q} »`}</h2>
        {aiAvailable && !ai && <Link prefetch={false} href={`/plat?${new URLSearchParams({ q, ia: '1' })}`} className={buttonClass('outline')}><Sparkles className="size-4" aria-hidden />Demander à l’IA</Link>}
      </div>
      <div className={GRID}>{found.map((r, i) => <RecipeCard key={r.id} recipe={r} eager={i < 3} />)}</div>
      {!found.length && (nearby.length ? (
        <><p className="pb-4 text-muted">Ces plats s’en approchent :</p><div className={GRID}>{nearby.map((r) => <RecipeCard key={r.id} recipe={r} />)}</div></>
      ) : <p className="text-muted">Essaie un nom plus court, ou <Link className="text-tomato underline" href="/plat">parcours tous les plats</Link>.</p>)}
      <div className="pt-6"><Sources list={sources} /></div>
    </section>
  )
}

const PAGE = 24

async function Browse({ region, page }: { region?: string; page: number }) {
  const all = (await browse()).filter((r) => !region || r.region === region).sort((a, b) => Number(!!b.curated) - Number(!!a.curated))
  const pages = Math.max(1, Math.ceil(all.length / PAGE))
  const n = Math.min(pages, Math.max(1, Math.floor(page)))
  const href = (r: string | undefined, k: number) => '/plat?' + new URLSearchParams({ ...(r && { region: r }), page: String(k) })
  return (
    <section className="pt-10">
      <h2 className="pb-4 text-2xl font-semibold">{all.length} plats{region && ` · ${region}`}</h2>
      <nav aria-label="Régions" className="scroll-x flex gap-2 pb-5">
        {[undefined, ...REGIONS].map((r) => (
          <Link key={r ?? 'tout'} href={href(r, 1)} aria-current={r === region ? 'true' : undefined}
            className={cn('inline-flex min-h-9 shrink-0 items-center rounded-full border px-3.5 text-sm', r === region ? 'border-ink bg-ink text-cream' : 'border-line bg-paper hover:border-ink')}>{r ?? 'Monde entier'}</Link>
        ))}
      </nav>
      <div className={GRID}>{all.slice((n - 1) * PAGE, n * PAGE).map((r, i) => <RecipeCard key={r.id} recipe={r} eager={i < 3} />)}</div>
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-center gap-4 pt-8 text-sm">
          {n > 1 && <Link href={href(region, n - 1)} className={buttonClass('outline')}>Précédent</Link>}
          <span>Page {n} sur {pages}</span>
          {n < pages && <Link href={href(region, n + 1)} className={buttonClass('outline')}>Suivant</Link>}
        </nav>
      )}
    </section>
  )
}
