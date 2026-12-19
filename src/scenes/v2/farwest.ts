import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../farwest.ts).
const hat = (c = '#8a5a2a') => `<path d="M-16 -68 q16 -6 32 0 q-4 4 -16 4 q-12 0 -16 -4Z" fill="${c}"/><path d="M-9 -68 q0 -12 9 -12 q9 0 9 12Z" fill="${c}"/><path d="M-9 -71 h18" stroke="#3a2a1a" stroke-width="2"/>`;
const horse = (x: number, y: number, c: string, flip = false) => `<g transform="translate(${x} ${y})${flip ? ' scale(-1 1)' : ''}">${shadow(0, 0, 36, 5)}
<path d="M-26 -30 v30 M-16 -30 v30 M18 -30 v30 M26 -30 v30" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-26 -2 v2 M18 -2 v2" stroke="#2a1a10" stroke-width="6"/>
<ellipse cx="0" cy="-38" rx="34" ry="14" fill="${c}"/><path d="M24 -44 l14 -26 q8 -4 14 4 l2 10 q-2 6 -10 4 l-8 -4 l-6 18Z" fill="${c}"/><path d="M30 -52 l10 -20 q-12 0 -16 14Z" fill="#2a1a10"/><circle cx="46" cy="-66" r="1.6" fill="#111"/>
<path d="M-34 -40 q-14 6 -12 26" stroke="#2a1a10" stroke-width="5" fill="none" stroke-linecap="round"/></g>`;

