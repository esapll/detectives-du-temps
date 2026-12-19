import { sky, rep, A, D, P, glyph, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../egypte.ts).
const kilt = '<path d="M-11 -30 h22 l3 15 h-28Z" fill="#f6f1e1"/><path d="M2 -30 h9 l3 15 h-10Z" fill="#000" opacity=".08"/>';
const ox = (x: number, y: number, c: string) => `<g transform="translate(${x} ${y}) scale(-1 1)">${shadow(0, 0, 40, 5)}
<rect x="-30" y="-16" width="7" height="16" fill="${c}"/><rect x="18" y="-16" width="7" height="16" fill="${c}"/><rect x="-20" y="-16" width="6" height="15" fill="#000" opacity=".25"/><rect x="26" y="-16" width="6" height="15" fill="#000" opacity=".25"/>
<ellipse cx="0" cy="-26" rx="38" ry="16" fill="${c}"/><ellipse cx="6" cy="-20" rx="30" ry="8" fill="#000" opacity=".1"/>
<path d="M30 -34 q16 -6 22 6 q2 10 -8 12 q-12 0 -16 -8Z" fill="${c}"/><path d="M40 -36 q-4 -12 -12 -12 M44 -36 q6 -12 14 -10" stroke="#efe4c8" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="46" cy="-28" r="1.6" fill="#222"/><path d="M-38 -28 q-8 6 -6 18" stroke="${c}" stroke-width="3" fill="none"/></g>`;

