// Genera index.html y carta.html. Productos y precios salen solo de ../data/menu.json
import {readFileSync as R,writeFileSync as W} from 'node:fs'
import capitulos from './capitulos.mjs'
const at=p=>new URL(p,import.meta.url), J=p=>JSON.parse(R(at(p),'utf8'))
const menu=J('../data/menu.json'), en=J('en.json'), nom=J('en-nombres.json')
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')
const T=(es,e)=>es===e?esc(es):`<span data-l="es">${esc(es)}</span><span data-l="en" lang="en">${esc(e)}</span>`
// aria-label en los dos idiomas
const A=(es,e)=>`aria-label="${esc(es)}" data-al-es="${esc(es)}" data-al-en="${esc(e)}"`
const faltan=new Set(), tr=s=>{ if(!(s in en)) faltan.add(s); return T(s,en[s]??s) }
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')
const lang=`<div class="idioma" role="group" aria-label="Idioma / Language"><button type="button" data-set="es" aria-pressed="true" aria-label="Español">ES</button><button type="button" data-set="en" aria-pressed="false" aria-label="English">EN</button></div>`
const js=`const R=document.documentElement,setL=l=>{R.lang=l;document.querySelectorAll('[data-set]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set==l));document.querySelectorAll('[data-ph-es]').forEach(i=>i.placeholder=l=='en'?i.dataset.phEn:i.dataset.phEs);document.querySelectorAll('[data-al-es]').forEach(e=>e.setAttribute('aria-label',l=='en'?e.dataset.alEn:e.dataset.alEs));document.title=l=='en'?R.dataset.tEn:R.dataset.tEs;document.querySelectorAll('[data-lang-link]').forEach(a=>a.href=a.dataset.langLink+(l=='en'?'?lang=en':'')+(a.dataset.ancla||''))};
document.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{setL(b.dataset.set);history.replaceState(null,'',location.pathname+(b.dataset.set=='en'?'?lang=en':'')+location.hash)});
if(new URLSearchParams(location.search).get('lang')=='en')setL('en');`
const page=(title,titleEn,css,body,script)=>`<!DOCTYPE html>
<html lang="es" data-t-es="${title}" data-t-en="${titleEn}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow"><title>${title}</title>
<meta name="theme-color" content="#2E1608"><link rel="icon" href="data:,">${['caslon-display','jost'].map(f=>`<link rel="preload" href="fonts/${f}.woff2" as="font" type="font/woff2" crossorigin>`).join('')}<link rel="stylesheet" href="base.css">${css.split(' ').map(c=>`<link rel="stylesheet" href="${c}">`).join('')}</head><body>
<a class="saltar" href="#contenido">${T('Saltar al contenido','Skip to content')}</a>
${body}
<script>${js}${script}</script></body></html>`

