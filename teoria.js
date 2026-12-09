/* Escalas diatónicas */
EX.push({id:'oct2',n:'Escala de {m}, 2.ª octava',s:PQ('m5c m6a m6c m7a m7c m8a m9a m8c m9a m8a m7c m7a m6c m6a m5c:2'),t:['No es el mismo patrón de la 1.ª octava: cierras en un botón y abres en el siguiente (5→6, 6→7, 7→8).','{m7} sale abriendo en el 9 y {m} cerrando en el 8: la mano retrocede un botón.','Dedos: índice 5, medio 6, anular 7, meñique 8 y 9 (estírate al 9 y vuelve).']},
{id:'menor',n:'Escala de {m6} menor (medio)',s:PQ('m4a m5a m5c m6a m6c m7a m7c m8a m7c m7a m6c m6a m5c m5a m4a:2'),t:['La escala menor relativa: mismas notas que {m}, empezando en {m6}.','Empieza abriendo en el botón 4 y termina abriendo en el 8.','Dedos: índice 4 y 5, medio 6, anular 7, meñique 8.']});
const EG=[[1,2,'c','tono'],[2,2,'a','tono'],[3,3,'c','½ tono'],[4,3,'a','tono'],[5,4,'c','tono'],[6,4,'a','tono'],[7,5,'a','½ tono'],[8,5,'c','']];
const SX=[['esc','Escala de {m}','Fila del medio, botones 2 a 5'],['esco','Escala de {o}','Fila de afuera, botones 2 a 5'],['esci','Escala de {i}','Fila de adentro, botones 2 a 5'],['oct2','{m}, 2.ª octava','Fila del medio, botones 5 a 9, otro patrón'],['menor','{m6} menor','La relativa menor de {m}']];
function renderScales(){const t=$('escb');if(!t)return;t.innerHTML=EG.map(([g,b,d,x])=>{const n=id=>nm(R[id].b[b-1][d]);return `<tr><td data-l="Grado">${g}</td><td data-l="Botón">${b}</td><td data-l="Fuelle">${d==='c'?'▸◂ Cerrando':'◂▸ Abriendo'}</td><td data-l="Afuera">${n('o')}</td><td data-l="Medio">${n('m')}</td><td data-l="Adentro">${n('i')}</td><td data-l="Al siguiente">${x}</td></tr>`}).join('');
$('escx').innerHTML=SX.map(([k,a,b])=>`<button class="esb" id="esb${k}" data-k="${k}"><b>${fill(a)}</b><small>${fill(b)}</small></button>`).join('');
$('escx').querySelectorAll('.esb').forEach(e=>e.onclick=()=>practice({ex:e.dataset.k},{view:'aprender',sub:'escalas',label:'Escalas',el:e.id}))}
/* Acordes de mano derecha: fila, botones (0 = botón 1), fuelle, bajo (índice en BASS) */
const CH=[
{n:'{m}',q:'mayor',r:'m',b:[1,2,3],d:'c',bs:3,t:'El acorde principal de la fila del medio. Bajo: botón {m}/{o}, cerrando.'},
{n:'{o}7',q:'séptima',r:'m',b:[0,1,2],d:'a',bs:3,t:'Pitos 1‑2‑3 del medio, abriendo ({m7}‑{m2}‑{m4}). La nota {o} la pone el bajo: el mismo botón de bajo de {m}, pero abriendo. “Llama” de vuelta a {m}.'},
{n:'{i}',q:'mayor',r:'i',b:[1,2,3],d:'c',bs:5,t:'Cerrando en la fila de adentro. Bajo: botón {i}/{m}, cerrando.'},
{n:'{m2} m',q:'menor',r:'m',b:[1,2,3],d:'a',bs:9,t:'Abriendo en la fila del medio. Bajo: botón {m6}/{m2}, abriendo.'},
{n:'{o}',q:'mayor',r:'o',b:[1,2,3],d:'c',bs:1,t:'Cerrando en la fila de afuera. Bajo: botón {o}/{o5}, cerrando.'},
{n:'{o5}7',q:'séptima',r:'o',b:[0,1,2],d:'a',bs:1,t:'Pitos 1‑2‑3 de afuera, abriendo; la nota {o5} la pone el bajo (botón {o}/{o5} abriendo). Lleva de vuelta a {o}.'},
{n:'{m6} m',q:'menor',r:'o',b:[1,2,3],d:'a',bs:7,t:'Abriendo afuera, botones 2‑3‑4. Bajo: botón {m3}/{m6}, abriendo.'},
{n:'{m}7',q:'séptima',r:'i',b:[0,1,2],d:'a',bs:5,t:'Pitos 1‑2‑3 de adentro, abriendo; la nota {m} la pone el bajo (botón {i}/{m} abriendo). Lleva a {i}.'}];
const PROG=[{n:'{m} → {o}7 → {m}',s:[0,1,0]},{n:'{m} → {i} → {o}7 → {m}',s:[0,2,1,0]},{n:'{o} → {o5}7 → {o}',s:[4,5,4]},{n:'{m} → {m6} m → {m2} m → {o}7',s:[0,6,3,1]}];
const chNotes=c=>c.b.map(i=>R[c.r].b[i][c.d]);
/* Mini‑mapa con la misma orientación que el teclado: vertical (botón 1 arriba) en pantallas angostas */
function mini(c){let h='',v=vert!==false;const P=(id,i,ri)=>v?[14+ri*24,14+i*24+(id==='m'?0:12)]:[18+i*34+(id==='m'?0:17),16+ri*30];
(v?['i','m','o']:['o','m','i']).forEach((id,ri)=>{for(let i=0;i<5;i++){const[x,y]=P(id,i,ri),on=id===c.r&&c.b.includes(i);h+=`<circle cx="${x}" cy="${y}" r="${v?10:12}" fill="${on?`var(${R[id].col})`:'var(--pearl)'}" stroke="var(${R[id].col})" stroke-width="2.5"/>${on?`<text x="${x}" y="${y+4}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--on-${id})">${i+1}</text>`:''}`}});
return `<svg viewBox="${v?'0 0 76 136':'0 0 200 92'}" class="mini${v?' v':''}" aria-hidden="true">${h}</svg>`}
const chInfo=c=>`${fill(c.n)} ${c.q}: ${chNotes(c).map(nm).join(' · ')}. Bajo: ${bn(BASS[c.bs],c.d)}. ${fill(c.t)}`;
function playChord(k,dur=.7){const c=CH[k];chNotes(c).forEach(m=>tone(m,dur,.07));pb2(c.bs,c.d,dur*.9);const ci=$('chinfo');if(ci)ci.textContent=chInfo(c);const e=$('ch'+k);if(e){e.classList.add('on');setTimeout(()=>e.classList.remove('on'),dur*900)}}
function renderChords(){const g=$('chl');if(!g)return;g.innerHTML=CH.map((c,k)=>{const ns=chNotes(c).map(nm).join(' · ');return `<button class="chc" id="ch${k}"><span class="chn">${fill(c.n)} <small>${c.q}</small></span>${mini(c)}<span class="chd">${c.d==='c'?'▸◂ Cerrando':'◂ ▸ Abriendo'} · ${R[c.r].pos.toLowerCase()} ${c.b.map(i=>i+1).join('‑')} · bajo ${bn(BASS[c.bs],c.d)}</span><span class="chs">Notas: ${ns}</span><span class="chs">${fill(c.t)}</span></button>`}).join('');
g.querySelectorAll('.chc').forEach((e,k)=>e.onclick=()=>playChord(k));
const ps=$('prog'),v=ps.value||0;ps.innerHTML=PROG.map((p,i)=>`<option value="${i}">${fill(p.n)}</option>`).join('');ps.value=v}
const _draw=draw;draw=function(){_draw();renderChords()};
/* Progresión: cada acorde dura 2 pulsos, con metrónomo, tempo y bucle */
let ptm=null;const bpmC=tempo('spdc','bpmc');
$('prog').onchange=()=>{if(ptm)seqStop()};
$('pplay').onclick=()=>{const b=$('pplay');if(ptm){seqStop();return}const s=PROG[$('prog').value].s,ev=[];
s.forEach((c,i)=>[0,1].forEach(z=>ev.push([i*2+z,()=>{if(!z){$('pnow').textContent=`${fill(CH[c].n)} · ${CH[c].d==='c'?'cerrando':'abriendo'}`;$('ch'+c).scrollIntoView({block:'nearest',behavior:'smooth'})}playChord(c,Math.min(.75,48/bpmC()))}])));
b.textContent='■ Detener';ptm=seqRun({len:s.length*2,m:2,ev,bpm:bpmC,loop:()=>LOOP,end:()=>{ptm=null;b.textContent='▶ Tocar progresión';$('pnow').textContent='—'}})};
PLAN[1][1]='Escala de {m} (Aprender › Escalas) subiendo y bajando, lenta; luego su 2.ª octava.';
PLAN[2][1]='Escalas de {o} (afuera) y {i} (adentro). Acordes de {m}, {o}7 y {i} (Aprender › Acordes).';
PLAN[3][1]='Melodías simples: Estrellita e Himno a la alegría. Progresión {m} → {o}7 → {m}.';
const _setTuning=setTuning;setTuning=id=>{_setTuning(id);renderScales();renderChords()};
setTuning(TU.id);
/* Actualización automática: al activarse una versión nueva, recarga una vez */
if('serviceWorker' in navigator&&navigator.serviceWorker.controller){let rl=0;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!rl){rl=1;location.reload()}});document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')navigator.serviceWorker.getRegistration().then(g=>g&&g.update()).catch(()=>{})})}
