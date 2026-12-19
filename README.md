# Les Détectives du Temps

Un jeu d'histoire pour les enfants (dès 6 ans) : on recolle une image comme un puzzle, puis on mène l'enquête pour trouver les **3 objets qui n'existaient pas à cette époque**.

**8 époques × 2 niveaux**, et **deux scènes par niveau** (32 illustrations) : Égyptiens, Romains, chevaliers, Far West, Napoléon, Inde, Chine, Amérindiens. On choisit la scène à l'accueil ; les nouvelles portent l'étiquette « Nouveau ».

- Puzzle de 9 ou 16 pièces, à glisser ou à toucher ; au niveau 2, certaines pièces sont à l'envers.
- Explications lues à voix haute pour chaque trouvaille et chaque erreur.
- Des « pièges » : des objets qui ont l'air modernes mais existaient déjà (train à vapeur au Far West, montgolfière sous Napoléon…).
- Indices, étoiles, progression gardée sur l'appareil. Installable sur tablette (PWA).

## Lancer le jeu

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée (sur la tablette : l'adresse « Network »).

## Vérifier

```bash
npm run check      # types, tests des scènes, build
npm run test:e2e   # joue tous les niveaux automatiquement
```

Voir `CLAUDE.md` pour l'organisation du code et les règles de dessin des scènes.