const N1: Level = {
  title: 'Les champs au bord du Nil',
  svg: sky('#79c0ea', '#fbe6b0') + `<circle cx="90" cy="70" r="46" fill="#ffd24a" opacity=".25"/><circle cx="90" cy="70" r="32" fill="#ffd24a"/>
<path d="M0 200 Q150 176 320 196 T600 186 V240 H0Z" fill="#e8c27e"/>
<path d="M0 226 Q200 214 400 228 T600 222 V256 H0Z" fill="#3d8ecf"/><path d="M40 238 h60 M240 242 h80 M450 236 h70" stroke="#9fd0ef" stroke-width="3" stroke-linecap="round" opacity=".8"/>
${rep(7, (i) => `<g transform="translate(${470 + i * 18} 230)"><path d="M0 0 V-46" stroke="#2f6b3a" stroke-width="3"/><path d="M0 -46 l-10 -10 M0 -46 l10 -10 M0 -46 l0 -14 M0 -46 l-6 -13 M0 -46 l6 -13" stroke="#3f8a48" stroke-width="3" stroke-linecap="round"/></g>`)}
${rep(3, (i) => `<g transform="translate(${250 + i * 46} ${214 - i * 3})"><path d="M0 0 q2 -40 -4 -70" stroke="#7a5230" stroke-width="5" fill="none"/>${rep(6, (k) => `<path d="M-4 -70 q${-28 + k * 11} ${-12 + Math.abs(k - 2.5) * 4} ${-36 + k * 14} ${6 + Math.abs(k - 2.5) * 5}" stroke="#3f8a48" stroke-width="5" fill="none" stroke-linecap="round"/>`)}</g>`)}
<path d="M0 252 Q300 240 600 252 V450 H0Z" fill="#8fb55a"/>
<path d="M0 300 Q160 288 330 300 T600 296 V450 H0Z" fill="#d9b25a"/>
${rep(16, (i) => `<path d="M${i * 40 - 10} 450 q12 -80 30 -150" stroke="#c49a42" stroke-width="2" fill="none" opacity=".7"/>`)}
${rep(26, (i) => `<path d="M${18 + i * 23} ${318 + (i % 3) * 8} q2 -18 5 -24" stroke="#b78a34" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="${23 + i * 23}" cy="${295 + (i % 3) * 8}" rx="3" ry="7" fill="#e7c470"/>`)}
${D(0, `<g><rect x="22" y="232" width="150" height="70" fill="#c9a06a"/><rect x="22" y="232" width="150" height="10" fill="#b58a55"/>${rep(3, (i) => `<path d="M${30 + i * 48} 236 v-36 a20 22 0 0 1 40 0 v36Z" fill="#d8b47e"/><path d="M${58 + i * 48} 236 v-36 a20 22 0 0 0 -8 -18 a20 22 0 0 1 20 18 v36Z" fill="#000" opacity=".1"/><rect x="${44 + i * 48}" y="210" width="12" height="10" rx="2" fill="#6b4a24"/>`)}<path d="M126 302 V262 h30 v40" fill="#7a5a33"/><path d="M126 262 l12 -12 h14 l4 12" fill="#b58a55"/></g>`)}
${A(2, `<g transform="translate(64 254)"><circle r="9" fill="#c9a06a" stroke="#9a7444" stroke-width="2"/><circle r="6" fill="#efe4c8"/><path d="M0 0 v-4 M0 0 l3 1" stroke="#6b4a24" stroke-width="1.4" stroke-linecap="round"/><circle cx="-7" cy="-8" r="3" fill="#9a7444"/><circle cx="7" cy="-8" r="3" fill="#9a7444"/><path d="M-6 8 l-2 3 M6 8 l2 3" stroke="#9a7444" stroke-width="2"/></g>`)}
${D(1, `${ox(392, 336, '#8a5a32')}${ox(470, 344, '#c9a06a')}<path d="M352 314 L540 318" stroke="#6b4a24" stroke-width="4"/><path d="M350 304 v20 M428 312 v20" stroke="#6b4a24" stroke-width="5"/><path d="M536 312 L556 350 L546 352 L530 318Z" fill="#6b4a24"/><path d="M548 330 l22 -16" stroke="#6b4a24" stroke-width="3"/>${P(586, 350, { sk: '#b8794a', c: '#b8794a', b: '#b8794a', hair: '#1c1c1c', x: kilt + '<path d="M-16 -28 l-10 -14" stroke="#6b4a24" stroke-width="3"/>' })}`)}
${D(2, `${P(220, 392, { sk: '#c98b55', c: '#c98b55', b: '#c98b55', hair: '#1c1c1c', x: kilt + '<path d="M16 -28 q18 -2 18 -18 q-2 -6 -8 -4 q4 10 -8 14" fill="none" stroke="#7d8a92" stroke-width="3.5" stroke-linecap="round"/><path d="M14 -30 l4 6" stroke="#6b4a24" stroke-width="4" stroke-linecap="round"/>' })}${rep(3, (i) => `<g transform="translate(${248 + i * 16} 392) rotate(${-8 + i * 8})"><path d="M0 0 l-3 -34 M0 0 l3 -34 M0 0 v-36" stroke="#c49a42" stroke-width="2.5"/><path d="M-6 -34 l6 -14 l6 14Z" fill="#e7c470"/></g>`)}`)}
${D(3, `<g transform="translate(150 246)"><path d="M0 0 q-14 -2 -20 -14 q10 -12 24 -6 q8 6 6 18" fill="#f4f1ea"/><path d="M8 -6 q8 -14 4 -22 q-4 -6 -10 -2" fill="none" stroke="#222" stroke-width="4"/><path d="M2 -30 q-10 6 -14 16" stroke="#222" stroke-width="2.5" fill="none"/><path d="M-14 -8 q-6 -2 -10 2 l8 2Z" fill="#222"/><path d="M-4 0 v12 M2 0 v12" stroke="#444" stroke-width="2"/></g>`)}
${A(1, `<g transform="translate(312 404)"><circle r="10" fill="#f4f1ea" stroke="#8a7a5a" stroke-width="1"/><path d="M0 -4 l4 3 l-1.6 4.5 h-4.8 l-1.6 -4.5Z" fill="#2a2a2a"/><path d="M0 -4 v-6 M4 -1 l6 -2 M2.4 3.5 l4 5 M-2.4 3.5 l-4 5 M-4 -1 l-6 -2" stroke="#2a2a2a" stroke-width="1.3"/></g>`)}
${A(0, `<g transform="translate(118 396)"><path d="M-12 0 h22 l-2 -22 h-18Z" fill="#6f9a3a"/><path d="M2 0 h8 l-2 -22 h-6Z" fill="#000" opacity=".12"/><path d="M-10 -22 q-2 -12 10 -12 q10 0 8 12" fill="none" stroke="#5d8530" stroke-width="3"/><path d="M8 -6 l18 -16 l4 4 l-18 14Z" fill="#6f9a3a"/><rect x="24" y="-26" width="8" height="5" rx="1" transform="rotate(-40 28 -23)" fill="#5d8530"/></g>`)}`,
  a: [
    { n: 'Arrosoir en plastique', t: "L'arrosoir en plastique ! Le plastique a été inventé il y a environ 100 ans. Les Égyptiens portaient l'eau du Nil dans des jarres en terre cuite." },
    { n: 'Ballon de foot', t: "Le ballon de foot noir et blanc ! Il existe depuis environ 50 ans. Les enfants égyptiens jouaient avec des balles en cuir remplies de paille." },
    { n: 'Réveil', t: "Le réveil, posé sur le grenier ! Il a été inventé il y a environ 150 ans. Les Égyptiens se levaient avec le soleil." },
  ],
  d: [
    "Les greniers existaient : on y gardait le blé après la récolte, pour avoir du pain toute l'année.",
    "Les bœufs tiraient la charrue pour retourner la terre. Le paysan les guidait avec un bâton.",
    "Les paysans coupaient le blé avec une faucille, un couteau en forme de croissant.",
    "L'ibis est un oiseau qui vit au bord du Nil. Les Égyptiens le trouvaient très sage.",
  ],
};

