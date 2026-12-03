import type { Profile, Recipe, RecipeIngredient, Region, Unit, Variant } from '@/domain/types'
import { ingredientById } from './catalogue'
import images from './images.json'

type Tier = 'E' | 'S' | 'G' | 'D'
type Curation = Partial<Record<Tier, Record<string, [productId: string, factor: number, note: string]>>>
const TIER: Record<Tier, Profile> = { E: 'economique', S: 'superieure', G: 'gourmand', D: 'dietetique' }

/** « pecorino 100g! » : quantité + rôle (! essentiel, ~ secondaire, rien = important). */
function parseIngredient(raw: string, curation?: Curation): RecipeIngredient {
  const m = raw.match(/^([a-z-]+) ([\d.]+)(g|ml)?([!~]?)$/)
  const ing = m && ingredientById.get(m[1]!)
  if (!m || !ing) throw new Error(`Ingrédient de recette invalide : ${raw}`)
  const variants: Partial<Record<Profile, Variant>> = {}
  for (const tier of Object.keys(curation ?? {}) as Tier[]) {
    const v = curation?.[tier]?.[ing.id]
    if (v) variants[TIER[tier]] = { productId: v[0], factor: v[1], note: v[2] }
  }
  return {
    ingredientId: ing.id,
    label: ing.name,
    quantity: Number(m[2]),
    unit: (m[3] as Unit | undefined) ?? 'piece',
    role: m[4] === '!' ? 'essentiel' : m[4] === '~' ? 'secondaire' : 'important',
    variants,
  }
}

function r(
  id: string, title: string, country: string, region: Region, minutes: number, difficulty: 1 | 2 | 3,
  ingredients: string, steps: string, aliases = '', curation?: Curation, servings = 4,
): Recipe {
  const image = (images as Record<string, Recipe['image']>)[id]
  return {
    id, title, country, region, minutes, difficulty, servings, image, source: 'local', language: 'fr',
    aliases: aliases.split(',').filter(Boolean),
    ingredients: ingredients.split(', ').map((x) => parseIngredient(x, curation)),
    steps: steps.split('\n').map((s) => s.trim()).filter(Boolean),
    curated: !!curation,
  }
}

