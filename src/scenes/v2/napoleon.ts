import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../napoleon.ts).
const bicorne = '<path d="M-16 -66 q16 -16 32 0 q-16 -4 -32 0Z" fill="#1c1c2a"/><path d="M-14 -66 q14 -22 28 0" fill="#1c1c2a"/><circle cx="6" cy="-72" r="2.6" fill="#c0392b"/>';
const sailor = '<path d="M-10 -52 h20 l2 30 h-24Z" fill="#f4f1ea"/>' + rep(4, (i) => `<path d="M-10 ${-48 + i * 7} h20" stroke="#2f4f8a" stroke-width="2.5"/>`) + '<path d="M-10 -72 q10 -8 20 0 v4 h-20Z" fill="#2a2a3a"/>';

const N1: Level = {
  title: 'Le port',
  svg: sky('#7ab4e4', '#e8f1f8') + `<g fill="#fff" opacity=".85"><ellipse cx="420" cy="54" rx="50" ry="12"/><ellipse cx="460" cy="46" rx="30" ry="12"/></g>
${rep(3, (i) => `<path d="M${300 + i * 60} ${70 + i * 14} q6 -6 12 0 q6 -6 12 0" stroke="#4a5a6a" stroke-width="2.4" fill="none"/>`)}
<rect y="210" width="600" height="140" fill="#3d7fb0"/>${rep(8, (i) => `<path d="M${i * 80 - 20} ${230 + (i % 3) * 30} q20 -8 40 0" stroke="#8cc0e4" stroke-width="3" fill="none"/>`)}
${D(1, `<g transform="translate(540 214)"><path d="M-14 0 L-8 -110 H8 L14 0Z" fill="#f4f1ea"/>${rep(3, (i) => `<path d="M${-13 + i * 1.6} ${-20 - i * 34} h${26 - i * 3.2} v-12 h${-26 + i * 3.2}Z" fill="#c0392b"/>`)}<rect x="-10" y="-126" width="20" height="16" fill="#ffd24a"/><path d="M-12 -126 L0 -140 L12 -126Z" fill="#2a2a2a"/><path d="M10 -118 L60 -130 V-106Z" fill="#ffe680" opacity=".45"/></g>`)}
${D(0, `<g transform="translate(250 280)"><path d="M-140 -20 h260 l-30 44 h-200Z" fill="#6b3a1a"/><path d="M-140 -20 h260 v8 h-260Z" fill="#e3a72f"/>${rep(7, (i) => `<rect x="${-110 + i * 30}" y="-6" width="10" height="8" fill="#2a1a10"/>`)}${rep(3, (i) => `<path d="M${-80 + i * 80} -20 V${-190 + Math.abs(i - 1) * 30}" stroke="#4a2a14" stroke-width="5"/>${rep(3, (k) => `<path d="M${-80 + i * 80 - 38 + k * 6} ${-170 + Math.abs(i - 1) * 30 + k * 50} q38 ${14} ${76 - k * 12} 0 v36 q-38 12 ${-76 + k * 12} 0Z" fill="#f4ecdc"/>`)}`)}<path d="M120 -20 L170 -60" stroke="#4a2a14" stroke-width="4"/><rect x="-2" y="-210" width="18" height="10" fill="#2f4f9a"/><rect x="4" y="-210" width="6" height="10" fill="#fff"/><rect x="10" y="-210" width="6" height="10" fill="#c0392b"/></g>`)}
<rect y="340" width="600" height="110" fill="#9a8a72"/>${rep(14, (i) => `<rect x="${i * 46 - (i % 2) * 20}" y="${344 + (i % 3) * 34}" width="44" height="30" fill="#a8987e" opacity=".7"/>`)}<path d="M0 340 H600" stroke="#7a6a52" stroke-width="5"/>
${D(2, `${rep(3, (i) => `<g transform="translate(${70 + i * 30} ${392 - (i === 2 ? 30 : 0)})"><ellipse cx="0" cy="-20" rx="14" ry="20" fill="#a8693a"/><path d="M-14 -30 h28 M-14 -10 h28" stroke="#4a4a4a" stroke-width="3"/></g>`)}${P(160, 420, { sk: '#e0b088', c: '#f4f1ea', b: '#2f4f8a', x: sailor + '<path d="M-16 -28 l-14 -4" stroke="#e0b088" stroke-width="5" stroke-linecap="round"/>' })}`)}
${D(3, `<g transform="translate(300 404)">${shadow(0, 4, 40, 5)}<path d="M-30 -14 L34 -26 L36 -16 L-28 -4Z" fill="#3a3a3a"/><circle cx="-6" cy="-2" r="14" fill="none" stroke="#6b4a24" stroke-width="5"/><path d="M-6 -16 v28 M-20 -2 h28" stroke="#6b4a24" stroke-width="2"/>${rep(3, (i) => `<circle cx="${30 + i * 10}" cy="2" r="5" fill="#2a2a2a"/>`)}</g>`)}
${D(4, `${P(440, 430, { sk: '#d39b6a', c: '#1f3f7a', b: '#f4f1ea', shoe: '#1c1c1c', x: bicorne + '<path d="M-10 -52 h20 l2 30 h-24Z" fill="#1f3f7a"/><path d="M-10 -50 h4 v26 h-4Z M6 -50 h4 v26 h-4Z" fill="#e3a72f"/><path d="M16 -28 q10 -14 6 -30" stroke="#c9a14a" stroke-width="4" fill="none"/>' })}`)}
${A(0, `<g transform="translate(470 300)"><path d="M-24 0 q2 -10 16 -12 h22 q12 2 14 8 q-2 6 -12 6Z" fill="#e8e2d0"/><path d="M-22 -2 h44" stroke="#3a7ab0" stroke-width="3"/><path d="M0 -12 l4 -10 h6" stroke="#4a4a4a" stroke-width="3" fill="none"/><circle cx="-4" cy="-16" r="5" fill="#d39b6a"/><path d="M-8 -12 h10 v8 h-10Z" fill="#e5473a"/><path d="M-28 4 q-10 -4 -18 2" stroke="#fff" stroke-width="2" fill="none"/></g>`)}
${A(1, `<g transform="translate(560 362)"><rect x="-32" y="-26" width="64" height="26" fill="#c0703a"/>${rep(9, (i) => `<path d="M${-28 + i * 7} -24 v22" stroke="#a65a2a" stroke-width="2"/>`)}<rect x="-32" y="-26" width="64" height="3" fill="#a65a2a"/></g>`)}
${A(2, `<g transform="translate(222 434)"><circle r="10" fill="#f4f1ea"/><path d="M0 -10 a10 10 0 0 1 9 5 L0 0Z" fill="#e5473a"/><path d="M9 -5 a10 10 0 0 1 0 10 L0 0Z" fill="#f2c230"/><path d="M0 10 a10 10 0 0 1 -9 -5 L0 0Z" fill="#3a7ab0"/><circle r="2" fill="#f4f1ea"/></g>`)}`,
  a: [
    { n: 'Jet-ski', t: "Le jet-ski ! Ce petit bateau à moteur existe depuis environ 50 ans. À l'époque de Napoléon, les bateaux avançaient avec des voiles ou des rames." },
    { n: 'Conteneur', t: "Le conteneur, la grande boîte en métal ! Il sert à transporter les marchandises sur les bateaux depuis environ 70 ans. Avant, on utilisait des tonneaux et des caisses." },
    { n: 'Ballon de plage', t: "Le ballon de plage gonflable ! Il a été inventé il y a environ 90 ans." },
  ],
  d: [
    "Les grands voiliers existaient : ils avaient trois mâts et des canons pour se défendre.",
    "Le phare existait : sa lumière guidait les bateaux la nuit.",
    "Les marins roulaient des tonneaux d'eau, de vin et de biscuits pour les longs voyages.",
    "Le canon protégeait le port.",
    "C'est un officier de marine, avec son chapeau à deux pointes et sa longue-vue.",
  ],
};