// ---------- dibujo a tinta (provisional, propio) ----------
let sd=7; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647, n=x=>x.toFixed(1)
const I='#2E1608',P='#FBF8EF',piel='#C88B5E'
const L=(d,w=4,c=I,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`
const F=(d,f,w=5)=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
// punto de lana del suéter
let punto=''
for(let y=690;y<1100;y+=26)for(let x=-40;x<850;x+=26){
  const top=650+Math.pow(Math.abs(x-400)/400,1.7)*150; if(y<top+22)continue
  const j=rnd()*3; punto+=`M${n(x)} ${n(y+j)}l8 11l8 -11`}
// mechones
let pelo=''
for(let i=0;i<15;i++){const t=i/14,o=12+t*112
  pelo+=`M${n(400-o*.35)} ${n(236+t*12)}C${n(400-o*1.25)} ${n(262+t*20)} ${n(262-t*8+(1-t)*40)} ${n(350+rnd()*20)} ${n(250+(1-t)*46+rnd()*5)} ${n(560+rnd()*50)}`
  pelo+=`M${n(400+o*.35)} ${n(236+t*12)}C${n(400+o*1.25)} ${n(262+t*20)} ${n(538+t*8-(1-t)*40)} ${n(350+rnd()*20)} ${n(550-(1-t)*46+rnd()*5)} ${n(560+rnd()*50)}`}
const persona=`<svg class="persona" viewBox="0 0 800 1100" aria-hidden="true">
${F('M-60 1120C-50 900 40 800 190 750C270 722 325 706 340 660L460 660C475 706 530 722 610 750C760 800 850 900 860 1120Z','#C48B3A')}
<clipPath id="su"><path d="M-60 1120C-50 900 40 800 190 750C270 722 325 706 340 660L460 660C475 706 530 722 610 750C760 800 850 900 860 1120Z"/></clipPath>${L(punto,2.6,'#7d4f1c','clip-path="url(#su)"')}
${F('M348 560L345 690C365 735 435 735 455 690L452 560Z',piel)}
${L('M352 610C380 642 422 642 450 606M356 628C384 656 420 656 446 624M362 646C388 668 414 668 440 642',3)}
${F('M330 676C350 750 450 750 470 676C482 684 488 694 490 706C462 786 338 786 310 706C312 694 318 684 330 676Z','#C48B3A')}
${F('M400 226C300 220 252 300 250 400C248 490 236 560 222 628C262 652 306 640 330 616L470 616C494 640 538 652 578 628C564 560 552 490 550 400C548 300 500 220 400 226Z','#4A2310')}<clipPath id="pe"><path d="M400 226C300 220 252 300 250 400C248 490 236 560 222 628C262 652 306 640 330 616L470 616C494 640 538 652 578 628C564 560 552 490 550 400C548 300 500 220 400 226Z"/></clipPath>${L(pelo,2.4,'#b07c4c','clip-path="url(#pe)"')}
${F('M400 268C338 290 300 330 296 400C292 500 334 588 400 592C466 588 508 500 504 400C500 330 462 290 400 268Z',piel)}
${L('M322 372C338 360 362 360 376 369M424 369C438 360 462 360 478 372',7)}
<g fill="${P}" fill-opacity=".45" stroke="${I}" stroke-width="6"><circle cx="348" cy="418" r="40"/><circle cx="452" cy="418" r="40"/></g>
${L('M388 412C394 404 406 404 412 412M308 412L296 406M492 412L504 406',6)}
${L('M324 418C336 434 360 434 372 418M428 418C440 434 464 434 476 418',6)}
${L('M330 427l-5 8M342 431l-2 9M355 431l3 9M434 427l-5 8M446 431l-2 9M459 431l3 9',3.5)}
${L('M402 424C398 452 384 476 390 486C396 494 408 494 414 488',4)}
${L('M370 528C384 520 394 526 400 526C406 526 416 520 430 528C418 542 382 542 370 528M366 527L434 527',4)}
<g>${F('M322 224C350 238 450 238 478 224C470 208 330 208 322 224Z',P)}
${F('M343 134C343 186 358 216 384 220L416 220C442 216 457 186 457 134Z',P)}
${L('M456 150C492 142 496 192 446 192',11)}${L('M456 150C492 142 496 192 446 192',3,P)}
<ellipse cx="400" cy="134" rx="57" ry="13" fill="#5A3010" stroke="${I}" stroke-width="5"/>
${L('M356 160C358 184 366 200 378 209M366 160C368 180 374 194 384 203M377 162C378 178 382 188 388 195',2.4)}</g>
</svg>`
// libro: dos tapas vistas desde fuera
const orn=(cx,s)=>L(`M${cx} 424c${20*s} -22 ${52*s} -8 ${40*s} 14c${-8*s} 14 ${-26*s} 4 ${-18*s} -8M${cx} 424c${-20*s} -22 ${-52*s} -8 ${-40*s} 14c${8*s} 14 ${26*s} 4 ${18*s} -8`,3,'#D0A878')
const mano=(m)=>`<g ${m?'transform="translate(800 0) scale(-1 1)"':''}>
${F('M60 1130C70 940 96 800 118 700C128 664 150 640 178 640L196 742C196 810 190 960 196 1130Z','#C48B3A')}
${L('M104 790C130 800 164 802 194 796M100 810C130 820 164 822 194 816M96 830C126 840 162 842 194 836',3,'#7d4f1c')}
${F('M112 752C108 690 120 610 146 566C158 548 176 548 184 562L196 752C170 766 134 764 112 752Z',piel)}
${[[566,238],[602,252],[638,248],[673,230]].map(([y,x])=>F(`M150 ${y}L${x-16} ${y-5}C${x+6} ${y-5} ${x+6} ${y+27} ${x-16} ${y+28}L156 ${y+31}`,piel)+L(`M${x-20} ${y+3}C${x-7} ${y+1} ${x-7} ${y+21} ${x-20} ${y+20}`,2.6)+L(`M${x-52} ${y+4}c-3 6 -3 10 0 16`,2.2)).join('')}
${L('M128 700C134 716 146 726 160 730M126 676C130 690 138 698 150 702',2.6)}</g>`
const libro=`<svg class="libro" viewBox="0 0 800 1100" aria-hidden="true">
${F('M172 346C240 332 340 340 392 360L408 360C460 340 560 332 628 346L628 372L172 372Z',P,4)}
${L('M182 352C250 340 340 346 394 366M192 358C254 348 340 352 394 371M618 352C550 340 460 346 406 366M608 358C546 348 460 352 406 371',2)}
${F('M156 356C240 350 330 358 386 374L386 742C330 726 240 718 156 724Z','#8A2A22')}
${F('M644 356C560 350 470 358 414 374L414 742C470 726 560 718 644 724Z','#8A2A22')}
${F('M386 374C394 380 406 380 414 374L414 742C406 748 394 748 386 742Z','#6d1f19')}
${L('M386 420C394 426 406 426 414 420M386 436C394 442 406 442 414 436M386 684C394 690 406 690 414 684M386 700C394 706 406 706 414 700',3,'#D0A878')}
${L('M178 382C246 377 318 384 364 396L364 712C318 701 246 695 178 698ZM622 382C554 377 482 384 436 396L436 712C482 701 554 695 622 698Z',3.5,'#D0A878')}
${L('M188 392C250 388 314 394 354 405L354 699C314 690 250 685 188 688ZM612 392C550 388 486 394 446 405L446 699C486 690 550 685 612 688Z',1.8,'#D0A878')}
${orn(528,1)}${orn(272,1)}
<g fill="${P}" font-family="Caslon,Georgia,serif" text-anchor="middle" font-size="46"><g data-l="es"><text x="528" y="484">Libros</text><text x="528" y="528">y café</text></g><g data-l="en"><text x="528" y="484">Books</text><text x="528" y="528" font-size="38">and coffee</text></g></g>
${mano(0)}${mano(1)}
</svg>`
const vapor=`<svg class="vapor" viewBox="0 0 800 1100" aria-hidden="true">
${L('M382 112C360 84 404 62 384 32C370 10 392 -8 388 -26M410 108C392 82 432 58 414 24C404 4 420 -12 418 -22',4.5,'#E3BE86')}</svg>`

// ---------- pared de cuadros (dibujos propios, provisionales) ----------
const D='#D0A878'
const marco=(fondo,dib,oval)=>{const f=(i,c,w)=>oval?`<ellipse cx="100" cy="125" rx="${100-i}" ry="${125-i}" fill="${c}" stroke="${I}" stroke-width="${w}"/>`:`<rect x="${i}" y="${i}" width="${200-2*i}" height="${250-2*i}" fill="${c}" stroke="${I}" stroke-width="${w}"/>`
  return `<g transform="translate(7 10)" opacity=".28">${f(0,I,0)}</g>${f(0,D,5)}${f(9,'none',2)}${f(20,fondo,4)}${dib}`}
const cuadros={
// gato con gorguera
gato:marco(P,F('M46 222C48 190 66 176 100 176C134 176 152 190 154 222Z',I,0)+F('M52 172C40 160 50 148 62 152C66 140 82 142 86 150C94 142 108 142 114 150C120 142 136 140 140 152C152 148 162 160 150 172C158 184 146 192 136 187C130 197 116 196 110 189C104 196 94 196 88 189C82 197 68 196 64 187C54 192 44 184 52 172Z','#fff',4)
 +F('M62 118L56 62L84 82C94 78 108 78 118 82L146 62L140 118C142 146 124 162 101 162C78 162 60 146 62 118Z','#5A3010',5)
 +`<ellipse cx="82" cy="114" rx="10" ry="8" fill="#8DB92E" stroke="${I}" stroke-width="3"/><ellipse cx="120" cy="114" rx="10" ry="8" fill="#8DB92E" stroke="${I}" stroke-width="3"/>`+L('M82 108V120M120 108V120',4)+L('M96 132L106 132L101 138ZM101 138C100 146 92 147 88 143M101 138C102 146 110 147 114 143',3,P)+L('M74 134L44 130M74 140L46 144M128 134L158 130M128 140L156 144M94 86V98M101 84V99M108 86V98',2.5,D)),
// señor de bigote y sombrero
senor:marco('#8A2A22',F('M38 218C42 186 70 178 82 172L120 172C134 178 160 186 164 218L150 226L52 226Z',I,0)+F('M82 172L101 200L120 172L116 160L86 160Z',P,4)+F('M66 96C64 146 78 172 101 172C124 172 138 146 136 96Z',piel,5)
 +F('M44 98C60 106 142 106 158 98C152 90 140 88 134 88L130 50C112 42 90 42 72 50L68 88C62 88 50 90 44 98Z',I,4)+L('M69 82C90 88 112 88 133 82',6,D)
 +L('M78 116C84 111 90 111 94 115M108 115C112 111 118 111 124 116M86 121v2M116 121v2M101 118C98 128 95 134 102 136',4)+F('M101 142C92 134 78 140 66 134C70 152 92 154 101 147C110 154 132 152 136 134C124 140 110 134 101 142Z',I,2)+L('M94 158C98 161 104 161 108 158',3)),
// rama de café
rama:marco('#8DB92E',L('M104 220C96 170 112 120 98 40',5,'#5A3010')+[[100,180,1],[104,140,-1],[105,104,1],[100,68,-1]].map(([x,y,m])=>`<g transform="translate(${x} ${y}) scale(${m} 1)">${F('M0 0C14 -30 44 -34 62 -28C56 -4 28 12 0 0Z','#3f6414',3.5)}${L('M4 -1C22 -10 40 -18 56 -25M20 -9L26 -20M34 -15L42 -25M22 -9L34 -4',2)}</g>`).join('')
 +[[88,176],[80,162],[116,136],[124,124],[92,102],[86,90],[108,66]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#b23a2e" stroke="${I}" stroke-width="3"/><path d="M${x-4} ${y-3}l3 -2" stroke="${P}" stroke-width="2.5" stroke-linecap="round"/>`).join('')),
