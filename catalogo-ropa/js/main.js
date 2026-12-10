const WA_NUMBER=""; // tu número, ej. "59170000000"
const wa=t=>`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`;
const P=[
 {id:"navy",n:"Navy",c:"#2f3a55",d:"Azul profundo, combina con todo"},
 {id:"avena",n:"Avena",c:"#bfb3a2",d:"Beige jaspeado, tono tierra"},
 {id:"gris-claro",n:"Gris claro",c:"#c6c6c6",d:"Suave y luminoso"},
 {id:"terracota",n:"Terracota",c:"#a8644e",d:"Cálido, el favorito de la casa"},
 {id:"verde",n:"Verde bosque",c:"#33493b",d:"Verde oscuro, muy otoñal"},
 {id:"crema",n:"Crema",c:"#ddd6c9",d:"Claro y limpio"},
 {id:"gris",n:"Gris jaspeado",c:"#a9aaaa",d:"El clásico de siempre"}
];
const THEME={"navy": ["#c9d2e0", "#aab6c9", "#7d8aa0", "#1b2338", "#c9733f"], "avena": ["#efe4d4", "#ddcdb6", "#b39c7f", "#3b2f24", "#8a5a3b"], "gris-claro": ["#e4e7ea", "#cfd4d9", "#a3a9b0", "#23272c", "#4a6fa5"], "terracota": ["#eccbb8", "#dcae94", "#b47c60", "#3e1f14", "#2f5d50"], "verde": ["#d3ddd0", "#b7c6b2", "#8a9a83", "#1c2a21", "#b5653d"], "crema": ["#cbbfab", "#b4a58c", "#8f7d62", "#2e261c", "#7a4b2a"], "gris": ["#dcdad6", "#c4c1bb", "#9b968e", "#222222", "#a8553a"]};
const PRICE=220, N=P.length;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var GLYPHS='/·+—';
function scramble(el,text,dur){
  if(reduce){el.textContent=text;return}
  dur=dur||520;const t0=performance.now(),from=el.textContent;el._sc=(el._sc||0)+1;const id=el._sc;
  (function step(now){if(id!==el._sc)return;const k=Math.min(1,(now-t0)/dur),n=Math.max(text.length,from.length);let out='';
    for(let j=0;j<n;j++){const ch=text[j]||'';if(j<k*n)out+=ch;else if(ch===' ')out+=' ';else out+=GLYPHS[(Math.random()*GLYPHS.length)|0]}
    el.textContent=out;if(k<1)requestAnimationFrame(step);else el.textContent=text})(performance.now());
}

document.querySelectorAll('[data-wa]').forEach(a=>{a.href=wa('Hola 👋 quiero pedir un hoodie de su catálogo');a.target='_blank';a.rel='noopener'});

