/** Étoiles gagnées, gardées dans le navigateur (clé : "<époque>-<niveau>"). */

const KEY = 'detectives-stars';
let stars: Record<string, number> = {};
try { stars = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { stars = {}; }

/** Ancien format (une seule note par époque) → niveau 1. */
export function migrate(ids: string[]): void {
  ids.forEach((id) => { if (stars[id] && !stars[id + '-0']) stars[id + '-0'] = stars[id]; });
}

export const getStars = (id: string, level: number): number => stars[`${id}-${level}`] || 0;

export function saveStars(id: string, level: number, k: number): void {
  const key = `${id}-${level}`;
  stars[key] = Math.max(stars[key] || 0, k);
  try { localStorage.setItem(KEY, JSON.stringify(stars)); } catch { /* stockage indisponible */ }
}

export const starStr = (k: number): string => '★'.repeat(k) + `<span class="e">${'★'.repeat(3 - k)}</span>`;

/** 3 étoiles, moins 1 par indice, moins 1 à partir de 3 erreurs ; jamais moins d'1. */
export const score = (hints: number, errs: number): number => Math.max(1, 3 - hints - (errs >= 3 ? 1 : 0));

/**
 * Scène à jouer pour ce niveau : 1 = la deuxième scène (V), 0 = la première (L).
 * Sans choix, on commence par la deuxième (la plus récente), puis on alterne à chaque partie.
 * Si l'enfant touche une scène précise à l'accueil (chosen), la suivante sera l'autre.
 */
const SKEY = 'detectives-scene';
let scenes: Record<string, number> = {};
try { scenes = JSON.parse(localStorage.getItem(SKEY) || '{}'); } catch { scenes = {}; }

export function nextScene(id: string, level: number, chosen?: 0 | 1): 0 | 1 {
  const key = `${id}-${level}`;
  const v = chosen ?? (scenes[key] === 0 ? 0 : 1);
  scenes[key] = 1 - v;
  scenes[`${key}-${v}-vu`] = 1;
  try { localStorage.setItem(SKEY, JSON.stringify(scenes)); } catch { /* stockage indisponible */ }
  return v;
}

/** Vrai si cette scène n'a encore jamais été jouée sur cet appareil (étiquette « Nouveau » sur les deuxièmes scènes). */
export const isNew = (id: string, level: number, v: 0 | 1): boolean => !scenes[`${id}-${level}-${v}-vu`];
