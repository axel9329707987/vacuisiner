// Construit le site public statique dans « out ».
import { spawnSync } from 'node:child_process'
const next = new URL('../node_modules/next/dist/bin/next', import.meta.url)
const { fileURLToPath } = await import('node:url')
const r = spawnSync(process.execPath, [fileURLToPath(next), 'build'], { stdio: 'inherit', env: { ...process.env, STATIC_SITE: '1' } })
process.exit(r.status ?? 1)
