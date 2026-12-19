/** Un objet anachronique à trouver dans la scène. */
export interface Intrus {
  /** Nom court affiché dans les cases (« Avion »). */
  n: string;
  /** Explication lue à voix haute quand l'enfant le trouve. */
  t: string;
}

/** Une scène = un niveau d'une époque. */
export interface Level {
  /** Sous-titre du niveau (facultatif pour le niveau 1). */
  title?: string;
  /** Contenu SVG brut (viewBox 0 0 600 450), sans la balise <svg>. */
  svg: string;
  /** Exactement 3 intrus ; a[i] correspond au groupe data-a="i". */
  a: [Intrus, Intrus, Intrus];
  /** Explications des leurres ; d[i] correspond au groupe data-d="i". */
  d: string[];
  /* Calculés au démarrage */
  full?: string;
  src?: string;
  url?: string;
}

export interface Theme {
  id: string;
  name: string;
  era: string;
  /** Fin de phrase : « trouve les 3 objets qui n'existaient pas … ». */
  when: string;
  /** Scène principale de chaque niveau : L[0] = niveau 1, L[1] = niveau 2. */
  L: [Level, Level];
  /** Deuxième scène de chaque niveau ; le jeu alterne entre L[l] et V[l] à chaque partie. */
  V: [Level, Level];
}