const N1: Level = {
  title: 'Le ranch',
  svg: sky('#7bb8e8', '#fbdcae') + `<circle cx="510" cy="66" r="30" fill="#ffd24a"/>
<path d="M0 190 h40 v-40 h70 v40 h30 v20 H0Z M380 200 h30 v-56 h90 v56 h40 v14 H380Z" fill="#c8643a"/><path d="M40 150 h70 v4 h-70Z M410 144 h90 v4 h-90Z" fill="#e0855a"/>
<path d="M0 206 Q200 190 400 206 T600 200 V450 H0Z" fill="#e2b77a"/><path d="M0 300 Q300 280 600 300 V450 H0Z" fill="#d9a865"/>
${rep(14, (i) => `<path d="M${20 + i * 44} ${236 + (i % 3) * 30} q4 -8 8 0 q4 -8 8 0" stroke="#9aa86a" stroke-width="2" fill="none"/>`)}
${D(2, `<path d="M40 300 V200 L110 160 L180 200 V300Z" fill="#a8322a"/><path d="M110 160 L180 200 V300 H130 V190Z" fill="#000" opacity=".12"/><path d="M30 204 L110 156 L190 204" stroke="#efe4c8" stroke-width="6" fill="none"/><rect x="84" y="236" width="52" height="64" fill="#7a2420"/><path d="M84 236 l52 64 M136 236 l-52 64" stroke="#efe4c8" stroke-width="4"/><rect x="98" y="196" width="24" height="18" fill="#efe4c8"/><rect x="100" y="198" width="20" height="14" fill="#3a2414"/>`)}
${A(0, `<g transform="translate(200 288)"><circle r="10" fill="#d87a2a"/><path d="M-10 0 h20 M0 -10 v20 M-7 -7 q6 7 0 14 M7 -7 q-6 7 0 14" stroke="#3a2414" stroke-width="1.3" fill="none"/></g>`)}
${D(0, `<g transform="translate(250 300)"><path d="M-16 0 L-4 -130 M16 0 L4 -130 M-12 -40 h24 M-8 -80 h16" stroke="#7a5a3a" stroke-width="4"/><circle cx="0" cy="-136" r="6" fill="#5a5a5a"/>${rep(12, (i) => `<path d="M0 -136 L${Math.cos(i * Math.PI / 6) * 30} ${-136 + Math.sin(i * Math.PI / 6) * 30}" stroke="#d8d2c4" stroke-width="5"/>`)}<path d="M4 -136 h30 l8 -10 v20 l-8 -10" fill="#d8d2c4"/><rect x="-22" y="-14" width="44" height="14" fill="#8a7a6a"/><ellipse cx="0" cy="-14" rx="22" ry="4" fill="#5fa0d0"/></g>`)}
${D(1, `<g>${rep(6, (i) => `<rect x="${330 + i * 44}" y="262" width="7" height="58" fill="#8a5a2a"/>`)}<path d="M326 276 H560 M326 298 H560" stroke="#a8752c" stroke-width="7"/>${horse(400, 316, '#7a4a2a')}${horse(500, 322, '#e6d8bc', true)}</g>`)}
${D(3, `<g transform="translate(330 400)">${rep(4, (i) => `<g transform="translate(${i * 26} ${(i % 2) * 8})">${shadow(0, 0, 8, 2)}<ellipse cx="0" cy="-8" rx="9" ry="7" fill="${i % 2 ? '#c0703a' : '#f4f1ea'}"/><circle cx="7" cy="-15" r="4" fill="${i % 2 ? '#c0703a' : '#f4f1ea'}"/><path d="M7 -19 l2 -3 l2 3Z" fill="#c0392b"/><path d="M11 -15 l3 1 l-3 1Z" fill="#e3a72f"/></g>`)}</g>${P(470, 420, { sk: '#e0b088', c: '#4f7fb0', b: '#4a5a7a', hair: '#7a4a2a', x: '<path d="M-10 -52 h20 l8 46 h-36Z" fill="#7a9ac0"/><path d="M-13 -68 q13 -16 26 0 q-13 -4 -26 0Z" fill="#efe4c8"/><path d="M-16 -28 q-8 6 -14 2" stroke="#e0b088" stroke-width="5" fill="none" stroke-linecap="round"/>' })}`)}
${D(4, `${P(80, 420, { sk: '#d39b6a', c: '#c0392b', b: '#3a4a6a', hair: '#4a3020', x: hat() + '<path d="M-10 -48 l10 10 l10 -10" fill="#f4f1ea"/><path d="M16 -28 q20 6 22 -10 q2 -14 -12 -12 q-12 2 -8 14" stroke="#c9a06a" stroke-width="2.5" fill="none"/>' })}`)}
<g pointer-events="none"><rect x="150" y="380" width="60" height="22" fill="#8a5a2a"/>${rep(3, (i) => `<circle cx="${160 + i * 20}" cy="${380 + (i % 2) * 6}" r="9" fill="#a8752c" stroke="#6b4a24" stroke-width="2"/>`)}</g>
${A(1, `<g transform="translate(182 418)"><rect x="-14" y="-10" width="22" height="12" rx="3" fill="#e0742a"/><path d="M8 -6 h26 l-2 6 h-24Z" fill="#9aa4ad"/><path d="M10 -6 h22" stroke="#4a4a4a" stroke-width="1.5" stroke-dasharray="2 2"/><path d="M-14 -8 q-6 -6 0 -10 h10" stroke="#3a3a3a" stroke-width="3" fill="none"/></g>`)}
${A(2, `<g transform="translate(560 410)"><ellipse cx="0" cy="-18" rx="30" ry="7" fill="#3a3a3a"/><ellipse cx="0" cy="-18" rx="24" ry="4.5" fill="#2a2a2a"/><ellipse cx="0" cy="-18" rx="30" ry="7" fill="none" stroke="#2f5fa8" stroke-width="3"/><path d="M-24 -14 v14 M24 -14 v14 M0 -11 v11" stroke="#6a6a6a" stroke-width="3"/></g>`)}`,
  a: [
    { n: 'Ballon de basket', t: "Le ballon de basket ! Le basket a été inventé il y a environ 135 ans, juste après l'époque des cowboys." },
    { n: 'Tronçonneuse', t: "La tronçonneuse, près du tas de bois ! Elle existe depuis environ 100 ans. Les cowboys coupaient le bois avec une hache ou une scie." },
    { n: 'Trampoline', t: "Le trampoline ! Il a été inventé il y a environ 90 ans." },
  ],
  d: [
    "Piège ! Les éoliennes de pompage existaient déjà au Far West : elles remontaient l'eau du sol pour les bêtes.",
    "Le corral est un enclos en bois où l'on gardait les chevaux.",
    "La grange servait à garder le foin et à abriter les animaux.",
    "Au ranch, on élevait des poules pour leurs œufs.",
    "C'est un cowboy, avec son chapeau et son lasso.",
  ],
};