// disco
disco:marco(D,`<circle cx="100" cy="125" r="68" fill="${I}"/>`+[58,50,42,34].map(q=>`<circle cx="100" cy="125" r="${q}" fill="none" stroke="#8a5a34" stroke-width="1.8"/>`).join('')+`<circle cx="100" cy="125" r="23" fill="#8A2A22" stroke="${P}" stroke-width="3"/><circle cx="100" cy="125" r="4" fill="${P}"/>`+L('M58 92C66 80 78 72 92 69M142 158C134 170 122 178 108 181',3,P)),
// cafetera
moka:marco(P,F('M66 138L58 206L142 206L134 138Z','#8A2A22',5)+F('M70 128L62 72L138 72L130 128Z','#8A2A22',5)+F('M64 128L136 128L136 139L64 139Z',D,4)+F('M62 72C74 56 126 56 138 72Z',I,4)+F('M94 58L96 44L106 44L108 58Z',I,3)+F('M62 74L48 70L64 92Z','#8A2A22',4)+L('M138 80L160 84L154 134',9)+L('M84 82L88 118M100 82V118M116 82L112 118M82 150L78 196M100 150V196M118 150L122 196',2.6,D)),
}
const pared=`<svg class="pared" viewBox="0 0 800 1100" aria-hidden="true">${Object.entries(cuadros).map(([k,v])=>`<g class="q-${k}">${v}</g>`).join('\n')}</svg>`

