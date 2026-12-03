import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
const { fromMeal, searchMeals, themealdb } = await import('./recipes/themealdb')
const { searchByIngredients, searchByTitle, getRecipe } = await import('./recipes')
const { summarize } = await import('./prices/open-prices')

afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs() })

const meal = { idMeal: '1', strMeal: 'kabse', strCountry: 'Saudi Arabia', strIngredient1: 'Rice', strMeasure1: '200g', strIngredient2: 'Mystery', strMeasure2: 'to taste', strInstructions: 'STEP 1\r\nCook rice.\r\n2. Serve.' }

describe('TheMealDB', () => {
  it('traduit pays, ingrédients et étapes', () => {
    const r = fromMeal(meal)
    expect(r).toMatchObject({ title: 'Kabse', country: 'Arabie saoudite', region: 'Moyen-Orient', steps: ['Cook rice.', 'Serve.'] })
    expect(r.ingredients[0]).toMatchObject({ ingredientId: 'riz', quantity: 200, unit: 'g' })
    expect(r.ingredients[1]).toMatchObject({ label: 'Mystery', quantity: undefined })
  })
  it('trouve un titre anglais par un mot français', () => {
    const all = ['Chicken Congee', 'Beef Wellington'].map((strMeal, i) => fromMeal({ ...meal, idMeal: String(i), strMeal }))
    expect(searchMeals(all, 'congee de poulet', 5).map((r) => r.title)).toEqual(['Chicken Congee'])
  })
  it('signale une panne totale', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('réseau')))
    const { ingredients } = await import('@/data/catalogue')
    await expect(themealdb.byIngredients(ingredients.slice(0, 2), 5)).rejects.toThrow()
  })
})

describe('agrégation', () => {
  it('répond avec les recettes locales quand le réseau est coupé', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('réseau')))
    const r = await searchByIngredients(['spaghetti', 'oeuf'], { assumePantry: true, ai: false })
    expect(r.recipes[0]!.id).toBe('carbonara')
    expect(r.sources).toContainEqual({ source: 'themealdb', state: 'erreur', count: 0 })
  })
  it.each([['Pâtes carbonara', 'carbonara'], ['boeuf bourguignon', 'boeuf-bourguignon'], ['Pad Thaï', 'pad-thai'], ['yassa', 'poulet-yassa'], ['couscous', 'couscous']])('trouve « %s »', async (q, id) => {
    vi.stubEnv('THEMEALDB_ENABLED', '0')
    expect((await searchByTitle(q, false)).recipes.map((x) => x.id)).toContain(id)
  })
  it('ne sert pas une fiche d’une source désactivée', async () => {
    vi.stubEnv('THEMEALDB_ENABLED', '0')
    expect(await getRecipe('mealdb-1')).toBeUndefined()
    expect(await getRecipe('inconnu')).toBeUndefined()
  })
})

describe('catalogue complet', () => {
  it('se télécharge une seule fois, puis sert le frigo et les fiches', async () => {
    const fetcher = vi.fn(async (u: string) => Response.json({ meals: u.endsWith('f=k') ? [meal] : null }))
    vi.stubGlobal('fetch', fetcher)
    await Promise.all([themealdb.byIngredients([], 1), themealdb.byTitle('kabse', 5)])
    expect((await themealdb.byId('1'))?.title).toBe('Kabse')
    expect(fetcher).toHaveBeenCalledTimes(26)
  })
})

describe('Open Prices', () => {
  const item = (price: number, extra = {}) => ({ price, price_is_discounted: false, date: '2026-11-01', product: { product_quantity: 500, product_quantity_unit: 'g' }, location: { osm_brand: 'Lidl' }, ...extra })
  it('calcule une médiane au kilo, sans promotions', () =>
    expect(summarize('riz', [1, 2, 3, 4, 5].map((p) => item(p)).concat(item(0.1, { price_is_discounted: true })))).toMatchObject({ perKilo: 6, count: 5, stores: ['Lidl'] }))
  it('se tait avec trop peu de relevés', () => expect(summarize('riz', [item(1)])).toBeUndefined())
})
