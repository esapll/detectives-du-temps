import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../romains.ts).

/** Romain allongé sur le côté, appuyé sur le coude gauche ; tête en (x, y). */
const lie = (x: number, y: number, c: string, sk = '#d39b6a', hair = '#4a3020') => `<g transform="translate(${x} ${y})">
<path d="M-6 6 q-6 14 4 22 l70 2 q8 -10 0 -18 q-30 -4 -50 -14Z" fill="${c}"/><path d="M10 26 l58 2 q6 -6 2 -12 q-20 4 -60 4Z" fill="#000" opacity=".1"/>
<path d="M-4 12 l-10 16" stroke="${sk}" stroke-width="6" stroke-linecap="round"/><path d="M8 14 q12 2 20 -6" stroke="${sk}" stroke-width="5" fill="none" stroke-linecap="round"/>
<circle cx="0" cy="0" r="9" fill="${sk}"/><path d="M-9 -2 q0 -10 9 -10 q9 0 9 8 q-5 -4 -9 -3 q-5 0 -9 5Z" fill="${hair}"/><circle cx="3" cy="-1" r="1.3" fill="#222"/></g>`;

const N1: Level = {
  title: 'Les thermes',
  svg: sky('#e9dcc4', '#f3ead8') + `<rect width="600" height="450" fill="#efe2c8"/>
<path d="M0 0 H600 V40 Q300 -10 0 40Z" fill="#d9c4a0"/>
${rep(3, (i) => `<path d="M${30 + i * 190} 230 V110 a70 70 0 0 1 140 0 V230Z" fill="#c9b08a"/><path d="M${50 + i * 190} 230 V116 a50 50 0 0 1 100 0 V230Z" fill="#8fb9d6"/><path d="M${50 + i * 190} 180 h100" stroke="#b8d6ea" stroke-width="2"/><path d="M${100 + i * 190} 66 v164" stroke="#b8d6ea" stroke-width="2"/>`)}
${rep(4, (i) => `<rect x="${8 + i * 190}" y="70" width="26" height="170" fill="#f4ecdc"/><rect x="${24 + i * 190}" y="70" width="10" height="170" fill="#000" opacity=".08"/><rect x="${2 + i * 190}" y="62" width="38" height="12" fill="#e6d8bc"/><rect x="${2 + i * 190}" y="236" width="38" height="10" fill="#e6d8bc"/>`)}
<rect y="240" width="600" height="210" fill="#d8c3a0"/>${rep(12, (i) => `<path d="M${i * 54} 240 L${i * 70 - 80} 450" stroke="#c8b08a" stroke-width="1.5"/>`)}${rep(5, (i) => `<path d="M0 ${260 + i * 40} H600" stroke="#c8b08a" stroke-width="1.5"/>`)}
${D(0, `<path d="M96 290 H500 L540 360 H56Z" fill="#e6d8bc"/><path d="M110 296 H486 L520 352 H76Z" fill="#4f9fd0"/><path d="M130 312 h80 M300 322 h110 M180 338 h120" stroke="#a9d6f0" stroke-width="3" stroke-linecap="round" opacity=".8"/>${rep(4, (i) => `<g transform="translate(${170 + i * 90} ${320 + (i % 2) * 10})"><circle r="9" fill="${['#d39b6a', '#c98b55', '#e0b088', '#b8794a'][i]}"/><path d="M-9 -2 q0 -10 9 -10 q9 0 9 8 q-5 -4 -9 -3 q-5 0 -9 5Z" fill="${['#4a3020', '#1c1c1c', '#7a4a2a', '#2a1a10'][i]}"/><path d="M-14 6 q14 6 28 0" stroke="#a9d6f0" stroke-width="2" fill="none"/></g>`)}`)}
${D(1, `<rect x="250" y="200" width="56" height="50" fill="#e6d8bc"/><rect x="246" y="196" width="64" height="8" fill="#f4ecdc"/>${P(278, 198, { sk: '#f2ede2', c: '#f2ede2', robe: true, hair: '#e6dfd0', x: '<path d="M-16 -28 l-6 -26" stroke="#f2ede2" stroke-width="5" stroke-linecap="round"/>' })}<g transform="translate(278 198)"><path d="M-10 -52 h20 l7 50 h-34Z" fill="#000" opacity=".06"/></g>`)}
${D(2, `<g transform="translate(300 404)"><ellipse rx="96" ry="26" fill="#f4ecdc"/><ellipse rx="86" ry="20" fill="#3d7fb0" opacity=".25"/><path d="M-52 4 q22 -24 50 -6 q-6 6 -14 6 l-8 8 l-2 -8 q-14 4 -26 0Z" fill="#2f6b9a"/><path d="M8 -2 q22 -20 46 -2 q-6 6 -14 4 l-6 8 l-4 -8 q-12 2 -22 -2Z" fill="#2f6b9a"/><path d="M-92 0 h184" stroke="#c0703a" stroke-width="2" stroke-dasharray="6 5" opacity=".7"/></g>`)}
${D(3, `<g transform="translate(560 380)"><path d="M-14 0 q-10 -30 0 -48 h28 q10 18 0 48Z" fill="#c0703a"/><rect x="-6" y="-58" width="12" height="11" fill="#a65a2a"/><path d="M-6 -54 q-14 6 -8 18 M6 -54 q14 6 8 18" stroke="#a65a2a" stroke-width="3" fill="none"/><path d="M14 -10 q22 -4 24 -22" stroke="#9aa4ad" stroke-width="4" fill="none" stroke-linecap="round"/></g>`)}
${D(4, `<rect x="458" y="196" width="60" height="8" fill="#c9b08a"/><g transform="translate(488 196)"><path d="M-14 0 q0 -10 14 -10 q12 0 18 6 l-6 4Z" fill="#c0703a"/><path d="M16 -6 q4 -12 -2 -18 q6 6 8 12" fill="#ffb03a"/></g>`)}
${P(80, 420, { sk: '#c98b55', c: '#f4f1ea', b: '#c98b55', hair: '#1c1c1c', x: '<path d="M-10 -52 l20 0 l2 34 h-24Z" fill="#f4f1ea"/>' })}
${A(1, `<g transform="translate(468 236)"><path d="M0 -8 h22 a8 8 0 0 1 0 16 h-22Z" fill="#c9b08a"/><circle cx="22" cy="0" r="5" fill="#b59a72"/><path d="M4 8 l-4 18 h8 l2 -18Z" fill="#c9b08a"/><path d="M4 26 q-6 10 -18 8" stroke="#6b5a44" stroke-width="2" fill="none"/></g>`)}
${A(0, `<g transform="translate(150 380)"><path d="M0 0 q-6 -12 2 -18 q8 4 4 18Z" fill="#e57a3a"/><path d="M12 2 q-6 -12 2 -18 q8 4 4 18Z" fill="#e57a3a"/><path d="M2 -12 l1 6 M14 -10 l1 6" stroke="#fff" stroke-width="1.6"/></g>`)}
${A(2, `<g transform="translate(522 356)"><rect x="-6" y="-24" width="12" height="24" rx="3" fill="#7fc0d8"/><rect x="-3" y="-30" width="6" height="7" fill="#e6d8bc"/><rect x="-4" y="-16" width="8" height="7" fill="#f4ecdc" opacity=".8"/></g>`)}`,
  a: [
    { n: 'Tongs', t: "Les tongs en plastique ! Elles existent depuis environ 70 ans. Aux thermes, les Romains portaient des sandales en bois, car le sol était très chaud." },
    { n: 'Sèche-cheveux', t: "Le sèche-cheveux, posé près de la lampe ! Il a été inventé il y a environ 100 ans et il marche à l'électricité. Les Romains n'avaient pas l'électricité." },
    { n: 'Flacon de shampoing', t: "Le flacon de shampoing en plastique ! Le plastique existe depuis environ 100 ans. Les Romains se lavaient avec de l'huile d'olive." },
  ],
  d: [
    "Les thermes existaient : c'étaient de grands bains publics, avec de l'eau chaude et de l'eau froide.",
    "Les Romains aimaient décorer leurs bâtiments avec des statues de marbre.",
    "Les mosaïques sont des dessins faits avec des milliers de petits cailloux colorés. Ici, des dauphins !",
    "Les Romains se frottaient le corps avec de l'huile, puis la raclaient avec une petite lame courbe, le strigile.",
    "Les lampes à huile éclairaient les pièces. On y faisait brûler de l'huile d'olive.",
  ],
};

