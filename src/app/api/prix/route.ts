import { ingredientById } from '@/data/catalogue'
import { references } from '@/services/prices'

export async function GET(req: Request) {
  const ids = (new URL(req.url).searchParams.get('i') ?? '').split(',').filter((id) => ingredientById.has(id))
  return Response.json(await references([...new Set(ids)].slice(0, 25)))
}