// ---------- capítulo El café ----------
const granos=menu.secciones.find(x=>x.nombre==='Granos').items
// Cada sabor se busca en la descripción de la carta; no se asigna ninguno a mano
const sabores=[
 ['chocolate','Chocolate','Chocolate',/chocolate/i,'#8a5a34'],
 ['caramelo','Caramelo','Caramel',/caramelo/i,'#D99A3D'],
 ['chancaca','Chancaca','Chancaca',/chancaca/i,'#B9713A'],
 ['flores','Flores','Flowers',/jazm|rosas|floral/i,'#D98C86'],
 ['frutos','Frutos','Fruit',/frutos/i,'#B5453A'],
 ['dulce','Dulce','Sweet',/dulce/i,'#D0A878'],
].map(([id,es,e,re,c])=>({id,es,e,c,g:granos.filter(g=>re.test(g.descripcion)).map(g=>slug(g.nombre))}))
const deSabor=g=>sabores.filter(x=>x.g.includes(slug(g.nombre))).map(x=>x.id)
const sinNota=granos.filter(g=>!deSabor(g).length)
const borde=(R0,am,k)=>{const f=[...Array(k)].map(()=>rnd()*6.28),q=[...Array(90)].map((_,i)=>{const a=i/90*6.2832;let z=R0;f.forEach((h,j)=>z+=Math.sin(a*(j+2)+h)*am/(j*.55+1));return[300+Math.cos(a)*z,300+Math.sin(a)*z]})
  return q.map((p,i)=>{const m=q[(i+1)%90];return(i?'':`M${n((q[89][0]+p[0])/2)} ${n((q[89][1]+p[1])/2)}`)+`Q${n(p[0])} ${n(p[1])} ${n((p[0]+m[0])/2)} ${n((p[1]+m[1])/2)}`}).join('')+'Z'}
