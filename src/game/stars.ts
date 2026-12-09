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