const N2: Level = {
  title: "L'atelier des artisans",
  svg: sky('#74bce8', '#fde7b4') + `<path d="M0 214 Q200 196 420 210 T600 204 V260 H0Z" fill="#e8c27e"/>
<rect x="0" y="138" width="600" height="98" fill="#dcc08e"/><rect x="0" y="226" width="600" height="10" fill="#c9a06a"/><rect x="0" y="120" width="600" height="18" fill="#a8752c"/>${rep(6, (i) => `<rect x="${12 + i * 118}" y="136" width="14" height="140" fill="#c9a06a"/><path d="M${8 + i * 118} 138 h22 l-4 -10 h-14Z" fill="#3f8a48"/><rect x="${21 + i * 118}" y="138" width="5" height="140" fill="#000" opacity=".1"/>`)}
<path d="M0 112 h600 v10 h-600Z" fill="#f3ead2"/>${rep(15, (i) => `<rect x="${i * 40}" y="112" width="20" height="10" fill="#c0392b" opacity=".85"/>`)}
<rect x="0" y="236" width="600" height="214" fill="#e2c48e"/>${rep(5, (i) => `<path d="M0 ${262 + i * 40} H600" stroke="#d2b07a" stroke-width="2"/>`)}
<g fill="#8a5a2a" opacity=".6">${rep(9, (i) => `<g transform="translate(${44 + i * 62} 172)">${glyph[i % glyph.length].replace(/fill="none"/g, 'fill="none" stroke="#8a5a2a" stroke-width="1.6"')}</g>`)}</g>
<g pointer-events="none"><rect x="150" y="204" width="90" height="5" fill="#8a5a2a"/><rect x="390" y="204" width="90" height="5" fill="#8a5a2a"/>${rep(4, (i) => `<path d="M${158 + i * 22} 204 q-5 -12 3 -18 h6 q8 6 3 18Z" fill="${i % 2 ? '#c0703a' : '#2f7fb8'}"/><path d="M${398 + i * 22} 204 q-5 -12 3 -18 h6 q8 6 3 18Z" fill="${i % 2 ? '#e3a72f' : '#c0703a'}"/>`)}<ellipse cx="200" cy="300" rx="170" ry="16" fill="#cfa96a" opacity=".55"/></g>
${D(8, `<g transform="translate(128 254) scale(.85)"><rect x="0" y="40" width="120" height="30" fill="#efe4c8"/>${rep(12, (i) => `<path d="M${4 + i * 10} 40 v30" stroke="#c9b48a" stroke-width="1.4"/>`)}<rect x="0" y="52" width="120" height="7" fill="#2f7fb8" opacity=".7"/><path d="M-4 38 h128 M-4 72 h128" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><circle cx="-4" cy="38" r="4" fill="#6b4a24"/><circle cx="124" cy="72" r="4" fill="#6b4a24"/>${P(146, 76, { sk: '#c98b55', c: '#f6f1e1', robe: true, hair: '#1c1c1c', x: '<path d="M-16 -28 l-20 20" stroke="#c98b55" stroke-width="5" stroke-linecap="round"/><path d="M-9 -68 q-4 14 -2 24 M9 -68 q4 14 2 24" stroke="#1c1c1c" stroke-width="6"/>' })}</g>`)}
${D(9, `<g transform="translate(462 302)">${shadow(0, 2, 22, 3)}<path d="M-20 -14 q0 -10 22 -10 q16 0 18 10 v4 h-40Z" fill="#c98a4a"/><path d="M-18 -10 v10 M-12 -10 v10 M8 -10 v10 M14 -10 v10" stroke="#c98a4a" stroke-width="4"/><path d="M14 -20 q6 -10 14 -8 l2 6 q-2 6 -12 6Z" fill="#c98a4a"/><path d="M20 -28 l2 -10 l4 9 M26 -28 l4 -9 l2 9" fill="#b5763a"/><circle cx="26" cy="-24" r="1.3" fill="#222"/><path d="M-20 -16 q-10 -6 -6 -16" stroke="#c98a4a" stroke-width="3" fill="none" stroke-linecap="round"/></g>`)}
${D(0, `<g transform="translate(70 0)"><ellipse cx="0" cy="316" rx="26" ry="6" fill="#6b4a24"/><rect x="-4" y="316" width="8" height="40" fill="#6b4a24"/><path d="M-14 314 q-4 -26 14 -34 q18 8 14 34Z" fill="#b5653a"/><path d="M-6 282 q6 -6 12 0" stroke="#8a4a2a" stroke-width="3" fill="none"/>${P(36, 396, { sk: '#b8794a', c: '#b8794a', b: '#b8794a', hair: '#1c1c1c', x: kilt + '<path d="M-16 -28 l-14 -40" stroke="#b8794a" stroke-width="5" stroke-linecap="round"/>' })}${rep(3, (i) => `<path d="M${-40 + i * 18} 396 q-8 -14 0 -24 h10 q8 10 0 24Z" fill="#c0703a"/>`)}</g>`)}
${D(1, `<rect x="168" y="338" width="78" height="26" rx="3" fill="#c09460"/><rect x="172" y="364" width="8" height="18" fill="#8a5a2a"/><rect x="234" y="364" width="8" height="18" fill="#8a5a2a"/><rect x="172" y="340" width="70" height="18" fill="#efe4c8"/>${rep(3, (r) => rep(10, (c) => `<rect x="${173 + c * 7}" y="${341 + r * 5.6}" width="6" height="4.6" fill="${(r + c) % 2 ? '#d8c39a' : '#efe4c8'}"/>`))}${rep(3, (i) => `<path d="M${180 + i * 20} 344 q3 -6 6 0Z" fill="#2a2a2a"/><path d="M${190 + i * 18} 354 q3 -6 6 0Z" fill="#f4f1ea" stroke="#6b4a24" stroke-width=".8"/>`)}`)}
${D(4, `${P(300, 400, { sk: '#a96a3e', c: '#a96a3e', b: '#a96a3e', hair: '#1c1c1c', x: kilt + '<path d="M16 -28 l34 6" stroke="#8a5a2a" stroke-width="3"/><path d="M32 -26 l30 8 l-2 6 l-30 -8Z" fill="#c98a4a"/>' })}<rect x="312" y="372" width="80" height="12" fill="#c09460"/><rect x="318" y="384" width="7" height="18" fill="#8a5a2a"/><rect x="380" y="384" width="7" height="18" fill="#8a5a2a"/>`)}
${A(1, `<g transform="translate(306 336) rotate(-55)"><rect x="-1.6" y="-15" width="3.2" height="18" fill="#f2c230"/><path d="M-1.6 3 l1.6 4 l1.6 -4Z" fill="#e8c9a0"/><rect x="-1.6" y="-17" width="3.2" height="3" fill="#e57a8a"/></g>`)}
${D(5, `<g transform="translate(424 330)"><rect x="-2" y="0" width="4" height="22" fill="#8a5a2a"/><circle cx="0" cy="-8" r="12" fill="#e6b85a" stroke="#b5862f" stroke-width="2"/><circle cx="-3" cy="-11" r="5" fill="#fff3c4" opacity=".7"/></g>${P(452, 396, { sk: '#c98b55', c: '#f6f1e1', robe: true, hair: '#1c1c1c', x: '<path d="M-10 -70 h20 v22 h-20Z" fill="#1c1c1c"/><circle cx="0" cy="-61" r="9" fill="#c98b55"/><path d="M-6 -62 h4 M2 -62 h4" stroke="#1c1c1c" stroke-width="1.6"/><path d="M-11 -46 h22 v4 h-22Z" fill="#2f7fb8"/>' })}`)}
${D(2, `<path d="M500 404 V330 a40 40 0 0 1 80 0 V404Z" fill="#b5653a"/><path d="M520 404 v-46 a20 20 0 0 1 40 0 v46Z" fill="#3a2414"/><path d="M528 376 q12 -10 24 0" stroke="#ff9a3a" stroke-width="5" fill="none"/>${rep(4, (i) => `<path d="M${490 + (i % 2) * 18 - (i > 1 ? 0 : 0)} ${440 - Math.floor(i / 2) * 14} l9 -22 l9 22Z" fill="#d59a52"/>`)}`)}
${D(3, `${rep(3, (i) => `<g transform="translate(${220 + i * 24} 440)"><path d="M-10 0 q-6 -22 4 -34 h12 q10 12 4 34Z" fill="#c0703a"/><rect x="-5" y="-40" width="10" height="7" fill="#a65a2a"/></g>`)}`)}
${D(6, `<g transform="translate(140 430)">${shadow(0, 2, 16, 3)}<ellipse cx="0" cy="-10" rx="16" ry="10" fill="#f4f1ea"/><path d="M10 -14 q8 -18 2 -26" stroke="#f4f1ea" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M12 -40 l8 2 l-7 3Z" fill="#e3a72f"/><circle cx="11" cy="-38" r="1.3" fill="#222"/><path d="M-4 0 v4 M4 0 v4" stroke="#e3a72f" stroke-width="2"/></g>`)}
${A(2, `<g transform="translate(244 418)">${rep(9, (i) => `<rect x="${-7 + i * 1.6}" y="0" width="${i % 3 ? 0.7 : 1.1}" height="8" fill="#2a1a0a" opacity=".85"/>`)}</g>`)}
<rect x="300" y="420" width="110" height="20" rx="4" fill="#a8752c"/><rect x="306" y="440" width="7" height="10" fill="#6b4a24"/><rect x="398" y="440" width="7" height="10" fill="#6b4a24"/>
${D(7, `<g transform="translate(330 420)">${rep(4, (i) => `<path d="M${i * 12} 0 q-4 -10 4 -14 q8 4 4 14Z" fill="#d59a52"/>`)}</g><path d="M384 420 q-14 0 -14 -10 q0 -10 14 -10 q14 0 14 10 q0 10 -14 10Z" fill="#c9a06a"/>${rep(5, (i) => `<ellipse cx="${376 + i * 4}" cy="${405 + (i % 2) * 2}" rx="2" ry="3" fill="#e7c470"/>`)}`)}
${A(0, `<g transform="translate(394 405) rotate(18)"><ellipse rx="4.4" ry="10" fill="#f2c230"/>${rep(4, (r) => `<path d="M-3.8 ${-7 + r * 4.4} h7.6" stroke="#d9a51c" stroke-width=".9"/>`)}<path d="M-4 6 q-6 -8 -2 -16 M4 6 q6 -8 2 -16" stroke="#8fae4a" stroke-width="2.4" fill="none"/></g>`)}`,
  a: [
    { n: 'Maïs', t: "L'épi de maïs, caché dans le panier ! Le maïs vient d'Amérique. Il est arrivé de notre côté de l'océan il y a environ 500 ans." },
    { n: 'Crayon à papier', t: "Le crayon à papier, derrière l'oreille du menuisier ! Il a été inventé il y a environ 450 ans. Les Égyptiens écrivaient avec un roseau et de l'encre." },
    { n: 'Code-barres', t: "Le code-barres, sur la jarre ! Ces petits traits servent à lire le prix dans les magasins. Ils existent depuis environ 50 ans." },
  ],
  d: [
    "Le potier façonnait les jarres et les bols en argile, puis il les faisait cuire.",
    "Piège ! Les jeux de société existaient déjà : les Égyptiens jouaient au senet, avec des pions sur un plateau.",
    "Le boulanger faisait cuire le pain dans un four en terre. Les pains avaient souvent une forme pointue.",
    "Ces grandes jarres servaient à garder l'eau, l'huile ou les grains.",
    "Le menuisier sciait le bois avec une scie en cuivre.",
    "Piège ! Le miroir existait déjà : c'était un disque de cuivre très bien poli.",
    "Les Égyptiens élevaient des oies pour leurs œufs et leur viande.",
    "Des pains et un panier de grains d'orge : c'est le repas des artisans.",
    "La tisserande fabriquait du tissu de lin sur un métier posé par terre.",
    "Les Égyptiens avaient des chiens : ils gardaient la maison et aidaient à la chasse.",
  ],
};

export default [N1, N2] as [Level, Level];
