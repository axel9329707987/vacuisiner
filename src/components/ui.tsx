import type { ButtonHTMLAttributes, HTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

const VARIANTS = {
  primary: 'bg-tomato text-white hover:bg-tomato-dark',
  outline: 'border border-line bg-paper hover:border-tomato hover:text-tomato',
}
export const buttonClass = (variant: keyof typeof VARIANTS = 'primary', className?: string) =>
  cn('inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors disabled:opacity-50', VARIANTS[variant], className)

export function Button({ variant, className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: keyof typeof VARIANTS }) {
  return <button type="button" {...p} className={buttonClass(variant, className)} />
}

export function Badge({ className, ...p }: HTMLAttributes<HTMLSpanElement>) {
  return <span {...p} className={cn('inline-flex items-center gap-1 rounded-full bg-sand px-2 py-0.5 text-xs font-medium', className)} />
}

export function Chip({ active, className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button type="button" aria-pressed={active} {...p}
      className={cn('min-h-9 shrink-0 rounded-full border px-3.5 text-sm transition-colors', active ? 'border-ink bg-ink text-cream' : 'border-line bg-paper hover:border-ink', className)} />
  )
}
