import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { ExternalLink, Sparkles } from 'lucide-react'
import { Photo } from '@/components/photo'
import { Facts } from '@/components/recipe-card'
import { SOURCE_NAME } from '@/components/sources'
import { Badge } from '@/components/ui'
import { getRecipe } from '@/services/recipes'
import { Shopping } from './shopping'

type Props = { params: Promise<{ id: string }> }
const load = cache(async (id: string) => getRecipe(decodeURIComponent(id)))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await load((await params).id))?.title ?? 'Plat introuvable' }
}

export default async function Page({ params }: Props) {
  const recipe = await load((await params).id)
  if (!recipe) notFound()
  return (
    <article className="mx-auto max-w-6xl px-4 pt-6">
      <div className="grid gap-6 md:grid-cols-2 md:items-center">
        <div>
          <Photo src={recipe.image?.url} alt={recipe.title} eager className="aspect-4/3 w-full rounded-3xl" />
          {recipe.image?.credit && (
            <p className="truncate pt-1.5 text-xs text-muted">Photo : {recipe.image.creditUrl ? <a href={recipe.image.creditUrl} target="_blank" rel="noreferrer" className="underline">{recipe.image.credit}</a> : recipe.image.credit}</p>
          )}
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-semibold text-balance sm:text-5xl">{recipe.title}</h1>
          <Facts recipe={recipe} className="text-base" />
          <div className="flex flex-wrap gap-2">
            {recipe.source === 'ia' ? <Badge className="bg-saffron"><Sparkles className="size-3" aria-hidden />Recette écrite par IA</Badge> : <Badge>{SOURCE_NAME[recipe.source]}</Badge>}
            <Badge className={recipe.curated ? 'bg-olive-soft' : undefined}>{recipe.curated ? 'Profils rédigés pour ce plat' : 'Profils par règles générales'}</Badge>
          </div>
          {recipe.source === 'ia' && <p className="text-sm text-muted">Vérifie les quantités et les temps de cuisson avant de cuisiner.</p>}
        </div>
      </div>
      <Shopping recipe={recipe} />
      <section className="max-w-3xl pt-12">
        <h2 className="pb-5 text-3xl font-semibold">Préparation</h2>
        {recipe.language === 'en' && recipe.steps.length > 0 && <p className="pb-4 text-sm text-muted">La source de cette recette est en anglais.</p>}
        {recipe.steps.length ? (
          <ol className="space-y-4" lang={recipe.language}>
            {recipe.steps.map((s, i) => (
              <li key={i} className="flex gap-4"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-tomato font-display font-semibold text-white">{i + 1}</span><p className="pt-1 leading-relaxed">{s}</p></li>
            ))}
          </ol>
        ) : <p className="text-muted">Les étapes sont sur le site d’origine.</p>}
        {recipe.sourceUrl && /^https?:/.test(recipe.sourceUrl) && <a href={recipe.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-tomato hover:underline"><ExternalLink className="size-4" aria-hidden />Voir la recette d’origine</a>}
      </section>
    </article>
  )
}
