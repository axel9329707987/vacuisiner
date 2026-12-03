/** Vrai sur le site public, qui n'a pas de serveur. */
export const STATIC_SITE = process.env.NEXT_PUBLIC_STATIC_SITE === '1'
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
