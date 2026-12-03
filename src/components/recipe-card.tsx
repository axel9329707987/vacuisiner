import Link from 'next/link'
import { ChefHat, Clock, MapPin, Sparkles } from 'lucide-react'
import type { Match, Recipe } from '@/domain/types'
import { cn } from '@/lib/cn'
import { Photo } from './photo'
import { Badge } from './ui'

export const DIFFICULTY = { 1: 'Facile', 2: 'Moyen', 3: 'Difficile' } as const

export function Facts({ recipe, className }: { recipe: Recipe; className?: string }) {
  return (
    <p className={cn('flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted', className)}>
      <span className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden />{recipe.country}</span>
      <span className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden />{recipe.minutes ? `${recipe.minutes} min` : 'Durée inconnue'}</span>
      {recipe.difficulty && <span className="inline-flex items-center gap-1"><ChefHat className="size-3.5" aria-hidden />{DIFFICULTY[recipe.difficulty]}</span>}
    </p>
  )
}

export function RecipeCard({ recipe, match, eager }: { recipe: Recipe; match?: Match; eager?: boolean }) {
  return (
    <Link href={`/plat/${encodeURIComponent(recipe.id)}`} className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-shadow hover:shadow-lg hover:shadow-ink/10">
      <div className="relative overflow-hidden">
        <Photo src={recipe.image?.url} alt={recipe.title} eager={eager} className="aspect-4/3 w-full transition-transform duration-500 group-hover:scale-105" />
        {match && (
          <span className={cn('absolute bottom-3 left-3 rounded-full px-3 py-1 text-sm font-semibold text-white', match.ratio === 1 ? 'bg-olive' : 'bg-ink/85')}>
            {match.owned.length}/{match.total} ingrédients
          </span>
        )}
        {recipe.source === 'ia' && <Badge className="absolute right-3 top-3 bg-saffron"><Sparkles className="size-3" aria-hidden />IA</Badge>}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold leading-snug group-hover:text-tomato">{recipe.title}</h3>
        <Facts recipe={recipe} />
        {match && (
          <p className="mt-auto border-t border-line pt-2 text-sm">
            {match.missing.length === 0
              ? <span className="font-medium text-olive">Tu as tout ce qu’il faut.</span>
              : <><span className="font-medium">Il manque : </span><span className="text-muted">{match.missing.slice(0, 5).join(', ')}{match.missing.length > 5 && ` et ${match.missing.length - 5} autre${match.missing.length > 6 ? 's' : ''}`}</span></>}
          </p>
        )}
      </div>
    </Link>
  )
}

export const GRID = 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3'

export function GridSkeleton({ n = 6 }: { n?: number }) {
  return (
    <div className={GRID} role="status" aria-label="Chargement">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-2xl border border-line bg-paper">
          <div className="aspect-4/3 bg-sand" /><div className="space-y-2 p-4"><div className="h-5 w-2/3 rounded bg-sand" /><div className="h-4 w-1/2 rounded bg-sand" /></div>
        </div>
      ))}
    </div>
  )
}
