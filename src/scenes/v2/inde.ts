import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../inde.ts).
const turban = (c: string) => `<path d="M-11 -64 q0 -14 11 -14 q11 0 11 14 q-5 -4 -11 -4 q-6 0 -11 4Z" fill="${c}"/><path d="M-10 -70 q10 -6 20 0" stroke="#000" stroke-opacity=".15" stroke-width="2" fill="none"/>`;
const cypress = (x: number, y: number, h = 90) => `<g transform="translate(${x} ${y})"><rect x="-2" y="-8" width="4" height="10" fill="#6b4a24"/><path d="M0 -${h} q14 ${h * 0.45} 10 ${h - 8} h-20 q-4 ${-h * 0.55} 10 ${-h + 8}Z" fill="#2f6b3a"/><path d="M0 -${h} q14 ${h * 0.45} 10 ${h - 8} h-8 q4 ${-h * 0.5} -2 ${-h + 8}Z" fill="#000" opacity=".12"/></g>`;

const N1: Level = {
  title: 'Le jardin du palais',
  svg: sky('#7cc0ec', '#f6ecd0') + `<path d="M0 200 H600 V450 H0Z" fill="#8fbf6a"/>
${D(0, `<g transform="translate(300 196)"><rect x="-120" y="-80" width="240" height="80" fill="#b5523a"/><rect x="-120" y="-80" width="240" height="10" fill="#f4ecdc"/>${rep(5, (i) => `<path d="M${-104 + i * 44} 0 V-44 a18 22 0 0 1 36 0 V0Z" fill="#f4ecdc"/><path d="M${-98 + i * 44} 0 V-42 a12 16 0 0 1 24 0 V0Z" fill="#6a2a1e"/>`)}<path d="M-40 -80 q0 -50 40 -56 q40 6 40 56Z" fill="#f4f1ea"/><path d="M0 -136 q30 8 40 56 h-20 q-4 -40 -20 -56Z" fill="#000" opacity=".08"/><path d="M0 -136 v-16" stroke="#e3a72f" stroke-width="3"/><circle cy="-154" r="3" fill="#e3a72f"/>${rep(2, (i) => `<g transform="translate(${i ? 104 : -104} -80)"><path d="M-12 0 q0 -22 12 -26 q12 4 12 26Z" fill="#f4f1ea"/><path d="M0 -26 v-8" stroke="#e3a72f" stroke-width="2"/></g>`)}</g>`)}
<path d="M240 450 L276 200 H324 L360 450Z" fill="#cdbc98"/>
${D(1, `<path d="M258 450 L284 202 H316 L342 450Z" fill="#4f9fd0"/><path d="M290 240 h20 M282 320 h36 M270 410 h60" stroke="#a9d6f0" stroke-width="3"/>${rep(3, (i) => `<g transform="translate(300 ${250 + i * 70})"><path d="M0 0 v${-14 - i * 4}" stroke="#d8f0fb" stroke-width="2"/><path d="M0 ${-14 - i * 4} q-${8 + i * 2} 2 -${10 + i * 3} 14 M0 ${-14 - i * 4} q${8 + i * 2} 2 ${10 + i * 3} 14" stroke="#d8f0fb" stroke-width="2" fill="none"/></g>`)}`)}
${rep(4, (i) => cypress(220 - i * 50 - (i > 1 ? 10 : 0), 230 + i * 50, 70 + i * 16))}${rep(4, (i) => cypress(380 + i * 50 + (i > 1 ? 10 : 0), 230 + i * 50, 70 + i * 16))}
<g pointer-events="none">${rep(10, (i) => `<circle cx="${30 + (i % 5) * 34}" cy="${300 + Math.floor(i / 5) * 90 + (i % 2) * 10}" r="7" fill="${['#e5473a', '#f2c230', '#e57ab0'][i % 3]}"/><circle cx="${430 + (i % 5) * 34}" cy="${300 + Math.floor(i / 5) * 90 + (i % 2) * 10}" r="7" fill="${['#f2c230', '#e57ab0', '#e5473a'][i % 3]}"/>`)}</g>
${D(2, `<g transform="translate(90 150)"><path d="M0 70 v-50" stroke="#6b4a24" stroke-width="7"/><circle cx="0" cy="0" r="40" fill="#4f8a3a"/><circle cx="-14" cy="-10" r="22" fill="#5f9f45"/>${rep(2, (i) => `<g transform="translate(${-10 + i * 24} ${-2 + i * 8})"><ellipse rx="6" ry="8" fill="#5fc04a"/><path d="M0 8 l-2 14" stroke="#4fa03a" stroke-width="3"/><circle cx="1" cy="-7" r="4" fill="#5fc04a"/><path d="M4 -7 q4 0 3 3" stroke="#e5473a" stroke-width="2.5" fill="none"/></g>`)}</g>`)}
${D(3, `<g transform="translate(520 220)"><path d="M0 -70 v-30 M-30 -100 h60 M0 -100" stroke="#6b4a24" stroke-width="4"/><path d="M-30 -100 h60" stroke="#6b4a24" stroke-width="6"/><path d="M-12 -98 v62 M12 -98 v62" stroke="#c9a14a" stroke-width="2"/><rect x="-16" y="-38" width="32" height="6" fill="#a8322a"/>${P(0, -4, { sk: '#c98b55', c: '#e57ab0', robe: true, hair: '#1c1c1c', x: '<path d="M-9 -70 q9 -8 18 0 q0 10 -4 20 h-10 q-4 -10 -4 -20Z" fill="#f2c230" opacity=".6"/>' })}</g>`)}
${D(4, `${P(150, 430, { sk: '#a96a3e', c: '#f4f1ea', b: '#f4f1ea', x: turban('#e3a72f') + '<path d="M16 -28 l14 4" stroke="#a96a3e" stroke-width="5" stroke-linecap="round"/><path d="M26 -30 h26 l-4 14 h-18Z" fill="#a8752c"/>' + rep(3, (i) => `<circle cx="${32 + i * 7}" cy="-32" r="4" fill="${['#e5473a', '#f2c230', '#e57ab0'][i]}"/>`) })}`)}
${A(0, `<path d="M70 438 q20 -16 40 -6 q24 10 44 -4 q16 -10 40 2" stroke="#4f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M190 430 l10 -4 l2 6 l-10 4Z" fill="#9aa4ad"/>`)}
${A(1, `<g transform="translate(470 400)"><path d="M-30 0 L20 -46 h12 L-18 4Z" fill="#e3a72f"/><path d="M20 -46 v46 M32 -46 v46" stroke="#e5473a" stroke-width="4"/><path d="M14 -46 h24" stroke="#e5473a" stroke-width="4"/><path d="M14 -24 h24" stroke="#e5473a" stroke-width="3"/></g>`)}
${A(2, `<g transform="translate(118 70)"><ellipse rx="10" ry="13" fill="#e5473a"/><path d="M-3 -6 q-2 4 0 8" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/><path d="M0 13 l-2 4 h4Z" fill="#e5473a"/><path d="M0 17 q-6 12 2 22 q6 10 -2 20" stroke="#4a4a4a" stroke-width="1" fill="none"/></g>`)}`,
  a: [
    { n: "Tuyau d'arrosage", t: "Le tuyau d'arrosage, caché dans l'herbe ! Il existe depuis environ 150 ans. Les jardiniers des empereurs arrosaient avec l'eau des canaux." },
    { n: 'Toboggan', t: "Le toboggan en plastique ! Le plastique a été inventé il y a environ 100 ans." },
    { n: 'Ballon de baudruche', t: "Le ballon de baudruche, accroché dans l'arbre ! Il a été inventé il y a environ 200 ans." },
  ],
  d: [
    "Les empereurs construisaient de beaux pavillons en pierre rouge et en marbre blanc au milieu de leurs jardins.",
    "Les jardins des empereurs moghols avaient des canaux et des fontaines au milieu.",
    "Les perruches vertes vivaient déjà dans les arbres de l'Inde.",
    "Piège ! La balançoire existait déjà : en Inde, on s'y balançait pendant les fêtes de la saison des pluies.",
    "Le jardinier cueillait des fleurs pour décorer le palais.",
  ],
};

