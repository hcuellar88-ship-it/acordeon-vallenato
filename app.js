/* Estructura de app: pestañas por hash, sub-pestañas, modos de Practicar y saltos con regreso.
   Se carga al final: usa EX, PROG, WK, DONE, seqStop, setLH, setBpm… ya definidos por los otros archivos. */
const VIEWS=['plan','practicar','aprender','canciones','mas'],TT={plan:'Plan',practicar:'Practicar',aprender:'Aprender',canciones:'Canciones',mas:'Más'};
const mainEl=$('main'),SCR={},sget=k=>{try{return localStorage.getItem(k)}catch(e){return null}},sset=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let cur=null,mode='pitos',origin=null;
function stopAll(){seqStop()}

function show(v,o={}){if(!VIEWS.includes(v))v='plan';if(v===cur){if(o.top)mainEl.scrollTop=0;updBack();return}
if(cur){SCR[cur]=mainEl.scrollTop;if(cur==='practicar')stopAll()}
cur=v;VIEWS.forEach(x=>$('v-'+x).hidden=x!==v);
document.querySelectorAll('.tabs a').forEach(a=>a.dataset.tab===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
$('ttl').textContent=TT[v];document.title=TT[v]+' · Acordeón vallenato';
mainEl.scrollTop=o.top?0:(SCR[v]||0);sset('tab',v);
if(origin&&v===origin.view)origin=null;
updBack();if(!o.keep)$('t-'+v).focus({preventScroll:true})}
function go(v,o){if(location.hash!=='#'+v)history.pushState(null,'','#'+v);show(v,o)}
addEventListener('hashchange',()=>show(location.hash.slice(1)));
document.querySelectorAll('.tabs a').forEach(a=>a.addEventListener('click',e=>{if(a.dataset.tab===cur){e.preventDefault();mainEl.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}));

/* Flechas izquierda/derecha en listas de pestañas */
function arrows(list,sel){list.addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;const bs=[...list.querySelectorAll(sel)],i=bs.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const n=bs[(i+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length];n.focus();n.click()})}

/* Sub-pestañas (Aprender, Canciones) */
function setSub(g,s,init){const tl=document.querySelector(`[data-group="${g}"]`),view=tl.closest('.view'),bs=[...tl.querySelectorAll('[data-sub]')];if(!bs.some(b=>b.dataset.sub===s))s=bs[0].dataset.sub;
bs.forEach(b=>{const on=b.dataset.sub===s;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;if(on&&!init)b.scrollIntoView({inline:'nearest',block:'nearest'})});
view.querySelectorAll('.sub').forEach(p=>p.hidden=p.dataset.sub!==s);sset('sub-'+g,s);if(!init)mainEl.scrollTop=0}
document.querySelectorAll('[data-group]').forEach(tl=>{const g=tl.dataset.group,view=tl.closest('.view');
tl.querySelectorAll('[data-sub]').forEach(b=>{const p=view.querySelector(`.sub[data-sub="${b.dataset.sub}"]`),pid=`s-${g}-${b.dataset.sub}`;p.id=pid;b.id='b'+pid;b.setAttribute('aria-controls',pid);p.setAttribute('aria-labelledby',b.id);b.onclick=()=>setSub(g,b.dataset.sub)});
arrows(tl,'[data-sub]');setSub(g,sget('sub-'+g),1)});

/* Modos de Practicar: pitos, acordes, bajos */
function setMode(m){if(!['pitos','acordes','bajos'].includes(m))m='pitos';if(m!==mode)stopAll();mode=m;
document.querySelectorAll('[data-mode]').forEach(b=>{const on=b.dataset.mode===m;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
['pitos','acordes','bajos'].forEach(x=>$('p-'+x).hidden=x!==m);sset('modo',m)}
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));arrows(document.querySelector('.modes'),'[data-mode]');

/* Abrir algo en Practicar (sin scroll) y recordar de dónde vino */
function practice(sp,org){ctx();stopAll();origin=org||null;
if(sp.ex!==undefined){setMode('pitos');sel.value=typeof sp.ex==='string'?exi(sp.ex):sp.ex;if(sp.lh)setLH(sp.lh);showTip();setBpm('spd',sp.bpm)}
else if(sp.pr!==undefined){setMode('acordes');$('prog').value=sp.pr;setBpm('spdc',sp.bpm)}
else if(sp.aire){setMode('bajos');$('aire').value=sp.aire;drawBeats();setBpm('spdb',sp.bpm||AIRES[sp.aire].v)}
else setMode(sp.mode||mode);
go('practicar',{top:1,keep:1});
const run=sp.ex!==undefined?()=>{if(!timer)start()}:sp.pr!==undefined?()=>{if(!ptm)$('pplay').click()}:sp.aire?()=>{if(!rt)$('rplay').click()}:null;
if(run)setTimeout(run,300);
const f=sp.ex!==undefined?pb:sp.pr!==undefined?$('pplay'):sp.aire?$('rplay'):$('m-'+mode);f.focus({preventScroll:true})}

function updBack(){const b=$('back'),d=$('donebtn'),on=cur==='practicar'&&!!origin;b.hidden=!on;$('ttl').hidden=on;
if(on){b.textContent='‹ '+origin.label;b.setAttribute('aria-label','Volver a '+origin.label)}
const id=on&&origin.id;d.hidden=!id;if(id){const v=!!DONE[id];d.setAttribute('aria-pressed',v);d.textContent=v?'✓ Hecho':'Marcar hecho'}}
$('back').onclick=()=>{const o=origin;if(!o)return;origin=null;if(o.sub)setSub(o.view,o.sub,1);if(o.open){const d=$(o.open);if(d)d.open=true}
go(o.view,{keep:1});const e=$(o.el);if(e){e.scrollIntoView({block:'center'});e.focus({preventScroll:true});if(e.tagName==='LI'){e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}}};
$('donebtn').onclick=()=>{if(origin&&origin.id)markDone(origin.id,!DONE[origin.id])};

/* Accesos directos en Aprender: progresiones, aires y botones "Ver…" */
function renderLaunch(){const p=$('prl');p.innerHTML=PROG.map((x,i)=>`<button class="row" id="prl${i}" data-i="${i}"><b>${fill(x.n)}</b><small>Cada acorde dos veces, con su bajo</small></button>`).join('');
p.querySelectorAll('.row').forEach(b=>b.onclick=()=>practice({pr:+b.dataset.i},{view:'aprender',sub:'acordes',label:'Acordes',el:b.id}));
const a=$('airl');a.innerHTML=[...$('aire').options].map((o,i)=>{const n=o.text.split(' (')[0];return `<button class="row" id="airl${i}" data-v="${o.value}"><b>${n}</b><small>${o.text.slice(n.length+2).replace(')','')}</small></button>`}).join('');
a.querySelectorAll('.row').forEach(b=>b.onclick=()=>practice({aire:b.dataset.v},{view:'aprender',sub:'bajos',label:'Bajos',el:b.id}))}
document.querySelectorAll('[data-practice]').forEach((b,i)=>{b.id=b.id||'dp'+i;b.onclick=()=>practice({mode:b.dataset.practice},{view:'aprender',sub:b.closest('.sub').dataset.sub,label:'Aprender',el:b.id})});

/* Afinación en la barra superior */
const upTun=()=>{$('tuncode').textContent=TU.id.replace(/b/g,'♭')};
const _st4=setTuning;setTuning=id=>{_st4(id);upTun();renderLaunch()};

/* Detener el sonido si la app pasa a segundo plano */
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')stopAll()});

setMode(sget('modo'));upTun();renderLaunch();
{const h=location.hash.slice(1),t=sget('tab'),v=VIEWS.includes(h)?h:VIEWS.includes(t)?t:'plan';if(h!==v)history.replaceState(null,'','#'+v);show(v,{keep:1})}
/* Módulo del acordeón MIDI (se carga al final) */
{const s=document.createElement('script');s.src='midi.js';document.body.appendChild(s)}
