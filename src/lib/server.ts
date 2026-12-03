import 'server-only'

/** Requête JSON avec délai maximal et cache. Lève une erreur si la réponse n'est pas correcte. */
export async function getJson<T>(url: string, opts: { headers?: Record<string, string>; revalidate?: number; timeout?: number } = {}): Promise<T> {
  const res = await fetch(url, {
    headers: opts.headers,
    signal: AbortSignal.timeout(opts.timeout ?? 6000),
    next: { revalidate: opts.revalidate ?? 3600 },
  })
  if (!res.ok) throw new Error(`${new URL(url).host} a répondu ${res.status}`)
  return (await res.json()) as T
}

export const env = (name: string) => process.env[name]?.trim() || undefined
export const isOn = (name: string) => (env(name) ?? '1') !== '0'