const b1=borde(222,15,9),b2=borde(196,17,8),b3=borde(150,22,7)
let gotas='';for(let i=0;i<20;i++){const a=rnd()*6.28,z=246+rnd()*40;gotas+=`<circle cx="${n(300+Math.cos(a)*z)}" cy="${n(300+Math.sin(a)*z)}" r="${n(1.5+rnd()*rnd()*11)}"/>`}
const mancha=`<g fill="currentColor"><path d="${b1}" opacity=".42"/><path d="${b1}" fill="none" stroke="currentColor" stroke-width="5" opacity=".5"/><path d="${b2}" opacity=".35"/><path d="${b3}" opacity=".3"/><g opacity=".6">${gotas}</g></g>`
const flor=(x,y,z,rot,c)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${z})">${[0,72,144,216,288].map(a=>`<g transform="rotate(${a})">${F('M0 -8C-30 -26 -24 -66 0 -80C24 -66 30 -26 0 -8Z',c,5)}${L('M0 -22V-52',2.4)}</g>`).join('')}<circle r="13" fill="${D}" stroke="${I}" stroke-width="5"/></g>`
const hoja=(x,y,a,z=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})">${F('M0 0C20 -34 70 -38 104 -14C76 22 30 26 0 0Z','#3f6414',5)}${L('M8 -1C40 -10 66 -14 92 -13M34 -8L46 -22M58 -12L70 -24M38 -7L52 6M62 -11L74 2',2.4)}</g>`
const grano=(x,y,a,z=1)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${z})"><ellipse rx="44" ry="62" fill="#5A3010" stroke="${I}" stroke-width="6"/>${L('M4 -58C-22 -24 24 18 -4 58',6)}${L('M-28 -30C-34 -10 -32 12 -26 28M26 -34C32 -16 32 6 28 24',2.6,'#b07c4c')}</g>`
const baya=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="40" fill="#8A2A22" stroke="${I}" stroke-width="6"/>${L('M-20 -14C-14 -24 -4 -28 4 -28',5,P)}${L('M-22 18C-10 30 10 30 22 18',2.6)}</g>`
const cuadra=(x,y)=>`<g transform="translate(${x} ${y})"><rect width="72" height="72" fill="#5A3010" stroke="${I}" stroke-width="6"/>${L('M14 58V14H58',4,'#a8764a')}</g>`
const bloque=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})">${F('M-80 -26L-50 -62L86 -62L74 -26Z','#D99A3D')}${F('M-80 -26L74 -26L70 48L-76 48Z','#A35A20')}${F('M74 -26L86 -62L88 14L70 48Z','#7d4216')}${L('M-58 -6L-40 -8M-20 14L6 12M28 -4L46 -6M-50 30L-28 28M20 32L44 30',3)}</g>`
const dibujo={
 chocolate:`<g transform="translate(300 300) rotate(-14) translate(-108 -108)">${[0,1,2].map(i=>[0,1,2].map(j=>i==2&&j==0?'':cuadra(i*72,j*72)).join('')).join('')}</g><g transform="translate(414 196) rotate(16)">${cuadra(-36,-36)}</g>`,
 caramelo:`<g transform="translate(300 300) rotate(-18)">${F('M-84 0L-168 -58L-150 -8L-172 44ZM84 0L168 -58L150 -8L172 44Z',P)}${L('M-96 -2L-148 -34M-98 6L-150 22M96 -2L148 -34M98 6L150 22',3)}<ellipse rx="96" ry="74" fill="#C48B3A" stroke="${I}" stroke-width="6"/>${L('M-46 -62C-14 -22 -14 22 -46 62M0 -72C32 -26 32 26 0 72M48 -62C70 -24 70 24 48 62',5,'#8A2A22')}${L('M-74 -18C-70 -34 -62 -42 -54 -48',5,P)}</g>`,
 chancaca:bloque(300,356,-3)+bloque(312,250,6),
 flores:hoja(330,372,28)+hoja(250,240,198)+flor(258,322,1.05,-8,P)+flor(376,236,.86,20,'#E9B7AE')+flor(376,384,.56,40,P),
 frutos:L('M262 330C262 250 300 200 330 170M340 350C344 270 338 220 330 170M300 400C306 300 326 230 330 170',6,'#3f6414')+hoja(330,172,-22)+baya(254,340)+baya(352,350)+baya(302,404),
 dulce:grano(252,290,-28,1.15)+grano(356,250,24,1.05)+grano(338,372,70,1.1),
}
const Bs=(k,v)=>`<div><dt>${tr(k)}</dt><dd>Bs ${v}</dd></div>`
const fichas=granos.map(g=>`<li id="g-${slug(g.nombre)}" data-sabor="${deSabor(g)[0]??'dulce'}"${sabores[0].g.includes(slug(g.nombre))?'':' hidden'}><h3>${esc(g.nombre)}</h3><p>${tr(g.descripcion)}</p><dl>${Bs('taza',g.precios.taza)}${Bs('bolsa',g.precios.bolsa)}</dl></li>`).join('')
// repisa con los métodos de la carta; todos apoyan en y=300
const vid='#dfe8d2',caf='#5A3010',met={
 'Chemex':F('M58 60L94 168L44 292Q44 300 54 300L166 300Q176 300 176 292L126 168L162 60Z',vid)+F('M70 230L46 288Q44 300 54 300L166 300Q176 300 174 288L150 230Z',caf,4)+F('M80 146L140 146L144 188L76 188Z','#C48B3A')+L('M78 167H142',3)+F('M46 60L110 164L174 60L150 48L70 48Z',P,4),
 'V60':F('M60 196L52 288Q52 300 64 300L156 300Q168 300 168 288L160 196Z',vid)+F('M56 244L52 288Q52 300 64 300L156 300Q168 300 168 288L164 244Z',caf,4)+L('M166 216C204 212 204 270 168 268',9)+F('M44 184H176V198H44Z',P)+F('M38 92L90 184H130L182 92Z',P)+L('M64 98L98 178M94 98L106 178M128 98L114 178M156 98L124 178',3)+L('M176 104C212 104 206 150 162 142',8),
 'Aeropress':F('M50 246L58 292Q60 300 68 300L150 300Q158 300 160 292L168 246Z',P)+L('M166 258C196 254 196 290 162 288',8)+F('M72 118H148V232H72Z',vid)+F('M76 176H144V230H76Z',caf,3)+F('M84 60H136V160H84Z',vid,4)+F('M72 48H148V62H72Z',I,3)+F('M80 160H140V174H80Z',I,2)+F('M54 116H166V128H54Z',I,3)+F('M62 230H158V246H62Z',I,3),
 'Sifón japonés':L('M178 40V292M178 92H146M178 176H140',9)+F('M70 292H198V300H70Z',I,4)+F('M64 36L70 104Q74 126 102 126Q130 126 134 104L140 36Z',vid)+F('M68 76L70 104Q74 126 102 126Q130 126 134 104L136 76Z',caf,3)+F('M94 126H110V176H94Z',vid,4)+`<circle cx="102" cy="208" r="42" fill="${vid}" stroke="${I}" stroke-width="5"/>`+F('M64 222A42 42 0 0 0 140 222Z',caf,3)+F('M84 278H120V294H84Z','#8A2A22',4)+F('M102 254C92 266 92 276 102 278C112 276 112 266 102 254Z','#C48B3A',3),
 'French Press':L('M110 34V92',7)+`<circle cx="110" cy="32" r="12" fill="${I}"/>`+F('M62 104H158V292Q158 300 150 300H70Q62 300 62 292Z',vid)+F('M66 158H154V292Q154 298 148 298H72Q66 298 66 292Z',caf,3)+L('M110 104V210M72 212H148',4,P)+F('M54 104Q60 76 110 76Q160 76 166 104Z','#8A2A22')+L('M62 128H158M62 276H158',6)+L('M160 128C208 124 208 264 160 262',11),
 'Espresso':F('M30 76Q30 60 46 60H176Q192 60 192 76V140H30Z','#8A2A22')+F('M42 140H86V300H42Z','#6d1f19')+F('M30 284H196V300H30Z',I,4)+L('M52 82H112',4,D)+`<circle cx="156" cy="98" r="17" fill="${P}" stroke="${I}" stroke-width="5"/>`+L('M156 98L164 88',3.5)+F('M112 140H172V160H112Z',D)+L('M172 150H214',10)+L('M134 160V214M150 160V214',4,caf)+F('M116 220H168C168 250 158 262 142 262C126 262 116 250 116 220Z',P)+L('M168 228C186 226 184 248 164 246',5)+F('M106 264H178V272H106Z',P,4)+L('M54 60V46H84V60M100 60V46H130V60',5),
}
menu.metodos.forEach(m=>{if(!met[m])throw Error('Falta dibujo: '+m)})
const metEn={'Sifón japonés':'Japanese siphon'}
const cafe=`<section class="cafe" id="cafe"><div class="intro"><h2>${T('El café','The coffee')}</h2><p>${T('Elige un sabor y mira qué granos lo tienen.','Pick a flavour and see which beans have it.')}</p>
<div class="sabores" role="group" ${A('Sabores','Flavours')}>${sabores.map((x,i)=>`<button type="button" data-sabor="${x.id}" data-g="${x.g.join(' ')}" aria-pressed="${!i}">${T(x.es,x.e)}</button>`).join('')}</div></div>
<div class="mesa"><div class="eje" id="eje"><b>${T('Dulzura','Sweetness')}</b><div class="linea"><p class="porcatar">${T('Lugar de cada grano: por catar con el café','Place of each bean: to be tasted with the café')}</p>
<div class="taza" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" ${A('De dulzura a acidez','From sweetness to acidity')} hidden><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="30" cy="32" r="26" fill="${P}" stroke="${I}" stroke-width="4"/><circle cx="30" cy="32" r="18" fill="#5A3010" stroke="${I}" stroke-width="3"/><path d="M55 26h7v12h-7" fill="${P}" stroke="${I}" stroke-width="4"/></svg></div><div class="puestos"></div></div><b>${T('Acidez','Acidity')}</b></div>
<svg class="mancha" viewBox="0 0 600 600" aria-hidden="true"><g class="tinte" style="color:${sabores[0].c}">${mancha}</g>${sabores.map((x,i)=>`<g class="dib" data-d="${x.id}" data-c="${x.c}"${i?' hidden':''}>${dibujo[x.id]}</g>`).join('')}</svg>
<ul class="fichas" aria-live="polite">${fichas}</ul>
<div class="catar" hidden><p>${T('Toca un grano para ponerlo en el eje. Luego arrástralo, o muévelo con las flechas del teclado.','Tap a bean to put it on the axis. Then drag it, or move it with the arrow keys.')}</p><div class="bandeja">${granos.map(g=>`<button type="button" data-grano="${slug(g.nombre)}">${esc(g.nombre)}</button>`).join('')}</div><div class="fin"><button type="button" class="listo">${T('Listo','Done')}</button><button type="button" class="quitar">${T('Quitar todos','Remove all')}</button></div><p class="nota">${T('Se guarda solo en este dispositivo.','Saved on this device only.')}</p></div></div>
<div class="piecafe"><p>${T(sinNota.map(g=>`${g.nombre} (${g.descripcion.toLowerCase()})`).join(' y ')+' también están en la carta, que no indica su sabor.',sinNota.map(g=>`${g.nombre} (${en[g.descripcion]})`).join(' and ')+' are on the menu too, but it does not list their flavour.')} <a href="carta.html#cafe-de-especialidad" data-lang-link="carta.html" data-ancla="#cafe-de-especialidad">${T('Ver los nueve granos','See all nine beans')}</a></p><button type="button" class="abrir">${T('Colocar los granos en el eje','Place the beans on the axis')}</button></div></section>
<section class="metodos"><h2>${T('Seis maneras de prepararlo','Six ways to brew it')}</h2><ul>${menu.metodos.map(m=>`<li><svg viewBox="0 0 220 304" aria-hidden="true">${met[m]}</svg><span>${T(m,metEn[m]??m)}</span></li>`).join('')}</ul></section>`

