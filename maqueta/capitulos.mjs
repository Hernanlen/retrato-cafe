// El lugar, adelanto de la carta y Visítanos. Dibujos propios y provisionales.
export default ({A,menu,en,nom,T,tr,esc,slug,F,L,n,I,P,D,cuadros})=>{
let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647
const R=(x,y,w,h,f,s=5,rx=0)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${rx}" fill="${f}" stroke="${I}" stroke-width="${s}"/>`
const verde='#6F8A35',verdeO='#546B26',mad='#6b3d1c',mos='#C48B3A'
// ---- El lugar ----
let libros=''
for(const [y,x1] of [[232,388],[352,388],[472,300],[606,388]]){let x=82;while(x<x1-20){const w=14+rnd()*17,h=70+rnd()*24;if(x+w>x1)break
  const c=[P,mos,'#26402B',D,'#5A3010','#8DB92E','#B5453A'][Math.floor(rnd()*7)];libros+=R(x,y-h,w,h,c,3.5)+(w>20?L(`M${n(x+5)} ${n(y-h+14)}h${n(w-10)}M${n(x+5)} ${n(y-16)}h${n(w-10)}`,2.4):'');x+=w+(rnd()>.86?12:0)}}
const estante=R(60,110,350,512,mad)+R(76,126,318,482,'#3a1d0c',4)+libros+[232,352,472].map(y=>R(76,y,318,12,mad,4)).join('')
 +F('M322 472C314 440 330 428 346 428C362 428 378 440 370 472Z',P,4)+L('M346 428C340 400 330 392 318 388M346 428C350 396 362 384 376 384M346 428V382',4,'#3f6414')
const botones=[[600,408],[700,400],[800,398],[900,400],[1000,408],[650,456],[750,452],[850,452],[950,456]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7" fill="${verdeO}" stroke="${I}" stroke-width="3"/>`).join('')
const sofa=F('M524 600L516 640M1076 600L1084 640','none',14)+F('M530 520V390C530 346 570 340 620 340H980C1030 340 1070 346 1070 390V520Z',verde)+botones
 +R(540,500,520,66,verde,5,18)+L('M800 502V564',5)+R(530,560,540,48,verdeO,5,8)
 +F('M480 608V470C480 432 560 432 560 470V608Z',verde)+F('M1120 608V470C1120 432 1040 432 1040 470V608Z',verde)+L('M498 480C502 462 538 462 542 480M1058 480C1062 462 1098 462 1102 480',3)
const gatoD=F('M880 502C872 452 920 432 966 438C1012 442 1032 474 1026 502Z','#5A3010')+F('M876 470L872 440L892 452C900 449 910 449 918 452L938 440L934 472C934 496 922 504 905 504C888 504 876 494 876 470Z','#5A3010')+L('M888 476c4 5 10 5 13 0M910 476c4 5 10 5 13 0M902 488h7M1024 498C1000 512 950 512 924 502',3.6)+L('M960 446C966 454 966 462 962 470M982 448C988 456 988 466 984 474M1002 456C1007 463 1007 470 1004 478',3,D)
const libroA=F('M462 446L520 420L578 446L574 458L520 432L466 458Z','#8A2A22',4)+L('M470 458L520 436L570 458',2.6,P)
const lampara=`<path d="M1130 214L1004 640H1330L1230 214Z" fill="#E3BE86" opacity=".13"/>`+L('M1180 210V612',9)+F('M1140 626C1140 606 1220 606 1220 626Z',I,3)+F('M1148 110H1212L1244 214H1116Z',mos)+L('M1156 124L1136 204M1180 122V206M1204 124L1224 204',3)+L('M1210 214V252',3)+`<circle cx="1210" cy="257" r="5" fill="${D}" stroke="${I}" stroke-width="2.5"/>`
const mueble=R(1272,470,290,140,mad)+L('M1417 474V606',4)+R(1286,484,118,112,'#3a1d0c',4)+[0,1,2,3,4,5,6,7].map(i=>R(1292+i*13,494,11,100,[P,'#8A2A22',mos,'#26402B',D,'#B5453A',P,mos][i],3)).join('')+`<circle cx="1440" cy="540" r="6" fill="${D}" stroke="${I}" stroke-width="3"/>`+L('M1290 612V640M1544 612V640',12)
 +R(1306,430,206,40,'#8A5A34')+F('M1318 430L1330 300H1500L1512 430Z','#5A3010')+`<ellipse cx="1396" cy="424" rx="76" ry="13" fill="${I}"/><ellipse cx="1396" cy="424" rx="22" ry="4.5" fill="#B5453A"/>`+L('M1482 416C1488 392 1470 392 1452 412',5,P)+`<circle cx="1330" cy="452" r="6" fill="${D}" stroke="${I}" stroke-width="3"/><circle cx="1350" cy="452" r="6" fill="${D}" stroke="${I}" stroke-width="3"/>`
const vacio=R(626,34,348,244,D)+R(638,46,324,220,'none',2)+R(654,62,292,188,'#7a231d',4)+`<g fill="${P}" font-family="Jost,sans-serif" font-size="27" text-anchor="middle"><g data-l="es"><text x="800" y="150">Aquí irá una</text><text x="800" y="184">foto del local</text></g><g data-l="en"><text x="800" y="150">A photo of the</text><text x="800" y="184">café goes here</text></g></g>`
const sala=`<svg class="sala" viewBox="0 0 1600 720" preserveAspectRatio="xMidYMax slice" role="img" ${A('Dibujo de una sala con estante de libros, sofá verde con un gato dormido, lámpara y tocadiscos','Drawing of a room with a bookshelf, a green sofa with a sleeping cat, a lamp and a record player')}>
<rect y="600" width="1600" height="120" fill="#4A2812"/>${R(-10,584,1620,20,mad)}${L('M0 664H1600M210 606V664M560 664V720M830 606V664M1130 664V720M1460 606V664',3)}
<ellipse cx="800" cy="664" rx="400" ry="38" fill="${mos}" stroke="${I}" stroke-width="5"/><ellipse cx="800" cy="664" rx="360" ry="28" fill="none" stroke="#8A2A22" stroke-width="5"/>
${vacio}${estante}<g transform="translate(1290 60) scale(.72)">${cuadros.moka}</g><g transform="translate(1448 96) scale(.56)">${cuadros.disco}</g>${mueble}${sofa}${gatoD}${libroA}${lampara}</svg>`
const lugar=`<section class="lugar" id="lugar"><div class="txt"><h2>${T('El lugar','The place')}</h2><p>${T('Libros, sofás, un tocadiscos y obras de artistas bolivianos en las paredes.','Books, sofas, a record player and work by Bolivian artists on the walls.')}</p></div>${sala}</section>`

// ---- Adelanto de la carta ----
const hamb=F('M60 250C40 250 40 230 60 228H300C320 230 320 250 300 250C300 272 284 280 264 280H96C76 280 60 272 60 250Z',mos)+F('M52 226C52 206 66 200 84 200H276C294 200 308 206 308 226Z','#5A3010')+F('M50 200C62 184 74 210 92 196C108 184 122 212 142 197C160 184 172 212 192 197C210 184 224 212 244 197C262 184 278 210 296 194L312 202L300 184H60Z','#8DB92E')+F('M70 184H290L262 206L230 184Z','#E9C25A',4)+F('M74 170H148V186H74ZM160 170H214V186H160ZM226 170H288V186H226Z','#B5453A',4)+F('M54 168C54 96 112 66 180 66C248 66 306 96 306 168Z',mos)+[[120,112],[156,92],[200,96],[240,114],[178,122],[214,136],[140,138],[264,142]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="4.6" transform="rotate(${i*31} ${x} ${y})" fill="${P}" stroke="${I}" stroke-width="2.4"/>`).join('')+L('M74 146C80 118 98 98 118 88',4,'#E3BE86')
const caldera=L('M426 150C426 60 606 60 606 150',13)+L('M426 150C426 60 606 60 606 150',5,D)+F('M610 214C650 206 648 160 684 142L700 156C674 178 676 236 620 256Z','#7a8a5a')+F('M406 262C396 190 450 148 516 148C582 148 636 190 626 262C622 286 600 290 580 290H452C432 290 410 286 406 262Z','#7a8a5a')+F('M456 152C470 134 562 134 576 152C562 162 470 162 456 152Z','#5e6d42')+`<circle cx="516" cy="130" r="11" fill="#8A2A22" stroke="${I}" stroke-width="5"/>`+L('M426 252C420 212 440 186 466 174',4,'#c9d3a6')+L('M430 268H602',3)+L('M700 124C690 104 716 94 704 72C696 58 708 48 706 36',5,P)
const plato=`<svg class="plato" viewBox="0 20 740 288" aria-hidden="true"><ellipse cx="180" cy="290" rx="166" ry="16" fill="${P}" stroke="${I}" stroke-width="5"/>${hamb}<ellipse cx="516" cy="294" rx="96" ry="9" fill="${I}"/>${caldera}</svg>`
const todos=menu.secciones.flatMap(s=>s.items.map(i=>({...i,g:s.grupo})))
const elegidos=['Hamburguesa Sra. Darcy','Calma Calmita','Caldera Viscarra','El Nacho de Retrato','Frapeado Clandestino'].map(k=>{const i=todos.find(x=>x.nombre===k);if(!i)throw Error('No está en la carta: '+k);return i})
const adelanto=`<section class="adelanto" id="carta"><h2>${T('La carta','The menu')}</h2><p class="lema">${T('Platos y bebidas con nombre propio.','Dishes and drinks with names of their own.')}</p>
<ul>${elegidos.map(i=>`<li><a href="carta.html#${slug(i.g)}" data-lang-link="carta.html" data-ancla="#${slug(i.g)}"><b>${T(i.nombre,nom[i.nombre]??i.nombre)}</b><span class="pr">Bs ${i.precios.unico}</span><small>${tr(i.descripcion)}</small></a></li>`).join('')}</ul>
<div class="cta"><a class="boton" href="carta.html" data-lang-link="carta.html">${T('Ver la carta','See the menu')}</a><p>${T('Precios por confirmar con el café.','Prices to be confirmed with the café.')}</p></div>${plato}</section>`

// ---- Visítanos ----
const fin=`<svg class="fin-dib" viewBox="0 0 760 330" aria-hidden="true">
<g>${F('M96 250L70 296C64 310 76 316 88 316H470C486 316 492 308 494 296L508 250Z',P)}${L('M84 290H494M80 302H490M92 276H498',2.4)}${F('M96 252C76 252 60 262 60 284C60 306 74 318 92 318H484V326H88C60 326 46 308 46 284C46 256 66 240 96 240H520V252Z','#6d1f19')}${F('M96 240C120 226 150 214 176 206H560L520 240Z','#8A2A22')}${L('M142 230L186 215H528L510 230Z',3.5,D)}</g>
<g transform="translate(330 172)">${L('M-64 24C-92 14 -122 18 -146 34M64 24C92 14 124 16 150 30',6)}<ellipse cx="-34" cy="24" rx="33" ry="22" fill="${P}" fill-opacity=".5" stroke="${I}" stroke-width="7"/><ellipse cx="36" cy="24" rx="33" ry="22" fill="${P}" fill-opacity=".5" stroke="${I}" stroke-width="7"/>${L('M-3 18C0 14 4 14 6 18',6)}${L('M-50 18L-38 10M20 18L32 10',4,P)}</g>
<g transform="translate(-4 0)"><ellipse cx="640" cy="314" rx="104" ry="13" fill="${P}" stroke="${I}" stroke-width="5"/>${F('M574 196C574 262 596 300 622 306H658C684 300 706 262 706 196Z',P)}${L('M704 214C748 204 752 266 692 266',11)}${L('M704 214C748 204 752 266 692 266',3,P)}<ellipse cx="640" cy="196" rx="66" ry="15" fill="${P}" stroke="${I}" stroke-width="5"/><path d="M590 199C606 208 674 208 690 199C680 192 600 192 590 199Z" fill="#5A3010"/>${L('M590 224C594 250 602 268 614 280M602 226C605 246 611 260 621 270',2.6)}</g></svg>`
const maps='https://www.google.com/maps/search/?api=1&amp;query=Retrato+Caf%C3%A9+Sopocachi+La+Paz'
const redes=[['Instagram','https://www.instagram.com/retratocafe/'],['Facebook','https://www.facebook.com/retratocafe'],['TikTok','https://www.tiktok.com/@retrato.cafe'],['Spotify','https://open.spotify.com/user/klr7p2s3bgjvvpklhoj8ngu1i']]
const visita=`<section class="visita" id="visitanos"><div class="v-txt"><h2>${T('Visítanos','Visit us')}</h2>
<p class="donde">${T('Sopocachi, La Paz, a media cuadra de Plaza España.','Sopocachi, La Paz, half a block from Plaza España.')}</p>
<div class="bot"><a class="boton" href="${maps}">${T('Cómo llegar','Directions')}</a><a class="boton b2" href="https://wa.me/59178930059">WhatsApp</a></div>
<dl><div><dt>${T('Teléfono','Phone')}</dt><dd><a href="tel:+59178930059">+591 78930059</a></dd></div>
<div><dt>${T('Accesibilidad','Accessibility')}</dt><dd>${T('Entrada, espacio y baños accesibles en silla de ruedas, según Google Maps.','Wheelchair-accessible entrance, space and toilets, according to Google Maps.')}</dd></div>
<div><dt>${T('Redes','Social')}</dt><dd class="redes">${redes.map(([a,u])=>`<a href="${u}">${a}</a>`).join('')}</dd></div></dl></div>
<div class="letrero"><i></i><div><h3>${T('Horario','Opening hours')}</h3><p>${T('Por confirmar con el café','To be confirmed with the café')}</p></div></div>
<div class="mesafin">${fin}</div></section>
<footer class="colofon"><p>${T('Propuesta no oficial, hecha para mostrarla a Retrato Café. Los dibujos son provisionales; dirección, horario y precios están por confirmar.','Unofficial proposal, made to show to Retrato Café. Drawings are placeholders; address, opening hours and prices are to be confirmed.')}</p></footer>`
return {lugar,adelanto,visita}}
