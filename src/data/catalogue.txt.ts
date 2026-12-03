/**
 * Catalogue : ingrédients et produits. Prix estimés à la main (France, fin 2026).
 *
 * Ligne ingrédient : id | nom | catégorie | anglais | alias | grammes par pièce ou « pantry »
 * Ligne produit    : tiers nom | paquet | enseigne prix, enseigne prix | labels | note
 *   tiers : E économique, S supérieure, G gourmand, D diététique. Le 1er sert d'identifiant.
 *   paquet « ~1000g » : vendu au poids. « * » après les tiers : vraie substitution (note obligatoire).
 */
export const CATALOGUE = `
oignon|Oignon jaune|legumes|onion|oignon,onions,oignons,yellow onion,brown onion|120
  E Oignons jaunes en filet|1000g|Lidl 1.29, E.Leclerc 1.39
  SG Oignons jaunes bio|~1000g|Biocoop 2.90, Marché 2.60|Bio
oignon-rouge|Oignon rouge|legumes|red onion|red onions,oignons rouges|120
  E Oignons rouges en filet|500g|Lidl 1.19, Carrefour 1.39
  S Oignons rouges bio|~1000g|Biocoop 3.60|Bio
echalote|Échalote|legumes|shallot|shallots,echalotes|30
  E Échalotes en filet|250g|Lidl 1.09, E.Leclerc 1.19
  S Échalotes traditionnelles de Bretagne|~1000g|Marché 4.90, Grand Frais 4.50|Tradition
ail|Ail|herbes|garlic|garlic clove,garlic cloves,gousse d'ail,minced garlic|5
  E Ail, filet de 3 têtes|180g|Lidl 1.49, Carrefour 1.69
  S Ail rose de Lautrec|200g|Grand Frais 3.20, Marché 3.40|Label Rouge, IGP
carotte|Carotte|legumes|carrot|carrots,carottes|100
  E Carottes en sachet|1000g|Lidl 1.19, E.Leclerc 1.25
  S Carottes bio des sables|~1000g|Biocoop 2.70|Bio
celeri|Céleri branche|legumes|celery|celeri,celery stalk|60
  E Céleri branche|500g|E.Leclerc 1.79, Carrefour 1.99
  S Céleri branche bio|500g|Biocoop 2.90|Bio
tomate|Tomate|legumes|tomatoes|tomato,tomates,plum tomatoes,vine tomatoes|120
  E Tomates rondes|1000g|Lidl 2.29, E.Leclerc 2.49
  S Tomates anciennes de plein champ|~1000g|Marché 4.90, Grand Frais 4.50
  G Tomates cœur de bœuf|~1000g|Grand Frais 4.99
tomate-cerise|Tomate cerise|legumes|cherry tomatoes|tomates cerises|15
  E Tomates cerises|250g|Lidl 1.29, Carrefour 1.69
  S Tomates cerises bio en grappe|250g|Biocoop 2.90|Bio
tomate-conserve|Tomates concassées|epicerie|chopped tomatoes|tomates pelees,canned tomatoes,tinned tomatos,tinned tomatoes,passata
  E Tomates concassées marque distributeur|400g|Lidl 0.69, E.Leclerc 0.75
  S Tomates San Marzano|400g|Grand Frais 2.40, Épicerie italienne 2.70|AOP
  G Passata rustica|700g|Carrefour 2.10
concentre-tomate|Concentré de tomate|epicerie|tomato puree|tomato paste,concentre de tomates
  E Concentré de tomate marque distributeur|140g|Lidl 0.59, E.Leclerc 0.65
  S Double concentré bio|200g|Biocoop 1.95|Bio
poivron|Poivron|legumes|red pepper|bell pepper,poivrons,green pepper,yellow pepper,peppers|160
  E Poivrons tricolores|500g|Lidl 1.99, E.Leclerc 2.29
  S Poivrons bio|~1000g|Biocoop 5.90|Bio
courgette|Courgette|legumes|courgettes|courgette,zucchini|200
  E Courgettes|1000g|Lidl 1.99, E.Leclerc 2.29
  S Courgettes bio de Provence|~1000g|Biocoop 4.20, Marché 3.80|Bio
aubergine|Aubergine|legumes|aubergine|eggplant,egg plants,aubergines|280
  E Aubergine|280g|Lidl 0.89, E.Leclerc 0.99
  S Aubergine bio|~1000g|Biocoop 4.90|Bio
pomme-de-terre|Pomme de terre|legumes|potatoes|potato,patate,pommes de terre|130
  E Pommes de terre de consommation|2500g|Lidl 2.49, E.Leclerc 2.79
  S Pommes de terre de l'île de Ré|1000g|Grand Frais 3.90|AOP
  G Pommes de terre Agria fermières|~1000g|Marché 2.20
patate-douce|Patate douce|legumes|sweet potatoes|sweet potato,patates douces|250
  E Patates douces|1000g|Lidl 2.19, Carrefour 2.49
  S Patates douces bio de France|~1000g|Biocoop 4.50|Bio
champignon|Champignon de Paris|legumes|mushrooms|mushroom,champignons|18
  E Champignons de Paris|250g|Lidl 1.29, E.Leclerc 1.39
  S Champignons bruns bio|250g|Biocoop 2.60|Bio
  G Pleurotes et champignons bruns|~1000g|Marché 12.50
poireau|Poireau|legumes|leek|leeks,poireaux|180
  E Poireaux|1000g|E.Leclerc 1.99, Lidl 1.89
  S Poireaux bio de Créances|~1000g|Biocoop 4.20|Bio
epinard|Épinards|legumes|spinach|epinard,baby spinach
  E Épinards surgelés|1000g|Lidl 1.89, Picard 2.50
  S Épinards frais bio|300g|Biocoop 3.20|Bio
chou|Chou blanc|legumes|cabbage|chou,chou vert,white cabbage|900
  E Chou blanc|~1000g|E.Leclerc 1.49
  S Chou bio|~1000g|Biocoop 2.90|Bio
chou-chinois|Chou chinois|legumes|chinese cabbage|napa cabbage,pak choi,bok choy|800
  E Chou chinois|~1000g|Grand Frais 2.20, Carrefour 2.49
  S Chou chinois bio|~1000g|Biocoop 3.90|Bio
haricot-vert|Haricots verts|legumes|green beans|haricot vert
  E Haricots verts extra-fins surgelés|1000g|Lidl 1.99, Picard 3.20
  S Haricots verts frais|~1000g|Marché 6.90
petit-pois|Petits pois|legumes|peas|petit pois,frozen peas
  E Petits pois surgelés|1000g|Lidl 1.79, Picard 2.95
  S Petits pois bio surgelés|600g|Biocoop 3.40|Bio
concombre|Concombre|legumes|cucumber|concombres|350
  E Concombre|350g|Lidl 0.89, E.Leclerc 0.95
  S Concombre bio|350g|Biocoop 1.90|Bio
laitue|Laitue|legumes|lettuce|salade,romaine lettuce|300
  E Laitue|300g|Lidl 0.89, E.Leclerc 0.99
  S Laitue bio du maraîcher|300g|Marché 1.50|Bio
soja-germe|Pousses de soja|legumes|bean sprouts|germes de soja,beansprouts
  E Pousses de haricot mungo|250g|E.Leclerc 1.29, Carrefour 1.39
  S Pousses de mungo fraîches|300g|Tang Frères 1.20
navet|Navet|legumes|turnips|navets,turnip|120
  E Navets|1000g|E.Leclerc 2.19
  S Navets bio|~1000g|Biocoop 3.90|Bio
potiron|Potiron|legumes|pumpkin|courge,butternut squash,squash
  E Potiron à la coupe|~1000g|Lidl 1.49, E.Leclerc 1.69
  S Potimarron bio|~1000g|Biocoop 3.20|Bio
manioc|Manioc|legumes|cassava|yuca
  E Manioc surgelé|1000g|Tang Frères 3.20
  S Manioc frais|~1000g|Grand Frais 3.90
gombo|Gombo|legumes|okra|gombos
  E Gombos surgelés|500g|Tang Frères 2.60
  S Gombos frais|~1000g|Grand Frais 7.50
mais|Maïs|legumes|sweetcorn|corn,maize,mais doux
  E Maïs doux en boîte|285g|Lidl 0.79, E.Leclerc 0.85
  S Maïs doux bio|285g|Biocoop 1.95|Bio
piment|Piment frais|herbes|red chilli|chili,chilli,chillies,piments,green chilli,jalapeno,scotch bonnet|8
  E Piments rouges|50g|Grand Frais 0.80, Carrefour 0.99
  S Piments oiseaux frais|~1000g|Tang Frères 12.00
gingembre|Gingembre|herbes|ginger|fresh ginger,ginger root
  E Gingembre frais|~1000g|Lidl 4.90, E.Leclerc 4.99
  S Gingembre frais bio|~1000g|Biocoop 11.90|Bio
citron|Citron|fruits|lemon|citrons,lemons,lemon juice|110
  E Citrons en filet|500g|Lidl 1.49, E.Leclerc 1.59
  S Citrons de Menton|~1000g|Grand Frais 5.50|IGP
citron-vert|Citron vert|fruits|lime|limes,lime juice,citrons verts|70
  E Citron vert à la pièce|70g|Lidl 0.35, Carrefour 0.40
  S Citrons verts bio|~1000g|Biocoop 7.90|Bio
avocat|Avocat|fruits|avocado|avocats,avocados|180
  E Avocat|180g|Lidl 0.89, E.Leclerc 0.99
  S Avocat Hass bio|180g|Biocoop 1.90|Bio
mangue|Mangue|fruits|mango|mangues|400
  E Mangue|400g|Lidl 1.69, Grand Frais 1.99
  S Mangue mûrie sur l'arbre|400g|Grand Frais 4.90
pomme|Pomme|fruits|apples|apple,pommes|170
  E Pommes Golden|1500g|Lidl 2.49, E.Leclerc 2.79
  S Pommes bio locales|~1000g|Biocoop 3.60|Bio
  G Pommes Reine des reinettes|~1000g|Marché 3.20
banane-plantain|Banane plantain|fruits|plantain|plantains|250
  E Bananes plantains|~1000g|Grand Frais 2.30
  S Bananes plantains bien mûres|~1000g|Marché 2.90
ananas|Ananas|fruits|pineapple|ananas frais|900
  E Ananas en boîte au jus|560g|Lidl 1.39, Carrefour 1.69
  S Ananas Victoria|600g|Grand Frais 3.90
abricot-sec|Abricots secs|fruits|dried apricots|abricot sec,apricots
  E Abricots secs|250g|Lidl 2.49
  S Abricots secs bio non soufrés|250g|Biocoop 4.90|Bio
pruneau|Pruneaux|fruits|prunes|pruneau
  E Pruneaux dénoyautés|500g|E.Leclerc 3.49
  S Pruneaux d'Agen|500g|Carrefour 5.20|IGP
raisin-sec|Raisins secs|fruits|raisins|raisin sec,sultanas
  E Raisins secs|500g|Lidl 1.99
  S Raisins secs bio|250g|Biocoop 2.60|Bio

poulet|Poulet (cuisses)|viandes|chicken|poulet,poulet entier,chicken thighs,chicken legs,whole chicken,chicken drumsticks|200
  E Cuisses de poulet|1000g|Lidl 4.49, E.Leclerc 4.79
  S Poulet fermier découpé|~1000g|Carrefour 11.50, Boucherie 12.90|Label Rouge
  G Poulet de Bresse|~1000g|Boucherie 21.00|AOP
  D Hauts de cuisse sans peau|500g|E.Leclerc 4.90||Même morceau, sans la peau qui concentre l'essentiel du gras.
blanc-poulet|Blanc de poulet|viandes|chicken breast|escalope de poulet,chicken breasts,filet de poulet,chicken fillets|150
  ED Filets de poulet|1000g|Lidl 7.99, E.Leclerc 8.49
  S Filets de poulet fermier|~1000g|Carrefour 17.50, Boucherie 18.90|Label Rouge
boeuf-mijoter|Bœuf à mijoter|viandes|beef|boeuf,paleron,stewing beef,beef brisket,beef shin
  E Bœuf à mijoter (collier, gîte)|1000g|Lidl 10.49, E.Leclerc 10.90
  S Paleron et joue de bœuf charolais|~1000g|Boucherie 17.90|Label Rouge
  G Joue de bœuf et plat de côtes|~1000g|Boucherie 18.50
  D Macreuse maigre parée|~1000g|Boucherie 15.90||Morceau plus maigre à braiser : même cuisson longue, sauce moins grasse.
boeuf-steak|Bœuf à griller|viandes|sirloin steak|steak,rump steak,beef fillet,rumsteck,fillet steak|150
  E Tende de tranche|~1000g|E.Leclerc 14.90
  S Rumsteck charolais|~1000g|Boucherie 27.90|Label Rouge
  G Filet de bœuf|~1000g|Boucherie 45.00
  D Rumsteck paré|~1000g|Carrefour 22.90
boeuf-hache|Bœuf haché|viandes|minced beef|ground beef,viande hachee,beef mince,steak hache
  E Haché pur bœuf 15 % MG|500g|Lidl 5.49, E.Leclerc 5.79
  SG Haché charolais façon bouchère|~1000g|Boucherie 16.90|Label Rouge
  D Haché pur bœuf 5 % MG|500g|E.Leclerc 6.70, Carrefour 6.90||Même viande, à 5 % de matière grasse au lieu de 15 %.
porc-epaule|Porc à mijoter|viandes|pork|porc,pork shoulder,echine de porc,epaule de porc
  E Échine de porc|1000g|Lidl 6.49, E.Leclerc 6.90
  S Porc fermier d'Auvergne|~1000g|Boucherie 13.90|Label Rouge, IGP
  D Épaule de porc parée|~1000g|Boucherie 10.90||Épaule dégraissée : même tenue, moins de gras.
porc-hache|Porc haché|viandes|minced pork|ground pork,pork mince,chair a saucisse
  E Chair à saucisse nature|500g|E.Leclerc 3.90
  SG Porc fermier haché|~1000g|Boucherie 12.90|Label Rouge
guanciale|Guanciale|viandes|guanciale|joue de porc sechee
  SG Guanciale artisanal|~1000g|Grand Frais 25.90, Épicerie italienne 29.00|Artisanal
pancetta|Pancetta|viandes|pancetta|pancetta cubes
  E Pancetta en dés|120g|Lidl 1.99, E.Leclerc 2.20
  S Pancetta arrotolata|~1000g|Épicerie italienne 26.00
lardons|Lardons fumés|viandes|bacon|lard,poitrine fumee,lardon,streaky bacon,smoked bacon
  E Lardons fumés marque distributeur|200g|Lidl 1.59, E.Leclerc 1.69
  SG Poitrine fumée artisanale|~1000g|Boucherie 15.90|Artisanal
  D Allumettes de bacon maigre|150g|Carrefour 2.49||Bacon de filet, bien moins gras que la poitrine, avec la même note fumée.
jambon|Jambon blanc|viandes|ham|jambon,jambon cuit|45
  E Jambon cuit, 4 tranches|180g|Lidl 1.89, E.Leclerc 1.99
  S Jambon cuit supérieur|160g|Carrefour 4.20|Label Rouge
saucisse|Saucisse de Toulouse|viandes|sausages|saucisse,saucisses,pork sausages,sausage|125
  E Saucisses de Toulouse|500g|Lidl 3.99
  S Saucisse de Toulouse du boucher|~1000g|Boucherie 13.50|Artisanal
chorizo|Chorizo|viandes|chorizo|chorizo sausage
  E Chorizo doux|200g|Lidl 1.89
  SG Chorizo ibérique|200g|Carrefour 5.90|Ibérique
merguez|Merguez|viandes|merguez sausage|merguez boeuf|60
  E Merguez|500g|E.Leclerc 5.49
  S Merguez pur bœuf du boucher|~1000g|Boucherie 16.90
agneau|Agneau (épaule)|viandes|lamb|agneau,epaule d'agneau,lamb shoulder,lamb leg,gigot
  E Épaule d'agneau|~1000g|E.Leclerc 15.90
  S Agneau de Pauillac|~1000g|Boucherie 26.90|Label Rouge, IGP
  G Souris d'agneau|~1000g|Boucherie 24.90
  D Gigot d'agneau dégraissé|~1000g|Carrefour 22.90||Gigot paré : le même agneau, nettement moins gras que l'épaule.
agneau-hache|Agneau haché|viandes|minced lamb|lamb mince,ground lamb
  E Agneau haché surgelé|500g|Carrefour 7.90
  S Agneau haché du boucher|~1000g|Boucherie 22.90
veau|Veau à blanquette|viandes|veal|veau,blanquette de veau
  E Veau à blanquette|~1000g|E.Leclerc 13.90
  SG Veau fermier du Limousin|~1000g|Boucherie 23.90|Label Rouge, IGP
canard|Cuisse de canard confite|viandes|duck|canard,confit de canard,duck legs|250
  E Cuisses de canard confites, 2 pièces|500g|Lidl 5.99
  SG Confit de canard du Sud-Ouest|600g|Boucherie 13.90|IGP

saumon|Saumon|poissons|salmon|pave de saumon,salmon fillet|130
  E Pavés de saumon surgelés|500g|Lidl 8.99, Picard 11.50
  SD Pavé de saumon frais|~1000g|Poissonnerie 32.00|Label Rouge
thon|Thon en boîte|poissons|tuna|thon
  E Thon au naturel marque distributeur|140g|Lidl 1.09, E.Leclerc 1.19
  S Thon germon à l'huile d'olive|160g|Carrefour 4.50|MSC
cabillaud|Cabillaud|poissons|cod|poisson,poisson blanc,white fish,cod fillet,haddock,white fish fillets|150
  E* Filets de colin surgelés|1000g|Lidl 7.99, Picard 9.90||Le colin est un poisson blanc ferme, cousin du cabillaud, pour deux à trois fois moins cher.
  SGD Dos de cabillaud frais|~1000g|Poissonnerie 26.90|Pêche durable
crevette|Crevettes|poissons|prawns|crevette,shrimp,king prawns,raw king prawns|12
  ED Crevettes décortiquées surgelées|400g|Lidl 5.99, Picard 8.50
  S Crevettes de Madagascar|300g|Carrefour 10.90|Bio
  G Gambas sauvages|~1000g|Poissonnerie 29.90
moule|Moules|poissons|mussels|moules de bouchot
  E Moules de corde|1400g|E.Leclerc 5.49
  SG Moules de la baie du Mont-Saint-Michel|~1000g|Poissonnerie 6.90|AOP
calamar|Calamar|poissons|squid|calmar,encornet,baby squid
  E Anneaux d'encornet surgelés|500g|Lidl 5.49, Picard 7.90
  S Encornets frais|~1000g|Poissonnerie 17.90

oeuf|Œuf|cremerie|eggs|egg,oeufs,egg yolks,egg yolk,jaune d'oeuf,free-range egg|55
  E Œufs plein air, boîte de 12|660g|Lidl 2.89, E.Leclerc 2.99
  SG Œufs fermiers bio, boîte de 6|330g|Marché 2.70, Biocoop 2.90|Bio
beurre|Beurre|cremerie|butter|beurre doux,unsalted butter,salted butter
  ED Beurre doux marque distributeur|250g|Lidl 2.19, E.Leclerc 2.25
  SG Beurre Charentes-Poitou|250g|Carrefour 3.40, Fromagerie 3.90|AOP
creme|Crème fraîche|cremerie|double cream|creme,cream,heavy cream,creme liquide,sour cream,single cream,creme fraiche
  E Crème entière 30 %|200g|Lidl 0.99, E.Leclerc 1.05
  SG Crème d'Isigny|200g|Carrefour 2.60, Fromagerie 2.90|AOP
  D Crème légère 15 %|200g|E.Leclerc 1.09, Carrefour 1.15||Crème à 15 % : la sauce reste liée, avec moitié moins de gras. Éviter l'ébullition.
lait|Lait|cremerie|milk|lait entier,whole milk,semi-skimmed milk
  ED Lait demi-écrémé|1000ml|Lidl 0.99, E.Leclerc 1.02
  SG Lait entier fermier bio|1000ml|Biocoop 1.70|Bio
yaourt|Yaourt nature|cremerie|yogurt|yaourt,greek yogurt,yoghurt,plain yogurt,natural yoghurt
  E Yaourt nature, 4 pots|500g|Lidl 0.89, E.Leclerc 0.95
  SG Yaourt grec au lait de brebis|400g|Fromagerie 3.90
  D Yaourt nature 0 %|500g|E.Leclerc 1.10||Yaourt sans matière grasse : même acidité, marinade tout aussi tendre.
parmesan|Parmesan|cremerie|parmesan|parmesan cheese,parmigiano,parmesan rape,parmigiano-reggiano
  E* Grana Padano|200g|Lidl 3.29, E.Leclerc 3.49|AOP|Cousin AOP du parmesan : un peu plus doux et moins cher.
  SD Parmigiano Reggiano 24 mois|~1000g|Grand Frais 25.90, Fromagerie 29.90|AOP
  G Parmigiano Reggiano 36 mois|~1000g|Fromagerie 36.90|AOP
pecorino|Pecorino romano|cremerie|pecorino|pecorino romano
  ED Pecorino romano râpé|100g|E.Leclerc 2.45, Carrefour 2.60|AOP
  SG Pecorino romano à la coupe|~1000g|Épicerie italienne 27.90, Fromagerie 29.90|AOP
gruyere|Emmental / gruyère|cremerie|gruyere|fromage,emmental,gruyere cheese,cheese,fromage rape,cheddar cheese,comte
  E Emmental râpé marque distributeur|200g|Lidl 1.49, E.Leclerc 1.59
  S Comté 12 mois|~1000g|Fromagerie 22.90|AOP
  G Comté 24 mois|~1000g|Fromagerie 29.90|AOP
mozzarella|Mozzarella|cremerie|mozzarella|mozzarella balls,mozzarella cheese|125
  E Mozzarella boule|125g|Lidl 0.85, E.Leclerc 0.89
  SG Mozzarella di bufala campana|125g|Grand Frais 2.40, Carrefour 2.60|AOP
  D Mozzarella légère|125g|Carrefour 1.20||Au lait demi-écrémé : elle file pareil, avec moins de gras.
feta|Feta|cremerie|feta|feta cheese
  ED Feta|200g|Lidl 2.19|AOP
  SG Feta affinée en fût|~1000g|Fromagerie 19.90|AOP
ricotta|Ricotta|cremerie|ricotta|ricotta cheese
  ED Ricotta|250g|Lidl 1.39, E.Leclerc 1.49
  SG Ricotta de brebis|250g|Fromagerie 4.20
reblochon|Reblochon|cremerie|reblochon|reblochon fermier
  E Reblochon laitier|450g|E.Leclerc 6.90, Carrefour 7.20|AOP
  SG Reblochon fermier|450g|Fromagerie 10.90|AOP
paneer|Paneer|cremerie|paneer|fromage indien
  E Paneer|200g|Grand Frais 2.90, Carrefour 3.20
  S Paneer frais artisanal|250g|Épicerie indienne 4.50

spaghetti|Spaghetti|feculents|spaghetti|pates longues
  E Spaghetti marque distributeur|500g|Lidl 0.79, E.Leclerc 0.85
  SG Spaghetti di Gragnano|500g|Grand Frais 2.40, Épicerie italienne 2.90|IGP
  D Spaghetti complets|500g|E.Leclerc 1.29, Biocoop 1.90||Blé complet : plus de fibres et un index glycémique plus bas.
pates|Pâtes courtes|feculents|pasta|pates,penne,macaroni,fusilli,penne rigate,tagliatelle,farfalle
  E Penne marque distributeur|500g|Lidl 0.79, E.Leclerc 0.85
  SG Penne artisanales tréfilées au bronze|500g|Grand Frais 2.40|IGP
  D Penne complètes|500g|E.Leclerc 1.29||Blé complet : plus de fibres et un index glycémique plus bas.
lasagne|Feuilles de lasagne|feculents|lasagne sheets|lasagnes,pates a lasagne
  E Feuilles de lasagne|500g|Lidl 1.29, E.Leclerc 1.39
  SG Lasagnes fraîches aux œufs|250g|Carrefour 2.60
riz|Riz long / basmati|feculents|rice|riz,riz basmati,basmati rice,long grain rice,jasmine rice,riz thai
  E Riz long grain|1000g|Lidl 1.49, E.Leclerc 1.59
  SG Riz basmati vieilli|1000g|Grand Frais 4.20
  D Riz basmati semi-complet|500g|Biocoop 2.90||Semi-complet : plus de fibres. Compter quelques minutes de cuisson en plus.
riz-rond|Riz à risotto|feculents|arborio rice|riz arborio,risotto rice,carnaroli,riz rond,paella rice
  ED Riz arborio|500g|Lidl 1.69, E.Leclerc 1.89
  SG Riz carnaroli|500g|Grand Frais 3.40, Épicerie italienne 3.90
riz-sushi|Riz japonais|feculents|sushi rice|riz a sushi
  E Riz à sushi|500g|Carrefour 2.20
  S Riz Koshihikari|1000g|Tang Frères 5.90
nouille-riz|Nouilles de riz|feculents|rice noodles|nouilles de riz,rice vermicelli,rice stick noodles,flat rice noodles
  ED Nouilles de riz plates|250g|E.Leclerc 1.69, Carrefour 1.79
  SG Nouilles de riz chantaboon|400g|Tang Frères 1.95
nouille-ble|Nouilles de blé|feculents|noodles|nouilles chinoises,egg noodles,ramen noodles,udon noodles
  E Nouilles aux œufs|250g|Lidl 1.19, E.Leclerc 1.35
  SG Nouilles fraîches|400g|Tang Frères 2.40
  D* Nouilles soba|250g|Carrefour 2.90||Sarrasin et blé : plus de fibres, et le même usage en bouillon ou sautées.
semoule|Semoule de couscous|feculents|couscous|semoule
  E Semoule moyenne|1000g|Lidl 1.49, E.Leclerc 1.59
  SG Semoule artisanale|500g|Biocoop 2.40|Bio
  D Semoule complète|500g|Biocoop 2.10|Bio|Blé complet : même usage, davantage de fibres.
boulgour|Boulgour|feculents|bulgur wheat|bulgur,boulghour
  E Boulgour|500g|E.Leclerc 1.49
  S Boulgour bio|500g|Biocoop 2.30|Bio
pain|Pain de campagne|feculents|bread|pain,baguette,pain rassis,white bread|400
  E Pain de campagne|400g|Lidl 1.29, Carrefour 1.60
  SG Pain au levain d'artisan|500g|Boulangerie 3.20
  D Pain complet|500g|Boulangerie 2.60||Farine complète : plus de fibres.
pain-burger|Pain à burger|feculents|burger buns|buns,pain hamburger|60
  E Pains burger, 6 pièces|300g|Lidl 0.99
  SG Buns briochés de boulanger, 4 pièces|280g|Boulangerie 4.80
tortilla|Tortilla|feculents|flour tortilla|tortillas,wraps,corn tortillas,tortilla de mais|40
  E Tortillas de blé, 8 pièces|320g|Lidl 0.99, E.Leclerc 1.29
  S Tortillas de maïs, 12 pièces|300g|Carrefour 2.90
pate-brisee|Pâte brisée|feculents|shortcrust pastry|pate a tarte,pie crust|230
  E Pâte brisée prête à dérouler|230g|Lidl 0.75, E.Leclerc 0.85
  SG Pâte brisée pur beurre|230g|Carrefour 1.60
pate-pizza|Pâte à pizza|feculents|pizza dough|pate a pizza,bread dough|260
  E Pâte à pizza roulée|260g|Lidl 0.99
  SG Pâton de boulanger|280g|Boulangerie 2.20
farine|Farine|feculents|plain flour|flour,farine de ble,all-purpose flour
  E Farine T55|1000g|Lidl 0.75, E.Leclerc 0.85
  SG Farine de meule T65|1000g|Biocoop 2.20|Bio
lentille|Lentilles|feculents|lentils|lentille,green lentils,red lentils,lentilles corail
  E Lentilles|500g|Lidl 1.39
  SG Lentilles vertes du Puy|500g|Carrefour 2.90|AOP
pois-chiche|Pois chiches|feculents|chickpeas|pois chiche,garbanzo
  E Pois chiches en bocal|400g|Lidl 0.79, E.Leclerc 0.85
  S Pois chiches bio en bocal|400g|Biocoop 2.10|Bio
haricot-rouge|Haricots rouges|feculents|kidney beans|haricot rouge,red kidney beans
  E Haricots rouges en boîte|400g|Lidl 0.75, E.Leclerc 0.79
  S Haricots rouges bio|400g|Biocoop 1.70|Bio
haricot-noir|Haricots noirs|feculents|black beans|haricot noir
  E Haricots noirs en boîte|400g|Carrefour 1.29
  S Haricots noirs bio|400g|Biocoop 1.95|Bio
haricot-blanc|Haricots blancs|feculents|cannellini beans|haricot blanc,white beans,haricots tarbais
  E Haricots lingots secs|500g|E.Leclerc 2.20
  SG Haricots tarbais|500g|Grand Frais 9.90|Label Rouge, IGP

tofu|Tofu|epicerie|tofu|tofu ferme,firm tofu
  E Tofu nature|250g|Lidl 1.69, E.Leclerc 1.79
  S Tofu ferme frais|400g|Tang Frères 1.90
  D Tofu bio|250g|Biocoop 2.40|Bio
lait-coco|Lait de coco|epicerie|coconut milk|lait coco,coconut cream
  E Lait de coco marque distributeur|400ml|Lidl 1.29, E.Leclerc 1.45
  SG Lait de coco riche|400ml|Tang Frères 1.80
  D Lait de coco léger|400ml|Carrefour 1.69||Même goût de coco, moins de gras : laisser réduire un peu plus longtemps.
sauce-soja|Sauce soja|epicerie|soy sauce|soja,dark soy sauce,light soy sauce
  E Sauce soja marque distributeur|150ml|Lidl 0.99, E.Leclerc 1.19
  SG Shoyu à fermentation naturelle|250ml|Biocoop 5.20|Bio
  D Sauce soja réduite en sel|150ml|Carrefour 2.60||Même assaisonnement, avec nettement moins de sel.
nuoc-mam|Sauce nuoc-mâm|epicerie|fish sauce|nuoc mam,thai fish sauce
  E Sauce poisson|200ml|E.Leclerc 1.89, Carrefour 1.99
  SG Nuoc-mâm de Phu Quoc|500ml|Tang Frères 5.50
sauce-huitre|Sauce d'huître|epicerie|oyster sauce|sauce huitre
  E Sauce d'huître|150ml|Carrefour 2.20
  S Sauce d'huître premium|255ml|Tang Frères 3.60
tamarin|Pâte de tamarin|epicerie|tamarind paste|tamarind
  E Pâte de tamarin|200g|Tang Frères 2.20, Grand Frais 2.60
  S Pulpe de tamarin en bloc|400g|Tang Frères 2.60
pate-curry|Pâte de curry|epicerie|curry paste|thai green curry paste,red curry paste,thai red curry paste
  E Pâte de curry thaï|100g|E.Leclerc 2.20
  S Pâte de curry au piment frais|400g|Tang Frères 3.90
gochujang|Gochujang|epicerie|gochujang|pate de piment coreenne
  E Gochujang|200g|Carrefour 3.60
  S Gochujang fermenté|500g|Tang Frères 5.50
miso|Miso|epicerie|miso paste|miso blanc
  E Miso blanc|150g|Carrefour 3.50
  S Shiro miso non pasteurisé|250g|Biocoop 6.90|Bio
dashi|Dashi|epicerie|dashi|bouillon dashi
  E Dashi instantané|50g|Tang Frères 2.50
  S Kombu et katsuobushi|60g|Tang Frères 6.90
cacahuete|Cacahuètes|epicerie|peanuts|cacahuetes,arachide,roasted peanuts
  E Cacahuètes grillées|250g|Lidl 1.29, E.Leclerc 1.39
  S Cacahuètes bio non salées|250g|Biocoop 2.90|Bio
beurre-cacahuete|Beurre de cacahuète|epicerie|peanut butter|pate d'arachide
  E Beurre de cacahuète marque distributeur|350g|Lidl 1.79, E.Leclerc 2.19
  SD Pâte d'arachide pure|500g|Biocoop 5.90|Bio
amande|Amandes|epicerie|almonds|amandes effilees,flaked almonds,ground almonds
  E Amandes effilées|125g|Lidl 1.79
  S Amandes bio|250g|Biocoop 6.90|Bio
noix-cajou|Noix de cajou|epicerie|cashew nuts|cajou,cashews
  E Noix de cajou|200g|Lidl 2.49
  S Noix de cajou bio|250g|Biocoop 6.50|Bio
sesame|Graines de sésame|epicerie|sesame seeds|sesame,sesame seed
  E Sésame blond|250g|E.Leclerc 1.99
  S Sésame doré bio|250g|Biocoop 2.90|Bio
huile-sesame|Huile de sésame|epicerie|sesame seed oil|sesame oil
  E Huile de sésame|150ml|Carrefour 3.20
  S Huile de sésame grillé bio|250ml|Biocoop 6.50|Bio
tahini|Tahini|epicerie|tahini|creme de sesame,tahini paste
  E Tahini|300g|Grand Frais 3.50
  S Tahini artisanal bio|350g|Biocoop 6.20|Bio
olive|Olives|epicerie|olives|black olives,green olives,olives noires,olives vertes
  E Olives noires|200g|Lidl 1.19
  SG Olives de Nyons|200g|Grand Frais 4.50|AOP
anchois|Anchois|epicerie|anchovy fillet|anchovies
  E Filets d'anchois à l'huile|50g|E.Leclerc 1.69
  S Anchois de Collioure|100g|Carrefour 7.90|IGP
moutarde|Moutarde|epicerie|mustard|dijon mustard,moutarde de dijon
  E Moutarde de Dijon|370g|Lidl 0.99
  S Moutarde de Bourgogne|210g|Carrefour 2.40|IGP
miel|Miel|epicerie|honey|miel de fleurs
  E Miel de fleurs|500g|Lidl 3.99
  S Miel de l'apiculteur|500g|Marché 9.50
sucre|Sucre|epicerie|sugar|caster sugar,brown sugar,cassonade,palm sugar,granulated sugar
  E Sucre en poudre|1000g|Lidl 1.35, E.Leclerc 1.45
  S Sucre de canne bio|500g|Biocoop 2.20|Bio
vin-rouge|Vin rouge|epicerie|red wine|vin
  ED Côtes-du-rhône|750ml|Lidl 3.49, E.Leclerc 3.69|AOP
  SG Bourgogne pinot noir|750ml|Caviste 12.90|AOP
vin-blanc|Vin blanc sec|epicerie|white wine|dry white wine
  E Vin blanc sec|750ml|Lidl 2.99
  SG Muscadet sur lie|750ml|Caviste 7.90|AOP
bouillon|Bouillon|epicerie|chicken stock|vegetable stock,beef stock,bouillon cube,stock,chicken stock cube
  E Cubes de bouillon, 12 pièces|120g|Lidl 0.89, E.Leclerc 0.99
  S Bouillon bio sans additifs|150g|Biocoop 4.50|Bio
  D Bouillon réduit en sel|90g|E.Leclerc 1.80||Même base, avec moins de sel.
huile-olive|Huile d'olive|epicerie|olive oil|huile,extra virgin olive oil|pantry
  E Huile d'olive vierge extra|1000ml|Lidl 7.49, E.Leclerc 7.90
  SG Huile d'olive de Provence|500ml|Grand Frais 14.90|AOP
huile-tournesol|Huile neutre|epicerie|vegetable oil|huile de tournesol,sunflower oil,oil,rapeseed oil,canola oil|pantry
  E Huile de tournesol|1000ml|Lidl 2.09, E.Leclerc 2.19
  SD Huile de colza bio|750ml|Biocoop 5.20|Bio
vinaigre|Vinaigre|epicerie|vinegar|white wine vinegar,rice vinegar,red wine vinegar|pantry
  E Vinaigre de vin|1000ml|Lidl 0.99
  S Vinaigre de vin vieilli en fût|500ml|Carrefour 4.20
eau|Eau|epicerie|water|boiling water,cold water|pantry
  ESGD Eau du robinet|~1000ml|Robinet 0.004
chocolat|Chocolat noir|epicerie|dark chocolate|chocolat,plain chocolate
  E Chocolat pâtissier|200g|Lidl 1.99, E.Leclerc 2.29
  SG Chocolat de couverture 70 %|200g|Biocoop 5.20|Bio
  D Chocolat noir 85 %|100g|Carrefour 1.99||Plus de cacao, donc moins de sucre.
chou-fermente|Choucroute|epicerie|sauerkraut|choucroute crue
  E Choucroute cuite|800g|Lidl 2.49
  S Choucroute d'Alsace|1000g|Boucherie 3.90|IGP
kimchi|Kimchi|epicerie|kimchi|kimchee
  E Kimchi|300g|Carrefour 4.20
  S Kimchi frais fermenté|500g|Tang Frères 5.50
levure|Levure|epicerie|baking powder|levure chimique,yeast
  E Levure chimique, 5 sachets|55g|Lidl 0.49
  S Levure bio sans phosphates|60g|Biocoop 1.90|Bio

sel|Sel|herbes|salt|sea salt,gros sel|pantry
  E Sel fin|1000g|Lidl 0.55
  S Fleur de sel de Guérande|125g|Carrefour 3.50|IGP
poivre|Poivre|herbes|black pepper|pepper,poivre noir|pantry
  E Poivre noir moulu|50g|Lidl 1.19
  S Poivre de Kampot|50g|Épicerie fine 7.90|IGP
persil|Persil|herbes|parsley|persil plat,flat-leaf parsley
  E Persil en botte|40g|E.Leclerc 0.99
  S Persil plat bio|40g|Biocoop 1.60|Bio
coriandre|Coriandre fraîche|herbes|coriander|cilantro,coriander leaves
  E Coriandre en botte|40g|Grand Frais 0.90, E.Leclerc 0.99
  S Coriandre bio|40g|Biocoop 1.60|Bio
basilic|Basilic|herbes|basil|basil leaves,basilic frais,thai basil
  E Basilic en pot|40g|Lidl 1.39
  S Basilic bio|40g|Biocoop 2.20|Bio
menthe|Menthe|herbes|mint|fresh mint
  E Menthe en botte|40g|E.Leclerc 0.99
  S Menthe bio|40g|Biocoop 1.60|Bio
thym|Thym|herbes|thyme|thym frais,fresh thyme,dried thyme
  E Thym séché|20g|Lidl 0.89
  S Thym de Provence|20g|Carrefour 2.40|Label Rouge
laurier|Laurier|herbes|bay leaf|bay leaves,feuille de laurier
  E Laurier en feuilles|10g|E.Leclerc 0.95
  S Laurier bio|10g|Biocoop 2.10|Bio
ciboule|Ciboule / cive|herbes|spring onions|spring onion,oignon nouveau,cive,ciboulette,scallions,chives|15
  E Oignons nouveaux en botte|200g|Lidl 1.19, E.Leclerc 1.29
  S Cives fraîches bio|150g|Biocoop 2.20|Bio
citronnelle|Citronnelle|herbes|lemongrass|lemongrass stalks,baton de citronnelle|20
  E Citronnelle surgelée|200g|Tang Frères 1.80
  S Citronnelle fraîche|100g|Grand Frais 1.60
cumin|Cumin|herbes|cumin|ground cumin,cumin seeds
  E Cumin moulu|40g|Lidl 0.99
  S Cumin en graines bio|40g|Biocoop 3.20|Bio
paprika|Paprika|herbes|paprika|smoked paprika,paprika fume
  E Paprika doux|45g|Lidl 0.99
  S Pimentón de la Vera|70g|Grand Frais 3.20|AOP
curcuma|Curcuma|herbes|turmeric|turmeric powder
  E Curcuma moulu|40g|Lidl 0.99
  S Curcuma bio|40g|Biocoop 3.20|Bio
garam-masala|Garam masala / curry|herbes|garam masala|curry,curry powder
  E Garam masala|40g|E.Leclerc 1.69
  S Garam masala torréfié|50g|Épicerie indienne 3.50
ras-el-hanout|Ras el hanout|herbes|ras el hanout|epices couscous
  E Ras el hanout|40g|E.Leclerc 1.59
  S Ras el hanout aux 27 épices|50g|Épicerie fine 4.90
cannelle|Cannelle|herbes|cinnamon|cinnamon stick,ground cinnamon
  E Cannelle moulue|40g|Lidl 0.99
  S Cannelle de Ceylan|35g|Biocoop 3.90|Bio
piment-sec|Piment en poudre|herbes|chilli powder|cayenne pepper,piment de cayenne,red chilli flakes,chili powder
  E Piment doux moulu|40g|Lidl 0.99
  S Piment d'Espelette|40g|Carrefour 6.50|AOP
safran|Safran|herbes|saffron|filaments de safran
  E Dosettes de safran|0.4g|E.Leclerc 2.90
  S Safran en filaments|0.5g|Épicerie fine 8.50
anis-etoile|Anis étoilé|herbes|star anise|badiane
  E Anis étoilé|15g|E.Leclerc 1.99
  S Badiane bio|15g|Biocoop 3.20|Bio
origan|Origan|herbes|oregano|dried oregano
  E Origan séché|15g|Lidl 0.89
  S Origan grec en branches|30g|Grand Frais 2.60
vanille|Vanille|herbes|vanilla|vanilla extract,vanille gousse
  E Arôme vanille|50ml|E.Leclerc 1.89
  S Extrait de vanille Bourbon|50ml|Biocoop 6.90|Bio
`
