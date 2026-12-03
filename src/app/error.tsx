'use client'
import { Button } from '@/components/ui'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <div className="mx-auto max-w-md px-4 py-24 text-center"><h1 className="text-3xl font-semibold">Ça a brûlé.</h1><p className="py-4 text-muted">La page n’a pas pu se charger. Une source de recettes ne répond peut-être pas.</p><Button onClick={reset}>Réessayer</Button></div>
}
