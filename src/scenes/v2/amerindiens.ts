import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../amerindiens.ts).
const ladder = (x: number, y: number, h: number) => `<g transform="translate(${x} ${y})"><path d="M0 0 L4 ${-h} M16 0 L20 ${-h}" stroke="#7a5230" stroke-width="3.5"/>${rep(Math.floor(h / 14), (i) => `<path d="M${1 + i * 0.3} ${-8 - i * 14} h${15}" stroke="#7a5230" stroke-width="2.5"/>`)}</g>`;
const turkey = (x: number, y: number) => `<g transform="translate(${x} ${y})">${shadow(0, 0, 10, 2)}<path d="M-14 -10 q-6 -16 4 -22 q6 10 2 22Z" fill="#6b4a2a"/><ellipse cx="0" cy="-10" rx="10" ry="8" fill="#4a3a2a"/><path d="M6 -14 q6 -12 2 -18" stroke="#4a3a2a" stroke-width="4" fill="none"/><circle cx="8" cy="-32" r="3" fill="#8aa0b0"/><path d="M9 -30 q2 4 -1 6" stroke="#c0392b" stroke-width="2" fill="none"/><path d="M-2 -2 v4 M2 -2 v4" stroke="#c9a14a" stroke-width="1.6"/></g>`;

const N1: Level = {
  title: 'Le village pueblo',
  svg: sky('#6fb6ea', '#fbe2b4') + `<path d="M0 180 h70 v-40 h120 v40 h40 v14 H0Z M400 186 l40 -60 h80 l40 60Z" fill="#c8754a" opacity=".8"/>
<path d="M0 190 Q300 176 600 190 V450 H0Z" fill="#e2bd86"/>
${D(0, `<g><rect x="40" y="170" width="300" height="110" fill="#d9a46e"/><rect x="90" y="110" width="200" height="62" fill="#e0ae78"/><rect x="150" y="66" width="100" height="46" fill="#e6b886"/><path d="M40 170 h300 M90 110 h200 M150 66 h100" stroke="#b9824e" stroke-width="5"/>${rep(10, (i) => `<rect x="${48 + i * 30}" y="166" width="4" height="8" fill="#7a5230"/>`)}${rep(3, (i) => `<rect x="${70 + i * 100}" y="216" width="26" height="40" fill="#5a3a20"/>`)}${rep(2, (i) => `<rect x="${120 + i * 110}" y="130" width="22" height="22" fill="#5a3a20"/>`)}<rect x="186" y="80" width="20" height="20" fill="#5a3a20"/>${ladder(110, 172, 64)}${ladder(250, 112, 48)}${ladder(300, 282, 70)}<path d="M270 280 h70 v-110" fill="#000" opacity=".08"/></g>`)}
${A(0, `<g transform="translate(230 196)"><rect x="-14" y="-10" width="28" height="18" rx="2" fill="#d6cbb8"/>${rep(5, (i) => `<path d="M-10 ${-6 + i * 3} h20" stroke="#a89c88" stroke-width="1.2"/>`)}</g>`)}
${D(1, `<g>${rep(12, (i) => `<g transform="translate(${400 + (i % 6) * 32} ${250 + Math.floor(i / 6) * 50})"><path d="M0 0 v-46" stroke="#5f8f45" stroke-width="3"/><path d="M0 -14 q-16 -6 -20 4 M0 -24 q16 -6 20 4 M0 -34 q-14 -8 -16 0" stroke="#6fa04a" stroke-width="3" fill="none"/><ellipse cx="4" cy="-28" rx="3" ry="8" fill="#e8c24a"/></g>`)}</g>`)}
${D(2, `${rep(3, (i) => `<g transform="translate(${70 + i * 34} ${330 + (i % 2) * 6})"><path d="M-14 0 q-10 -22 0 -30 h28 q10 8 0 30Z" fill="#efe4c8"/><path d="M-16 -18 h32" stroke="#2a2a2a" stroke-width="2"/><path d="M-12 -12 l6 -6 l6 6 l6 -6 l6 6" stroke="#a8322a" stroke-width="1.8" fill="none"/><ellipse cx="0" cy="-30" rx="10" ry="3" fill="#c9a876"/></g>`)}`)}
${D(3, `${turkey(470, 370)}${turkey(510, 382)}`)}
${D(4, `${P(200, 400, { sk: '#b8794a', c: '#2a2a3a', robe: true, hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l7 50 h-34Z" fill="#2a2a3a"/><path d="M-12 -34 h24" stroke="#a8322a" stroke-width="5"/><path d="M-9 -70 q-4 8 -3 18 M9 -70 q4 8 3 18" stroke="#1c1c1c" stroke-width="5"/>' })}<g transform="translate(240 398)"><rect x="-18" y="-10" width="36" height="12" rx="3" fill="#8a8a7a"/><ellipse cx="0" cy="-12" rx="12" ry="4" fill="#efd27a"/></g>`)}
${D(5, `${P(380, 420, { sk: '#b8794a', c: '#f4f1ea', b: '#f4f1ea', hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l2 30 h-24Z" fill="#f4f1ea"/><path d="M-10 -66 h20" stroke="#a8322a" stroke-width="4"/><path d="M-12 -26 h24" stroke="#2f7fb8" stroke-width="3"/>' })}`)}
${A(1, `<g transform="translate(380 420)"><path d="M-8 -62 h6 v4 h-6Z M2 -62 h6 v4 h-6Z" fill="#1c1c1c"/><path d="M-2 -61 h4" stroke="#1c1c1c" stroke-width="1.4"/></g>`)}
${A(2, `<g transform="translate(560 430)"><path d="M-14 0 l2 -24 h24 l2 24Z" fill="#f4f1ea" opacity=".9"/><path d="M-8 -24 q0 -10 8 -10 q8 0 8 10" fill="none" stroke="#f4f1ea" stroke-width="3"/><circle cx="0" cy="-12" r="5" fill="none" stroke="#e5473a" stroke-width="2"/></g>`)}`,
  a: [
    { n: 'Climatiseur', t: "Le climatiseur, accroché au mur ! Il a été inventé il y a environ 120 ans. Les murs épais en terre gardaient les maisons fraîches." },
    { n: 'Lunettes de soleil', t: "Les lunettes de soleil, sur le nez de l'homme ! Elles existent depuis environ 100 ans." },
    { n: 'Sac en plastique', t: "Le sac en plastique ! Il existe depuis environ 60 ans. Les Pueblos portaient les choses dans des paniers et des poteries." },
  ],
  d: [
    "Les Pueblos construisaient de grandes maisons en terre, sur plusieurs étages. On montait d'un étage à l'autre avec des échelles.",
    "Le maïs vient d'Amérique : les Pueblos le cultivaient dans leurs champs.",
    "Les poteries peintes servaient à garder l'eau et la nourriture.",
    "Les Pueblos élevaient déjà des dindons, pour leurs plumes et leur viande.",
    "La femme écrase les grains de maïs sur une pierre plate pour faire de la farine.",
    "Les Pueblos tissaient des vêtements en coton.",
  ],
};

const N2: Level = {
  title: 'La côte du Nord-Ouest',
  svg: sky('#8fb6d6', '#e6eef2') + `<path d="M0 160 L80 90 L150 140 L230 70 L320 150 L400 100 L480 150 L560 90 L600 120 V190 H0Z" fill="#6a8a9a"/><path d="M0 170 q100 -30 200 -10 t200 0 t200 -10 V200 H0Z" fill="#2f5f4a"/>${rep(14, (i) => `<path d="M${i * 46 - 10} 190 l14 -40 l14 40Z" fill="#244a3a"/>`)}
<rect y="190" width="600" height="110" fill="#4a7a9a"/>${rep(7, (i) => `<path d="M${i * 90} ${206 + (i % 3) * 26} q20 -6 40 0" stroke="#9ac0d8" stroke-width="2.5" fill="none"/>`)}
${D(6, `<g transform="translate(500 230)"><path d="M0 0 q4 -30 14 -36 q-2 20 4 36Z" fill="#1c1c1c"/><path d="M-30 4 q30 -10 60 0" stroke="#1c1c1c" stroke-width="5" fill="none"/></g>`)}
<path d="M0 290 Q300 270 600 290 V450 H0Z" fill="#b8a888"/>${rep(10, (i) => `<ellipse cx="${30 + i * 62}" cy="${330 + (i % 3) * 36}" rx="12" ry="5" fill="#9a8a6a"/>`)}
${D(0, `<g><path d="M30 300 V200 L170 170 L310 200 V300Z" fill="#8a5a3a"/>${rep(14, (i) => `<path d="M${40 + i * 20} ${300} V${197 - Math.abs(i - 6.5) * 3.6}" stroke="#6b3e22" stroke-width="2"/>`)}<path d="M20 202 L170 166 L320 202" stroke="#5a3418" stroke-width="8" fill="none"/><path d="M110 240 q60 -50 120 0 q-60 30 -120 0Z" fill="#1c1c1c" opacity=".85"/><circle cx="150" cy="236" r="8" fill="#c0392b"/><circle cx="190" cy="236" r="8" fill="#c0392b"/><path d="M130 254 q40 16 80 0" stroke="#f4f1ea" stroke-width="4" fill="none"/><ellipse cx="170" cy="286" rx="16" ry="14" fill="#2a1a10"/></g>`)}
${D(1, `<g transform="translate(350 300)"><rect x="-14" y="-160" width="28" height="160" fill="#a8693a"/><path d="M-20 -150 q20 -24 40 0 l-6 10 h-28Z" fill="#1c1c1c"/><circle cx="-6" cy="-140" r="4" fill="#f4f1ea"/><circle cx="6" cy="-140" r="4" fill="#f4f1ea"/><path d="M-16 -150 l-22 -6 l8 12 M16 -150 l22 -6 l-8 12" fill="#1c1c1c"/><path d="M-14 -110 q14 -14 28 0 v20 h-28Z" fill="#c0392b"/><circle cx="-5" cy="-102" r="3" fill="#1c1c1c"/><circle cx="5" cy="-102" r="3" fill="#1c1c1c"/><path d="M-14 -70 h28 v34 h-28Z" fill="#2f5f6a"/><path d="M-8 -60 h16 M-10 -48 q10 8 20 0" stroke="#f4f1ea" stroke-width="3" fill="none"/></g>`)}
${D(3, `<g transform="translate(440 300)"><path d="M0 0 v-70 M90 0 v-70 M-6 -66 h102 M-6 -40 h102" stroke="#6b4a24" stroke-width="4"/>${rep(5, (i) => `<path d="M${8 + i * 17} -64 q6 6 0 22 q-6 -16 0 -22Z" fill="#d8603a"/><path d="M${8 + i * 17} -38 q6 6 0 22 q-6 -16 0 -22Z" fill="#c9503a"/>`)}</g>`)}
${D(2, `<g transform="translate(180 360)"><path d="M-110 0 q110 34 220 0 l12 -20 q-120 20 -244 0Z" fill="#7a4a2a"/><path d="M-122 -20 q-8 -14 -2 -26 l14 24Z M122 -20 q10 -14 2 -26 l-14 24Z" fill="#7a4a2a"/><path d="M-100 -8 q100 20 200 0" stroke="#c0392b" stroke-width="3" fill="none"/><path d="M-60 -2 c10 -10 20 10 30 0 M30 -2 c10 -10 20 10 30 0" stroke="#1c1c1c" stroke-width="2" fill="none"/></g>`)}
${D(5, `${P(320, 430, { sk: '#b8794a', c: '#6b3e22', b: '#6b3e22', hair: '#1c1c1c', x: '<path d="M-12 -52 h24 l6 36 h-36Z" fill="#a8693a"/><path d="M-16 -28 l-26 -60" stroke="#8a6a42" stroke-width="3"/><path d="M-42 -88 l-4 -10 l8 6Z" fill="#cfc4ae"/>' })}`)}
${D(4, `${P(530, 430, { sk: '#b8794a', c: '#2a3a4a', b: '#2a3a4a', hair: '#1c1c1c', x: '<path d="M-12 -52 h24 l6 36 h-36Z" fill="#2a3a4a"/><path d="M-12 -30 h24" stroke="#c0392b" stroke-width="3"/><path d="M-22 -66 q22 -26 44 0 q-22 -4 -44 0Z" fill="#c9a876"/><path d="M-18 -68 q18 -6 36 0" stroke="#8a6a42" stroke-width="1.5" fill="none"/>' })}`)}
<g pointer-events="none"><path d="M420 400 q20 -30 40 0Z" fill="#ff9a3a"/><path d="M430 400 q10 -18 20 0Z" fill="#ffd24a"/><path d="M412 402 h56" stroke="#5a3a1a" stroke-width="5"/></g>
${A(0, `<g transform="translate(80 420)"><rect x="-22" y="-26" width="44" height="26" rx="4" fill="#3a7ab0"/><rect x="-24" y="-30" width="48" height="8" rx="3" fill="#f4f1ea"/><rect x="-8" y="-34" width="16" height="4" rx="2" fill="#f4f1ea"/></g>`)}
${A(1, `<g transform="translate(320 430)"><path d="M-9 -24 v22 h-3 v2 h10 v-24Z M1 -24 v24 h10 v-2 h-3 v-22Z" fill="#c9b83a"/></g>`)}
${A(2, `<g transform="translate(478 410) rotate(-20)"><rect x="-3" y="-9" width="6" height="14" rx="1.6" fill="#e5473a"/><rect x="-3" y="-11" width="6" height="3" fill="#9aa4ad"/></g>`)}`,
  a: [
    { n: 'Glacière', t: "La glacière en plastique ! Elle existe depuis environ 60 ans. Les peuples de la côte faisaient sécher ou fumer le poisson pour le garder." },
    { n: 'Bottes en caoutchouc', t: "Les bottes en caoutchouc, aux pieds du pêcheur ! Elles ont été inventées il y a environ 170 ans." },
    { n: 'Briquet', t: "Le briquet en plastique, près du feu ! Il existe depuis environ 50 ans. Pour allumer le feu, on frottait deux morceaux de bois." },
  ],
  d: [
    "Les grandes maisons en planches de cèdre abritaient plusieurs familles. On peignait des animaux sur leur façade.",
    "Les peuples de la côte sculptaient de grands poteaux en cèdre, avec des animaux superposés.",
    "Le grand canoë était creusé dans un seul tronc d'arbre.",
    "On faisait sécher le saumon sur des perches pour le manger pendant l'hiver.",
    "Piège ! Ce chapeau tressé contre la pluie existait déjà : il était fait de racines d'arbre.",
    "Le pêcheur attrapait les poissons avec un harpon.",
    "Les orques nagent le long de cette côte. On les voyait souvent depuis le village.",
  ],
};

export default [N1, N2] as [Level, Level];
