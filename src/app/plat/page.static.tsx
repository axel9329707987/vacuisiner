import type { Metadata } from 'next'
import { Suspense } from 'react'
import { GridSkeleton } from '@/components/recipe-card'
import { Dishes } from './dishes'

export const metadata: Metadata = { title: 'J’ai envie de ce plat' }

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8">
      <h1 className="text-4xl font-semibold">J’ai envie de ce plat</h1>
      <p className="pb-5 pt-1 text-muted">Choisis un plat, puis ton profil de courses.</p>
      <Suspense fallback={<GridSkeleton />}><Dishes /></Suspense>
    </div>
  )
}
