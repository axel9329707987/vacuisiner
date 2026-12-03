import Link from 'next/link'
import { ModeSwitch } from '@/components/mode-switch'
import { Photo } from '@/components/photo'
import { GRID, RecipeCard } from '@/components/recipe-card'
import { recipeById } from '@/data/recipes'

const FEATURED = ['tajine-agneau', 'pad-thai', 'shakshuka', 'poulet-yassa', 'carbonara', 'lomo-saltado']

export default function Home() {
  const hero = recipeById.get('ratatouille')
  return (
    <>
      <section className="relative">
        <Photo src={hero?.image?.url} alt="" eager className="absolute inset-x-0 top-0 h-80 w-full sm:h-96" />
        <div className="absolute inset-x-0 top-0 h-80 bg-linear-to-t from-cream via-ink/45 to-ink/60 sm:h-96" aria-hidden />
        <div className="relative mx-auto max-w-3xl px-4 pt-12 sm:pt-20">
          <h1 className="text-4xl font-semibold text-balance text-white drop-shadow-lg sm:text-6xl">On mange quoi ce soir ?</h1>
          <p className="mt-3 max-w-md pb-8 text-lg text-white drop-shadow">Des recettes du monde entier, avec ton frigo ou ton envie.</p>
          <ModeSwitch />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pt-16">
        <div className="flex items-baseline justify-between pb-5">
          <h2 className="text-3xl font-semibold">Un tour du monde</h2>
          <Link href="/plat" className="text-sm font-medium text-tomato hover:underline">Tous les plats</Link>
        </div>
        <div className={GRID}>{FEATURED.flatMap((id) => recipeById.get(id) ?? []).map((r) => <RecipeCard key={r.id} recipe={r} />)}</div>
      </section>
    </>
  )
}
