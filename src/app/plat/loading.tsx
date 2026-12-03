import { GridSkeleton } from '@/components/recipe-card'

export default function Loading() {
  return <div className="mx-auto max-w-6xl px-4 pt-8"><h1 className="pb-8 text-4xl font-semibold">Un instant…</h1><GridSkeleton /></div>
}