const N2: Level = {
  title: 'La cour des jeux',
  svg: sky('#7ab8e8', '#f6e4c0') + `<rect y="0" width="600" height="190" fill="#c8643a"/>${rep(7, (i) => `<path d="M${i * 90 - 10} 190 V70 a40 44 0 0 1 80 0 V190Z" fill="#a8482a"/><path d="M${i * 90} 190 V76 a30 34 0 0 1 60 0 V190Z" fill="#f4ecdc"/><path d="M${i * 90 + 6} 190 V80 a24 28 0 0 1 48 0 V190Z" fill="#8fc0e0" opacity=".5"/>`)}<rect y="0" width="600" height="30" fill="#b5523a"/>${rep(20, (i) => `<path d="M${i * 30} 30 l15 -14 l15 14Z" fill="#f4ecdc"/>`)}
<rect y="186" width="600" height="264" fill="#e0b48a"/>${rep(8, (i) => `<path d="M0 ${200 + i * 32} H600" stroke="#cf9f72" stroke-width="2"/>`)}
${D(0, `<g transform="translate(300 300) scale(1 .5)"><rect x="-30" y="-130" width="60" height="260" fill="#f4ecdc"/><rect x="-130" y="-30" width="260" height="60" fill="#f4ecdc"/>${rep(8, (i) => `<path d="M-30 ${-130 + i * 12.5} h60 M-130 ${-30 + (i % 5) * 15} h260" stroke="#b5523a" stroke-width="2"/>`)}<path d="M-10 -130 v100 M10 -130 v100 M-10 30 v100 M10 30 v100 M-130 -10 h100 M-130 10 h100 M30 -10 h100 M30 10 h100" stroke="#b5523a" stroke-width="2"/><rect x="-30" y="-30" width="60" height="60" fill="#b5523a"/><path d="M-30 -30 l60 60 M30 -30 l-60 60" stroke="#f4ecdc" stroke-width="3"/></g>${rep(4, (i) => `<g transform="translate(${300 + [-60, 60, 0, 0][i]} ${300 + [0, 0, -40, 40][i]})"><path d="M-6 0 q0 -16 6 -18 q6 2 6 18Z" fill="${['#e5473a', '#2f5fa8', '#f2c230', '#2f8a4a'][i]}"/><circle cy="-20" r="4" fill="${['#e5473a', '#2f5fa8', '#f2c230', '#2f8a4a'][i]}"/></g>`)}`)}
${D(1, `<g transform="translate(70 300)"><path d="M-20 0 q-4 -22 20 -22 q24 0 20 22Z" fill="#a8693a"/><ellipse cy="-22" rx="18" ry="5" fill="#efe4c8"/><path d="M-20 0 h40" stroke="#6b4a24" stroke-width="3"/>${rep(5, (i) => `<path d="M${-16 + i * 8} -20 l${(i % 2) * 2} 18" stroke="#6b4a24" stroke-width="1.2"/>`)}</g>${P(40, 318, { sk: '#a96a3e', c: '#f4f1ea', b: '#f4f1ea', x: turban('#c0392b') + '<path d="M16 -28 l12 -6" stroke="#a96a3e" stroke-width="5" stroke-linecap="round"/>' })}`)}
${D(2, `${P(130, 330, { sk: '#c98b55', c: '#2f5fa8', b: '#f4f1ea', x: turban('#f4f1ea') })}`)}
${A(0, `<g transform="translate(118 300) rotate(-30)"><path d="M-12 -4 q-6 0 -6 6 q0 6 6 6 q6 0 8 -4 l20 0 v-4 l-20 0 q-2 -4 -8 -4Z" fill="#c0392b"/><rect x="14" y="-1.6" width="22" height="3" fill="#6b4a24"/><rect x="36" y="-3" width="6" height="6" fill="#2a2a2a"/><circle cx="-8" cy="2" r="2.4" fill="#2a2a2a"/></g>`)}
${D(3, `${P(470, 330, { sk: '#a96a3e', c: '#4f7a3a', b: '#f4f1ea', x: turban('#e3a72f') + '<path d="M16 -28 l14 -14" stroke="#a96a3e" stroke-width="5" stroke-linecap="round"/><path d="M28 -44 h14 v6 h-14Z" fill="#8a5a2a"/>' })}<g transform="translate(506 272)"><ellipse rx="8" ry="10" fill="#7a5a3a"/><circle cx="2" cy="-10" r="5" fill="#7a5a3a"/><path d="M6 -10 l4 2 l-4 1Z" fill="#e3a72f"/><path d="M-6 -2 l-6 8 h8Z" fill="#5a3a2a"/></g>`)}
${D(4, `<g transform="translate(560 360)"><path d="M0 -60 v60" stroke="#c9a14a" stroke-width="3"/><path d="M0 -60 q-20 -30 0 -50 q20 20 0 50Z" fill="#2f8a6a"/><circle cy="-80" r="8" fill="#2f5fa8"/><circle cy="-80" r="4" fill="#e3a72f"/></g>${P(540, 400, { sk: '#b8794a', c: '#f4f1ea', b: '#f4f1ea', x: turban('#a8322a') + '<path d="M16 -28 l4 -20" stroke="#b8794a" stroke-width="5" stroke-linecap="round"/>' })}`)}
${D(5, `${P(230, 420, { sk: '#c98b55', c: '#e5473a', robe: true, hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l18 50 h-56Z" fill="#e5473a"/><path d="M-30 -4 h60" stroke="#e3a72f" stroke-width="3"/><path d="M-16 -28 q-16 -20 -4 -36 M16 -28 q16 -20 4 -36" stroke="#c98b55" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-10 -70 q10 -8 20 0 v26 q-10 4 -20 0Z" fill="#f2c230" opacity=".45"/>' })}`)}
${A(1, `<g transform="translate(213 359)"><rect x="-3" y="-3" width="6" height="6" rx="1" fill="#2a2a2a"/><rect x="-2" y="-2" width="4" height="4" fill="#9ac0e0"/></g>`)}
${D(6, `<g transform="translate(400 420)">${shadow(0, 2, 34, 4)}<rect x="-30" y="-16" width="60" height="16" rx="6" fill="#2f5fa8"/><path d="M-30 -10 h60" stroke="#e3a72f" stroke-width="2"/>${rep(2, (i) => `<ellipse cx="${-14 + i * 28}" cy="-20" rx="12" ry="8" fill="#e5473a"/>`)}</g>`)}
${A(2, `<g transform="translate(416 404)"><rect x="-6" y="-6" width="12" height="12" fill="#f4f1ea"/>${rep(9, (i) => `<rect x="${-6 + (i % 3) * 4}" y="${-6 + Math.floor(i / 3) * 4}" width="3.6" height="3.6" fill="${['#e5473a', '#f2c230', '#2f5fa8', '#2f8a4a', '#e5732a', '#f4f1ea'][(i * 5) % 6]}"/>`)}</g>`)}`,
  a: [
    { n: 'Guitare électrique', t: "La guitare électrique, dans les mains du musicien ! Elle a été inventée il y a environ 90 ans. Elle a besoin de l'électricité pour jouer fort." },
    { n: 'Montre', t: "La montre, au poignet de la danseuse ! La montre-bracelet existe depuis un peu plus de 100 ans." },
    { n: 'Cube casse-tête', t: "Le cube aux six couleurs, posé sur le coussin ! Ce casse-tête a été inventé il y a environ 50 ans." },
  ],
  d: [
    "Piège ! Les jeux de plateau existaient déjà : l'empereur Akbar jouait au pachisi sur un plateau géant dessiné dans le sol de son palais.",
    "Le tambour donnait le rythme de la musique et de la danse.",
    "Le musicien chantait des poèmes et des chansons pour l'empereur.",
    "Les empereurs moghols chassaient avec des faucons dressés.",
    "Le serviteur tenait un grand éventail en plumes de paon pour faire de l'air.",
    "La danseuse tournait sur elle-même au son de la musique.",
    "On s'asseyait sur de beaux coussins pour regarder les jeux.",
  ],
};

export default [N1, N2] as [Level, Level];
