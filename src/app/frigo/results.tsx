'use client'
import { useEffect, useState } from 'react'
import { Refrigerator, Sparkles } from 'lucide-react'
import { FridgeInput } from '@/components/fridge-input'
import { GRID, GridSkeleton, RecipeCard } from '@/components/recipe-card'
import { Sources } from '@/components/sources'
import { Button, Chip } from '@/components/ui'
import { useFridge } from '@/components/use-fridge'
import { ingredientById } from '@/data/catalogue'
import { recipes as localRecipes } from '@/data/recipes'
import { scoreAll } from '@/domain/matching'
import { STATIC_SITE } from '@/lib/site'
import { REGIONS, type Region, type ScoredRecipe, type SourceStatus } from '@/domain/types'

type Data = { key: string; recipes: ScoredRecipe[]; sources: SourceStatus[]; aiAvailable: boolean; error?: boolean }

export function FridgeResults() {
  const { ids } = useFridge()
  const [pantry, setPantry] = useState(true)
  const [aiFor, setAiFor] = useState('')
  const [retry, setRetry] = useState(0)
  const [data, setData] = useState<Data>()
  const [region, setRegion] = useState<Region>()
  const [quick, setQuick] = useState(false)
  const [few, setFew] = useState(false)
  const [visible, setVisible] = useState(24)

  const list = ids.join(',')
  const ai = aiFor === list && list !== ''
  const key = `${list}|${pantry}|${ai}|${retry}`

  useEffect(() => {
    if (!list) return
    if (STATIC_SITE) {
      const recipes = scoreAll(localRecipes, new Set(list.split(',')), ingredientById, { assumePantry: pantry })
      setData({ key, recipes, sources: [{ source: 'local', state: 'ok', count: recipes.length }], aiAvailable: false })
      return
    }
    const stop = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/recettes?${new URLSearchParams({ i: list, base: pantry ? '1' : '0', ia: ai ? '1' : '0' })}`, { signal: stop.signal })
        if (!res.ok) throw new Error(String(res.status))
        setData({ key, ...(await res.json()) })
      } catch {
        if (!stop.signal.aborted) setData({ key, recipes: [], sources: [], aiAvailable: false, error: true })
      }
    }, 350)
    return () => { clearTimeout(timer); stop.abort() }
  }, [list, pantry, ai, key])

  const loading = list !== '' && data?.key !== key
  const all = data?.recipes ?? []
  const shown = all.filter((r) => (!region || r.region === region) && (!quick || (r.minutes !== undefined && r.minutes <= 30)) && (!few || r.match.missing.length <= 2))

  return (
    <>
      <FridgeInput />
      <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-sm">
        <input type="checkbox" checked={pantry} onChange={(e) => setPantry(e.target.checked)} className="size-5 accent-olive" />
        J’ai déjà les basiques : sel, poivre, eau, huile, vinaigre
      </label>

      {!list ? (
        <div className="mt-8 grid place-items-center rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <Refrigerator className="size-12 text-olive" aria-hidden />
          <h2 className="pt-3 text-2xl font-semibold">Ton frigo est vide</h2>
          <p className="text-muted">Ajoute deux ou trois ingrédients pour voir des recettes.</p>
        </div>
      ) : (
        <section className="pt-6" aria-busy={loading}>
          <div className="scroll-x flex gap-2 pb-4">
            <Chip active={!region} onClick={() => setRegion(undefined)}>Monde entier</Chip>
            {REGIONS.map((r) => <Chip key={r} active={region === r} onClick={() => setRegion(r)}>{r}</Chip>)}
            <Chip active={quick} onClick={() => setQuick(!quick)}>30 min max</Chip>
            <Chip active={few} onClick={() => setFew(!few)}>2 manquants max</Chip>
          </div>
          {loading && !all.length ? <GridSkeleton /> : data?.error ? (
            <div className="py-12 text-center"><p className="pb-4">La recherche a échoué.</p><Button onClick={() => setRetry((n) => n + 1)}>Réessayer</Button></div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <h2 className="text-2xl font-semibold" aria-live="polite">{loading ? 'Recherche…' : `${shown.length} recette${shown.length > 1 ? 's' : ''}`}</h2>
                {data?.aiAvailable && !ai && <Button variant="outline" onClick={() => setAiFor(list)}><Sparkles className="size-4" aria-hidden />Plus d’idées avec l’IA</Button>}
              </div>
              {shown.length ? (
                <div className={loading ? `${GRID} opacity-60` : GRID}>{shown.slice(0, visible).map((r, i) => <RecipeCard key={r.id} recipe={r} match={r.match} eager={i < 3} />)}</div>
              ) : !loading && <p className="py-12 text-center text-muted">Aucune recette ici. Retire un filtre ou ajoute un ingrédient.</p>}
              {shown.length > visible && <div className="pt-8 text-center"><Button variant="outline" onClick={() => setVisible(visible + 24)}>Voir plus de recettes</Button></div>}
              {data && <div className="pt-6"><Sources list={data.sources} /></div>}
            </>
          )}
        </section>
      )}
    </>
  )
}