const {lugar,adelanto,visita}=capitulos({A,menu,en,nom,T,tr,esc,slug,F,L,n,I,P,D,cuadros})
const total=menu.secciones.reduce((a,s)=>a+s.items.length,0)
W(at('index.html'),page('Retrato Café · propuesta no oficial','Retrato Café · unofficial proposal','portada.css cafe.css capitulos.css',`
<div class="escena"><header class="cuadro">
<p class="aviso">${T('Propuesta no oficial. Dibujos provisionales.','Unofficial proposal. Placeholder drawings.')}</p>
<div class="barra">${lang}</div>
<h1><span>Retrato</span> <span>Café</span></h1>
<div class="figura" role="img" ${A('Dibujo a tinta de una persona que lee detrás de un libro abierto, con una taza de café sobre la cabeza, ante una pared con pequeños cuadros','Ink drawing of a person reading behind an open book, with a cup of coffee on their head, in front of a wall of small framed pictures')}>${pared}${persona}${libro}${vapor}</div>
<nav class="acciones" ${A('Principal','Main')}><a class="pri" href="carta.html" data-lang-link="carta.html">${T('Ver la carta','See the menu')}</a><a class="sec" href="https://www.google.com/maps/search/?api=1&amp;query=Retrato+Caf%C3%A9+Sopocachi+La+Paz">${T('Cómo llegar','Directions')}</a></nav>
</header></div>
<main id="contenido" tabindex="-1">${lugar}
${cafe}
${adelanto}
${visita}</main>`,
`const E=document.querySelector('.escena'),B=document.querySelector('.figura');let q=0;
const paso=()=>{q=0;const h=E.offsetHeight-innerHeight,x=h>0?Math.min(1,Math.max(0,(scrollY-E.offsetTop)/(h*.8))):0;B.style.setProperty('--p',x)};
addEventListener('scroll',()=>q||(q=requestAnimationFrame(paso)),{passive:true});addEventListener('resize',paso);paso();
`+R(at('eje.js'),'utf8')))

