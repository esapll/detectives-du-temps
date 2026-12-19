import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../chevaliers.ts).
const sheep = (x: number, y: number, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${shadow(0, 0, 16, 3)}<path d="M-8 -6 v6 M6 -6 v6" stroke="#3a3a3a" stroke-width="3"/>${rep(5, (i) => `<circle cx="${-12 + i * 6}" cy="${-14 + (i % 2) * -4}" r="7" fill="#f4f1ea"/>`)}<ellipse cx="0" cy="-12" rx="14" ry="7" fill="#f4f1ea"/><ellipse cx="16" cy="-16" rx="5" ry="6" fill="#3a3a3a"/><circle cx="18" cy="-17" r="1" fill="#fff"/></g>`;

const N1: Level = {
  title: 'Le moulin et les champs',
  svg: sky('#82c0ee', '#e6f3fb') + `<g fill="#fff" opacity=".85"><ellipse cx="120" cy="60" rx="40" ry="12"/><ellipse cx="150" cy="52" rx="28" ry="12"/><ellipse cx="470" cy="80" rx="46" ry="12"/></g>
<path d="M0 210 Q140 160 300 200 T600 180 V450 H0Z" fill="#8fbf6a"/>
<path d="M0 250 Q200 220 380 250 T600 240 V450 H0Z" fill="#7ab05a"/>
<g transform="translate(470 200)"><rect x="-14" y="-40" width="28" height="40" fill="#cfc4ae"/><path d="M-18 -40 L0 -60 L18 -40Z" fill="#8a3a2a"/><rect x="-3" y="-82" width="6" height="22" fill="#cfc4ae"/><path d="M-6 -82 L0 -92 L6 -82Z" fill="#8a3a2a"/>${rep(3, (i) => `<rect x="${28 + i * 22}" y="-26" width="18" height="26" fill="#d8c3a0"/><path d="M${26 + i * 22} -26 L${37 + i * 22} -38 L${48 + i * 22} -26Z" fill="#a8693a"/>`)}</g>
${D(0, `<g transform="translate(160 206)"><path d="M-22 0 L-16 -70 H16 L22 0Z" fill="#c9a06a"/><path d="M0 -70 H16 L22 0 H6Z" fill="#000" opacity=".12"/><path d="M-20 -70 L0 -90 L20 -70Z" fill="#8a5a2a"/><rect x="-6" y="-24" width="12" height="24" fill="#6b4a24"/>${rep(4, (i) => `<g transform="rotate(${20 + i * 90} 0 -60)"><path d="M0 -60 v-66" stroke="#6b4a24" stroke-width="4"/><rect x="2" y="-124" width="16" height="56" fill="#efe4c8" stroke="#8a5a2a" stroke-width="1.5"/>${rep(3, (k) => `<path d="M2 ${-110 + k * 14} h16" stroke="#8a5a2a" stroke-width="1"/>`)}</g>`)}<circle cy="-60" r="5" fill="#4a3018"/></g>`)}
<path d="M0 300 Q300 280 600 300 V450 H0Z" fill="#d9b25a"/>${rep(14, (i) => `<path d="M${i * 46 - 20} 450 Q${i * 46} 360 ${i * 46 + 30} 300" stroke="#c49a42" stroke-width="2" fill="none" opacity=".7"/>`)}
${rep(24, (i) => `<path d="M${12 + i * 25} ${330 + (i % 3) * 6} q2 -14 4 -20" stroke="#b78a34" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="${16 + i * 25}" cy="${311 + (i % 3) * 6}" rx="2.6" ry="6" fill="#e7c470"/>`)}
${D(3, `${sheep(300, 268)}${sheep(340, 262, .9)}${sheep(382, 270)}`)}
${D(1, `<g transform="translate(520 330)"><path d="M0 70 V-20 M-30 -2 H30" stroke="#6b4a24" stroke-width="5"/><path d="M-10 -6 h20 l6 40 h-32Z" fill="#7a5aa8"/><path d="M-30 -4 l-6 10 M30 -4 l6 10" stroke="#c9a14a" stroke-width="4"/><circle cx="0" cy="-24" r="12" fill="#e7c98a"/><circle cx="-4" cy="-26" r="1.6" fill="#222"/><circle cx="4" cy="-26" r="1.6" fill="#222"/><path d="M-4 -19 q4 3 8 0" stroke="#6b4a24" stroke-width="1.4" fill="none"/></g>`)}
${A(2, `<g transform="translate(520 300)"><path d="M-15 -4 q0 -18 15 -18 q15 0 15 18Z" fill="#f2c230"/><rect x="-18" y="-6" width="36" height="5" rx="2" fill="#e0ae1c"/><path d="M0 -22 v16" stroke="#e0ae1c" stroke-width="2"/></g>`)}
${D(2, `<g transform="translate(150 410)">${shadow(20, 2, 70, 6)}<rect x="-40" y="-40" width="90" height="26" fill="#8a5a2a"/><path d="M-40 -40 h90" stroke="#6b4a24" stroke-width="4"/>${rep(3, (i) => `<path d="M${-34 + i * 28} -40 q-4 -20 12 -22 q16 2 12 22Z" fill="#e6d8bc"/>`)}<circle cx="-24" cy="-10" r="14" fill="none" stroke="#5a3a1a" stroke-width="5"/><circle cx="34" cy="-10" r="14" fill="none" stroke="#5a3a1a" stroke-width="5"/><path d="M50 -28 L84 -24" stroke="#6b4a24" stroke-width="4"/><g transform="translate(104 0)"><path d="M-22 -14 v14 M-14 -14 v14 M10 -14 v14 M16 -14 v14" stroke="#8a8a8a" stroke-width="4"/><ellipse cx="-4" cy="-24" rx="24" ry="12" fill="#9a9a9a"/><path d="M14 -30 q12 -6 16 6 q-2 8 -12 6Z" fill="#9a9a9a"/><path d="M18 -32 l-2 -14 l6 12 M24 -30 l4 -14 l2 14" fill="#7a7a7a"/><circle cx="24" cy="-24" r="1.4" fill="#222"/></g></g>`)}
${D(4, `${P(330, 420, { sk: '#e0b088', c: '#8a6a3a', b: '#5a4a3a', hair: '#7a4a2a', x: '<path d="M-10 -52 h20 l4 30 h-28Z" fill="#8a6a3a"/><path d="M16 -28 l-8 -46" stroke="#6b4a24" stroke-width="3"/><path d="M8 -74 q-30 -6 -40 8" stroke="#9aa4ad" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-12 -66 q12 -14 24 0Z" fill="#c9a06a"/>' })}`)}
${A(1, `<g transform="translate(250 376)"><rect x="-8" y="-16" width="16" height="16" rx="2" fill="#b8b2a4"/><rect x="-8" y="-12" width="16" height="7" fill="#c0392b"/><ellipse cx="0" cy="-16" rx="8" ry="2.4" fill="#d8d2c4"/></g>`)}
${A(0, `<g transform="translate(436 402)"><rect x="-16" y="-14" width="30" height="12" rx="4" fill="#5f8f45"/><circle cx="-10" cy="0" r="5" fill="#2a2a2a"/><circle cx="8" cy="0" r="5" fill="#2a2a2a"/><path d="M12 -12 L34 -40 h8" stroke="#4a4a4a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="-12" y="-20" width="14" height="7" rx="2" fill="#4a6f35"/></g>`)}`,
  a: [
    { n: 'Tondeuse à gazon', t: "La tondeuse à gazon ! Elle a été inventée il y a environ 200 ans. Au Moyen Âge, ce sont les moutons qui mangeaient l'herbe." },
    { n: 'Boîte de conserve', t: "La boîte de conserve ! Elle a été inventée il y a environ 200 ans. Au Moyen Âge, on gardait la nourriture en la salant ou en la séchant." },
    { n: 'Casque de chantier', t: "Le casque de chantier, sur la tête de l'épouvantail ! Il a été inventé il y a environ 100 ans pour protéger les ouvriers." },
  ],
  d: [
    "Le moulin à vent existait : ses grandes ailes faisaient tourner une meule pour écraser le blé et faire de la farine.",
    "L'épouvantail faisait peur aux oiseaux pour qu'ils ne mangent pas les graines.",
    "La charrette tirée par un âne transportait les sacs de grain jusqu'au moulin.",
    "Les paysans élevaient des moutons pour leur laine.",
    "Le paysan coupait le blé avec une faux, une grande lame au bout d'un manche.",
  ],
};

const stone = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9a958a"/>${rep(Math.ceil(h / 22), (r) => rep(Math.ceil(w / 44) + 1, (c) => `<rect x="${x + c * 44 - (r % 2) * 22}" y="${y + r * 22}" width="42" height="20" fill="#a8a397" opacity=".7"/>`))}`;

const N2: Level = {
  title: 'La grande salle du château',
  svg: `<rect width="600" height="450" fill="#6e6a62"/><svg x="0" y="0" width="600" height="280" overflow="hidden">${stone(0, 0, 600, 280)}</svg>
<rect y="0" width="600" height="20" fill="#5a3a1a"/>${rep(6, (i) => `<rect x="${i * 110 - 10}" y="0" width="18" height="40" fill="#4a3018"/>`)}
${D(3, `<rect x="30" y="50" width="200" height="150" fill="#7a2a2a"/><rect x="38" y="58" width="184" height="134" fill="#a8322a"/><path d="M38 160 q46 -20 92 0 t92 0 V192 H38Z" fill="#4f7a3a"/>${rep(3, (i) => `<circle cx="${70 + i * 60}" cy="${92 + (i % 2) * 12}" r="9" fill="#e3a72f" opacity=".85"/>`)}<g transform="translate(66 150)"><path d="M0 0 l8 -20 l6 4 l-4 18Z" fill="#efe4c8"/><circle cx="10" cy="-24" r="5" fill="#efe4c8"/><path d="M14 -2 q30 -16 40 -8 l-6 10Z" fill="#efe4c8"/></g><path d="M30 50 h200" stroke="#5a3a1a" stroke-width="6"/>${rep(8, (i) => `<path d="M${38 + i * 25} 192 v10" stroke="#e3a72f" stroke-width="3"/>`)}`)}
${A(1, `<g transform="translate(168 134)"><path d="M-14 0 h28 v-6 l-6 -6 h-12 l-6 6Z" fill="#e3a72f" opacity=".95"/><circle cx="-8" cy="1" r="3.4" fill="#5a3a1a"/><circle cx="8" cy="1" r="3.4" fill="#5a3a1a"/><rect x="-5" y="-11" width="9" height="4" fill="#a8322a"/></g>`)}
${D(0, `<path d="M330 280 V120 H560 V280Z" fill="#8a857a"/><path d="M320 120 H570 V100 H320Z" fill="#7a756a"/><path d="M360 280 V160 H530 V280Z" fill="#2a1a10"/><path d="M380 280 q20 -60 44 -30 q10 -40 30 -10 q14 -30 34 20 q10 -10 14 20Z" fill="#ff8a2a"/><path d="M400 280 q14 -36 30 -16 q10 -24 24 0 q10 -16 20 16Z" fill="#ffd24a"/><path d="M372 190 h146" stroke="#4a4a4a" stroke-width="4"/><path d="M376 190 v70 M514 190 v70" stroke="#4a4a4a" stroke-width="4"/><path d="M420 216 q0 30 24 30 q24 0 24 -30Z" fill="#2a2a2a"/><path d="M420 216 h48" stroke="#4a4a4a" stroke-width="4"/>`)}

<rect y="280" width="600" height="170" fill="#7d6a52"/>${rep(7, (i) => `<path d="M0 ${296 + i * 24} H600" stroke="#6e5c46" stroke-width="2"/>`)}
${D(4, `<g transform="translate(270 140)"><rect x="-4" y="0" width="8" height="30" fill="#4a3018"/><path d="M-8 0 h16 l-4 -10 h-8Z" fill="#4a4a4a"/><path d="M0 -10 q-10 -16 0 -30 q10 14 0 30Z" fill="#ff9a2a"/><path d="M0 -12 q-4 -8 0 -16 q4 8 0 16Z" fill="#ffd24a"/></g>`)}<g pointer-events="none"><g transform="translate(560 140)"><rect x="-4" y="0" width="8" height="30" fill="#4a3018"/><path d="M-8 0 h16 l-4 -10 h-8Z" fill="#4a4a4a"/><path d="M0 -10 q-10 -16 0 -30 q10 14 0 30Z" fill="#ff9a2a"/><path d="M0 -12 q-4 -8 0 -16 q4 8 0 16Z" fill="#ffd24a"/></g></g>
${A(0, `<g transform="translate(540 126)"><path d="M0 0 v6" stroke="#6b4a24" stroke-width="1.5"/>${rep(5, (i) => `<path d="M${(i % 2) * 4 - 2} ${8 + i * 9} q-5 4 -2 12 q5 -4 4 -12Z" fill="#c0392b"/><path d="M${(i % 2) * 4 - 2} ${8 + i * 9} l1 -3" stroke="#3f7a2a" stroke-width="2"/>`)}</g>`)}
${D(5, `<g transform="translate(360 320)">${shadow(0, 2, 30, 4)}<path d="M-26 -12 q0 -10 22 -10 q16 0 22 8 v6 h-44Z" fill="#c9b8a0"/><path d="M-24 -8 v8 M-16 -8 v8 M12 -8 v8 M18 -8 v8" stroke="#c9b8a0" stroke-width="3"/><path d="M18 -20 q8 -10 20 -6 l2 4 q-6 6 -16 6Z" fill="#c9b8a0"/><path d="M24 -24 l-6 -8 l10 4" fill="#a89880"/><circle cx="32" cy="-22" r="1.2" fill="#222"/><path d="M-26 -14 q-14 4 -14 16" stroke="#c9b8a0" stroke-width="3" fill="none" stroke-linecap="round"/></g>`)}
<rect x="40" y="330" width="280" height="16" fill="#8a5a2a"/><rect x="40" y="326" width="280" height="8" fill="#efe4c8"/><rect x="56" y="346" width="12" height="60" fill="#5a3a1a"/><rect x="292" y="346" width="12" height="60" fill="#5a3a1a"/>
${D(7, `${rep(3, (i) => `<ellipse cx="${80 + i * 40}" cy="324" rx="14" ry="5" fill="#c9a06a"/>`)}<path d="M196 326 q-6 -18 4 -26 h10 q8 8 2 26Z" fill="#9a958a"/><path d="M212 306 q8 2 6 12" stroke="#9a958a" stroke-width="3" fill="none"/><ellipse cx="240" cy="322" rx="16" ry="7" fill="#e6c870"/><path d="M228 320 h24" stroke="#c9a14a" stroke-width="1.5"/>`)}
${D(2, `<g transform="translate(118 404)"><rect x="-30" y="-6" width="60" height="8" fill="#6b4a24"/><rect x="-26" y="2" width="6" height="30" fill="#5a3a1a"/><rect x="20" y="2" width="6" height="30" fill="#5a3a1a"/><rect x="-24" y="-10" width="48" height="6" fill="#efe4c8"/>${rep(8, (c) => rep(1, () => `<rect x="${-24 + c * 6}" y="-10" width="3" height="6" fill="#2a2a2a" opacity="${c % 2 ? 0 : .8}"/>`))}<path d="M-14 -10 v-8 h4 v8 M8 -10 v-10 l3 -2 l3 2 v10" fill="#2a2a2a"/><path d="M-4 -10 v-6 h4 v6" fill="#f4f1ea" stroke="#5a3a1a" stroke-width=".8"/></g>${P(70, 440, { sk: '#e0b088', c: '#2f5fa8', b: '#2a3a6a', hair: '#7a4a2a' })}${P(170, 440, { sk: '#d39b6a', c: '#a8322a', robe: true, hair: '#4a3020', x: '<path d="M-9 -72 h18 v-6 l-4 -4 l-5 4 l-5 -4 l-4 4Z" fill="#e3a72f"/>' })}`)}
${A(2, `<g transform="translate(560 318)"><rect x="-9" y="-6" width="18" height="10" rx="1" fill="#c9a14a"/><rect x="-9" y="-6" width="18" height="3" fill="#8a3a2a"/><path d="M-2 -6 l2 -10" stroke="#e6d8bc" stroke-width="1.6"/><circle cx="0" cy="-16" r="1.8" fill="#c0392b"/></g>`)}
${D(1, `${P(470, 430, { sk: '#e0b088', c: '#f4f1ea', b: '#5a4a3a', hair: '#7a4a2a', x: '<path d="M-10 -52 h20 l6 40 h-32Z" fill="#f4f1ea"/><path d="M-12 -74 h24 q-2 -14 -12 -14 q-10 0 -12 14Z" fill="#f4f1ea"/><path d="M16 -28 l18 -14" stroke="#8a5a2a" stroke-width="3"/><ellipse cx="38" cy="-46" rx="7" ry="5" fill="#8a5a2a"/>' })}`)}
${D(6, `${P(560, 440, { sk: '#c98b55', c: '#4f7a3a', b: '#8a3a2a', hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l4 30 h-28Z" fill="#4f7a3a"/><path d="M-11 -70 q11 -12 22 0 l6 -6 l-2 10 q-14 -6 -26 0Z" fill="#a8322a"/><path d="M-16 -28 q-14 -10 -6 -22" stroke="#c98b55" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-30 -30 q4 -14 16 -10 q4 10 -6 14Z" fill="#c9a06a"/>' })}`)}`,
  a: [
    { n: 'Piments', t: "Les piments rouges, accrochés à la cheminée ! Ils viennent d'Amérique. Ils sont arrivés en Europe il y a environ 500 ans, après les chevaliers." },
    { n: 'Voiture', t: "La voiture, brodée sur la tapisserie ! La première voiture a été construite il y a environ 140 ans." },
    { n: 'Boîte d\'allumettes', t: "La boîte d'allumettes ! Elle a été inventée il y a environ 200 ans. Au Moyen Âge, on allumait le feu en frappant une pierre avec un morceau de fer." },
  ],
  d: [
    "La grande cheminée chauffait la salle. On y faisait aussi cuire la soupe dans un chaudron.",
    "Le cuisinier apportait les plats au seigneur.",
    "Piège ! Les échecs existaient déjà : ce jeu est arrivé en Europe il y a environ 1 000 ans.",
    "Les tapisseries décoraient les murs de pierre et gardaient un peu la chaleur.",
    "Les torches et les chandelles éclairaient le château la nuit.",
    "Les seigneurs avaient de grands chiens de chasse, les lévriers.",
    "Le troubadour chantait des histoires de chevaliers en jouant de la musique.",
    "Sur la table : du pain, une cruche et un fromage.",
  ],
};

export default [N1, N2] as [Level, Level];
