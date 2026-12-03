import Link from 'next/link'
import { buttonClass } from '@/components/ui'

export default function NotFound() {
  return <div className="mx-auto max-w-md px-4 py-24 text-center"><h1 className="text-3xl font-semibold">Plat introuvable</h1><p className="py-4 text-muted">Cette page n’existe pas, ou sa source n’est pas activée.</p><Link href="/plat" className={buttonClass()}>Voir tous les plats</Link></div>
}
