import { ingredientById } from '@/data/catalogue'
import { searchByIngredients } from '@/services/recipes'

export async function GET(req: Request) {
  const q = new URL(req.url).searchParams
  const ids = [...new Set((q.get('i') ?? '').split(','))].filter((id) => ingredientById.has(id)).slice(0, 30)
  if (!ids.length) return Response.json({ recipes: [], sources: [], aiAvailable: false })
  return Response.json(await searchByIngredients(ids, { assumePantry: q.get('base') !== '0', ai: q.get('ia') === '1' }))
}
