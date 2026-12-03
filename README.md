# VaCuisiner

Recettes du monde avec ce que tu as, ou liste de courses chiffrée pour le plat dont tu as envie.

## Démarrer

```bash
npm install
npm run dev
```

Ouvre http://localhost:3000. **Aucune clé n'est nécessaire.**

Pour activer d'autres sources, copie `.env.example` en `.env.local`, remplis les clés voulues, puis relance.

| Commande | Rôle |
|---|---|
| `npm test` | tests |
| `npm run typecheck` | vérification des types |
| `npm run build` | version de production |
| `node scripts/fetch-images.mjs` | recherche à nouveau les photos libres des recettes |

## Où trouver quoi

| Dossier | Contenu |
|---|---|
| `src/data` | recettes, ingrédients, produits, prix |
| `src/domain` | calculs : score, profils, prix |
| `src/services` | sources externes : recettes, prix, images, IA |
| `src/app`, `src/components` | pages et interface |

**Ajouter une source de recettes :** respecter `RecipeProvider` (`src/services/recipes/provider.ts`), puis l'inscrire dans `src/services/recipes/index.ts`.
**Ajouter une source de prix :** même principe avec `PriceProvider`.

## À savoir

- Les prix du catalogue sont des **estimations**, pas des relevés en magasin. Les repères « Relevé » viennent d'Open Prices et portent sur une catégorie de produits. Ils n'entrent pas dans les totaux.
- TheMealDB (environ 790 recettes, en anglais) est chargé une fois par jour, puis fouillé en mémoire.
- Sans connexion, les recettes locales restent disponibles, mais pas leurs photos.
- L'IA n'est appelée que sur clic. Ses recettes sont marquées et elle ne fixe jamais de prix.
- L'application n'a ni compte ni limite d'appels : à prévoir avant une mise en ligne publique.