const N2: Level = {
  title: "L'école",
  svg: `<rect width="600" height="450" fill="#e6d8b8"/><rect y="0" width="600" height="14" fill="#8a5a2a"/><rect y="250" width="600" height="200" fill="#a8763f"/>${rep(9, (i) => `<path d="M${i * 70} 250 L${i * 90 - 60} 450" stroke="#946634" stroke-width="2"/>`)}<rect y="244" width="600" height="8" fill="#8a5a2a"/>
${D(5, `<rect x="40" y="50" width="200" height="120" fill="#efe4c8" stroke="#8a5a2a" stroke-width="5"/><path d="M90 70 q-20 30 -10 70 q20 20 50 10 q40 10 60 -20 q-10 -30 -20 -50 q-30 -20 -80 -10Z" fill="#c9d89a" stroke="#6b8a4a" stroke-width="2"/><path d="M110 90 q10 20 30 30 M150 80 q-6 30 10 50" stroke="#5fa0d0" stroke-width="2" fill="none"/><circle cx="128" cy="98" r="3" fill="#c0392b"/>`)}
${D(0, `<rect x="270" y="40" width="210" height="130" fill="#2a3a30" stroke="#6b4a24" stroke-width="7"/><path d="M290 70 h40 M290 90 q20 -16 40 0 M350 72 h60 M350 100 h90 M290 130 h120" stroke="#e6e6dc" stroke-width="2.4" fill="none" opacity=".85"/><path d="M296 160 h40" stroke="#6b4a24" stroke-width="5"/><rect x="300" y="154" width="10" height="5" fill="#f4f1ea"/>`)}
${D(6, `<g transform="translate(540 250)"><rect x="-22" y="-80" width="44" height="80" rx="6" fill="#3a3a3a"/><rect x="-14" y="-50" width="28" height="22" fill="#e5732a"/><path d="M-6 -80 v-150" stroke="#3a3a3a" stroke-width="10"/><path d="M-22 0 l-6 10 M22 0 l6 10" stroke="#3a3a3a" stroke-width="5"/></g>`)}
${A(1, `<g transform="translate(244 160)"><path d="M0 0 v-10 a3 3 0 0 1 6 0 v13 a4.5 4.5 0 0 1 -9 0 v-10" fill="none" stroke="#8a8a8a" stroke-width="1.6"/></g>`)}
${D(4, `${P(430, 254, { sk: '#e0b088', c: '#2a2a3a', b: '#4a4a5a', hair: '#9a9a9a', x: '<path d="M-10 -52 h20 l6 36 h-32Z" fill="#2a2a3a"/><path d="M-10 -50 l10 10 l10 -10" fill="#f4f1ea"/><path d="M-16 -28 l-24 -30" stroke="#6b4a24" stroke-width="3"/>' })}<g transform="translate(430 254)"><circle cx="-4" cy="-62" r="3.4" fill="none" stroke="#3a3a3a" stroke-width="1.4"/><circle cx="4" cy="-62" r="3.4" fill="none" stroke="#3a3a3a" stroke-width="1.4"/><path d="M-0.6 -62 h1.2" stroke="#3a3a3a" stroke-width="1.4"/></g>`)}
<rect x="300" y="210" width="180" height="16" fill="#6b4a24"/><rect x="310" y="226" width="12" height="40" fill="#5a3a1a"/><rect x="458" y="226" width="12" height="40" fill="#5a3a1a"/>
${D(1, `<g transform="translate(372 208)"><path d="M-8 0 q-2 -10 8 -12 q10 2 8 12Z" fill="#2a2a3a"/><path d="M4 -8 q16 -30 6 -44 q-2 18 -10 40" fill="#f4f1ea" stroke="#c9b8a0" stroke-width="1"/></g>`)}
${P(140, 334, { sk: '#e0b088', c: '#3a5f9a', hair: '#7a4a2a' })}${P(290, 334, { sk: '#d39b6a', c: '#a8322a', hair: '#1c1c1c' })}${P(440, 334, { sk: '#c98b55', c: '#5f8f45', hair: '#4a3020' })}
<rect x="40" y="300" width="480" height="14" fill="#6b4a24"/><rect x="40" y="314" width="480" height="34" fill="#8a5a2a"/>
${D(2, `${rep(3, (i) => `<g transform="translate(${90 + i * 150} 300)"><rect x="-18" y="-6" width="36" height="24" fill="#3a4a44" stroke="#c09460" stroke-width="3" transform="skewX(-20)"/><path d="M-12 4 l6 -6 l6 6 M4 0 h10" stroke="#e6e6dc" stroke-width="1.6" fill="none"/></g>`)}`)}
${D(3, `<g transform="translate(200 300)"><rect x="-1.4" y="-18" width="2.8" height="18" fill="#c9a14a" transform="rotate(30)"/><path d="M-1.4 0 l1.4 4 l1.4 -4Z" fill="#3a3a3a" transform="rotate(30)"/></g>`)}
${P(170, 404, { sk: '#d39b6a', c: '#7a5aa8', hair: '#4a3020' })}${P(320, 404, { sk: '#e0b088', c: '#c0703a', hair: '#e3c070' })}${P(460, 404, { sk: '#b8794a', c: '#2f5fa8', hair: '#1c1c1c' })}
<rect x="70" y="370" width="420" height="14" fill="#6b4a24"/><rect x="70" y="384" width="420" height="34" fill="#8a5a2a"/>
${A(0, `<g transform="translate(356 368) rotate(-8)"><rect x="-10" y="-2.4" width="17" height="4.8" rx="1.6" fill="#e5473a"/><rect x="7" y="-2.4" width="5" height="4.8" rx="1" fill="#f4f1ea"/></g>`)}
${A(2, `<g transform="translate(540 430)"><rect x="-14" y="-34" width="28" height="30" rx="4" fill="#c09460"/><rect x="-14" y="-24" width="28" height="4" fill="#a8763f"/><path d="M-2 -34 v-18 h6 v18" fill="none" stroke="#6b5a44" stroke-width="2.4"/><circle cx="-9" cy="-2" r="4" fill="#3a3a3a"/><circle cx="9" cy="-2" r="4" fill="#3a3a3a"/></g>`)}`,
  a: [
    { n: 'Feutre', t: "Le feutre de couleur ! Il existe depuis environ 60 ans. À l'époque de Napoléon, les élèves écrivaient à la plume ou sur une ardoise." },
    { n: 'Trombone', t: "Le trombone, accroché au coin de la carte ! Ce petit fil de fer plié a été inventé il y a environ 130 ans." },
    { n: 'Cartable à roulettes', t: "Le cartable à roulettes ! Il existe depuis environ 30 ans. Les élèves portaient leurs livres attachés avec une sangle." },
  ],
  d: [
    "Les élèves faisaient leurs calculs à la craie, devant toute la classe.",
    "La plume d'oie servait à écrire : on la trempait dans l'encrier.",
    "L'ardoise existait : on y écrivait avec un petit bâton de pierre et on l'effaçait avec un chiffon.",
    "Piège ! Le crayon à papier existait déjà : il a été inventé il y a environ 450 ans.",
    "Piège ! Les lunettes existaient déjà depuis longtemps : elles ont été inventées il y a environ 700 ans.",
    "La carte de géographie aidait à apprendre les pays et les fleuves.",
    "Le poêle à bois chauffait la classe en hiver.",
  ],
};

export default [N1, N2] as [Level, Level];
