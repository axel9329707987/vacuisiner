'use client'
import { useEffect, useRef, useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import { cn } from '@/lib/cn'

/** Photo avec visuel de secours si elle manque ou ne charge pas. */
export function Photo({ src, alt, className, eager }: { src?: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const ref = useRef<HTMLImageElement>(null)
  // Une erreur survenue avant l'hydratation ne déclenche pas onError.
  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth === 0) setFailed(true)
  }, [src])
  if (!src || failed)
    return (
      <div role="img" aria-label={alt} className={cn('grid place-items-center bg-linear-135 from-saffron-soft via-sand to-olive-soft text-olive', className)}>
        <UtensilsCrossed className="size-10 opacity-60" aria-hidden />
      </div>
    )
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} onError={() => setFailed(true)} className={cn('bg-sand object-cover', className)} />
}
