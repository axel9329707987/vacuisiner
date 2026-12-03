'use client'
import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { DishSearch } from '@/components/dish-search'
import { GRID, RecipeCard } from '@/components/recipe-card'
import { Chip } from '@/components/ui'
import { recipes } from '@/data/recipes'
import { REGIONS, type Region } from '@/domain/types'
import { nearby, searchLocal } from '@/services/recipes/local'

const sorted = [...recipes].sort((a, b) => Number(!!b.curated) - Number(!!a.curated))

/** Recherche de plats du site public, faite dans le navigateur. */
export function Dishes() {
  const q = (useSearchParams().get('q') ?? '').trim().slice(0, 80)
  const [region, setRegion] = useState<Region>()
  const found = q ? searchLocal(q, 80) : []
  const close = q && !found.length ? nearby(q, 6) : []
  const base = found.length ? found : close.length ? close : sorted
  const shown = found.length || close.length ? base : base.filter((r) => !region || r.region === region)
  const title = !q ? `${shown.length} plats` : found.length ? `${found.length} résultat${found.length > 1 ? 's' : ''} pour « ${q} »` : `Rien trouvé pour « ${q} »`
  return (
    <>
      <DishSearch defaultValue={q} />
      <section className="pt-10">
        <h2 className="pb-4 text-2xl font-semibold">{title}</h2>
        {q && !found.length && <p className="pb-4 text-muted">{close.length ? 'Ces plats s’en approchent :' : 'Voici tous nos plats :'}</p>}
        {!found.length && !close.length && (
          <div className="scroll-x flex gap-2 pb-5">
            <Chip active={!region} onClick={() => setRegion(undefined)}>Monde entier</Chip>
            {REGIONS.map((r) => <Chip key={r} active={r === region} onClick={() => setRegion(r)}>{r}</Chip>)}
          </div>
        )}
        <div className={GRID}>{shown.map((r, i) => <RecipeCard key={r.id} recipe={r} eager={i < 3} />)}</div>
      </section>
    </>
  )
}
