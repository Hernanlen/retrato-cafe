{ // Eje Dulzura-Acidez. Sin posiciones inventadas: las pone el café y quedan en este dispositivo.
const S=document.querySelector('.cafe'),$=s=>S.querySelector(s),$$=s=>[...S.querySelectorAll(s)];
const linea=$('.linea'),taza=$('.taza'),puestos=$('.puestos'),K='retrato-eje';
let pos={},catando=false;try{pos=JSON.parse(localStorage.getItem(K))||{}}catch{}
Object.keys(pos).forEach(k=>{if(!document.getElementById('g-'+k)||!Number.isFinite(pos[k]))delete pos[k]});
const guarda=()=>{try{localStorage.setItem(K,JSON.stringify(pos))}catch{}};
const nombre=id=>document.querySelector('#g-'+id+' h3').textContent;
let antes='';
const muestra=(ids,sabor)=>{
  $$('.fichas li').forEach(l=>l.hidden=!ids.includes(l.id.slice(2)));
  if(sabor===antes)return;antes=sabor;
  $$('.dib').forEach(d=>{const si=d.dataset.d===sabor;d.toggleAttribute('hidden',!si);if(si)$('.tinte').style.color=d.dataset.c});
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('.mancha').animate([{clipPath:'circle(12% at 50% 50%)',opacity:.4},{clipPath:'circle(72% at 50% 50%)',opacity:1}],{duration:520,easing:'cubic-bezier(.23,1,.32,1)'});
};
const marcaSabor=b=>$$('.sabores button').forEach(x=>x.setAttribute('aria-pressed',x===b));
$$('.sabores button').forEach(b=>b.onclick=()=>{$('.fichas').setAttribute('aria-live','polite');marcaSabor(b);[...puestos.children].forEach(p=>p.classList.remove('cerca'));muestra(b.dataset.g.split(' '),b.dataset.sabor)});
antes='chocolate';
const lim=v=>Math.max(0,Math.min(100,Math.round(v)));
// deslizador vertical con puntero y teclado
const desliza=(el,pon,lee)=>{
  const y=e=>{const r=linea.getBoundingClientRect();return lim((e.clientY-r.top)/r.height*100)};
  el.onpointerdown=e=>{if(!e.isPrimary||e.button)return;e.preventDefault();el.focus();el.setPointerCapture(e.pointerId);el.onpointermove=e=>e.isPrimary&&pon(y(e))};
  el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null};
  el.onkeydown=e=>{const d={ArrowDown:4,ArrowRight:4,ArrowUp:-4,ArrowLeft:-4,PageDown:20,PageUp:-20}[e.key];
    if(d)pon(lim(lee()+d));else if(e.key==='Home')pon(0);else if(e.key==='End')pon(100);else return;e.preventDefault()};
};
let v=50;
const elige=x=>{v=x;taza.style.top=v+'%';taza.setAttribute('aria-valuenow',v);
  const ids=Object.keys(pos);if(!ids.length)return;
  $('.fichas').setAttribute('aria-live','off'); // la taza ya anuncia el grano
  const id=ids.reduce((a,b)=>Math.abs(pos[b]-v)<Math.abs(pos[a]-v)?b:a);
  taza.setAttribute('aria-valuetext',nombre(id));marcaSabor(null);muestra([id],document.getElementById('g-'+id).dataset.sabor);
  [...puestos.children].forEach(p=>p.classList.toggle('cerca',p.dataset.id===id))};
desliza(taza,elige,()=>v);
const separa=()=>{ // evita que las etiquetas se pisen; el punto queda en su sitio
  const h=linea.clientHeight,ps=[...puestos.children].sort((a,b)=>pos[a.dataset.id]-pos[b.dataset.id]),alto=catando?44:24;
  let ys=ps.map(p=>pos[p.dataset.id]/100*h);for(let i=1;i<ys.length;i++)ys[i]=Math.max(ys[i],ys[i-1]+alto);
  const sobra=ys.length?ys.at(-1)-h:0;if(sobra>0){ys[ys.length-1]=h;for(let i=ys.length-2;i>=0;i--)ys[i]=Math.min(ys[i],ys[i+1]-alto)}
  ps.forEach((p,i)=>p.style.setProperty('--d',ys[i]-pos[p.dataset.id]/100*h+'px'))};
const coloca=(p,x)=>{pos[p.dataset.id]=x;p.style.top=x+'%';p.setAttribute('aria-valuenow',x);guarda();separa()};
const pinta=()=>{
  const hay=Object.keys(pos).length;
  S.classList.toggle('catando',catando);S.classList.toggle('catado',hay>0&&!catando);
  $('.catar').hidden=!catando;$('.abrir').hidden=catando;$('.porcatar').hidden=hay>0||catando;taza.hidden=!hay||catando;
  puestos.replaceChildren(...Object.keys(pos).map(id=>{const p=document.createElement('div');p.className='puesto';p.dataset.id=id;p.style.top=pos[id]+'%';p.innerHTML='<i></i><span></span>';p.lastChild.textContent=nombre(id);
    if(catando){p.tabIndex=0;p.setAttribute('role','slider');p.setAttribute('aria-orientation','vertical');p.setAttribute('aria-valuemin',0);p.setAttribute('aria-valuemax',100);p.setAttribute('aria-valuenow',pos[id]);p.setAttribute('aria-label',nombre(id));desliza(p,x=>coloca(p,x),()=>pos[id])}
    return p}));
  $$('.bandeja button').forEach(b=>b.disabled=b.dataset.grano in pos);separa()};
$('.abrir').onclick=()=>{catando=true;pinta();S.querySelector('.mesa').scrollIntoView({block:'start'});($('.bandeja button:not(:disabled)')||$('.listo')).focus({preventScroll:true})};
// punto de partida libre más cercano al centro, para que no queden encimados
const libre=()=>[50,60,40,70,30,80,20,90,10].find(y=>Object.values(pos).every(z=>Math.abs(z-y)>=8))??50;
$$('.bandeja button').forEach(b=>b.onclick=()=>{pos[b.dataset.grano]=libre();guarda();pinta();puestos.querySelector('[data-id="'+b.dataset.grano+'"]').focus({preventScroll:true})});
$('.quitar').onclick=()=>{pos={};guarda();pinta();$('.bandeja button').focus({preventScroll:true})};
$('.listo').onclick=()=>{catando=false;pinta();if(Object.keys(pos).length){elige(v);taza.focus({preventScroll:true})}else{$('.sabores button').click();$('.abrir').focus({preventScroll:true})}};
addEventListener('resize',separa);pinta();if(Object.keys(pos).length)elige(v);
}