export const recipes: Recipe[] = [
  // ───────── Europe ─────────
  r('carbonara', 'Spaghetti alla carbonara', 'Italie', 'Europe', 25, 2,
    'spaghetti 400g!, guanciale 150g!, pecorino 100g!, oeuf 4!, poivre 3g, sel 10g~',
    `Coupe le guanciale en bâtonnets et fais-le dorer à feu doux, sans matière grasse. Garde le gras rendu.
    Fouette 3 jaunes et 1 œuf entier avec le pecorino râpé et beaucoup de poivre.
    Cuis les spaghetti al dente dans une eau peu salée. Réserve une louche d'eau de cuisson.
    Mélange les pâtes au guanciale hors du feu, puis ajoute la crème d'œuf et un peu d'eau de cuisson.
    Remue vite jusqu'à obtenir une sauce nappante. Sers aussitôt. Jamais de crème.`,
    'pates carbonara,pates a la carbonara,carbonara', {
      E: { guanciale: ['lardons.E', 1, 'Le guanciale est cher et rare. La poitrine fumée garde le porc doré et son gras ; elle ajoute une note fumée, donc sale moins.'] },
      G: { guanciale: ['guanciale.S', 1.3, 'Un peu plus de guanciale, taillé épais.'], pecorino: ['pecorino.S', 1.2, 'Pecorino affiné, à râper au dernier moment.'] },
      D: { guanciale: ['guanciale.S', 0.6, 'On garde le vrai guanciale mais en moindre quantité : son gras suffit à parfumer. Pas de crème, comme dans la recette d’origine.'] },
    }),
  r('boeuf-bourguignon', 'Bœuf bourguignon', 'France', 'Europe', 210, 2,
    'boeuf-mijoter 1000g!, vin-rouge 750ml!, lardons 150g, carotte 3, oignon 2, champignon 250g, ail 2~, farine 30g~, beurre 30g~, thym 2g~, laurier 1g~, sel 5g~, poivre 2g~',
    `Coupe le bœuf en gros cubes et fais-les dorer dans le beurre, en plusieurs fois.
    Fais revenir lardons, oignons et carottes. Remets la viande et saupoudre de farine.
    Verse le vin, ajoute ail, thym et laurier. Porte à frémissement.
    Couvre et laisse mijoter 2 h 30 à feu très doux.
    Poêle les champignons, ajoute-les et poursuis 30 minutes. Encore meilleur le lendemain.`,
    'bourguignon,boeuf bourgignon,beef bourguignon', {
      E: { 'boeuf-mijoter': ['boeuf-mijoter.E', 1, 'Collier et gîte sont parfaits ici : bon marché et fondants après trois heures.'], 'vin-rouge': ['vin-rouge.E', 1, 'Un côtes-du-rhône simple mijote très bien ; inutile d’y mettre un grand cru.'] },
      G: { 'boeuf-mijoter': ['boeuf-mijoter.G', 1, 'La joue apporte une sauce gélatineuse et brillante.'], lardons: ['lardons.S', 1.3, 'Poitrine artisanale en lardons épais.'] },
      D: { 'boeuf-mijoter': ['boeuf-mijoter.D', 0.85, 'Macreuse dégraissée, en portion un peu réduite : la sauce reste au vin, avec moins de gras.'], lardons: ['lardons.D', 0.5, 'Un peu de bacon maigre suffit pour le goût fumé.'], carotte: ['carotte.E', 1.5, 'Davantage de carottes pour compenser la viande retirée.'] },
    }, 6),
  r('lasagnes', 'Lasagnes à la bolognaise', 'Italie', 'Europe', 110, 2,
    'lasagne 250g!, boeuf-hache 500g!, tomate-conserve 800g!, parmesan 100g, lait 600ml, beurre 50g~, farine 50g~, oignon 1, carotte 1, celeri 1~, vin-rouge 100ml~, huile-olive 20ml~, sel 5g~',
    `Fais fondre oignon, carotte et céleri hachés dans l'huile. Ajoute la viande et fais-la dorer.
    Verse le vin, laisse évaporer, puis ajoute les tomates. Mijote 45 minutes.
    Prépare une béchamel avec beurre, farine et lait.
    Alterne sauce, pâtes, béchamel et parmesan.
    Cuis 35 minutes à 180 °C et laisse reposer 10 minutes.`,
    'lasagne,lasagne bolognaise,lasagnes bolognaise', {
      E: { parmesan: ['parmesan.E', 1, 'Le Grana Padano est un cousin AOP du parmesan, moins cher et très proche à la cuisson.'] },
      G: { parmesan: ['parmesan.G', 1.4, 'Un 36 mois, pour une croûte plus intense.'] },
      D: { 'boeuf-hache': ['boeuf-hache.D', 1, 'Haché à 5 % : la sauce reste un vrai ragù, sans excès de gras.'], beurre: ['beurre.E', 0.6, 'Béchamel un peu plus fluide, avec moins de beurre.'] },
    }, 6),
  r('risotto', 'Risotto aux champignons', 'Italie', 'Europe', 40, 2,
    'riz-rond 320g!, champignon 300g!, parmesan 80g, bouillon 20g, vin-blanc 100ml, oignon 1, beurre 50g, huile-olive 15ml~',
    `Poêle les champignons et réserve-les. Garde un bouillon frémissant d'un litre.
    Fais fondre l'oignon dans l'huile, ajoute le riz et remue 2 minutes.
    Verse le vin, puis le bouillon louche par louche, 17 minutes environ.
    Hors du feu, incorpore beurre, parmesan et champignons. Sers coulant.`,
    'risotto champignons,risotto ai funghi', {
      E: { parmesan: ['parmesan.E', 1, 'Le Grana Padano lie le risotto de la même façon, pour moins cher.'] },
      G: { champignon: ['champignon.G', 1.2, 'Pleurotes et champignons bruns, plus parfumés.'], beurre: ['beurre.S', 1.2, 'Beurre AOP pour une texture plus onctueuse.'] },
      D: { beurre: ['beurre.E', 0.4, 'C’est l’amidon du riz qui fait le crémeux : une noix de beurre suffit.'], champignon: ['champignon.E', 1.3, 'Plus de champignons, pour une assiette plus légère.'] },
    }),
  r('ratatouille', 'Ratatouille', 'France', 'Europe', 75, 1,
    'aubergine 2!, courgette 2!, poivron 2!, tomate 5!, oignon 2, ail 3, huile-olive 60ml, thym 2g~, laurier 1g~, sel 5g~',
    `Coupe tous les légumes en dés réguliers.
    Fais dorer séparément aubergines, courgettes et poivrons dans l'huile.
    Fais fondre oignons et ail, ajoute les tomates et les herbes.
    Réunis le tout et mijote 35 minutes à feu doux.`,
    'ratatouille nicoise', {
      E: { tomate: ['tomate-conserve.E', 1, 'Hors saison, les tomates en conserve sont moins chères et plus mûres que les fraîches.'] },
      G: { tomate: ['tomate.G', 1.2, 'Cœur de bœuf charnues, pour une sauce plus dense.'] },
      D: { 'huile-olive': ['huile-olive.E', 0.5, 'L’aubergine boit l’huile : cuite au four, elle en demande deux fois moins.'] },
    }),
  r('tartiflette', 'Tartiflette', 'France', 'Europe', 70, 1,
    'pomme-de-terre 1000g!, reblochon 450g!, lardons 200g!, oignon 2, vin-blanc 100ml, creme 100g~, poivre 2g~',
    `Cuis les pommes de terre à l'eau, pèle-les et coupe-les en rondelles.
    Fais revenir oignons et lardons, déglace au vin blanc.
    Mets pommes de terre et lardons dans un plat, avec la crème.
    Pose le reblochon coupé en deux, croûte vers le haut.
    Gratine 25 minutes à 200 °C.`,
    '', {
      E: { reblochon: ['reblochon.E', 1, 'Le reblochon laitier est AOP lui aussi, et nettement moins cher que le fermier.'] },
      G: { reblochon: ['reblochon.S', 1.2, 'Reblochon fermier bien affiné, en généreuse quantité.'], creme: ['creme.S', 1.5, 'Crème d’Isigny.'] },
      D: { reblochon: ['reblochon.E', 0.6, 'Sans reblochon, plus de tartiflette : on le garde, en moindre quantité et en fines tranches.'], lardons: ['lardons.D', 0.6, 'Bacon maigre, pour garder le fumé.'], creme: ['creme.D', 0.5, 'Le reblochon fondu suffit presque à lier le plat.'] },
    }),
  r('quiche-lorraine', 'Quiche lorraine', 'France', 'Europe', 55, 1,
    'pate-brisee 1!, lardons 200g!, oeuf 3!, creme 200g!, lait 100ml~, poivre 1g~',
    `Fonce un moule avec la pâte et précuis-la 10 minutes à 180 °C.
    Fais dorer les lardons et répartis-les.
    Fouette œufs, crème, lait et poivre, puis verse.
    Cuis 30 minutes à 180 °C. La recette d'origine ne contient pas de fromage.`,
    'quiche', {
      E: { lardons: ['lardons.E', 0.75, 'Les lardons en barquette conviennent : un peu moins suffit, car ils sont plus salés.'] },
      G: { lardons: ['lardons.S', 1.25, 'Poitrine fumée du boucher, en gros lardons.'] },
      D: { creme: ['creme.D', 1, 'Crème à 15 % : l’appareil prend grâce aux œufs.'], lardons: ['lardons.D', 0.75, 'Bacon maigre, même goût fumé.'] },
    }, 6),
  r('blanquette', 'Blanquette de veau', 'France', 'Europe', 120, 2,
    'veau 1000g!, carotte 3, champignon 250g, oignon 1, poireau 1~, creme 200g!, oeuf 2, beurre 40g, farine 40g, citron 1~, laurier 1g~, sel 5g~',
    `Couvre le veau d'eau froide, porte à ébullition et écume.
    Ajoute carottes, poireau, oignon et laurier. Mijote 1 h 30.
    Fais un roux blanc avec beurre et farine, mouille avec le bouillon filtré.
    Cuis les champignons dans un peu de bouillon.
    Lie la sauce hors du feu avec crème et jaunes d'œufs, puis ajoute un filet de citron.`,
    'blanquette de veau a l ancienne', {
      E: { veau: ['blanc-poulet.E', 0.8, 'Blanquette de volaille : une variante familiale classique, avec la même sauce blanche, bien moins chère. Réduire la cuisson à 30 minutes.'] },
      G: { creme: ['creme.S', 1.3, 'Crème d’Isigny, plus épaisse.'] },
      D: { creme: ['creme.D', 1, 'Crème légère, liée aux jaunes d’œufs : la sauce reste veloutée.'], beurre: ['beurre.E', 0.6, 'Un roux plus court suffit.'] },
    }),
  r('moussaka', 'Moussaka', 'Grèce', 'Europe', 100, 3,
    'aubergine 3!, agneau-hache 500g!, tomate-conserve 400g, oignon 1, lait 500ml, beurre 50g, farine 50g, oeuf 1~, parmesan 60g~, cannelle 2g~, origan 2g~, huile-olive 50ml',
    `Coupe les aubergines en tranches, sale-les, puis fais-les dorer.
    Fais revenir oignon et agneau. Ajoute tomates, cannelle et origan, mijote 25 minutes.
    Prépare une béchamel, ajoute l'œuf et la moitié du fromage.
    Alterne aubergines et viande, couvre de béchamel et de fromage.
    Cuis 45 minutes à 180 °C et laisse reposer.`,
    'moussaka grecque', {
      E: { 'agneau-hache': ['boeuf-hache.E', 1, 'Le bœuf est couramment utilisé dans les moussakas familiales ; cannelle et origan gardent le caractère grec.'] },
      G: { parmesan: ['parmesan.G', 1.5, 'Davantage de fromage affiné pour gratiner.'] },
      D: { 'agneau-hache': ['boeuf-hache.D', 1, 'Bœuf à 5 %, moins gras que l’agneau : variante courante en Grèce.'], 'huile-olive': ['huile-olive.E', 0.5, 'Aubergines cuites au four au lieu d’être frites.'] },
    }, 6),
  r('coq-au-vin', 'Coq au vin', 'France', 'Europe', 130, 2,
    'poulet 1200g!, vin-rouge 750ml!, lardons 150g, champignon 250g, oignon 2, carotte 2, ail 2~, farine 30g~, thym 2g~, beurre 30g~',
    `Fais dorer les morceaux de volaille dans le beurre, puis les lardons.
    Ajoute oignons, carottes et ail, saupoudre de farine.
    Verse le vin, ajoute le thym et mijote 1 h 30.
    Ajoute les champignons sautés et laisse réduire 15 minutes.`),
  r('soupe-oignon', 'Soupe à l’oignon gratinée', 'France', 'Europe', 65, 1,
    'oignon 6!, gruyere 150g!, pain 200g!, bouillon 20g, vin-blanc 100ml, beurre 50g, farine 15g~',
    `Émince les oignons et caramélise-les 35 minutes dans le beurre.
    Saupoudre de farine, déglace au vin, ajoute un litre de bouillon.
    Mijote 20 minutes. Verse dans des bols, couvre de pain grillé et de fromage.
    Gratine 5 minutes sous le gril.`, 'soupe a l oignon,french onion soup'),
  r('moules-marinieres', 'Moules marinières', 'France', 'Europe', 30, 1,
    'moule 2000g!, vin-blanc 250ml!, echalote 3, persil 20g, beurre 30g, poivre 1g~',
    `Gratte et rince les moules. Jette celles qui restent ouvertes.
    Fais fondre les échalotes dans le beurre, verse le vin et porte à ébullition.
    Ajoute les moules, couvre et cuis 5 minutes à feu vif en secouant.
    Parsème de persil.`, 'moules frites,moules'),
  r('paella', 'Paella mixte', 'Espagne', 'Europe', 70, 3,
    'riz-rond 400g!, poulet 600g!, crevette 250g, moule 500g, calamar 200g~, poivron 1, tomate 2, petit-pois 100g~, safran 0.4g!, paprika 4g, bouillon 20g, huile-olive 50ml, ail 2~',
    `Fais dorer le poulet dans l'huile, puis le calamar et le poivron.
    Ajoute ail, tomates râpées et paprika.
    Verse un litre de bouillon chaud et le safran, puis répartis le riz sans plus remuer.
    Après 12 minutes, dispose crevettes, moules et petits pois. Cuis encore 8 minutes.
    Couvre et laisse reposer 5 minutes.`),
  r('tortilla-espagnole', 'Tortilla de patatas', 'Espagne', 'Europe', 45, 2,
    'pomme-de-terre 700g!, oeuf 6!, oignon 1, huile-olive 150ml, sel 5g~',
    `Coupe pommes de terre et oignon en fines lamelles.
    Confis-les 20 minutes dans l'huile à feu doux, puis égoutte.
    Mélange aux œufs battus salés et laisse reposer 10 minutes.
    Cuis en omelette épaisse, retourne avec une assiette et finis la cuisson.`, 'omelette espagnole,tortilla,spanish tortilla'),
  r('gaspacho', 'Gaspacho andalou', 'Espagne', 'Europe', 20, 1,
    'tomate 8!, concombre 1!, poivron 1, ail 1, pain 60g, huile-olive 60ml, vinaigre 20ml, sel 4g~',
    `Coupe les légumes en morceaux et trempe le pain dans un peu d'eau.
    Mixe le tout avec ail, vinaigre et sel.
    Ajoute l'huile en filet pour lier.
    Laisse 2 heures au frais.`, 'gazpacho'),
  r('pizza-margherita', 'Pizza margherita', 'Italie', 'Europe', 30, 1,
    'pate-pizza 2!, tomate-conserve 200g!, mozzarella 2!, basilic 10g, huile-olive 15ml~, sel 3g~',
    `Préchauffe le four au maximum avec sa plaque.
    Étale la pâte, couvre de tomates salées.
    Ajoute la mozzarella bien égouttée.
    Cuis 8 à 10 minutes. Termine avec basilic et huile.`, 'pizza', undefined, 2),
  r('goulash', 'Goulash hongrois', 'Hongrie', 'Europe', 150, 2,
    'boeuf-mijoter 800g!, oignon 4!, paprika 20g!, pomme-de-terre 500g, poivron 2, tomate 2, ail 2~, cumin 3g~, huile-tournesol 30ml~',
    `Fais fondre longuement les oignons. Hors du feu, ajoute le paprika.
    Ajoute la viande, l'ail et le cumin, remue, puis couvre d'eau.
    Mijote 1 h 45. Ajoute poivrons, tomates et pommes de terre.
    Poursuis 30 minutes.`, 'goulasch,gulyas'),
  r('fish-and-chips', 'Fish and chips', 'Royaume-Uni', 'Europe', 50, 2,
    'cabillaud 600g!, pomme-de-terre 1000g!, farine 200g, levure 8g~, petit-pois 200g, citron 1~, huile-tournesol 500ml, sel 5g~',
    `Coupe les pommes de terre en frites, précuis-les à 150 °C.
    Mélange farine, levure et eau très froide en pâte lisse.
    Enrobe le poisson et frit-le 6 minutes à 180 °C.
    Redore les frites, sers avec petits pois et citron.`, 'fish & chips'),
  r('shepherds-pie', 'Shepherd’s pie', 'Royaume-Uni', 'Europe', 75, 1,
    'agneau-hache 500g!, pomme-de-terre 800g!, carotte 2, oignon 1, petit-pois 100g~, bouillon 10g, concentre-tomate 20g~, beurre 50g, lait 100ml',
    `Fais revenir oignon, carottes et agneau. Ajoute concentré et 300 ml de bouillon.
    Mijote 25 minutes, ajoute les petits pois.
    Écrase les pommes de terre avec beurre et lait.
    Couvre la viande de purée et gratine 25 minutes à 200 °C.`, 'hachis parmentier anglais'),
  r('choucroute', 'Choucroute garnie', 'France', 'Europe', 120, 2,
    'chou-fermente 1000g!, saucisse 4!, lardons 300g!, pomme-de-terre 800g, oignon 1, vin-blanc 250ml, laurier 1g~',
    `Rince la choucroute. Fais fondre l'oignon, ajoute le chou et le vin.
    Ajoute lardons et laurier, couvre et cuis 1 h 15 à feu doux.
    Poche les saucisses et cuis les pommes de terre à la vapeur.
    Dresse le tout sur le chou.`, 'choucroute alsacienne'),
  r('cassoulet', 'Cassoulet', 'France', 'Europe', 180, 3,
    'haricot-blanc 500g!, canard 4!, saucisse 4!, porc-epaule 300g, lardons 100g, tomate-conserve 200g, oignon 1, ail 4, thym 2g~',
    `Trempe les haricots une nuit, puis cuis-les 1 heure.
    Fais dorer porc, saucisses et lardons dans la graisse du canard.
    Ajoute oignon, ail, tomates et thym, puis les haricots.
    Dispose le canard et enfourne 1 h 30 à 150 °C, en cassant la croûte plusieurs fois.`, 'cassoulet toulousain'),
  r('salade-grecque', 'Salade grecque', 'Grèce', 'Europe', 15, 1,
    'tomate 4!, concombre 1!, feta 200g!, oignon-rouge 1, olive 80g, poivron 1~, origan 2g, huile-olive 50ml',
    `Coupe tomates, concombre et poivron en gros morceaux.
    Ajoute l'oignon en lamelles et les olives.
    Pose la feta en bloc, parsème d'origan et arrose d'huile.`, 'horiatiki,greek salad'),
  r('crepes', 'Crêpes', 'France', 'Europe', 35, 1,
    'farine 250g!, lait 500ml!, oeuf 3!, beurre 40g, sucre 30g~, vanille 5ml~',
    `Creuse un puits dans la farine, ajoute œufs et sucre.
    Verse le lait peu à peu en fouettant, puis le beurre fondu et la vanille.
    Laisse reposer 30 minutes.
    Cuis les crêpes dans une poêle chaude légèrement beurrée.`, 'crepe,pancakes'),

  // ───────── Asie ─────────
  r('pad-thai', 'Pad thaï aux crevettes', 'Thaïlande', 'Asie', 30, 2,
    'nouille-riz 250g!, crevette 300g!, tamarin 40g!, nuoc-mam 40ml!, oeuf 2, soja-germe 150g, tofu 100g~, cacahuete 50g, ciboule 4, sucre 30g, citron-vert 1, piment-sec 2g~, huile-tournesol 30ml~',
    `Trempe les nouilles 25 minutes dans l'eau tiède.
    Mélange tamarin, nuoc-mâm et sucre dans une petite casserole.
    Saute crevettes et tofu au wok, réserve. Brouille les œufs.
    Ajoute nouilles et sauce, remue 3 minutes.
    Termine avec crevettes, pousses de soja et ciboule. Sers avec cacahuètes et citron vert.`,
    'pad thai,pad thai crevettes,pad thai poulet', {
      E: { crevette: ['blanc-poulet.E', 1, 'Le pad thaï au poulet est servi partout en Thaïlande. Le tamarin et le nuoc-mâm, eux, ne changent pas.'] },
      G: { crevette: ['crevette.G', 1.2, 'Gambas sauvages, saisies avec leur tête.'], cacahuete: ['cacahuete.S', 1.5, 'Davantage de cacahuètes, grillées minute.'] },
      D: { 'nouille-riz': ['nouille-riz.E', 0.8, 'Un peu moins de nouilles, compensées par les pousses de soja.'], 'soja-germe': ['soja-germe.E', 1.8, 'Plus de légumes croquants pour le volume.'], sucre: ['sucre.E', 0.5, 'Le tamarin reste équilibré avec moitié moins de sucre.'] },
    }),
  r('butter-chicken', 'Butter chicken', 'Inde', 'Asie', 55, 2,
    'blanc-poulet 700g!, yaourt 150g, tomate-conserve 400g!, creme 150g!, beurre 50g!, oignon 1, ail 3, gingembre 20g, garam-masala 8g!, paprika 4g, riz 300g',
    `Marine le poulet avec yaourt, garam masala, ail et gingembre, 30 minutes.
    Fais-le dorer à feu vif et réserve.
    Fais fondre l'oignon dans le beurre, ajoute paprika et tomates, mijote 15 minutes et mixe.
    Ajoute crème et poulet, mijote 10 minutes. Sers avec le riz.`,
    'poulet au beurre,murgh makhani,poulet butter', {
      E: { 'blanc-poulet': ['poulet.E', 1.2, 'Les cuisses sont moins chères et restent plus moelleuses ; on compte un peu plus pour les os.'] },
      G: { creme: ['creme.S', 1.3, 'Crème d’Isigny, pour une sauce plus ronde.'], beurre: ['beurre.S', 1.2, 'Beurre AOP : c’est lui qui donne son nom au plat.'] },
      D: { creme: ['creme.D', 1, 'Crème à 15 % : la tomate mixée donne déjà de l’onctuosité.'], beurre: ['beurre.E', 0.5, 'Le beurre reste présent, ajouté en fin de cuisson pour qu’on le sente.'] },
    }),
  r('ramen', 'Shoyu ramen', 'Japon', 'Asie', 90, 3,
    'nouille-ble 400g!, porc-epaule 400g!, oeuf 4, sauce-soja 100ml!, bouillon 20g, dashi 5g, ciboule 4, gingembre 20g~, ail 2~, sucre 10g~',
    `Braise le porc 1 h avec soja, sucre, ail et gingembre.
    Prépare 1,5 litre de bouillon avec le dashi.
    Cuis les œufs 6 minutes 30 et marine-les dans un peu de jus de porc.
    Cuis les nouilles. Dans chaque bol : jus de porc, bouillon, nouilles, porc, œuf, ciboule.`, 'ramen japonais,shoyu ramen'),
  r('gyoza', 'Gyoza au porc', 'Japon', 'Asie', 60, 3,
    'porc-hache 300g!, chou-chinois 300g!, farine 250g!, ciboule 4, ail 2, gingembre 15g, sauce-soja 40ml, huile-sesame 15ml',
    `Pétris farine et eau bouillante, laisse reposer 30 minutes, puis étale de fins disques.
    Sale le chou haché, presse-le, mélange au porc, ciboule, ail, gingembre, soja et sésame.
    Garnis et plisse les raviolis.
    Dore le dessous, ajoute un fond d'eau, couvre 5 minutes, puis laisse croustiller.`, 'gyozas,raviolis japonais'),
  r('sushi-saumon', 'Maki au saumon et avocat', 'Japon', 'Asie', 60, 3,
    'riz-sushi 300g!, saumon 300g!, avocat 1, concombre 1, vinaigre 40ml, sucre 15g~, sauce-soja 40ml',
    `Lave le riz, cuis-le et assaisonne-le de vinaigre sucré.
    Utilise un saumon prévu pour être mangé cru, ou congelé au préalable.
    Étale le riz sur une feuille de nori, garnis et roule serré.
    Coupe en huit et sers avec la sauce soja.`, 'sushi,maki,makis'),
  r('poulet-curry-vert', 'Curry vert thaï au poulet', 'Thaïlande', 'Asie', 35, 1,
    'blanc-poulet 500g!, lait-coco 400ml!, pate-curry 50g!, aubergine 1, haricot-vert 150g, nuoc-mam 20ml, sucre 10g~, basilic 10g, riz 300g',
    `Fais frire la pâte de curry dans un peu de crème de coco.
    Ajoute le poulet, puis le reste du lait de coco.
    Ajoute aubergine et haricots, mijote 12 minutes.
    Assaisonne de nuoc-mâm et sucre, ajoute le basilic. Sers avec le riz.`, 'curry vert,green curry,thai green curry'),
  r('bo-bun', 'Bò bún', 'Vietnam', 'Asie', 45, 2,
    'boeuf-steak 400g!, nouille-riz 250g!, laitue 1, concombre 1, carotte 2, soja-germe 100g, menthe 15g, cacahuete 40g, nuoc-mam 60ml!, citronnelle 2, citron-vert 1, sucre 20g~, ail 2~',
    `Émince le bœuf et marine-le avec citronnelle, ail et un peu de nuoc-mâm.
    Prépare la sauce : nuoc-mâm, citron vert, sucre, eau.
    Cuis les vermicelles, rince-les. Dispose les crudités dans des bols.
    Saute le bœuf à feu vif, ajoute-le avec cacahuètes, menthe et sauce.`, 'bo bun,bobun,bun bo nam bo'),
  r('pho', 'Phở bò', 'Vietnam', 'Asie', 180, 2,
    'boeuf-mijoter 700g!, boeuf-steak 250g, nouille-riz 350g!, oignon 2, gingembre 50g, anis-etoile 6g!, cannelle 5g, nuoc-mam 40ml, ciboule 4, coriandre 20g, soja-germe 100g~, citron-vert 1~',
    `Grille oignons et gingembre. Mets-les avec le bœuf dans 2,5 litres d'eau.
    Ajoute anis et cannelle, mijote 2 h 30 en écumant.
    Assaisonne de nuoc-mâm. Cuis les nouilles.
    Verse le bouillon bouillant sur nouilles et bœuf cru en lamelles. Ajoute herbes et soja.`, 'pho,soupe pho,pho bo'),
  r('bibimbap', 'Bibimbap', 'Corée du Sud', 'Asie', 50, 2,
    'riz 300g!, boeuf-hache 300g, oeuf 4!, epinard 200g!, carotte 2, champignon 150g, soja-germe 150g, gochujang 60g!, sauce-soja 30ml, huile-sesame 20ml, sesame 10g~, ail 2~',
    `Cuis le riz. Saute chaque légume séparément avec un peu d'huile de sésame.
    Fais revenir le bœuf avec soja et ail.
    Répartis le riz, dispose légumes et viande en quartiers.
    Ajoute un œuf au plat, du gochujang et du sésame. Mélange au moment de manger.`, 'bibim bap'),
  r('kimchi-jjigae', 'Kimchi jjigae', 'Corée du Sud', 'Asie', 40, 1,
    'kimchi 400g!, porc-epaule 250g!, tofu 250g, ciboule 3, gochujang 20g, ail 2~, riz 250g',
    `Fais revenir le porc, puis le kimchi 5 minutes.
    Couvre d'eau, ajoute gochujang et ail, mijote 20 minutes.
    Ajoute le tofu en tranches, 5 minutes.
    Parsème de ciboule et sers avec le riz.`, 'soupe de kimchi'),
  r('mapo-tofu', 'Mapo tofu', 'Chine', 'Asie', 30, 2,
    'tofu 500g!, porc-hache 150g!, ciboule 4, ail 3, gingembre 15g, sauce-soja 30ml, piment-sec 5g!, bouillon 5g~, riz 250g',
    `Poche le tofu en cubes dans une eau salée frémissante.
    Fais dorer le porc, ajoute ail, gingembre et piment.
    Verse soja et 250 ml de bouillon, ajoute le tofu.
    Mijote 6 minutes et parsème de ciboule.`, 'mapo doufu'),
  r('riz-cantonais', 'Riz cantonais', 'Chine', 'Asie', 25, 1,
    'riz 300g!, oeuf 3!, jambon 150g, petit-pois 150g, ciboule 3, sauce-soja 30ml, huile-tournesol 30ml~',
    `Cuis le riz à l'avance et laisse-le refroidir.
    Brouille les œufs au wok et réserve.
    Saute jambon et petits pois, ajoute le riz et grille-le à feu vif.
    Ajoute soja, œufs et ciboule.`, 'riz saute,egg fried rice,riz frit'),
  r('poulet-kung-pao', 'Poulet kung pao', 'Chine', 'Asie', 30, 2,
    'blanc-poulet 500g!, cacahuete 80g!, poivron 1, ciboule 4, piment-sec 4g!, sauce-soja 40ml, vinaigre 15ml, sucre 15g, ail 2, gingembre 10g, riz 250g~',
    `Coupe le poulet en dés, marine-le avec un peu de soja.
    Mélange soja, vinaigre et sucre.
    Saute piment, ail et gingembre, puis le poulet et le poivron.
    Ajoute la sauce, puis les cacahuètes et la ciboule.`, 'kung pao,kung pao chicken'),
  r('dal', 'Dal de lentilles', 'Inde', 'Asie', 40, 1,
    'lentille 300g!, tomate-conserve 200g, oignon 1, ail 3, gingembre 20g, curcuma 4g!, cumin 4g!, garam-masala 4g, lait-coco 200ml~, coriandre 15g~, riz 250g~',
    `Rince les lentilles et cuis-les avec le curcuma jusqu'à ce qu'elles soient tendres.
    Fais revenir oignon, ail, gingembre et cumin.
    Ajoute tomates et garam masala, 8 minutes, puis les lentilles et le coco.
    Mijote 10 minutes et parsème de coriandre.`, 'dahl,dhal,dal de lentilles corail'),
  r('palak-paneer', 'Palak paneer', 'Inde', 'Asie', 40, 2,
    'epinard 600g!, paneer 250g!, oignon 1, tomate 1, ail 3, gingembre 15g, cumin 3g, garam-masala 4g, creme 50g~',
    `Blanchis les épinards et mixe-les.
    Dore le paneer en cubes et réserve.
    Fais revenir cumin, oignon, ail, gingembre, puis la tomate.
    Ajoute épinards et garam masala, mijote 8 minutes, ajoute crème et paneer.`, 'saag paneer'),
  r('nasi-goreng', 'Nasi goreng', 'Indonésie', 'Asie', 30, 1,
    'riz 300g!, oeuf 4!, blanc-poulet 200g, crevette 150g~, echalote 3, ail 2, piment 2, sauce-soja 40ml!, sucre 15g, concombre 1~, ciboule 2~',
    `Utilise un riz cuit et froid.
    Pile échalotes, ail et piment, fais-les revenir.
    Saute poulet et crevettes, ajoute le riz, le soja et le sucre.
    Sers avec un œuf au plat et du concombre.`, 'riz frit indonesien'),
  r('adobo', 'Adobo de poulet', 'Philippines', 'Asie', 55, 1,
    'poulet 1000g!, sauce-soja 100ml!, vinaigre 100ml!, ail 6!, laurier 2g, poivre 3g, sucre 10g~, riz 300g',
    `Mets tous les ingrédients sauf le riz dans une cocotte avec un verre d'eau.
    Mijote 35 minutes à couvert.
    Sors le poulet et fais-le dorer pendant que la sauce réduit.
    Nappe le poulet et sers avec le riz.`, 'adobo philippin,chicken adobo'),

  // ───────── Afrique ─────────
  r('couscous', 'Couscous royal', 'Maroc', 'Afrique', 120, 2,
    'semoule 500g!, agneau 600g!, poulet 600g, merguez 6, carotte 4, courgette 2, navet 3, pois-chiche 250g!, tomate 2, oignon 2, ras-el-hanout 8g!, huile-olive 30ml~',
    `Fais dorer agneau et poulet avec les oignons et le ras el hanout.
    Couvre d'eau, ajoute tomates, carottes et navets, mijote 1 heure.
    Ajoute courgettes et pois chiches, 25 minutes.
    Prépare la semoule à la vapeur en l'égrenant. Grille les merguez et sers à part.`,
    'couscous,couscous marocain', {
      E: { agneau: ['poulet.E', 0.8, 'Le couscous au poulet est un classique. L’épice, les légumes et le bouillon restent les mêmes.'] },
      G: { agneau: ['agneau.G', 1.2, 'Souris d’agneau, confites dans le bouillon.'] },
      D: { agneau: ['agneau.D', 0.8, 'Gigot dégraissé en portion un peu réduite.'], merguez: ['merguez.E', 0.5, 'Une demi-merguez par personne suffit pour l’épice.'], courgette: ['courgette.E', 1.5, 'Plus de légumes dans le bouillon.'] },
    }, 6),
  r('tajine-agneau', 'Tajine d’agneau aux pruneaux', 'Maroc', 'Afrique', 130, 2,
    'agneau 1000g!, pruneau 250g!, oignon 2, amande 60g, miel 30g, cannelle 4g!, gingembre 15g, safran 0.2g~, sesame 10g~, huile-olive 30ml~',
    `Fais dorer l'agneau avec oignons, gingembre, cannelle et safran.
    Couvre d'eau à mi-hauteur et mijote 1 h 30.
    Ajoute pruneaux et miel, 20 minutes.
    Parsème d'amandes et de sésame grillés.`,
    'tajine,tajine d agneau,tajine pruneaux,tagine', {
      E: { agneau: ['boeuf-mijoter.E', 1, 'Le tajine de bœuf aux pruneaux est lui aussi traditionnel au Maroc, et nettement moins cher.'], safran: ['curcuma.E', 5, 'Une pincée de curcuma redonne la couleur. Le parfum du safran, lui, est absent.'] },
      G: { agneau: ['agneau.G', 1, 'Souris d’agneau, très fondantes.'], amande: ['amande.S', 1.5, 'Plus d’amandes, dorées au beurre.'] },
      D: { agneau: ['agneau.D', 0.85, 'Gigot dégraissé, en portion un peu réduite.'], miel: ['miel.E', 0.5, 'Les pruneaux sucrent déjà la sauce.'] },
    }),
  r('poulet-yassa', 'Poulet yassa', 'Sénégal', 'Afrique', 80, 1,
    'poulet 1200g!, oignon 6!, citron 3!, moutarde 40g!, ail 3, piment 1~, olive 60g~, bouillon 10g~, huile-tournesol 40ml~, riz 350g',
    `Marine le poulet avec citron, moutarde, ail et une partie des oignons, 1 heure au moins.
    Grille le poulet pour le colorer.
    Fais compoter les oignons 25 minutes.
    Ajoute poulet, marinade et un peu d'eau, mijote 30 minutes. Sers avec le riz.`,
    'yassa,yassa poulet,poulet yassa senegalais', {
      E: { poulet: ['poulet.E', 1, 'Les cuisses sont le morceau le moins cher et le meilleur pour mijoter.'] },
      G: { poulet: ['poulet.S', 1, 'Poulet fermier, grillé au feu de bois si possible.'], olive: ['olive.S', 1.5, 'Olives de Nyons.'] },
      D: { poulet: ['poulet.D', 0.8, 'Hauts de cuisse sans peau : moins gras, et sans os donc moins lourds à acheter.'], riz: ['riz.D', 0.8, 'Riz semi-complet, un peu moins, car la compotée d’oignons nourrit déjà.'] },
    }),
  r('mafe', 'Mafé', 'Mali', 'Afrique', 100, 1,
    'boeuf-mijoter 800g!, beurre-cacahuete 200g!, concentre-tomate 70g, oignon 2, carotte 3, patate-douce 2, chou 300g~, piment 1~, riz 350g',
    `Fais dorer le bœuf et les oignons, ajoute le concentré de tomate.
    Couvre d'eau et mijote 45 minutes.
    Délaye le beurre de cacahuète dans du bouillon et ajoute-le avec les légumes.
    Mijote 40 minutes, jusqu'à ce que l'huile remonte.`, 'mafe boeuf,sauce arachide'),
  r('thieboudienne', 'Thiéboudienne', 'Sénégal', 'Afrique', 110, 3,
    'cabillaud 800g!, riz 450g!, concentre-tomate 140g!, carotte 3, manioc 300g, chou 400g, aubergine 1, oignon 2, ail 4, persil 30g, piment 1~, huile-tournesol 80ml',
    `Farcis le poisson de persil, ail et piment pilés, puis dore-le.
    Fais revenir oignons et concentré de tomate longuement.
    Ajoute 2 litres d'eau et les légumes, cuis 40 minutes. Poche le poisson à la fin.
    Cuis le riz dans ce bouillon et sers tout ensemble.`, 'thieb,tiep,ceebu jen'),
  r('jollof', 'Riz jollof', 'Nigeria', 'Afrique', 60, 2,
    'riz 400g!, tomate-conserve 400g!, poivron 2!, oignon 2, concentre-tomate 50g, piment 1, bouillon 10g, thym 2g, laurier 1g~, garam-masala 3g~, huile-tournesol 50ml',
    `Mixe tomates, poivrons, piment et un oignon.
    Fais frire l'autre oignon et le concentré, ajoute la sauce et réduis 15 minutes.
    Ajoute épices, bouillon et riz lavé.
    Couvre et cuis 30 minutes à feu doux. Le fond légèrement grillé est recherché.`, 'jollof rice,jollof'),
  r('doro-wat', 'Doro wat', 'Éthiopie', 'Afrique', 120, 2,
    'poulet 1000g!, oignon 6!, oeuf 4, piment-sec 15g!, beurre 60g, ail 4, gingembre 20g, citron 1~, concentre-tomate 30g~',
    `Fais fondre les oignons hachés à sec, puis avec le beurre, 40 minutes.
    Ajoute piment, ail, gingembre et concentré.
    Ajoute le poulet citronné et un verre d'eau, mijote 45 minutes.
    Ajoute les œufs durs, 10 minutes. Sers avec une galette injera.`, 'doro wot'),
  r('bobotie', 'Bobotie', 'Afrique du Sud', 'Afrique', 75, 1,
    'boeuf-hache 600g!, oeuf 2!, lait 250ml!, pain 80g, oignon 2, raisin-sec 50g, garam-masala 8g!, curcuma 3g, amande 30g~, citron 1~, laurier 1g~',
    `Trempe le pain dans le lait, presse-le et garde le lait.
    Fais revenir oignons et épices, ajoute la viande, le pain, les raisins et le citron.
    Tasse dans un plat. Fouette lait et œufs, verse dessus, ajoute laurier et amandes.
    Cuis 35 minutes à 180 °C.`),
  r('harira', 'Harira', 'Maroc', 'Afrique', 80, 1,
    'agneau 300g, lentille 150g!, pois-chiche 250g!, tomate-conserve 400g!, celeri 2, oignon 1, coriandre 20g, persil 20g, farine 30g~, curcuma 3g, gingembre 10g, citron 1~',
    `Fais revenir agneau, oignon, céleri et épices.
    Ajoute tomates, lentilles et 2 litres d'eau, mijote 45 minutes.
    Ajoute pois chiches et herbes, 15 minutes.
    Lie avec la farine délayée. Sers avec du citron.`, 'soupe harira'),

  // ───────── Moyen-Orient ─────────
  r('shakshuka', 'Chakchouka', 'Israël', 'Moyen-Orient', 35, 1,
    'oeuf 6!, tomate-conserve 800g!, poivron 2!, oignon 1, ail 3, cumin 4g, paprika 4g, piment-sec 1g~, feta 80g~, coriandre 10g~, huile-olive 30ml~',
    `Fais fondre oignon et poivrons, ajoute ail et épices.
    Ajoute les tomates et réduis 12 minutes.
    Creuse des puits, casse les œufs, couvre 7 minutes.
    Parsème de feta et de coriandre.`, 'chakchouka,shakshouka,tchoutchouka'),
  r('houmous', 'Houmous', 'Liban', 'Moyen-Orient', 15, 1,
    'pois-chiche 400g!, tahini 80g!, citron 1!, ail 1, cumin 2g~, huile-olive 30ml, paprika 1g~',
    `Égoutte les pois chiches et garde un peu de leur jus.
    Mixe tahini, citron et ail avec un peu d'eau glacée.
    Ajoute pois chiches et cumin, mixe longuement.
    Sers avec huile d'olive et paprika.`, 'hummus'),
  r('falafel', 'Falafels', 'Égypte', 'Moyen-Orient', 45, 2,
    'pois-chiche 400g!, oignon 1, ail 3, persil 30g!, coriandre 20g, cumin 4g!, farine 30g~, sesame 10g~, huile-tournesol 400ml, tahini 60g~',
    `L'idéal : des pois chiches secs trempés 24 h, non cuits. En bocal, sèche-les très bien.
    Mixe avec oignon, ail, herbes et cumin, sans faire une purée. Ajoute la farine.
    Laisse 30 minutes au frais et forme des boulettes.
    Frit 4 minutes à 175 °C. Sers avec une sauce tahini.`, 'falafel'),
  r('taboule', 'Taboulé libanais', 'Liban', 'Moyen-Orient', 25, 1,
    'persil 200g!, boulgour 60g!, tomate 3!, menthe 20g, ciboule 3, citron 2, huile-olive 60ml',
    `Cisèle très finement persil et menthe au couteau.
    Coupe les tomates en petits dés, ajoute le boulgour fin : il gonfle dans leur jus.
    Ajoute ciboule, citron et huile.
    C'est une salade d'herbes : le persil domine.`, 'tabouleh,taboule'),
  r('kebab-kofta', 'Kofta d’agneau', 'Turquie', 'Moyen-Orient', 35, 1,
    'agneau-hache 500g!, oignon 1, ail 2, persil 20g, cumin 4g!, paprika 3g, piment-sec 1g~, yaourt 150g, menthe 10g~',
    `Mélange agneau, oignon râpé pressé, ail, persil et épices.
    Façonne autour de brochettes et laisse 20 minutes au frais.
    Grille 8 minutes en tournant.
    Sers avec un yaourt à la menthe.`, 'kofta,kefta,kebab'),
  r('mjadra', 'Moujadara', 'Syrie', 'Moyen-Orient', 60, 1,
    'lentille 250g!, riz 200g!, oignon 4!, cumin 4g, huile-olive 60ml, yaourt 125g~',
    `Caramélise longuement les oignons dans l'huile.
    Cuis les lentilles 15 minutes.
    Ajoute riz, cumin et une partie des oignons, couvre d'eau et cuis 20 minutes.
    Sers avec le reste d'oignons croustillants et du yaourt.`, 'mujaddara,mjaddara'),
  r('ghormeh-sabzi', 'Ghormeh sabzi', 'Iran', 'Moyen-Orient', 170, 2,
    'agneau 700g!, persil 150g!, coriandre 80g!, epinard 200g, poireau 1, haricot-rouge 400g!, citron-vert 3, curcuma 5g, oignon 1, riz 350g',
    `Fais dorer l'agneau avec oignon et curcuma, couvre d'eau et mijote 1 heure.
    Hache les herbes et fais-les frire longuement jusqu'à les foncer.
    Ajoute herbes et citron vert à la viande, mijote 1 heure.
    Ajoute les haricots, 15 minutes. Sers avec du riz.`),

  // ───────── Amériques ─────────
  r('chili', 'Chili con carne', 'États-Unis', 'Amériques', 80, 1,
    'boeuf-hache 600g!, haricot-rouge 500g!, tomate-conserve 400g!, oignon 2, poivron 1, ail 3, cumin 6g!, piment-sec 5g!, paprika 4g, chocolat 15g~, riz 300g~',
    `Fais dorer la viande à feu vif, puis ajoute oignons, poivron et ail.
    Ajoute les épices, puis les tomates et un verre d'eau.
    Mijote 45 minutes, ajoute haricots et chocolat.
    Poursuis 15 minutes et sers avec du riz.`,
    'chili con carne,chili', {
      E: { 'boeuf-hache': ['boeuf-hache.E', 0.75, 'Un peu moins de viande : les haricots, très bon marché, complètent le plat.'], 'haricot-rouge': ['haricot-rouge.E', 1.4, 'Plus de haricots, pour la même satiété à petit prix.'] },
      G: { 'boeuf-hache': ['boeuf-hache.S', 1.2, 'Haché charolais grossier, façon bouchère.'], chocolat: ['chocolat.S', 1.5, 'Chocolat de couverture, pour une sauce plus profonde.'] },
      D: { 'boeuf-hache': ['boeuf-hache.D', 0.85, 'Bœuf à 5 %, en portion un peu réduite.'], 'haricot-rouge': ['haricot-rouge.E', 1.25, 'Plus de haricots, riches en fibres et en protéines.'] },
    }, 6),
  r('tacos', 'Tacos al pastor', 'Mexique', 'Amériques', 50, 2,
    'porc-epaule 600g!, tortilla 8!, ananas 200g!, oignon-rouge 1, coriandre 20g, citron-vert 2, piment-sec 5g, cumin 3g, origan 2g~, ail 3, vinaigre 20ml~',
    `Mixe piment, cumin, origan, ail et vinaigre, marine le porc émincé 30 minutes.
    Saisis le porc à feu vif, puis l'ananas.
    Chauffe les tortillas.
    Garnis de porc, ananas, oignon et coriandre, presse le citron vert.`, 'taco,tacos mexicains'),
  r('guacamole', 'Guacamole', 'Mexique', 'Amériques', 10, 1,
    'avocat 3!, citron-vert 1!, oignon-rouge 0.5, coriandre 15g, tomate 1~, piment 1~, sel 3g~',
    `Écrase les avocats à la fourchette en gardant des morceaux.
    Ajoute citron vert, oignon, coriandre, tomate et piment hachés.
    Sale et sers aussitôt.`),
  r('feijoada', 'Feijoada', 'Brésil', 'Amériques', 150, 2,
    'haricot-noir 800g!, porc-epaule 400g!, saucisse 3!, lardons 200g, oignon 2, ail 4, laurier 2g, riz 350g, chou 200g~',
    `Fais dorer lardons, porc et saucisses.
    Ajoute oignons, ail et laurier, couvre d'eau et mijote 1 h 30.
    Ajoute les haricots et écrase-en une louche pour lier, 30 minutes.
    Sers avec riz et chou sauté.`),
  r('lomo-saltado', 'Lomo saltado', 'Pérou', 'Amériques', 35, 2,
    'boeuf-steak 500g!, pomme-de-terre 600g!, oignon-rouge 2!, tomate 3!, sauce-soja 40ml!, vinaigre 20ml, coriandre 15g, piment 1~, ail 2~, riz 250g',
    `Fais des frites et réserve-les.
    Saisis le bœuf en lanières au wok, très chaud.
    Ajoute oignon, tomates, ail et piment, 2 minutes, puis soja et vinaigre.
    Mélange aux frites, parsème de coriandre, sers avec le riz.`),
  r('ceviche', 'Ceviche', 'Pérou', 'Amériques', 25, 1,
    'cabillaud 500g!, citron-vert 6!, oignon-rouge 1!, coriandre 20g, piment 1, patate-douce 1~, mais 100g~, sel 4g~',
    `Utilise un poisson très frais, congelé au préalable.
    Coupe-le en cubes, sale, ajoute le jus de citron vert.
    Ajoute oignon en lamelles, piment et coriandre, 8 minutes.
    Sers avec patate douce et maïs.`),
  r('jambalaya', 'Jambalaya', 'États-Unis', 'Amériques', 60, 2,
    'riz 350g!, blanc-poulet 300g, chorizo 200g!, crevette 200g, poivron 2!, celeri 3!, oignon 1!, tomate-conserve 400g, paprika 5g, thym 2g~, bouillon 10g, ail 3~',
    `Fais dorer chorizo et poulet, réserve.
    Fais revenir oignon, céleri, poivrons et ail.
    Ajoute épices, tomates, riz et 700 ml de bouillon, couvre 20 minutes.
    Remets la viande, ajoute les crevettes, 6 minutes.`),
  r('burger', 'Cheeseburger maison', 'États-Unis', 'Amériques', 25, 1,
    'boeuf-hache 600g!, pain-burger 4!, gruyere 100g, laitue 0.5, tomate 2, oignon-rouge 1, moutarde 20g~',
    `Forme quatre steaks sans trop tasser.
    Saisis-les 3 minutes par face, ajoute le fromage.
    Toaste les pains.
    Monte avec moutarde, salade, tomate et oignon.`, 'burger,hamburger,cheeseburger'),
  r('mac-and-cheese', 'Mac and cheese', 'États-Unis', 'Amériques', 40, 1,
    'pates 400g!, gruyere 250g!, lait 500ml, beurre 40g, farine 40g, moutarde 10g~, paprika 2g~',
    `Cuis les pâtes un peu fermes.
    Prépare une béchamel avec beurre, farine et lait. Ajoute fromage et moutarde.
    Mélange et verse dans un plat.
    Gratine 15 minutes à 200 °C.`, 'mac n cheese,macaroni cheese'),
  r('poulet-jerk', 'Poulet jerk', 'Jamaïque', 'Amériques', 70, 1,
    'poulet 1200g!, piment 2!, ciboule 5, thym 4g, citron-vert 2, gingembre 20g, ail 3, sauce-soja 40ml, sucre 20g, cannelle 2g, riz 300g, haricot-rouge 250g~',
    `Mixe piment, ciboule, thym, citron vert, gingembre, ail, soja, sucre et cannelle.
    Marine le poulet, une nuit si possible.
    Cuis au gril ou au four 40 minutes à 200 °C.
    Sers avec riz et haricots.`, 'jerk chicken'),
  r('poke', 'Poke bowl au saumon', 'Hawaï (États-Unis)', 'Océanie', 30, 1,
    'saumon 400g!, riz-sushi 300g!, avocat 1, concombre 1, mangue 1~, ciboule 2, sauce-soja 40ml!, huile-sesame 15ml!, sesame 10g, citron-vert 1~',
    `Cuis le riz et laisse tiédir.
    Coupe le saumon (prévu pour être mangé cru) en cubes, mélange à soja, sésame et ciboule.
    Répartis le riz, puis saumon, avocat, concombre et mangue.
    Parsème de sésame et presse le citron vert.`, 'poke bowl,poke,poke saumon'),
]

export const recipeById = new Map(recipes.map((x) => [x.id, x]))
