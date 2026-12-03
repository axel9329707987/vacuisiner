import 'server-only'
import type { Recipe } from '@/domain/types'
import { env, getJson } from '@/lib/server'

type Image = NonNullable<Recipe['image']>

async function unsplash(q: string): Promise<Image | undefined> {
  const r = await getJson<{ results: { urls: { regular: string }; user: { name: string }; links: { html: string } }[] }>(
    `https://api.unsplash.com/search/photos?per_page=1&query=${encodeURIComponent(q)}`,
    { headers: { Authorization: `Client-ID ${env('UNSPLASH_ACCESS_KEY')}` }, revalidate: 86400 })
  const p = r.results[0]
  return p && { url: p.urls.regular, credit: `${p.user.name} · Unsplash`, creditUrl: `${p.links.html}?utm_source=vacuisiner&utm_medium=referral` }
}

async function pexels(q: string): Promise<Image | undefined> {
  const r = await getJson<{ photos: { src: { large: string }; photographer: string; url: string }[] }>(
    `https://api.pexels.com/v1/search?per_page=1&query=${encodeURIComponent(q)}`,
    { headers: { Authorization: env('PEXELS_API_KEY') ?? '' }, revalidate: 86400 })
  const p = r.photos[0]
  return p && { url: p.src.large, credit: `${p.photographer} · Pexels`, creditUrl: p.url }
}

/** Complète les photos manquantes. Sans clé ou sans résultat, l'interface montre un visuel de secours. */
export async function withImages<T extends Recipe>(list: T[]): Promise<T[]> {
  const sources = [env('UNSPLASH_ACCESS_KEY') && unsplash, env('PEXELS_API_KEY') && pexels].filter((s) => typeof s === 'function')
  if (!sources.length) return list
  return Promise.all(list.map(async (r) => {
    if (r.image) return r
    for (const s of sources) {
      const image = await s(`${r.title} food`).catch(() => undefined)
      if (image) return { ...r, image }
    }
    return r
  }))
}
