import { sky, rep, A, D, P, shadow } from '../../art/kit';
import type { Level } from '../../types';

// Deuxième scène de chaque niveau (le jeu alterne avec celles de ../chine.ts).
const cap = '<path d="M-11 -66 q11 -12 22 0Z" fill="#1c1c1c"/><path d="M-14 -66 h28" stroke="#1c1c1c" stroke-width="3"/>';
const robe = (c: string) => `<path d="M-10 -52 h20 l10 50 h-40Z" fill="${c}"/><path d="M-16 -36 h32" stroke="#000" stroke-opacity=".15" stroke-width="2"/>`;
const roof = (x: number, y: number, w: number, c = '#e3a72f') => `<path d="M${x - w / 2 - 20} ${y} q${w / 2 + 20} -16 ${w + 40} 0 l-20 -28 h${-w} Z" fill="${c}"/><path d="M${x - w / 2 - 20} ${y} q${w / 2 + 20} -16 ${w + 40} 0" stroke="#b5862f" stroke-width="3" fill="none"/>`;

const N1: Level = {
  title: 'La Cité interdite',
  svg: sky('#8ac4ec', '#f2ecd8') + `<rect y="150" width="600" height="60" fill="#a8322a"/>${roof(300, 150, 560, '#d9a03a')}
${D(0, `<g><rect x="150" y="96" width="300" height="70" fill="#b5322a"/>${rep(8, (i) => `<rect x="${162 + i * 36}" y="104" width="10" height="62" fill="#8a2420"/>`)}${rep(7, (i) => `<rect x="${176 + i * 36}" y="116" width="18" height="40" fill="#e3a72f" opacity=".5"/>`)}${roof(300, 100, 300)}${roof(300, 66, 220)}<path d="M180 72 q-24 -10 -30 -2 M420 72 q24 -10 30 -2" stroke="#d9a03a" stroke-width="6" fill="none"/><rect x="140" y="166" width="320" height="14" fill="#f4f1ea"/></g>`)}
<rect y="200" width="600" height="250" fill="#d8d2c4"/>${rep(6, (i) => `<path d="M0 ${220 + i * 40} H600" stroke="#c4bdae" stroke-width="2"/>`)}
<path d="M0 270 Q300 250 600 270 V312 Q300 292 0 312Z" fill="#4f8fc0"/>
${D(1, `<path d="M220 300 Q300 230 380 300" stroke="#f4f1ea" stroke-width="26" fill="none"/><path d="M216 290 Q300 220 384 290" stroke="#e6e0d2" stroke-width="5" fill="none"/>${rep(9, (i) => `<rect x="${226 + i * 18}" y="${270 - Math.sin(i / 8 * Math.PI) * 34}" width="5" height="16" fill="#f4f1ea"/>`)}`)}
${D(2, `${rep(1, (i) => `<g transform="translate(${130 + i * 340} 340)${i ? ' scale(-1 1)' : ''}"><rect x="-26" y="-6" width="52" height="16" fill="#b8b2a4"/><path d="M-18 -6 v-34 q0 -16 18 -18 q18 2 18 20 v32Z" fill="#c9a14a"/><circle cx="6" cy="-46" r="16" fill="#c9a14a"/>${rep(5, (k) => `<circle cx="${-4 + (k % 3) * 8}" cy="${-56 + Math.floor(k / 3) * 8}" r="3.4" fill="#a8822a"/>`)}<circle cx="10" cy="-46" r="2" fill="#2a2a2a"/><circle cx="-10" cy="-14" r="8" fill="#a8822a"/></g>`)}`)}<g pointer-events="none">${rep(1, (j) => { const i = 1; return `<g transform="translate(${130 + i * 340} 340)${i ? ' scale(-1 1)' : ''}"><rect x="-26" y="-6" width="52" height="16" fill="#b8b2a4"/><path d="M-18 -6 v-34 q0 -16 18 -18 q18 2 18 20 v32Z" fill="#c9a14a"/><circle cx="6" cy="-46" r="16" fill="#c9a14a"/>${rep(5, (k) => `<circle cx="${-4 + (k % 3) * 8}" cy="${-56 + Math.floor(k / 3) * 8}" r="3.4" fill="#a8822a"/>`)}<circle cx="10" cy="-46" r="2" fill="#2a2a2a"/><circle cx="-10" cy="-14" r="8" fill="#a8822a"/></g>`; })}</g>
${D(3, `${P(250, 420, { sk: '#e6c08a', c: '#2f5fa8', robe: true, x: cap + robe('#2f5fa8') + '<rect x="-7" y="-42" width="14" height="12" fill="#e3a72f"/>' })}`)}
${D(5, `${P(560, 420, { sk: '#e6c08a', c: '#a8322a', robe: true, x: cap + robe('#a8322a') + '<path d="M16 -28 v-60" stroke="#6b4a24" stroke-width="3"/><path d="M12 -88 l4 -10 l4 10Z" fill="#9aa4ad"/>' })}`)}
${D(4, `${P(80, 430, { sk: '#e6c08a', c: '#4f8a6a', robe: true, hair: '#1c1c1c', x: robe('#4f8a6a') + '<path d="M16 -28 l4 -60" stroke="#6b4a24" stroke-width="2"/><path d="M-20 -86 q24 -22 48 0Z" fill="#c0392b"/><path d="M4 -96 v10" stroke="#6b4a24" stroke-width="2"/>' })}`)}
${A(0, `<g transform="translate(390 434)"><path d="M-14 0 q0 -14 6 -16 h14 q4 6 4 16Z" fill="#c0392b"/><rect x="-16" y="0" width="28" height="3" fill="#8a8a8a"/>${rep(4, (i) => `<circle cx="${-12 + i * 8}" cy="6" r="3" fill="#2a2a2a"/>`)}</g>`)}
${A(1, `<g transform="translate(300 214)"><rect x="-11" y="-8" width="22" height="14" rx="3" fill="#3a3a3a"/><circle cx="0" cy="-1" r="5" fill="#6a7a8a" stroke="#1c1c1c" stroke-width="1.5"/><rect x="5" y="-11" width="5" height="3" fill="#3a3a3a"/></g>`)}
${A(2, `<g transform="translate(160 420)"><rect x="-12" y="-24" width="24" height="24" rx="3" fill="#a8322a"/><path d="M-6 -24 v-12 h12 v12" fill="none" stroke="#6a6a6a" stroke-width="2.4"/><circle cx="-7" cy="2" r="3" fill="#2a2a2a"/><circle cx="7" cy="2" r="3" fill="#2a2a2a"/><path d="M-12 -14 h24" stroke="#8a2420" stroke-width="1.5"/></g>`)}`,
  a: [
    { n: 'Patins à roulettes', t: "Les patins à roulettes ! Ils ont été inventés il y a environ 250 ans, en Europe." },
    { n: 'Appareil photo', t: "L'appareil photo, posé sur le pont ! La photographie a été inventée il y a environ 200 ans. Avant, les peintres dessinaient les empereurs." },
    { n: 'Valise à roulettes', t: "La valise à roulettes ! Elle existe depuis environ 50 ans. Les voyageurs chinois portaient leurs affaires dans des paniers, au bout d'un bâton." },
  ],
  d: [
    "La Cité interdite existait : c'était l'immense palais de l'empereur, avec ses toits jaunes. Elle a été terminée il y a environ 600 ans.",
    "Les ponts de marbre blanc enjambaient la rivière du palais.",
    "Des lions de pierre gardaient les portes du palais.",
    "C'est un mandarin, un savant qui aidait l'empereur à gouverner.",
    "Piège ! L'ombrelle existait déjà : les Chinois l'utilisent depuis plus de 2 000 ans.",
    "Le garde, avec sa lance, surveillait les portes du palais.",
  ],
};