/* ---------- Perchero 3D ---------- */
const hero=document.getElementById('hero'),stage=document.getElementById('stage'),bar=document.getElementById('railBar');
const items=P.map((p,i)=>{const el=document.createElement('div');el.className='item';el.innerHTML=`<img src="img/${p.id}.webp" alt="Hoodie ${p.n} colgado en un gancho de madera" draggable="false">`;stage.appendChild(el);return {el,sw:0,swv:0}});
let W=300,SP=0,railY=0;
const S={pos:3,vel:0};
const big=document.getElementById('bigword');
function layout(){
  const h=hero.clientHeight,w=hero.clientWidth,mob=w<720;
  const bb=big.offsetTop+big.offsetHeight;
  railY=bb+(mob?44:46);
  hero.style.setProperty('--hintY',(bb+12)+'px');
  const room=h-railY-(mob?200:150);
  W=Math.max(150,Math.min(mob?w*0.62:w*0.27,room/(713/520*1.1),420));
  bar.style.top=(railY-3)+'px';
  stage.style.perspectiveOrigin=`50% ${railY}px`;
  items.forEach(it=>{it.el.style.width=W+'px';it.el.style.marginLeft=(-W/2)+'px';it.el.style.top=(railY-W*0.01)+'px'});
}
function render(){
  const w=hero.clientWidth, mob=w<720;
  const half=bar.clientWidth/2;
  const near=W*(mob?0.62:0.6);
  const far=mob?W*0.17:Math.min(W*0.2,(half-near-W*0.42)/(N-1));
  items.forEach((it,i)=>{
    const d=i-S.pos, ad=Math.abs(d), sg=Math.sign(d);
    // juntas como en un perchero real: solo la elegida se abre espacio
    const x=sg*(Math.min(ad,1)*near+Math.max(ad-1,0)*far);
    const sc=ad<1?1.1-ad*0.18:Math.max(.8,.92-(ad-1)*.04);
    const ry=-sg*Math.min(ad,1)*62;
    const z=-Math.min(ad,1)*120-Math.max(ad-1,0)*30;
    // balanceo tipo péndulo: lo empuja la velocidad del perchero
    const force=-S.vel*7*(1-Math.min(ad,3)*.15);
    it.swv+=(force-it.sw)*0.08; it.swv*=0.86; it.sw+=it.swv;
    const rz=Math.max(-10,Math.min(10,it.sw));
    it.el.style.transform=`translate3d(${x}px,0,${z}px) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
    it.el.style.zIndex=String(100-Math.round(ad*10));
        it.el.style.filter=`brightness(${1.06-Math.min(ad,1)*.2-Math.max(ad-1,0)*.04})`;
  });
  big.style.transform=`translateX(${(3-S.pos)*6}px)`;
  S.vel*=0.9;
}
big.querySelectorAll('.ln').forEach(ln=>{const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(' '));return}const sp=document.createElement('span');sp.className='wd';sp.textContent=t;sp.setAttribute('aria-hidden','true');f.appendChild(sp)});c.replaceWith(f)}else walk(c)})};walk(ln)});
let cur=-1;
const count=document.getElementById('count');
function updateLabel(){
  const i=Math.max(0,Math.min(N-1,Math.round(S.pos)));
  if(i===cur)return; cur=i;
  const p=P[i];
  hero.style.setProperty('--glow',p.c);
  const t=THEME[p.id],R=document.documentElement.style;
  ['--w1','--w2','--fl','--hink','--hacc'].forEach((k,j)=>R.setProperty(k,t[j]));
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',t[0]);
  if(window.TAGAPI)TAGAPI.onChange();
  const set=()=>scramble(count,`${String(i+1).padStart(2,'0')} / ${String(N).padStart(2,'0')}`,380);
  set();
}
let snapTw=null;
function goTo(i,dur){
  i=Math.max(0,Math.min(N-1,i));
  if(snapTw)snapTw.kill();
  const from=S.pos;
  if(window.gsap){snapTw=gsap.to(S,{pos:i,duration:reduce?0:(dur||.9),ease:'power3.out',onUpdate(){S.vel=(S.pos-this._last||0);this._last=S.pos}});snapTw._last=from}
  else S.pos=i;
}
// Arrastre con el dedo o el mouse
let drag=null;
hero.addEventListener('pointerdown',e=>{
  if(e.target.closest('button,a'))return;
  if(e.pointerType==='mouse'){const it=e.target.closest('.item');if(it){const i=items.findIndex(x=>x.el===it);if(i===Math.round(S.pos))openSheet(i);else goTo(i);}return}
  if(snapTw)snapTw.kill();
  drag={x:e.clientX,y:e.clientY,p:S.pos,t:performance.now(),lx:e.clientX,lt:performance.now(),moved:false,v:0,id:e.pointerId};
});
addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id)return;
  const dx=e.clientX-drag.x;
  if(!drag.moved&&Math.abs(dx)>6){drag.moved=true;hero.setPointerCapture?.(e.pointerId);hint.style.opacity=0}
  if(!drag.moved)return;
  const spacing=W*0.62;
  let np=drag.p-dx/spacing;
  if(np<0)np*=.35; if(np>N-1)np=N-1+(np-(N-1))*.35;
  const now=performance.now(),dt=Math.max(1,now-drag.lt);
  drag.v=-(e.clientX-drag.lx)/spacing/dt*16; drag.lx=e.clientX; drag.lt=now;
  S.vel=(np-S.pos); S.pos=np;
});
function endDrag(e){
  if(!drag||e.pointerId!==drag.id)return;
  const d=drag;drag=null;
  if(!d.moved){ // toque: ir a esa prenda o abrir la del centro
    const it=e.target.closest?.('.item');
    const i=it?items.findIndex(x=>x.el===it):-1;
    if(i<0)return;
    if(i===Math.round(S.pos))openSheet(i);else goTo(i);
    return;
  }
  goTo(Math.round(S.pos+d.v*6));
}
addEventListener('pointerup',endDrag);
let hoverI=-1;
hero.addEventListener('pointermove',e=>{
  if(drag||e.pointerType!=='mouse'||sheet.classList.contains('on'))return;
  const r=bar.getBoundingClientRect(), y=e.clientY;
  if(y<r.top||y>r.top+W*1.45||e.clientX<r.left||e.clientX>r.right){return}
  const i=Math.max(0,Math.min(N-1,Math.floor((e.clientX-r.left)/r.width*N)));
  if(i!==hoverI){hoverI=i;hint.style.opacity=0;goTo(i,.65)}
});
hero.addEventListener('pointerleave',()=>{hoverI=-1});addEventListener('pointercancel',endDrag);
document.getElementById('prev').onclick=()=>goTo(Math.round(S.pos)-1);
document.getElementById('next').onclick=()=>goTo(Math.round(S.pos)+1);
document.getElementById('openBtn').onclick=()=>openSheet(Math.round(S.pos));
addEventListener('keydown',e=>{if(sheet.classList.contains('on')){if(e.key==='Escape')closeSheet();return}
  if(e.key==='ArrowLeft')goTo(Math.round(S.pos)-1);if(e.key==='ArrowRight')goTo(Math.round(S.pos)+1)});
const hint=document.getElementById('hint');hint.style.transition='opacity .4s';

function loop(){render();updateLabel();requestAnimationFrame(loop)}
layout();addEventListener('resize',layout);document.fonts&&document.fonts.ready.then(layout);loop();

// Entrada de película: oscuro, se prenden las lámparas, el titular aparece letra por letra y las prendas caen al perchero
if(window.gsap&&!reduce){
  const dim=document.getElementById('dim');
  const tl=gsap.timeline({defaults:{ease:'power2.out'}});
  tl.set(dim,{opacity:1}).set(items.map(i=>i.el.querySelector('img')),{y:-140,opacity:0})
    .set(bar,{scaleX:0}).set('.hero-copy > *, #hint, .nav',{opacity:0,y:16}).set(big.querySelectorAll('.wd'),{opacity:0,yPercent:45,filter:'blur(12px)'});
  tl.to(dim,{opacity:0,duration:1.1,ease:'power2.inOut'},.2);
  const words=big.querySelectorAll('.wd');
  tl.to(words,{opacity:1,yPercent:0,filter:'blur(0px)',duration:.8,ease:'power3.out',stagger:(i,t,a)=>i*.15+(i===a.length-1?.3:0)},'-=.2')
    .to(bar,{scaleX:1,duration:.8,ease:'power3.inOut'},'-=.6');
  items.forEach((it,i)=>tl.to(it.el.querySelector('img'),{y:0,opacity:1,duration:.85,ease:'back.out(1.6)',onComplete:()=>{it.swv+=i%2?3:-3}},`-=${i===0?.3:.72}`));
  tl.to('.hero-copy > *, #hint, .nav',{opacity:1,y:0,duration:.6,stagger:.08},'-=.4');
}


/* ---------- Scramble con símbolos + etiqueta que sigue al mouse ---------- */
const tag=document.getElementById('tag'),tagTx=tag.querySelector('.tx');
const isTouch=matchMedia('(hover: none)').matches;
window.TAGAPI={onChange(){if(isTouch){tagPhase=0;showTag();clearTimeout(hideTimer);hideTimer=setTimeout(hideTag,2600)}}};
let tagPhase=0,tagI=-1,tagShown=false,tagTimer=null,hideTimer=null;
const tagPos={x:0,y:0,tx:0,ty:0};
function tagText(){const p=P[Math.round(S.pos)];return tagPhase?`Llévatela`:`${p.n} — ¿Te gusta?`}
function refreshTag(force){const i=Math.round(Math.max(0,Math.min(N-1,S.pos)));if(i!==tagI||force){tagI=i;tag.dataset.k=tagPhase?'a':'h';scramble(tagTx,tagText())}}
function showTag(){if(!tagShown){tagShown=true;tag.classList.add('on');refreshTag(true);clearInterval(tagTimer);tagTimer=setInterval(()=>{tagPhase^=1;refreshTag(true)},2400)}}
function hideTag(){tagShown=false;tag.classList.remove('on');clearInterval(tagTimer);tagPhase=0}
if(!isTouch){
  hero.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse')return;
    const r=bar.getBoundingClientRect(),hr=hero.getBoundingClientRect();
    const inRail=e.clientY>r.top&&e.clientY<r.top+W*1.45&&e.clientX>r.left&&e.clientX<r.right&&!sheet.classList.contains('on');
    if(!inRail){hideTag();return}
    tagPos.tx=e.clientX-hr.left+18;tagPos.ty=e.clientY-hr.top+18;
    if(!tagShown){tagPos.x=tagPos.tx;tagPos.y=tagPos.ty}
    showTag();
  });
  hero.addEventListener('pointerleave',hideTag);
}
(function tagLoop(){
  if(isTouch){ // celular: encima de la prenda del centro
    tagPos.tx=hero.clientWidth/2-tag.offsetWidth/2;tagPos.ty=railY+W*1.56;
  }
  tagPos.x+=(tagPos.tx-tagPos.x)*.22;tagPos.y+=(tagPos.ty-tagPos.y)*.22;
  tag.style.transform=`translate(${tagPos.x}px,${tagPos.y}px)`;
  if(tagShown)refreshTag(false);
  requestAnimationFrame(tagLoop);
})();

/* ---------- Ficha con talla ---------- */
const sheet=document.getElementById('sheet'),sheetBg=document.getElementById('sheetBg'),sWa=document.getElementById('sWa');
let sel={i:0,t:null};
function setWa(){const p=P[sel.i];sWa.classList.toggle('off',!sel.t);sWa.textContent=sel.t?`Pedir talla ${sel.t} por WhatsApp`:'Elige una talla';sWa.href=wa(`Hola 👋 quiero el Hoodie Essential color ${p.n}${sel.t?`, talla ${sel.t}`:''} (Bs ${PRICE}) 🧡`)}
function openSheet(i){sel={i,t:null};const p=P[i];
  document.getElementById('sImg').src=`img/${p.id}.webp`;document.getElementById('sImg').alt=`Hoodie ${p.n}`;
  document.getElementById('sName').textContent=p.n;document.getElementById('sPrice').textContent=`Bs ${PRICE}`;
  document.querySelectorAll('#sizes button').forEach(b=>b.classList.remove('on'));setWa();
  sheet.classList.add('on');sheetBg.classList.add('on');document.getElementById('closeBtn').focus({preventScroll:true})}
function closeSheet(){sheet.classList.remove('on');sheetBg.classList.remove('on')}
document.getElementById('closeBtn').onclick=closeSheet;sheetBg.onclick=closeSheet;
document.getElementById('sizes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel.t=b.textContent;
  document.querySelectorAll('#sizes button').forEach(x=>x.classList.toggle('on',x===b));setWa()});

/* ---------- Grilla de colores ---------- */
const grid=document.getElementById('grid');
grid.innerHTML=P.map((p,i)=>`<button class="card" data-i="${i}"><div class="ph"><img src="img/${p.id}.webp" alt="Hoodie ${p.n}" loading="lazy"></div><div class="in"><div><b>${p.n}</b><small>Bs ${PRICE}</small></div><span class="sw" style="background:${p.c}"></span></div></button>`).join('')+
 `<div class="card feat"><p class="cap" style="color:rgba(247,239,230,.6)">Hecho para el frío</p><div><h3>Tela frisada por dentro, corte holgado.</h3><p style="margin-top:8px">Tallas S, M, L y XL. Envíos en La Paz.</p></div></div>`;
grid.addEventListener('click',e=>{const c=e.target.closest('.card[data-i]');if(c)openSheet(+c.dataset.i)});

/* ---------- Scroll ---------- */
const nav=document.getElementById('nav');
const mbar=document.querySelector('.mbar');
addEventListener('scroll',()=>{nav.classList.toggle('solid',scrollY>40);mbar.classList.toggle('show',scrollY>hero.clientHeight*.75)},{passive:true});
if(window.gsap&&window.ScrollTrigger&&!reduce){
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.sec-head > *',{y:30,opacity:0,stagger:.1,duration:.8,ease:'power2.out',scrollTrigger:{trigger:'#colores',start:'top 80%'}});
  gsap.from('#grid > *',{y:40,opacity:0,stagger:.07,duration:.7,ease:'power2.out',scrollTrigger:{trigger:'#grid',start:'top 85%'}});
  gsap.to('#storeImg',{yPercent:-12,ease:'none',scrollTrigger:{trigger:'#tienda',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.from('.store div > *',{y:30,opacity:0,stagger:.1,duration:.8,scrollTrigger:{trigger:'#tienda',start:'top 70%'}});
  gsap.from('.final > *',{y:30,opacity:0,stagger:.1,duration:.8,scrollTrigger:{trigger:'.final',start:'top 80%'}});
}
