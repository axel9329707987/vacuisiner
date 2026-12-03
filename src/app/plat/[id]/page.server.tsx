import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'
import { getRecipe } from '@/services/recipes'
import { Dish } from './dish'

type Props = { params: Promise<{ id: string }> }
const load = cache(async (id: string) => getRecipe(decodeURIComponent(id)))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await load((await params).id))?.title ?? 'Plat introuvable' }
}

export default async function Page({ params }: Props) {
  const recipe = await load((await params).id)
  if (!recipe) notFound()
  return <Dish recipe={recipe} />
}
