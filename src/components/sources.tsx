import type { SourceStatus } from '@/domain/types'

export const SOURCE_NAME = { local: 'VaCuisiner', themealdb: 'TheMealDB', spoonacular: 'Spoonacular', edamam: 'Edamam', ia: 'IA' } as const

export function Sources({ list }: { list: SourceStatus[] }) {
  const down = list.filter((s) => s.state === 'erreur')
  return (
    <p className="text-xs text-muted">
      Sources : {list.filter((s) => s.state === 'ok').map((s) => SOURCE_NAME[s.source]).join(', ') || 'aucune'}.
      {down.length > 0 && ` Indisponible pour l’instant : ${down.map((s) => SOURCE_NAME[s.source]).join(', ')}.`}
    </p>
  )
}
