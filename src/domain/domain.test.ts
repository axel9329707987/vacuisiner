import { describe, expect, it } from 'vitest'
import { findIngredient, ingredientById, ingredients, products } from '@/data/catalogue'
import { recipeById, recipes } from '@/data/recipes'
import { dedupe } from './dedupe'
import { matchRecipe, scoreAll } from './matching'
import { totals } from './pricing'
import { shoppingList } from './shopping'
import { PROFILES, REGIONS } from './types'
import { parseMeasure } from './units'

const get = (id: string) => recipeById.get(id)!

describe('données', () => {
  it('ont le volume et la couverture promis', () => {
    expect(recipes.length).toBeGreaterThanOrEqual(60)
    expect(recipes.filter((r) => r.curated).length).toBeGreaterThanOrEqual(15)
    expect(new Set(recipes.map((r) => r.region))).toEqual(new Set(REGIONS))
    expect(ingredients.length).toBeGreaterThanOrEqual(150)
    expect(products.length).toBeGreaterThanOrEqual(330)
  })
  it('ont des identifiants uniques et des étapes', () => {
    expect(new Set(recipes.map((r) => r.id)).size).toBe(recipes.length)
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
    expect(new Set(ingredients.map((p) => p.id)).size).toBe(ingredients.length)
    for (const r of recipes) expect(r.steps.length, r.id).toBeGreaterThanOrEqual(3)
  })
  it('les profils rédigés portent sur un ingrédient de la recette, dans l’unité du produit', () => {
    for (const r of recipes.filter((x) => x.curated)) for (const p of PROFILES)
      expect(r.ingredients.some((i) => i.variants?.[p]), `${r.id} ${p}`).toBe(p !== 'superieure')
  })
})

describe('reconnaissance', () => {
  it.each([
    ['tomates', 'tomate'], ['Tomatoes', 'tomate'], ['Cherry Tomatoes', 'tomate-cerise'], ['gousses d’ail', 'ail'],
    ['Egg Yolks', 'oeuf'], ['œufs', 'oeuf'], ['Coconut Milk', 'lait-coco'], ['pommes de terre', 'pomme-de-terre'],
    ['Potatoes', 'pomme-de-terre'], ['Chicken Breast', 'blanc-poulet'], ['black pepper', 'poivre'], ['riz', 'riz'],
    ['Soy Sauce', 'sauce-soja'], ['pâtes', 'pates'], ['fromage', 'gruyere'], ['poisson', 'cabillaud'],
  ])('%s → %s', (text, id) => expect(findIngredient(text)?.id).toBe(id))
  it('ne devine pas', () => expect(findIngredient('xyz inconnu')).toBeUndefined())
})

describe('score', () => {
  const owned = new Set(['spaghetti', 'oeuf', 'guanciale', 'pecorino'])
  it('ignore les basiques si on les suppose présents', () =>
    expect(matchRecipe(get('carbonara'), owned, ingredientById, { assumePantry: true })).toMatchObject({ total: 4, ratio: 1, missing: [] }))
  it('les compte sinon', () =>
    expect(matchRecipe(get('carbonara'), owned, ingredientById, { assumePantry: false }).missing).toEqual(['Poivre', 'Sel']))
  it('classe la recette complète en tête et retire celles sans rien', () => {
    const list = scoreAll(recipes, owned, ingredientById, { assumePantry: true })
    expect(list[0]!.id).toBe('carbonara')
    expect(list.every((r) => r.match.owned.length > 0)).toBe(true)
  })
})

describe('profils', () => {
  it('chaque changement Économique ou Diététique est justifié', () => {
    for (const r of recipes) for (const p of ['economique', 'dietetique'] as const)
      for (const l of shoppingList(r, p, r.servings)) {
        const original = r.ingredients.find((i) => i.ingredientId === l.ingredientId)!
        const replaced = l.product && l.product.ingredientId !== l.ingredientId
        const scaled = l.unit === original.unit && Math.abs(l.quantity! - original.quantity!) > 1e-6
        if (replaced || scaled || l.product?.substitution) expect(l.note, `${r.id} ${p} ${l.label}`).toBeTruthy()
      }
  })
  it('un essentiel n’est remplacé que par une variante rédigée', () => {
    for (const r of recipes) for (const p of PROFILES) shoppingList(r, p, 4).forEach((l, i) => {
      const ri = r.ingredients[i]!
      if (ri.role === 'essentiel' && !ri.variants?.[p]) {
        expect(l.product?.ingredientId, `${r.id} ${l.label}`).toBe(ri.ingredientId)
        expect(l.product?.substitution).toBe(false)
      }
    })
  })
  it('jamais de crème dans la carbonara', () => {
    for (const p of PROFILES) expect(shoppingList(get('carbonara'), p, 4).some((l) => l.product?.ingredientId === 'creme')).toBe(false)
  })
})

describe('prix', () => {
  it('tous les plats locaux sont chiffrés, à un prix plausible', () => {
    for (const r of recipes) for (const p of PROFILES) {
      const lines = shoppingList(r, p, r.servings)
      expect(lines.filter((l) => l.used === undefined).map((l) => `${r.id} ${l.label}`)).toEqual([])
      const t = totals(lines, r.servings)
      expect(t.perServing, `${r.id} ${p}`).toBeGreaterThan(0.2)
      expect(t.perServing, `${r.id} ${p}`).toBeLessThan(20)
      expect(t.checkout, `${r.id} ${p}`).toBeGreaterThanOrEqual(t.used - 1e-6)
    }
  })
  it('Économique coûte moins que Qualité supérieure', () => {
    for (const r of recipes)
      expect(totals(shoppingList(r, 'economique', 4), 4).used, r.id).toBeLessThan(totals(shoppingList(r, 'superieure', 4), 4).used)
  })
  it('un ingrédient inconnu est compté comme inconnu, pas 0 €', () => {
    const t = totals(shoppingList({ ...get('carbonara'), ingredients: [{ label: 'Truc', role: 'important' }] }, 'economique', 4), 4)
    expect(t).toMatchObject({ used: 0, unknown: 1 })
  })
  it('le coût par portion ne dépend pas du nombre de portions', () => {
    const a = totals(shoppingList(get('carbonara'), 'economique', 2), 2).perServing
    expect(a).toBeCloseTo(totals(shoppingList(get('carbonara'), 'economique', 8), 8).perServing)
  })
  it('ce qu’on a déjà ne passe pas en caisse', () => {
    const lines = shoppingList(get('carbonara'), 'economique', 4)
    expect(totals(lines, 4, new Set([lines[0]!.key])).checkout).toBeCloseTo(totals(lines, 4).checkout - lines[0]!.checkout!)
  })
})

it.each([
  ['200g', 200, 'g'], ['1 1/2 cups', 360, 'ml'], ['2 tbsp', 30, 'ml'], ['½ tsp', 2.5, 'ml'], ['3', 3, 'piece'], ['2 large', 2, 'piece'], ['1kg', 1000, 'g'], ['2 lb', 908, 'g'],
])('mesure %s', (t, quantity, unit) => expect(parseMeasure(t)).toEqual({ quantity, unit }))
it.each(['to taste', 'garnish', '1 tin', ''])('mesure floue « %s »', (t) => expect(parseMeasure(t)).toBeUndefined())

it('dédoublonne par alias', () =>
  expect(dedupe([{ id: 'a', title: 'Bœuf bourguignon', aliases: ['beef bourguignon'] }, { id: 'b', title: 'Beef Bourguignon' }]).map((r) => r.id)).toEqual(['a']))