const N2: Level = {
  title: "L'atelier d'imprimerie",
  svg: `<rect width="600" height="450" fill="#e9d8b0"/>${rep(10, (i) => `<rect x="${i * 64}" y="0" width="6" height="250" fill="#c9a876"/>`)}<rect y="0" width="600" height="20" fill="#6b3a1a"/>
<rect y="250" width="600" height="200" fill="#8a6a42"/>${rep(6, (i) => `<path d="M0 ${268 + i * 30} H600" stroke="#7a5a36" stroke-width="2"/>`)}
${D(0, `<path d="M20 50 Q300 66 580 50" stroke="#6b4a24" stroke-width="2" fill="none"/>${rep(7, (i) => `<g transform="translate(${60 + i * 76} ${56 + Math.sin(i / 6 * Math.PI) * 8})"><rect x="-22" y="0" width="44" height="56" fill="#f8f2e0"/>${rep(4, (k) => `<path d="M${-14 + k * 9} 8 v40" stroke="#2a2a2a" stroke-width="2.4" stroke-dasharray="4 3"/>`)}</g>`)}`)}
${D(4, `<g transform="translate(70 230)"><rect x="-50" y="-60" width="100" height="70" fill="#a8693a"/>${rep(4, (i) => `<rect x="${-44 + i * 24}" y="-52" width="20" height="54" fill="#f4ecdc"/>${rep(3, (k) => `<path d="M${-40 + i * 24} ${-44 + k * 16} h12" stroke="#2a2a2a" stroke-width="1.6"/>`)}`)}</g>`)}
${D(5, `<g transform="translate(250 222)"><path d="M-36 0 q-8 -40 36 -50 q44 10 36 50Z" fill="#2f5fa8"/><path d="M-30 -10 q30 -30 60 0" stroke="#f4f1ea" stroke-width="4" fill="none"/><ellipse cx="0" cy="-50" rx="16" ry="5" fill="#2f5fa8"/><path d="M-20 -24 q10 -8 20 0 q10 8 20 0" stroke="#f4f1ea" stroke-width="3" fill="none"/></g>`)}
${A(1, `<g transform="translate(250 196)"><circle cx="-7" cy="0" r="5" fill="none" stroke="#f4f1ea" stroke-width="1.8"/><circle cx="7" cy="0" r="5" fill="none" stroke="#f4f1ea" stroke-width="1.8"/><path d="M-7 0 l6 -7 h5 M-1 -7 l8 7 M-1 -7 v-3" stroke="#f4f1ea" stroke-width="1.6" fill="none"/></g>`)}
${D(6, `<g transform="translate(430 220)"><rect x="-60" y="-8" width="120" height="10" fill="#6b4a24"/><rect x="-54" y="2" width="8" height="30" fill="#5a3a1a"/><rect x="46" y="2" width="8" height="30" fill="#5a3a1a"/><circle cx="-24" cy="-14" r="10" fill="#c9a14a"/><circle cx="-24" cy="-14" r="7" fill="#f4ecdc"/><path d="M-24 -20 l2 6 l-2 6 l-2 -6Z" fill="#c0392b"/><rect x="0" y="-16" width="40" height="8" fill="#f8f2e0"/></g>`)}
${D(1, `<g transform="translate(150 360)"><rect x="-60" y="-6" width="120" height="12" fill="#6b4a24"/><rect x="-54" y="6" width="10" height="40" fill="#5a3a1a"/><rect x="44" y="6" width="10" height="40" fill="#5a3a1a"/><rect x="-40" y="-16" width="44" height="10" fill="#4a2a14"/>${rep(3, (i) => `<path d="M${-36 + i * 13} -14 v6" stroke="#c9a876" stroke-width="3"/>`)}<rect x="14" y="-12" width="36" height="6" fill="#f8f2e0"/>${rep(3, (k) => `<path d="M${18 + k * 10} -11 v4" stroke="#2a2a2a" stroke-width="1.6"/>`)}</g>${P(66, 420, { sk: '#e6c08a', c: '#5f7a8a', b: '#3a3a4a', hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l4 30 h-28Z" fill="#5f7a8a"/><path d="M16 -28 l24 -26" stroke="#e6c08a" stroke-width="5" stroke-linecap="round"/><circle cx="42" cy="-58" r="5" fill="#2a2a2a"/><path d="M-6 -70 h12 v-8 h-12Z" fill="#1c1c1c"/>' })}`)}
${A(2, `<g transform="translate(66 420)"><path d="M-10 -4 h8 v4 h-9Z M2 -4 h8 l1 4 h-9Z" fill="#f4f1ea"/><path d="M-11 0 h10 M1 0 h10" stroke="#e5473a" stroke-width="1.8"/></g>`)}
${D(2, `<g transform="translate(340 380)"><path d="M-46 0 q-4 -36 0 -40 h92 q4 4 0 40Z" fill="#7a5a3a"/><ellipse cx="0" cy="-40" rx="46" ry="8" fill="#cfe0dc"/>${P(70, 50, { sk: '#e6c08a', c: '#a8693a', b: '#3a3a4a', hair: '#1c1c1c', x: '<path d="M-10 -52 h20 l4 30 h-28Z" fill="#a8693a"/><path d="M-16 -28 l-30 -26" stroke="#e6c08a" stroke-width="5" stroke-linecap="round"/><rect x="-60" y="-62" width="34" height="22" fill="#d8c8a0" stroke="#8a6a42" stroke-width="2"/>' })}</g>`)}
${D(3, `<g transform="translate(520 360)"><rect x="-56" y="-6" width="112" height="10" fill="#6b4a24"/><rect x="-50" y="4" width="8" height="40" fill="#5a3a1a"/><rect x="42" y="4" width="8" height="40" fill="#5a3a1a"/><rect x="-40" y="-12" width="70" height="6" fill="#f8f2e0"/><path d="M-30 -10 h50" stroke="#2a2a2a" stroke-width="2" stroke-dasharray="3 4"/><path d="M36 -10 l10 -30" stroke="#6b4a24" stroke-width="3"/><path d="M36 -10 l-2 4 l4 0Z" fill="#2a2a2a"/>${P(-10, 80, { sk: '#e6c08a', c: '#2f5fa8', robe: true, x: cap + robe('#2f5fa8') })}</g>`)}
${D(7, `<g transform="translate(560 270)"><path d="M-14 0 q-6 -20 4 -28 h20 q10 8 4 28Z" fill="#f4f1ea"/><path d="M-10 -14 q10 -6 20 0" stroke="#2f5fa8" stroke-width="3" fill="none"/>${rep(3, (i) => `<path d="M${-4 + i * 4} -28 l${i - 1} -20" stroke="#6b4a24" stroke-width="2"/>`)}</g>`)}
${A(0, `<g transform="translate(150 334)">${rep(3, (i) => `<g transform="translate(${30 + i * 7} -8) rotate(${-20 + i * 20})"><path d="M0 0 q-4 6 -1 14 q5 -6 4 -14Z" fill="#d32f2f"/><path d="M0 0 l1 -3" stroke="#3f7a2a" stroke-width="2"/></g>`)}</g>`)}`,
  a: [
    { n: 'Piments', t: "Les piments rouges, sur la table de l'imprimeur ! Ils viennent d'Amérique. Ils sont arrivés en Chine il y a un peu plus de 400 ans." },
    { n: 'Vélo', t: "Le vélo, peint sur le vase ! Il a été inventé il y a environ 200 ans, en Europe." },
    { n: 'Baskets', t: "Les baskets, aux pieds de l'imprimeur ! Elles existent depuis environ 100 ans. Les ouvriers chinois portaient des chaussons en tissu." },
  ],
  d: [
    "Piège ! Le papier a été inventé en Chine, il y a environ 1 900 ans. Ici, les feuilles imprimées sèchent sur un fil.",
    "Piège ! L'imprimerie existait déjà en Chine : on gravait les caractères dans une planche de bois, on mettait de l'encre, puis on pressait le papier dessus.",
    "Pour fabriquer le papier, on trempait une sorte de tamis dans une cuve remplie d'eau et de fibres de plantes.",
    "Le calligraphe écrivait les beaux caractères chinois avec un pinceau.",
    "Les livres imprimés étaient rangés dans des étagères.",
    "La porcelaine bleue et blanche est une spécialité de la Chine.",
    "Piège ! La boussole a été inventée en Chine. Son aiguille montre toujours le nord.",
    "Les pinceaux attendaient dans un pot en porcelaine.",
  ],
};

export default [N1, N2] as [Level, Level];