const N2: Level = {
  title: 'Le magasin général',
  svg: `<rect width="600" height="450" fill="#b98a55"/>${rep(16, (i) => `<rect x="${i * 38}" y="0" width="36" height="300" fill="#c49660"/><path d="M${i * 38 + 18} 0 v300" stroke="#a8763f" stroke-width="1" opacity=".5"/>`)}
<rect x="0" y="296" width="600" height="154" fill="#8a5a2a"/>${rep(6, (i) => `<path d="M0 ${314 + i * 24} H600" stroke="#7a4a1e" stroke-width="2"/>`)}
${rep(3, (r) => `<rect x="20" y="${70 + r * 70}" width="300" height="8" fill="#6b4a24"/>`)}<rect x="20" y="40" width="8" height="200" fill="#6b4a24"/><rect x="312" y="40" width="8" height="200" fill="#6b4a24"/>
${D(0, `${rep(4, (i) => `<g transform="translate(${44 + i * 34} 70)"><rect x="-12" y="-30" width="24" height="30" rx="4" fill="#cfe6ea" opacity=".75"/><rect x="-10" y="-36" width="20" height="7" fill="#8a5a2a"/>${rep(4, (k) => `<circle cx="${-6 + (k % 2) * 10}" cy="${-8 - Math.floor(k / 2) * 9}" r="4" fill="${['#e5473a', '#f2c230', '#5fa04a', '#e57ab0'][(i + k) % 4]}"/>`)}</g>`)}`)}
${A(2, `<g transform="translate(200 52)"><circle cx="0" cy="-2" r="11" fill="#b5763a"/><circle cx="-9" cy="-12" r="4.5" fill="#b5763a"/><circle cx="9" cy="-12" r="4.5" fill="#b5763a"/><circle cx="0" cy="-12" r="8" fill="#c98a4a"/><circle cx="-3" cy="-13" r="1.2" fill="#222"/><circle cx="3" cy="-13" r="1.2" fill="#222"/><ellipse cx="0" cy="-9" rx="3" ry="2" fill="#e8c9a0"/><circle cx="-8" cy="8" r="4" fill="#b5763a"/><circle cx="8" cy="8" r="4" fill="#b5763a"/><path d="M-4 -4 l4 3 l4 -3" stroke="#c0392b" stroke-width="2" fill="none"/></g>`)}
${D(2, `${rep(5, (i) => `<g transform="translate(${46 + i * 28} 140)"><rect x="-10" y="-26" width="20" height="26" fill="#d8d2c4"/><rect x="-10" y="-20" width="20" height="12" fill="${['#c0392b', '#2f5fa8', '#e3a72f', '#5f8f45', '#c0392b'][i]}"/><ellipse cx="0" cy="-26" rx="10" ry="2.4" fill="#eae6da"/></g>`)}`)}
<g pointer-events="none">${rep(4, (i) => `<rect x="${200 + i * 28}" y="${116 + (i % 2) * 4}" width="22" height="${24 - (i % 2) * 4}" fill="${['#a8752c', '#efe4c8', '#7a4a2a', '#c0703a'][i]}"/>`)}${rep(6, (i) => `<rect x="${36 + i * 46}" y="${180 + (i % 2) * 6}" width="36" height="${30 - (i % 2) * 6}" rx="3" fill="${['#efe4c8', '#d8c39a', '#c9a06a'][i % 3]}"/>`)}</g>
${D(1, `<path d="M372 40 v14" stroke="#4a3018" stroke-width="2"/><path d="M356 54 h32 l6 80 h-14 l-8 -56 l-8 56 h-14Z" fill="#3a5f9a"/><path d="M356 54 h32 v8 h-32Z" fill="#2f4f80"/><path d="M372 62 v18" stroke="#e3a72f" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M362 70 h6 M378 70 h6" stroke="#e3a72f" stroke-width="1"/>`)}
${D(3, `<path d="M480 0 v36" stroke="#4a3018" stroke-width="2"/><g transform="translate(480 70)"><path d="M-12 0 h24 l-4 -8 h-16Z" fill="#8a6a2a"/><path d="M-10 -8 q0 -26 10 -30 q10 4 10 30Z" fill="#f2e8c8" opacity=".85"/><path d="M0 -14 q-4 -8 0 -14 q4 6 0 14Z" fill="#ffb03a"/><rect x="-4" y="-44" width="8" height="8" fill="#8a6a2a"/></g>`)}
${D(5, `<g transform="translate(540 240)"><rect x="-4" y="0" width="8" height="60" fill="#6b4a24"/><rect x="-30" y="-4" width="60" height="8" fill="#6b4a24"/><path d="M-30 -4 q0 -26 20 -26 q10 -2 14 6 q6 -10 16 -6 q12 6 10 26Z" fill="#8a4a1e"/><path d="M-8 -26 q4 -14 14 -10" stroke="#6b3a14" stroke-width="5" fill="none"/><path d="M-26 4 v26 l-6 8 h10Z" fill="#6b3a14"/></g>`)}
${D(6, `<g transform="translate(420 300)"><path d="M-26 0 q-4 -40 0 -66 h52 q4 26 0 66Z" fill="#a8693a"/><path d="M-28 -12 h56 M-28 -54 h56" stroke="#4a4a4a" stroke-width="4"/><ellipse cx="0" cy="-66" rx="26" ry="6" fill="#c9a06a"/>${rep(5, (i) => `<ellipse cx="${-14 + i * 7}" cy="${-68 + (i % 2) * 2}" rx="3" ry="6" fill="#6f9a3a"/>`)}</g><g transform="translate(470 300)">${rep(2, (i) => `<path d="M${i * 30 - 4} 0 q-6 -30 4 -38 h22 q10 8 4 38Z" fill="#efe4c8"/><path d="M${i * 30 + 4} -26 h14" stroke="#8a5a2a" stroke-width="2"/>`)}</g>`)}
${D(7, `${P(240, 318, { sk: '#e0b088', c: '#f4f1ea', b: '#3a3a3a', hair: '#7a4a2a', x: '<path d="M-10 -50 h20 v40 h-20Z" fill="#efe4c8"/><path d="M-10 -52 l-4 4 h28 l-4 -4" fill="#2a2a2a"/><path d="M-6 -56 q6 4 12 0" stroke="#5a3a1a" stroke-width="3" fill="none"/><path d="M-11 -46 h22 v4 h-22Z" fill="#a8322a"/>' })}`)}
<rect x="40" y="290" width="330" height="20" fill="#6b4a24"/><rect x="46" y="310" width="318" height="110" fill="#8a5a2a"/>${rep(5, (i) => `<rect x="${58 + i * 62}" y="322" width="50" height="86" fill="#7a4a1e"/>`)}
${D(4, `<g transform="translate(110 290)"><path d="M-6 0 h12 l-2 -30 h-8Z" fill="#c9a14a"/><path d="M-30 -30 h60" stroke="#c9a14a" stroke-width="3"/><path d="M-30 -30 l-8 16 h16Z M30 -30 l-8 16 h16Z" fill="none" stroke="#c9a14a" stroke-width="1.5"/><ellipse cx="-30" cy="-14" rx="12" ry="3" fill="#c9a14a"/><ellipse cx="30" cy="-14" rx="12" ry="3" fill="#c9a14a"/><circle cx="-30" cy="-20" r="5" fill="#c0392b"/></g>`)}
${D(8, `${P(470, 440, { sk: '#c98b55', c: '#8a3a2a', b: '#3a4a6a', hair: '#1c1c1c', x: hat('#4a3020') + '<path d="M-12 -48 l12 12 l12 -12" fill="#e3a72f"/>' })}`)}
<g pointer-events="none"><path d="M262 290 h80" stroke="#efe4c8" stroke-width="2"/></g>
${A(0, `<g transform="translate(296 286) rotate(-12)"><rect x="-13" y="-1.6" width="22" height="3.2" rx="1.4" fill="#f4f1ea"/><rect x="5" y="-1.8" width="5" height="3.6" fill="#2f5fa8"/><path d="M-13 -1.6 l-4 1.6 l4 1.6Z" fill="#9a9a9a"/></g>`)}
${A(1, `<g transform="translate(176 282)"><rect x="-10" y="-14" width="20" height="16" rx="2" fill="#5a4a3a"/><rect x="-7" y="-11" width="14" height="4" fill="#9ab07a"/>${rep(6, (i) => `<rect x="${-7 + (i % 3) * 5}" y="${-5 + Math.floor(i / 3) * 4}" width="3.4" height="2.6" fill="#c9b8a0"/>`)}</g>`)}`,
  a: [
    { n: 'Stylo à bille', t: "Le stylo à bille, sur le comptoir ! Il a été inventé il y a environ 90 ans. Au Far West, on écrivait avec une plume trempée dans l'encre." },
    { n: 'Calculatrice', t: "La calculatrice de poche ! Elle existe depuis environ 50 ans. Le marchand faisait ses calculs sur papier." },
    { n: 'Ours en peluche', t: "L'ours en peluche ! Il a été inventé il y a environ 120 ans, après l'époque des cowboys." },
  ],
  d: [
    "Les bocaux de bonbons existaient : on vendait des sucres d'orge et des bonbons à la menthe.",
    "Piège ! Le jean existait déjà : il a été inventé il y a environ 150 ans, pour les mineurs et les cowboys.",
    "Piège ! Les boîtes de conserve existaient déjà au Far West : on y gardait les haricots et les pêches.",
    "La lampe à pétrole éclairait le magasin le soir.",
    "La balance servait à peser la farine, le sucre ou les clous.",
    "Le magasin vendait des selles pour les chevaux.",
    "Un tonneau de cornichons et des sacs de farine : on achetait de tout au magasin général !",
    "Le marchand, avec son tablier et sa moustache, tient le magasin.",
    "Un cowboy vient faire ses courses : du café, des haricots et des clous.",
  ],
};

export default [N1, N2] as [Level, Level];
