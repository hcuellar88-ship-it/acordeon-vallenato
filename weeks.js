/* Lógica del plan semanal: avance, días por semana, tarjeta Hoy. Los datos (EX del plan y WK) están en plan.js */
/* Avance: 'semanas' = ids semana‑ejercicio hechos; 'semanas_ini' = día en que empezó cada semana (y pases anticipados) */
let DONE={},WS={},MIGN=0;try{DONE=JSON.parse(sg('semanas')||'{}');WS=JSON.parse(sg('semanas_ini')||'{}')}catch(e){}
const saveD=()=>{ss('semanas',JSON.stringify(DONE));ss('semanas_ini',JSON.stringify(WS))};
/* Migración del plan de 9 semanas (v1) al de 14: se conservan los ejercicios equivalentes */
if(sg('semanas_v')!=='2'){const old=Object.keys(DONE);if(old.length){const M={};'0-0 0-1 0-2 0-3 0-4 1-0 1-1 1-2 1-3 1-4 2-0 2-1 2-2 2-3 2-4 2-5 3-0 3-1 3-3 3-4'.split(' ').forEach(x=>M[x]=x);
Object.assign(M,{'4-2':'5-4','4-3':'5-5','4-4':'4-5','5-0':'8-0','5-1':'7-2','6-1':'12-0','7-2':'12-1','7-3':'12-3','8-0':'13-0','8-1':'13-1','8-2':'13-2','8-3':'13-3','8-4':'13-4','8-5':'13-5'});
const n={};old.forEach(k=>{if(M[k]){n[M[k]]=1;WS[M[k].split('-')[0]]=1}});DONE=n;MIGN=1}ss('semanas_v','2');saveD()}
const DAY=864e5,dayOf=k=>WS[k]?Math.floor((Date.now()-WS[k])/DAY)+1:1,touch=k=>{if(!WS[k]){WS[k]=Date.now();saveD()}};
/* Lanzar un ejercicio del plan: abre Practicar con su tempo y modo de bajos, y recuerda el regreso a la semana */
function act(x,w,j){const[t,,v,o={}]=x,org={view:'plan',label:`Semana ${w+1}`,open:'wk'+w,el:`wx${w}-${j}`,id:`${w}-${j}`};touch(w);
if(t==='ex')practice({ex:v,lh:o.lh||'no',bpm:o.bpm},org);else if(t==='pr')practice({pr:v,bpm:o.bpm},org);else if(t==='aire')practice({aire:v,bpm:o.bpm},org)}
const nextTodo=()=>{for(let k=0;k<WK.length;k++)for(let j=0;j<WK[k].x.length;j++)if(!DONE[`${k}-${j}`])return[k,j];return null};
function markDone(id,on){if(on){DONE[id]=1;touch(+id.split('-')[0])}else delete DONE[id];saveD();renderWeeks()}
const tag=o=>o?`${o.bpm?` <small class="tg-b">♩ ${o.bpm}</small>`:''}${o.lh?` <small class="tg-b">${o.lh==='b1'?'bajo en 1':'bajo‑acorde'}</small>`:''}`:'';
function renderHoy(){const h=$('hoy');if(!h)return;const n=nextTodo();
if(!n){h.innerHTML=`<p class="hoy-k">Hoy</p><h2>Terminaste el plan</h2><p class="hoy-w">Repasa tus canciones y prueba un tutorial nuevo.</p><div class="hoy-a"><a class="cta" href="#canciones">Ver canciones</a></div>`;return}
const[k,j]=n,pw=k-1,D=pw>=0?(WK[pw].d||7):0;
/* Cada semana pide sus días de rutina: si la anterior se terminó antes, se recomienda seguir repitiéndola */
if(pw>=0&&j===0&&!WS[k]&&!WS['ok'+k]&&dayOf(pw)<D){const w=WK[pw],q=w.x.findIndex(x=>['ex','pr','aire'].includes(x[0])),left=D-dayOf(pw);
h.innerHTML=`<p class="hoy-k">Hoy · semana ${k}, día ${dayOf(pw)} de ${D}</p><h2>Repite la rutina de la semana ${k}</h2><p class="hoy-w">Ya hiciste sus ejercicios, pero cada semana pide ${D} días de 20 minutos: te ${left===1?'falta 1 día más':`faltan ${left} días más`}. Pasa a la semana ${k+1} cuando se cumpla: “${fill(w.s)}”</p><div class="hoy-a">${q>=0?'<button class="cta" data-rt>▶ Rutina de hoy</button>':''}<button class="lnk" data-skip>Pasar ya a la semana ${k+1}</button></div>`;
const r=h.querySelector('[data-rt]');if(r)r.onclick=()=>act(w.x[q],pw,q);
h.querySelector('[data-skip]').onclick=()=>{if(confirm(`Se recomiendan ${D} días por semana para que la técnica se asiente. ¿Pasar ya a la semana ${k+1}?`)){WS['ok'+k]=1;saveD();renderHoy()}};return}
const w=WK[k],x=w.x[j],t=x[0],id=`${k}-${j}`;let b;
if(t==='vid')b=`<a class="cta" href="${yt(x[2])}" target="_blank" rel="noopener">▶ Ver video</a>`;
else if(t==='song')b=`<a class="cta" href="${yt(SONGS[x[2]][4])}" target="_blank" rel="noopener">▶ Ver tutorial</a>`;
else if(t==='t')b=`<button class="cta" data-ok>✓ Marcar como hecho</button>`;
else b=`<button class="cta" data-go>▶ Practicar ahora</button>`;
h.innerHTML=`<p class="hoy-k">Hoy · semana ${k+1}, día ${dayOf(k)} de ${w.d||7} · ejercicio ${j+1} de ${w.x.length}</p><h2>${fill(x[1])}${tag(x[3])}</h2><p class="hoy-w">${fill(w.h)}. Haz la rutina completa de 20 min cada día${MIGN?'. Actualizamos el plan a 14 semanas y conservamos los ejercicios que coinciden con el anterior':''}.</p><div class="hoy-a">${b}${t==='t'?'':'<button class="lnk" data-ok>Ya lo hice</button>'}</div>`;
const g=h.querySelector('[data-go]');if(g)g.onclick=()=>act(x,k,j);
h.querySelectorAll('[data-ok]').forEach(o=>o.onclick=()=>markDone(id,1))}
function renderWeeks(){const box=$('weeks');if(!box)return;const first=!box.children.length,nx=nextTodo();const open=first?(nx?['wk'+nx[0]]:[]):[...box.querySelectorAll('details[open]')].map(d=>d.id);let tot=0,dn=0;
box.innerHTML=WK.map((w,k)=>{const n=w.x.filter((x,j)=>DONE[`${k}-${j}`]).length;tot+=w.x.length;dn+=n;return `<details class="wk${n===w.x.length?' full':''}" id="wk${k}"${open.includes('wk'+k)?' open':''}><summary><span class="wn" aria-hidden="true">${n===w.x.length?'✓':k+1}</span><h3><small>Semana ${k+1}</small>${fill(w.h)}</h3><span class="pg">${n}/${w.x.length}</span></summary><div class="wkb">
<p><b>Meta:</b> ${fill(w.g)}</p><h4>Lo que debes entender</h4><p>${fill(w.th)}</p>
<h4>Rutina diaria (20 min, ${w.d||7} días)</h4><ul class="rt">${w.r.map(r=>`<li><b>${r[0]}</b> ${fill(r[1])}</li>`).join('')}</ul>${WS[k]>1?`<p class="mut small">Vas en el día ${dayOf(k)} de esta semana.</p>`:''}
<h4>Ejercicios, en orden</h4><ol class="exl">${w.x.map((x,j)=>{const id=`${k}-${j}`,d=DONE[id];let b='';
if(x[0]==='vid')b=`<a class="go" href="${yt(x[2])}" target="_blank" rel="noopener">Ver video</a>`;
else if(x[0]==='song')b=`<a class="go" href="${yt(SONGS[x[2]][4])}" target="_blank" rel="noopener">Ver tutorial</a>`;
else if(x[0]!=='t')b=`<button class="go" data-w="${k}" data-j="${j}">▶ Practicar</button>`;
return `<li class="${d?'done':''}" id="wx${id}" tabindex="-1"><input type="checkbox" id="c${id}" ${d?'checked':''} aria-label="Marcar como hecho: ${fill(x[1]).replace(/"/g,'&quot;')}"><label class="tx" for="c${id}">${fill(x[1])}${tag(x[3])}</label>${b}</li>`}).join('')}</ol>
<p class="sig"><b>Sabrás que avanzaste cuando:</b> ${fill(w.s)}</p></div></details>`}).join('');
$('wkp').innerHTML=`<span>Tu avance: ${dn} de ${tot} ejercicios</span><div class="bar" role="progressbar" aria-label="Avance del plan" aria-valuemin="0" aria-valuemax="${tot}" aria-valuenow="${dn}"><i style="width:${tot?Math.round(dn*100/tot):0}%"></i></div>`;
box.querySelectorAll('.exl input').forEach(c=>c.onchange=()=>{const id=c.id.slice(1);markDone(id,c.checked);const n=$('c'+id);if(n)n.focus()});
box.querySelectorAll('button.go').forEach(b=>b.onclick=()=>{const w=+b.dataset.w,j=+b.dataset.j;act(WK[w].x[j],w,j)});
renderHoy();if(window.updBack)updBack()}
const _st2=setTuning;setTuning=id=>{_st2(id);renderWeeks()};
renderEx();renderWeeks();
