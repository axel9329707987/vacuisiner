import type { Metadata } from 'next'
import { FridgeResults } from './results'

export const metadata: Metadata = { title: 'Avec ce que j’ai' }

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-4xl font-semibold">Avec ce que j’ai</h1>
      <p className="pb-5 pt-1 text-muted">Ajoute tes ingrédients. Les recettes se classent toutes seules.</p>
      <FridgeResults />
    </div>
  )
}
