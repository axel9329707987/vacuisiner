import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { recipeById, recipes } from '@/data/recipes'
import { productIngredients } from '@/domain/shopping'
import { references } from '@/services/prices'
import { Dish } from './dish'

type Props = { params: Promise<{ id: string }> }
export const dynamicParams = false
export const generateStaticParams = () => recipes.map((r) => ({ id: r.id }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: recipeById.get((await params).id)?.title }
}

/** Les prix relevés sont lus à la publication, qui se refait chaque semaine. */
export default async function Page({ params }: Props) {
  const recipe = recipeById.get((await params).id)
  if (!recipe) notFound()
  return <Dish recipe={recipe} references={await references(productIngredients(recipe))} />
}
