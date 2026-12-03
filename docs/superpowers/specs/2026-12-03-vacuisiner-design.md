# VaCuisiner — conception validée (2026-12-03)

**But.** Application Next.js de recettes en français, utilisable sans clé API. Mode 1 : ingrédients → recettes du monde. Mode 2 : plat → courses chiffrées selon 4 profils (Économique, Qualité supérieure, Gourmand, Diététique).

**Approches.** A (retenue) base locale + sources en complément ; B tout API (inutilisable sans clés) ; C tout LLM (lent, payant, prix inventés).

**Règles.**
- Sel, poivre, eau, huile supposés présents (désactivable).
- Un ingrédient essentiel n'est remplacé que par une variante rédigée à la main.
- Toute substitution Économique ou Diététique porte une note.
- Coût du plat (quantité utilisée) distinct du ticket de caisse (paquets entiers). Prix inconnu jamais compté 0 €.
- Prix « estimé » ou « relevé le … ». Le LLM n'invente jamais de prix ; ses recettes sont marquées IA et validées.
- Sources indépendantes : une panne n'empêche pas les autres. Clés côté serveur.

**Démo.** 60 recettes, cinq régions ; 15 plats à profils soignés ; ~150 ingrédients, ~350 produits estimés.

**Hors périmètre.** Comptes, base de données, mise en ligne publique.

**Étapes.** 1 base · 2 données et calculs · 3 mode 1 · 4 mode 2 · 5 API recettes · 6 LLM, images, Open Prices · 7 finitions. Types, tests et build vérifiés.
