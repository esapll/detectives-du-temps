# Les Détectives du Temps

Jeu éducatif pour un enfant de 6 ans passionné d'histoire. Chaque partie se joue en deux étapes :
1. **Puzzle** : reconstituer une scène d'histoire (9 ou 16 pièces ; au niveau 2, des pièces sont à l'envers).
2. **Enquête** : toucher les **3 objets anachroniques** cachés dans la scène.

Tout le texte est en français et **lu à voix haute** (l'enfant ne sait pas encore bien lire).

## Commandes

```bash
npm install
npm run dev           # serveur local (accessible depuis la tablette sur le réseau)
npm run check         # types + tests des données + build : à lancer avant chaque commit
npm run test:e2e      # joue les 32 scènes en entier dans Chromium (≈ 3 min)
npm run build:single  # dist-single/index.html : un seul fichier autonome
```

Si Chromium n'est pas installé par Playwright : `PW_CHROMIUM=/chemin/vers/chrome npm run test:e2e`.

## Organisation

- `src/scenes/<époque>.ts` : une époque = 2 niveaux (`L[0]`, `L[1]`), chacun avec son SVG, ses 3 intrus (`a`) et ses leurres (`d`).
- `src/scenes/v2/<époque>.ts` : une **deuxième scène** pour chaque niveau (`V[0]`, `V[1]`). L'accueil montre les deux scènes de chaque niveau en vignettes (étiquette « Nouveau » sur `V` tant qu'elle n'a pas été jouée) ; le bouton « Suivant » alterne entre `L[l]` et `V[l]` (`nextScene` dans `src/game/stars.ts`).
- `src/art/kit.ts` : outils de dessin partagés (`sky`, `P` pour les personnages, `A`/`D`, `rep`, `shadow`) et `finish()` qui ajoute ombres, grain et lumière.
- `src/game/` : `puzzle.ts`, `investigate.ts`, `sound.ts` (sons + voix), `stars.ts` (étoiles dans le navigateur).
- `src/main.ts` : écrans et navigation. `index.html` + `src/styles.css` : interface.

## Règles pour dessiner une scène

- Repère **600 × 450**, lumière venant d'**en haut à gauche**.
- Intrus : `A(k, svg)` avec k = 0, 1, 2 ; explication dans `a[k]`. Leurres : `D(k, svg)` ; explication dans `d[k]`.
- **Ordre de dessin** : un intrus doit être dessiné **après** tout leurre dont la boîte englobante le recouvre (sinon la zone de clic du leurre le cache). Attention aux groupes de leurres qui réunissent des objets éloignés (ex. plusieurs tipis) : leur boîte englobante est immense. Le test e2e « aucun intrus n'est caché » le vérifie.
- Pour cacher partiellement un intrus derrière un décor, le décor doit avoir `pointer-events="none"`.
- Niveau 1 : intrus petits et de la couleur du décor, mais reconnaissables. Niveau 2 : scène plus chargée, intrus plus subtils (objet moderne dans un motif, aliment venu d'Amérique…), et au moins un **piège** (objet qui paraît moderne mais existait déjà).
- **Précision historique** : chaque explication donne une date approximative juste (« il y a environ 100 ans »), vérifiée. Phrases courtes, vocabulaire d'un enfant de 6 ans.
- Pas de personnages sous droits (dessins animés, marques), pas de caricatures des peuples représentés.

## Ajouter une époque

1. Créer `src/scenes/<id>.ts` et `src/scenes/v2/<id>.ts` (deux scènes par niveau) sur le modèle d'une époque existante.
2. L'ajouter dans `src/scenes/index.ts`.
3. `npm run check` puis `npm run test:e2e`.