const grupos=[...new Set(menu.secciones.map(s=>s.grupo))]
const corto={'Bebidas calientes':['Calientes','Hot'],'Bebidas frías':['Frías','Cold'],'Comida':['Comida','Food'],'Café de especialidad':['Especialidad','Specialty'],'Con alcohol':['Con alcohol','Alcohol']}
const seccion=(s,solo)=>{
  const dob=s.items.some(i=>!('unico' in i.precios)), k=dob?(s.items.some(i=>'taza' in i.precios)?['taza','bolsa']:['simple','doble']):null
  const nota=dob?'':s.nota
  return `<section class="sec"><table><caption${solo?' class="sr"':''}>${tr(s.nombre)}${nota?`<small>${tr(nota)}</small>`:''}</caption>
<thead${dob?'':' class="sr"'}><tr><th scope="col"><span class="sr">${T('Producto','Item')}</span></th>${dob?k.map(c=>`<th scope="col">${tr(c)}</th>`).join(''):`<th scope="col">Bs</th>`}</tr></thead><tbody>
${s.items.map(i=>{const e=nom[i.nombre]??i.nombre,p=i.precios
  const td=dob?('unico' in p?`<td colspan="2" class="uno">${p.unico}</td>`:k.map(c=>`<td>${p[c]??'<span class="sr">no</span>'}</td>`).join('')):`<td>${p.unico}</td>`
  const buscar=[i.nombre,e,i.descripcion??'',en[i.descripcion]??'',s.nombre,en[s.nombre]].join(' ').normalize('NFD').replace(/[\u0300-\u036f"]/g,'').toLowerCase()
  return `<tr data-b="${esc(buscar)}"><th scope="row">${T(i.nombre,e)}${i.descripcion?`<small>${tr(i.descripcion)}</small>`:''}</th>${td}</tr>`}).join('\n')}
</tbody></table></section>`}
W(at('carta.html'),page('La carta · Retrato Café · propuesta no oficial','The menu · Retrato Café · unofficial proposal','carta.css',`
<header><p class="aviso">${T('Propuesta no oficial. Precios por confirmar.','Unofficial proposal. Prices to be confirmed.')}</p>
<div class="cab"><div><a class="volver" href="index.html" data-lang-link="index.html">Retrato Café</a>${lang}</div>
<h1>${T('La carta','The menu')}</h1><p>${T('Precios en bolivianos (Bs).','Prices in bolivianos (Bs).')}</p></div></header>
<div class="util"><div class="busca" role="search"><label class="sr" for="q">${T('Buscar en la carta','Search the menu')}</label><input id="q" type="search" autocomplete="off" placeholder="Buscar: matcha, panino, charque" data-ph-es="Buscar: matcha, panino, charque" data-ph-en="Search: matcha, panino, cheese"></div>
<nav class="grupos" ${A('Secciones de la carta','Menu sections')}>${grupos.map(g=>`<a href="#${slug(g)}">${T(...corto[g])}</a>`).join('')}</nav></div>
<p class="sr" role="status" id="estado"></p>
<main id="contenido" tabindex="-1">${grupos.map(g=>`<section class="grupo" id="${slug(g)}"><h2>${tr(g)}</h2><div class="cols">${menu.secciones.filter(s=>s.grupo===g).map(s=>seccion(s,s.nombre===g)).join('')}</div></section>`).join('\n')}
<div class="vacio" id="vacio" hidden><p>${T('No hay nada con ese nombre en la carta.','Nothing on the menu matches that.')}</p><button type="button">${T('Ver toda la carta','Show the full menu')}</button></div></main>
<footer class="pie"><p>${T(`Transcrita de «${menu.version}», la carta que el café enlaza en su Linktree. Consultada el 23 de diciembre de 2026.`,`Transcribed from “${menu.version}”, the menu linked from the café's Linktree. Checked on 23 December 2026.`)}</p></footer>`,
`const $=s=>[...document.querySelectorAll(s)],q=document.getElementById('q'),V=document.getElementById('vacio'),N=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().trim();
const filtra=()=>{const t=N(q.value).split(/\\s+/).filter(Boolean);let c=0;$('tbody tr').forEach(r=>{r.hidden=!t.every(x=>r.dataset.b.includes(x));c+=!r.hidden});$('.sec').forEach(s=>s.hidden=!s.querySelector('tbody tr:not([hidden])'));$('.grupo').forEach(g=>g.hidden=!g.querySelector('.sec:not([hidden])'));V.hidden=c>0;document.getElementById('estado').textContent=t.length?c+(R.lang=='en'?' results':' resultados'):'';marca()};
const limpia=()=>{q.value='';filtra()};
q.oninput=()=>{filtra();const m=document.querySelector('main'),y=m.getBoundingClientRect().top+scrollY-document.querySelector('.util').offsetHeight;if(scrollY>y)scrollTo(0,y)};
q.onkeydown=e=>{if(e.key=='Escape'&&q.value){e.preventDefault();limpia()}};
V.querySelector('button').onclick=()=>{limpia();q.focus()};
const A=$('.grupos a'),quieto=matchMedia('(prefers-reduced-motion:reduce)');let act;
A.forEach(a=>a.addEventListener('click',()=>{if(q.value)limpia()}));
function marca(){const f=$('.grupo:not([hidden])').filter(g=>g.getBoundingClientRect().top<innerHeight*.35).pop();const a=f&&A.find(a=>a.hash=='#'+f.id);if(a===act)return;act&&act.removeAttribute('aria-current');act=a;if(a){a.setAttribute('aria-current','true');const n=a.parentNode;n.scrollTo({left:a.offsetLeft-n.offsetLeft-20,behavior:quieto.matches?'auto':'smooth'})}}
let w=0;addEventListener('scroll',()=>w||(w=requestAnimationFrame(()=>{w=0;marca()})),{passive:true});marca();`))
console.log(total,'productos;',menu.secciones.length,'secciones; sin traducir:',[...faltan])
