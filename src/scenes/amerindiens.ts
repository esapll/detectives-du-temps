import { sky, rep, A, D, P, glyph } from '../art/kit';
import type { Theme } from '../types';
import V from './v2/amerindiens';

// Deux niveaux : L[0] = niveau 1, L[1] = niveau 2.
// Chaque intrus est un groupe A(index, svg) ; chaque leurre un groupe D(index, svg).
// Les textes a[] et d[] sont dans le même ordre que les index.
const theme: Theme = {id:'amerindiens',name:'Les Amérindiens',era:'Il y a environ 300 ans',when:'chez les Amérindiens',L:[
{title:'Le campement des Plaines',svg:sky('#8fc9ee','#fdebc8')+`<path d="M0 250 L90 170 L170 230 L270 150 L380 225 L470 165 L600 235 V450 H0Z" fill="#a7b6c9"/>
<rect y="280" width="600" height="170" fill="#c9b46a"/>${rep(8,i=>`<path d="M${30+i*75} ${330+(i%3)*30} l-4 -10 M${34+i*75} ${330+(i%3)*30} l3 -12" stroke="#a8954f" stroke-width="2"/>`)}
${D(1,rep(4,i=>`<g transform="translate(${360+i*52} ${282+(i%2)*8}) scale(${1-i*.06})"><ellipse cx="0" cy="0" rx="20" ry="11" fill="#4a3020"/><path d="M-14 -6 q6 -14 18 -6" fill="#3a2416"/><circle cx="-20" cy="2" r="7" fill="#3a2416"/><path d="M-12 8 v10 M12 8 v10" stroke="#3a2416" stroke-width="4"/></g>`))}
${D(0,[[90,330,1],[200,322,.85],[520,350,.9]].map(([x,y,k])=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-50 0 L0 -110 L50 0Z" fill="#e8d3a8"/><path d="M-6 -104 L-16 -130 M6 -104 L16 -130 M0 -108 V-134" stroke="#7a5230" stroke-width="3"/><path d="M-36 -30 h72" stroke="#b5462e" stroke-width="6"/><path d="M-30 -40 l8 -8 l8 8 l8 -8 l8 8 l8 -8 l8 8" stroke="#2f5fa8" stroke-width="3" fill="none"/><path d="M-12 0 q12 -40 24 0Z" fill="#7a5230"/></g>`).join(''))}
${A(0,`<path d="M244 322 q0 -26 22 -26 q22 0 22 26Z" fill="#9c8656"/><path d="M266 296 v26 M250 304 q16 6 32 0" stroke="#7d6a40" stroke-width="1.5" fill="none"/><path d="M260 322 q6 -12 12 0Z" fill="#6e5c36"/>`)}
${D(2,`<path d="M276 396 l48 -12 M276 384 l48 12" stroke="#6b4a24" stroke-width="6" stroke-linecap="round"/><path d="M286 386 q14 -40 28 0Z" fill="#f08a24"/><path d="M293 386 q7 -24 14 0Z" fill="#ffd24a"/>`)}
${D(3,`<path d="M470 410 L486 330 M500 410 L486 330" stroke="#6b4a24" stroke-width="3"/><path d="M478 340 q-22 34 4 66" stroke="#6b4a24" stroke-width="3" fill="none"/><path d="M478 340 L482 406" stroke="#ddd" stroke-width="1"/><path d="M492 344 l10 56 M497 342 l8 58" stroke="#8b5a2b" stroke-width="1.5"/><path d="M489 340 l3 -6 l3 6Z M494 338 l3 -6 l3 6Z" fill="#c0392b"/>`)}
${D(4,`<ellipse cx="430" cy="394" rx="20" ry="7" fill="#e8d3a8"/><path d="M410 394 v16 q20 8 40 0 v-16" fill="#a8693a"/><path d="M412 398 l36 10 M448 398 l-36 10" stroke="#e8d3a8" stroke-width="1.5"/>`)}
<g pointer-events="none">${P(150,410,{c:'#b07a45',b:'#8a5a30',sk:'#b97a4f',x:'<path d="M-9 -65 h18" stroke="#c0392b" stroke-width="3"/><path d="M6 -66 q4 -14 2 -20 q-4 8 -4 20Z" fill="#f4f1ea"/>'})}${P(380,410,{c:'#c08a50',b:'#8a5a30',sk:'#b97a4f'})}</g>
${A(1,`<path d="M371 350 q9 -13 18 0Z" fill="#8e3a2a"/><path d="M388 350 h8" stroke="#8e3a2a" stroke-width="2.5" stroke-linecap="round"/>`)}
${A(2,`<path d="M336 378 h16 l-2 14 h-12Z" fill="#c87f3a"/><path d="M336 378 q8 -10 16 0" stroke="#7a5a3a" stroke-width="1.2" fill="none"/><path d="M336 380 h16" stroke="#a8652a" stroke-width="1.5"/>`)}`,
a:[{n:'Tente de camping',t:"La tente de camping moderne, cachée entre les tipis ! Elle est en tissu synthétique et a moins de 60 ans. Les peuples des Plaines vivaient dans des tipis."},
{n:'Casquette',t:"La casquette de baseball ! Elle est arrivée bien plus tard. Les enfants portaient plutôt un bandeau, ou rien sur la tête."},
{n:'Seau en plastique',t:"Le seau en plastique, près du feu ! Le plastique a environ 100 ans. Les Amérindiens transportaient l'eau dans des poches en peau ou des paniers tressés."}],
d:["Le tipi existait : une tente en peaux de bisons, facile à démonter pour suivre les troupeaux.","Les bisons vivaient par millions dans les grandes plaines ; on les chassait pour se nourrir et s'habiller.","Le feu de camp servait à cuisiner et à se réchauffer.","L'arc et les flèches servaient à chasser.","Le tambour accompagnait les chants et les danses."]},
{title:'Le village au bord du lac',svg:sky('#9dd0ee','#e9f6f0')+`<path d="M0 230 Q160 170 320 215 T600 200 V450 H0Z" fill="#8fb38a"/>
${A(2,`<path d="M470 196 l6 -30 l6 30 M472 186 h8 M474 176 h4 M466 172 h20" stroke="#8a9a92" stroke-width="1.5" fill="none"/>`)}
<path d="M0 270 Q300 245 600 270 V450 H0Z" fill="#6ea85a"/>
<g pointer-events="none">${rep(5,i=>`<path d="M${590-i*18} 270 v-14" stroke="#5a3b1e" stroke-width="4"/><path d="M${590-i*18} 200 l-14 46 h28Z" fill="#2f6b3a"/>`)}</g>
${D(4,`<ellipse cx="80" cy="268" rx="22" ry="11" fill="#a8693a"/><path d="M98 262 l8 -16 l6 4 l-6 14Z" fill="#a8693a"/><circle cx="106" cy="246" r="5" fill="#a8693a"/><path d="M104 241 l-4 -10 l-5 2 M108 241 l4 -10 l5 2" stroke="#6b4a24" stroke-width="1.6" fill="none"/>${rep(4,i=>`<path d="M${66+i*9} 276 v14" stroke="#a8693a" stroke-width="3"/>`)}`)}
<path d="M0 310 Q160 290 330 320 Q330 380 300 450 H0Z" fill="#4f93c2"/>${rep(3,i=>`<path d="M${40+i*80} ${350+i*22} q14 -5 28 0" stroke="#8cc4e6" stroke-width="2" fill="none"/>`)}
${D(1,`<path d="M70 372 Q140 396 210 372 Q206 366 196 368 Q140 384 84 368 Q74 366 70 372Z" fill="#efe3c6" stroke="#6b4a24" stroke-width="2"/>${P(140,378,{c:'#a0703a',sk:'#b97a4f'})}<path d="M158 352 l18 40" stroke="#6b4a24" stroke-width="3"/>`)}
${D(2,rep(7,i=>`<path d="M${230+i*22} 300 V${236+(i%3)*8}" stroke="#5f8f3a" stroke-width="3"/><path d="M${230+i*22} ${262+(i%2)*6} q-12 -4 -14 -12 M${230+i*22} ${276} q12 -4 14 -12" stroke="#5f8f3a" stroke-width="2.5" fill="none"/><ellipse cx="${233+i*22}" cy="${258+(i%2)*6}" rx="3" ry="7" fill="#e3b21f"/>`))}
${D(5,`<path d="M346 340 v-46 M396 340 v-46 M340 298 h62" stroke="#6b4a24" stroke-width="4"/>${rep(4,i=>`<path d="M${352+i*12} 300 v6 M${352+i*12} 306 q-4 8 0 16 q4 -8 0 -16" stroke="#9aa7b0" stroke-width="3" fill="#9aa7b0"/>`)}`)}
${D(0,`<path d="M420 320 Q420 240 490 236 Q560 240 560 320Z" fill="#b38a5a"/>${rep(4,i=>`<path d="M${428+i*2} ${300-i*18} Q490 ${290-i*20} ${552-i*2} ${300-i*18}" stroke="#8a6338" stroke-width="2" fill="none"/>`)}<path d="M476 320 q14 -40 28 0Z" fill="#5a3b1e"/>`)}
${A(0,`<path d="M572 322 v-26" stroke="#6b4a24" stroke-width="3"/><path d="M564 296 v-10 q0 -6 8 -6 q8 0 8 6 v10Z" fill="#7d5a36"/><path d="M580 288 v-6 h5" stroke="#9c3a2a" stroke-width="1.5" fill="none"/>`)}
${D(3,[[430,396,11],[456,402,9],[480,394,12],[508,404,8],[530,398,10]].map(([x,y,r],i)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.75}" fill="${i%2?'#c9b23a':'#e67e22'}"/><path d="M${x} ${y-r*.75} v-4" stroke="#5a7a2a" stroke-width="2"/>`).join(''))}
${A(1,`<circle cx="494" cy="406" r="4.2" fill="#c8d43a"/><path d="M490.5 404 q3.5 2.5 7 0" stroke="#f4f1ea" stroke-width=".8" fill="none"/>`)}`,
a:[{n:'Boîte aux lettres',t:"La boîte aux lettres, près de la maison ! La poste est arrivée bien plus tard. Les Amérindiens envoyaient leurs messages par des messagers ou des signaux de fumée."},
{n:'Balle de tennis',t:"La balle de tennis, cachée parmi les courges ! Elle est bien plus récente. Les Amérindiens jouaient à un jeu de balle avec des bâtons : l'ancêtre de la crosse."},
{n:'Pylône électrique',t:"Le pylône électrique, tout au loin sur la colline ! L'électricité est arrivée il y a moins de 150 ans."}],
d:["Les maisons en écorce existaient : on les construisait avec des branches et de l'écorce d'arbre.","Le canoë en écorce de bouleau a été inventé par les Amérindiens.","Le maïs vient d'Amérique : les Amérindiens le cultivaient depuis des milliers d'années.","Les courges et les citrouilles poussaient déjà dans les champs des Amérindiens.","Le cerf vivait dans les forêts ; on le chassait pour sa viande et sa peau.","On faisait sécher les poissons au soleil pour les garder longtemps."]}],V};

export default theme;
