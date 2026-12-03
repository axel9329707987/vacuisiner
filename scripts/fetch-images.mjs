// Associe à chaque recette locale une photo libre de Wikipédia / Wikimedia Commons, avec son crédit.
// Usage : node scripts/fetch-images.mjs  (écrit src/data/images.json)
import { writeFileSync } from 'node:fs'

const PAGES = {
  carbonara: 'Carbonara', 'boeuf-bourguignon': 'Beef bourguignon', lasagnes: 'Lasagna', risotto: 'Risotto', ratatouille: 'Ratatouille',
  tartiflette: 'Tartiflette', 'quiche-lorraine': 'Quiche', blanquette: 'Blanquette de veau', moussaka: 'Moussaka', 'coq-au-vin': 'Coq au vin',
  'soupe-oignon': 'French onion soup', 'moules-marinieres': 'Moules-frites', paella: 'Paella', 'tortilla-espagnole': 'Spanish omelette',
  gaspacho: 'Gazpacho', 'pizza-margherita': 'Pizza Margherita', goulash: 'Goulash', 'fish-and-chips': 'Fish and chips', 'shepherds-pie': "Shepherd's pie",
  choucroute: 'Choucroute garnie', cassoulet: 'Cassoulet', 'salade-grecque': 'Greek salad', crepes: 'Crêpe', 'pad-thai': 'Pad thai',
  'butter-chicken': 'Butter chicken', ramen: 'Ramen', gyoza: 'Jiaozi', 'sushi-saumon': 'Sushi', 'poulet-curry-vert': 'Green curry', 'bo-bun': 'Bún thịt nướng',
  pho: 'Pho', bibimbap: 'Bibimbap', 'kimchi-jjigae': 'Kimchi-jjigae', 'mapo-tofu': 'Mapo tofu', 'riz-cantonais': 'Yangzhou fried rice',
  'poulet-kung-pao': 'Kung Pao chicken', dal: 'Dal bhat', 'palak-paneer': 'Palak paneer', 'nasi-goreng': 'Nasi goreng', adobo: 'Philippine adobo',
  couscous: 'Couscous', 'tajine-agneau': 'Tajine', 'poulet-yassa': 'Yassa (food)', mafe: 'Peanut stew', thieboudienne: 'Thieboudienne',
  jollof: 'Jollof rice', 'doro-wat': 'Wat (food)', bobotie: 'Bobotie', harira: 'Harira', shakshuka: 'Shakshouka', houmous: 'Hummus', falafel: 'Falafel',
  taboule: 'Tabbouleh', 'kebab-kofta': 'Kofta', mjadra: 'Mujaddara', 'ghormeh-sabzi': 'Ghormeh sabzi', chili: 'Chili con carne', tacos: 'Taco',
  guacamole: 'Guacamole', feijoada: 'Feijoada', 'lomo-saltado': 'Lomo saltado', ceviche: 'Ceviche', jambalaya: 'Jambalaya', burger: 'Cheeseburger',
  'mac-and-cheese': 'Macaroni and cheese', 'poulet-jerk': 'Jerk (cooking)', poke: 'Poke (dish)',
}
// Photos choisies à la main quand celle de Wikipédia ne convient pas (nom de fichier Commons).
const OVERRIDES = { dal: 'Tadka Dal.jpg' }

const wait = (ms) => new Promise((r) => setTimeout(r, ms))
const api = async (host, params) => {
  await wait(3000)
  const res = await fetch(`https://${host}/w/api.php?` + new URLSearchParams({ format: 'json', formatversion: '2', ...params }), {
    headers: { 'User-Agent': 'recipe-demo-image-script/1.0' },
  })
  if (!res.ok) throw new Error(`${host} ${res.status} : réessayer plus tard`)
  return res.json()
}
const chunks = (a, n) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))
const strip = (h = '') => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().slice(0, 60)

const fileByPage = {}
for (const group of chunks(Object.values(PAGES), 40)) {
  const q = await api('en.wikipedia.org', { action: 'query', titles: group.join('|'), redirects: '1', prop: 'pageimages', piprop: 'name', pilicense: 'free', pilimit: '50' })
  const images = Object.fromEntries(q.query.pages.map((p) => [p.title, p.pageimage]))
  const go = Object.fromEntries([...(q.query.normalized ?? []), ...(q.query.redirects ?? [])].map((x) => [x.from, x.to]))
  for (let t of group) {
    const start = t
    for (let n = 0; go[t] && n < 4; n++) t = go[t]
    fileByPage[start] = images[t]
  }
}
const fileById = Object.fromEntries(Object.entries(PAGES).map(([id, p]) => [id, (OVERRIDES[id] ?? fileByPage[p])?.replace(/_/g, ' ')]))

const infoByFile = {}
for (const group of chunks([...new Set(Object.values(fileById).filter(Boolean))], 30)) {
  const q = await api('commons.wikimedia.org', { action: 'query', titles: group.map((f) => `File:${f}`).join('|'), prop: 'imageinfo', iiprop: 'url|extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName', iiurlwidth: '960' })
  for (const p of q.query.pages) infoByFile[p.title.slice(5)] = p.imageinfo?.[0]
}

const out = {}
for (const [id, file] of Object.entries(fileById)) {
  const info = infoByFile[file]
  if (!info) { console.log('sans image :', id, file); continue }
  const m = info.extmetadata ?? {}
  out[id] = {
    url: (info.thumburl ?? info.url).split('?')[0],
    credit: `${strip(m.Artist?.value) || 'Wikimedia Commons'} · ${m.LicenseShortName?.value ?? 'licence libre'}`,
    creditUrl: info.descriptionurl.split('?')[0],
  }
}
writeFileSync('src/data/images.json', JSON.stringify(out, null, 1) + '\n')
console.log(Object.keys(out).length, '/', Object.keys(PAGES).length)
