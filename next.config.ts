import type { NextConfig } from 'next'

/**
 * Deux versions du même code :
 * - normale (PC) : avec serveur, toutes les sources. Fichiers « *.server.ts(x) ».
 * - site public (STATIC_SITE=1) : fichiers statiques pour GitHub Pages, recettes locales seulement. Fichiers « *.static.tsx ».
 */
const isStatic = process.env.STATIC_SITE === '1'
const basePath = isStatic ? '/vacuisiner' : ''

const config: NextConfig = {
  turbopack: { root: __dirname },
  env: { NEXT_PUBLIC_STATIC_SITE: isStatic ? '1' : '', NEXT_PUBLIC_BASE_PATH: basePath },
  pageExtensions: isStatic ? ['static.tsx', 'tsx', 'ts'] : ['server.tsx', 'server.ts', 'tsx', 'ts'],
  ...(isStatic && { output: 'export', basePath, trailingSlash: true }),
}
export default config