const N2: Level = {
  title: 'Le banquet',
  svg: sky('#d9c4a0', '#efe2c8') + `<rect width="600" height="260" fill="#a8322a"/><rect y="0" width="600" height="26" fill="#2a2a2a"/>${rep(15, (i) => `<rect x="${i * 40 + 6}" y="8" width="28" height="10" fill="#e3a72f"/>`)}
${D(4, `<rect x="36" y="44" width="250" height="150" fill="#e9dcc0"/><rect x="36" y="44" width="250" height="150" fill="none" stroke="#2a2a2a" stroke-width="6"/><path d="M36 170 q60 -20 120 0 t130 -4 V194 H36Z" fill="#7aa35a"/>${rep(3, (i) => `<g transform="translate(${80 + i * 80} 150)"><path d="M0 0 v-60" stroke="#6b4a24" stroke-width="5"/><circle cy="-70" r="${24 - i * 3}" fill="#5f8f45"/>${rep(3, (k) => `<circle cx="${-10 + k * 10}" cy="${-70 + (k % 2) * 8}" r="3" fill="#e3a72f"/>`)}</g>`)}<g transform="translate(160 84)"><path d="M0 0 q10 -8 18 0 q-8 2 -10 6Z" fill="#3a5f8a"/><path d="M14 -2 l6 -2" stroke="#e3a72f" stroke-width="2"/></g>`)}
${A(1, `<g transform="translate(116 126) rotate(30)"><path d="M0 -12 q5 6 5 16 h-10 q0 -10 5 -16Z" fill="#e9dcc0" stroke="#6b5a44" stroke-width="1.2"/><path d="M-5 4 l-3 5 h4Z M5 4 l3 5 h-4Z" fill="#6b5a44"/><circle cx="0" cy="-2" r="1.6" fill="#6b5a44"/><path d="M-2 9 l2 5 l2 -5" fill="#e3a72f"/></g>`)}
${rep(2, (i) => `<rect x="${330 + i * 150}" y="40" width="22" height="220" fill="#efe2c8"/><rect x="${344 + i * 150}" y="40" width="8" height="220" fill="#000" opacity=".08"/>`)}
<rect x="352" y="40" width="128" height="220" fill="#7a2420"/><path d="M352 260 V140 a64 64 0 0 1 128 0 V260Z" fill="#3a1a14"/>
<rect y="250" width="600" height="200" fill="#d8c3a0"/>${rep(8, (i) => `<rect x="${i * 80}" y="250" width="40" height="200" fill="#cdb590" opacity=".5"/>`)}

${D(0, `<rect x="20" y="300" width="230" height="40" rx="8" fill="#8a5a2a"/><rect x="20" y="294" width="230" height="16" rx="8" fill="#c0392b"/><rect x="30" y="340" width="12" height="30" fill="#6b4a24"/><rect x="228" y="340" width="12" height="30" fill="#6b4a24"/><path d="M14 270 q-4 30 8 34 h20 q-4 -20 -10 -34Z" fill="#a8693a"/>${lie(46, 262, '#f4f1ea')}${lie(140, 262, '#e3a72f', '#c98b55', '#1c1c1c')}`)}
${D(7, `<rect x="438" y="306" width="150" height="36" rx="8" fill="#8a5a2a"/><rect x="438" y="300" width="150" height="16" rx="8" fill="#2f5fa8"/>${lie(470, 268, '#efe6cf', '#e0b088', '#7a4a2a')}<g transform="translate(530 284)"><path d="M0 0 q-8 -24 6 -34 q10 12 4 34Z" fill="none" stroke="#c9a14a" stroke-width="3"/><path d="M2 -4 l2 -26 M5 -4 l2 -24 M8 -4 l0 -20" stroke="#f4ecdc" stroke-width="1"/></g>`)}
<rect x="230" y="352" width="200" height="14" rx="4" fill="#6b4a24"/><rect x="246" y="366" width="10" height="36" fill="#5a3a1a"/><rect x="404" y="366" width="10" height="36" fill="#5a3a1a"/>
${D(1, `<ellipse cx="292" cy="350" rx="40" ry="8" fill="#c9a14a"/>${rep(6, (i) => `<circle cx="${270 + (i % 3) * 10}" cy="${340 - Math.floor(i / 3) * 8}" r="5" fill="#6b3a7a"/>`)}${rep(3, (i) => `<path d="M${296 + i * 10} 348 q-6 -6 0 -12 q6 6 0 12Z" fill="#7a4a6a"/>`)}`)}
${A(0, `<g transform="translate(322 334)"><ellipse rx="7" ry="10" fill="#d9a03a"/>${rep(3, (r) => `<path d="M-6 ${-5 + r * 5} l12 4 M6 ${-5 + r * 5} l-12 4" stroke="#a8752c" stroke-width=".9"/>`)}<path d="M0 -10 l-5 -8 M0 -10 l0 -10 M0 -10 l5 -8" stroke="#4f8a3a" stroke-width="2.4" stroke-linecap="round"/></g>`)}
${D(2, `<g transform="translate(372 350)"><path d="M-6 0 q-4 -10 0 -18 h12 q4 8 0 18Z" fill="#a9d6c8" opacity=".75"/><path d="M-2 -18 v-12 h4 v12" fill="#a9d6c8" opacity=".75"/><path d="M14 0 l-4 -16 h14 l-4 16Z" fill="#b8e0ea" opacity=".75"/><path d="M-3 -14 v10" stroke="#fff" stroke-width="1.4" opacity=".8"/></g>`)}
${A(2, `<path d="M394 336 l6 -24" stroke="#f4f1ea" stroke-width="2.4"/><path d="M394 336 l6 -24" stroke="#e5473a" stroke-width="2.4" stroke-dasharray="3 3"/>`)}
${D(3, `<g transform="translate(424 260)"><path d="M0 120 v-110" stroke="#c9a14a" stroke-width="4"/><path d="M-14 120 h28 l-14 -10Z" fill="#c9a14a"/><path d="M-10 10 h20 l-4 -6 h-12Z" fill="#c9a14a"/><path d="M0 4 q-6 -10 0 -18 q6 8 0 18Z" fill="#ffb03a"/></g>`)}
${D(5, `${P(520, 430, { sk: '#b8794a', c: '#e9dcc0', robe: true, hair: '#1c1c1c', x: '<path d="M16 -28 v-26" stroke="#b8794a" stroke-width="5" stroke-linecap="round"/><ellipse cx="20" cy="-56" rx="22" ry="5" fill="#c9a14a"/><ellipse cx="20" cy="-62" rx="12" ry="7" fill="#b5653a"/>' })}`)}
${D(6, `<g transform="translate(318 424)"><rect x="-56" y="-10" width="112" height="34" fill="#efe2c8" stroke="#2a2a2a" stroke-width="3"/><path d="M-30 18 q-4 -14 10 -16 q14 -2 24 4 l10 -6 l4 4 l-6 6 q4 8 -4 10 l-4 -2 v6 h-4 v-6 h-18 v6 h-4 v-6Z" fill="#2a2a2a"/><path d="M-50 -2 h40" stroke="#a8322a" stroke-width="3"/></g>`)}
${P(120, 440, { sk: '#d39b6a', c: '#f4f1ea', robe: true, hair: '#4a3020', x: '<path d="M10 -50 L-10 -20 L-8 -14 L10 -42Z" fill="#7b3fa0"/>' })}`,
  a: [
    { n: 'Ananas', t: "L'ananas, au milieu des raisins ! Il vient d'Amérique. Il est arrivé en Europe il y a environ 500 ans, bien après les Romains." },
    { n: 'Fusée', t: "La fusée, peinte au milieu des oiseaux ! La première fusée est allée dans l'espace il y a environ 70 ans." },
    { n: 'Paille en plastique', t: "La paille en plastique rayée ! Elle existe depuis environ 60 ans. Les Romains buvaient directement dans leur coupe." },
  ],
  d: [
    "Les Romains mangeaient allongés sur des lits pendant les banquets.",
    "Les Romains adoraient les raisins et les figues.",
    "Piège ! Le verre existait déjà : les Romains savaient souffler le verre pour faire des bouteilles et des gobelets.",
    "Le grand chandelier portait une lampe à huile pour éclairer le repas.",
    "Les Romains peignaient des jardins et des oiseaux sur leurs murs : ce sont des fresques.",
    "Un serviteur apporte les plats du banquet.",
    "Cette mosaïque de chien disait aux visiteurs : « Attention au chien ! »",
    "On jouait de la lyre pendant les banquets. C'est un instrument à cordes.",
  ],
};

export default [N1, N2] as [Level, Level];
