/**
 * Boîte à outils de dessin partagée par toutes les scènes.
 * Toutes les scènes sont dessinées dans un repère 600 × 450.
 * Lumière : elle vient d'en haut à gauche (ombres portées vers le bas à droite).
 */

export const NS = 'http://www.w3.org/2000/svg';

/** Répète f(i) n fois et concatène. */
export const rep = (n: number, f: (i: number) => string): string =>
  Array.from({ length: n }, (_, i) => f(i)).join('');

/** Groupe d'un intrus (anachronisme) : k = 0, 1 ou 2. */
export const A = (k: number, s: string): string => `<g data-a="${k}">${s}</g>`;
/** Groupe d'un leurre (objet qui existait bien à l'époque). */
export const D = (k: number, s: string): string => `<g data-d="${k}">${s}</g>`;

/** Ciel en dégradé, avec une brume claire près de l'horizon. */
export const sky = (top: string, bottom: string): string =>
  `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>` +
  `<radialGradient id="haze" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>` +
  `<rect width="600" height="450" fill="url(#g)"/><rect width="600" height="330" fill="url(#haze)"/>`;

/** Ombre au sol (ellipse floue) sous un personnage ou un objet. */
export const shadow = (x: number, y: number, w = 18, h = 4): string =>
  `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#000" opacity=".18" filter="url(#blur2)"/>`;

export interface PersonOpts {
  /** Couleur de peau */
  sk?: string;
  /** Couleur du haut */
  c?: string;
  /** Couleur des jambes */
  b?: string;
  /** Couleur des cheveux (rien = pas de cheveux visibles, ex. coiffe) */
  hair?: string;
  /** Robe ou tunique longue (cache les jambes) */
  robe?: boolean;
  /** Couleur des chaussures */
  shoe?: string;
  /** SVG supplémentaire dans le repère du personnage (tête en 0,-61 ; mains en ±16,-28) */
  x?: string;
}

/**
 * Personnage stylisé, pieds en (x, y). Repère local : tête centrée en (0, -61),
 * épaules en (±9, -48), mains en (±16, -28). Les accessoires passés dans `x`
 * utilisent ce repère.
 */
export const P = (x: number, y: number, o: PersonOpts = {}): string => {
  const sk = o.sk || '#d39b6a';
  const c = o.c || '#2f5fa8';
  const b = o.b || '#5a4a3a';
  const shoe = o.shoe || '#3b2b1f';
  const legs = o.robe
    ? `<path d="M-10 -52 h20 l7 50 h-34Z" fill="${c}"/><path d="M3 -52 h7 l7 50 h-10Z" fill="#000" opacity=".12"/>`
    : `<rect x="-8" y="-24" width="6" height="22" fill="${b}"/><rect x="2" y="-24" width="6" height="22" fill="${b}"/><rect x="2" y="-24" width="3" height="22" fill="#000" opacity=".12"/>` +
      `<path d="M-9 -2 h8 v2 h-10Z M1 -2 h8 l1 2 h-9Z" fill="${shoe}"/>` +
      `<path d="M-10 -52 h20 l2 30 h-24Z" fill="${c}"/><path d="M3 -52 h7 l2 30 h-9Z" fill="#000" opacity=".12"/>`;
  const hair = o.hair ? `<path d="M-9 -63 q0 -10 9 -10 q9 0 9 10 q-4 -5 -9 -5 q-5 0 -9 5Z" fill="${o.hair}"/>` : '';
  return `<g transform="translate(${x} ${y})">${shadow(0, 0, 14, 3.5)}${legs}` +
    `<rect x="-3" y="-54" width="6" height="5" fill="${sk}"/>` +
    `<path d="M-9 -48 l-7 20 M9 -48 l7 20" stroke="${sk}" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="-16" cy="-27" r="3" fill="${sk}"/><circle cx="16" cy="-27" r="3" fill="${sk}"/>` +
    `<circle cx="0" cy="-61" r="9" fill="${sk}"/><path d="M4 -68 a9 9 0 0 1 0 14 a9 9 0 0 0 0 -14Z" fill="#000" opacity=".1"/>` +
    `<circle cx="-3" cy="-62" r="1.3" fill="#222"/><circle cx="3" cy="-62" r="1.3" fill="#222"/>` +
    `<path d="M-2.5 -57.5 q2.5 1.8 5 0" stroke="#000" stroke-opacity=".35" stroke-width="1" fill="none"/>` +
    `${hair}${o.x || ''}</g>`;
};

/** Petits hiéroglyphes (pour les murs égyptiens), centrés sur 0,0. */
export const glyph = [
  '<path d="M0 -7 a3.5 4 0 1 1 .1 0 M0 -3 v10 M-5 0 h10" fill="none"/>',
  '<path d="M-6 5 q1 -8 7 -7 l4 -3 l-1 4 q2 6 -6 6Z" stroke="none"/>',
  '<path d="M-7 0 q7 -7 14 0 q-7 7 -14 0Z" fill="none"/><circle r="2" stroke="none"/>',
  '<path d="M-7 1 l3 -3 l3 3 l3 -3 l3 3" fill="none"/>',
  '<path d="M-6 6 v-8 q0 -5 5 -5 h6" fill="none"/>',
];

/** Définitions partagées : ombres, flou, grain de papier, vignettage. */
const SHARED_DEFS =
  `<defs>` +
  `<filter id="ds" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="1.5" dy="2.5" stdDeviation="1.6" flood-color="#2a1a0a" flood-opacity=".22"/></filter>` +
  `<filter id="blur2"><feGaussianBlur stdDeviation="2"/></filter>` +
  `<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .18  0 0 0 0 .1  0 0 0 .55 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>` +
  `<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1a0f05" stop-opacity=".28"/></radialGradient>` +
  `<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>` +
  `</defs>`;

/**
 * Habille une scène : ombre portée sur chaque objet interactif, grain de papier,
 * lumière douce et vignettage. Les calques ajoutés ignorent les clics.
 */
export function finish(svg: string): string {
  const shaded = svg.replace(/<g data-([ad])="(\d)">/g, '<g data-$1="$2" filter="url(#ds)">');
  return `<svg xmlns="${NS}" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice">${SHARED_DEFS}${shaded}` +
    `<g pointer-events="none"><rect width="600" height="450" fill="url(#sheen)"/><rect width="600" height="450" fill="#fff" filter="url(#grain)" opacity=".5"/><rect width="600" height="450" fill="url(#vig)"/></g></svg>`;
}
