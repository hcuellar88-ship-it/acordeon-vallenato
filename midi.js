/* Acordeón MIDI: la app escucha el Rehber (USB o Bluetooth) con Web MIDI, ilumina el botón tocado y evalúa los ejercicios.
   En iPhone, Safari no tiene Web MIDI: se abre la app dentro de "Web MIDI Browser". Módulo autocontenido: crea su interfaz y estilos. */
const hasMidi=!!navigator.requestMIDIAccess;
const MI={acc:null,on:0,nm:'',err:0,cs:0,snd:sg('midisnd')!=='0',vo:{},held:{},bq:[],bt:0,cal:null};
try{MI.cal=JSON.parse(sg('midical')||'null')}catch(e){}
let LS=null,MS={};try{MS=JSON.parse(sg('midist')||'{}')}catch(e){}
(()=>{const s=document.createElement('style');s.textContent=`
.btn.want .face{fill:var(--warn-soft);stroke:var(--warn);stroke-width:6;animation:wantp 1s ease-in-out infinite}
@keyframes wantp{50%{stroke-width:3}}
.btn.on .face{fill:var(--rc)}.btn.bad .face{fill:#C62828}.btn.bad .nt{fill:#fff}
#lsnb{background:var(--accent);border-color:var(--accent);color:var(--on-accent)}#lsnb[hidden]{display:none}
#midib[aria-pressed=true]{background:var(--success);border-color:var(--success);color:#fff}
@media(max-width:559px){.dock.midi{flex-wrap:wrap}.dock.midi select{flex:1 1 100%}.dock.midi .cta{flex:1 1 0;min-width:0}}
.mrow{display:flex;gap:10px;align-items:flex-start;margin:12px 0}.mrow input{width:22px;height:22px;flex:none;margin:2px 0 0}
.dlg{max-height:90dvh;overflow:auto}.dlg h3{margin:16px 0 4px}.dlg .cta{margin-top:6px}`;document.head.appendChild(s);
document.querySelector('#p-pitos .tgs').insertAdjacentHTML('beforeend','<button class="tg" id="midib" aria-pressed="false">🎹 Acordeón</button>');
$('play').insertAdjacentHTML('afterend','<button id="lsnb" class="cta" hidden aria-pressed="false">🎹 Tocar</button>');
document.querySelector('#v-mas .stack .card').insertAdjacentHTML('afterend',`<div class="card"><h2>Conecta tu acordeón MIDI</h2><p class="small">Con el Rehber conectado, la app ilumina el botón que tocas. En Practicar, <b>🎹 Tocar</b> te evalúa: notas correctas, errores y si vas a tiempo.</p><button class="cta alt" id="midib2">🎹 Configurar acordeón</button></div>`);
document.body.insertAdjacentHTML('beforeend',`<dialog id="mididlg" class="dlg" aria-labelledby="mdt"><h2 id="mdt">Tu acordeón MIDI</h2>
<p id="mst" aria-live="polite">—</p>
<div id="mneed" hidden><p class="small">Safari no recibe MIDI. En el iPhone:</p><ol class="rules small"><li>Instala la app gratuita <b>Web MIDI Browser</b> (App Store).</li><li>Ábrela y entra a <b>hcuellar88-ship-it.github.io/acordeon-vallenato</b></li><li>Conecta el Rehber por USB y pulsa <b>Conectar</b>.</li></ol><p class="small mut">En un computador funciona con Chrome o Edge. Tu avance del plan se guarda por separado en cada navegador.</p></div>
<button class="cta" id="mconn">Conectar</button>
<h3>Calibrar</h3><p class="small" id="mcal">—</p><button class="cta alt" id="mcalb">Calibrar</button>
<h3>Cómo te evalúa</h3><p class="small">En Practicar elige un ejercicio y pulsa <b>🎹 Tocar</b>. El botón que te toca parpadea. Con el metrónomo encendido te evalúa a tempo (después del conteo); apagado, espera cada nota a tu ritmo. Con 90 % o más a tempo, el ejercicio del plan se marca como hecho.</p>
<label class="mrow small"><input type="checkbox" id="msnd"><span>La app suena cuando tocas. Desactívalo si oyes el sonido doble porque Decent Sampler también está sonando.</span></label>
<p class="small mut">Última nota recibida: <b id="mlast">—</b></p>
<form method="dialog"><button class="cta alt">Cerrar</button></form></dialog>`)})();
/* Sonido sostenido mientras el botón está pulsado */
function vOn(k,m,bass){const a=ctx();if(!a||MI.vo[k])return;try{const t=a.currentTime,g=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=bass?900:2600;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(bass?.18:.11,t+.02);f.connect(g);g.connect(a.destination);
MI.vo[k]={g,os:[0,7].map(dt=>{const o=a.createOscillator();o.type='sawtooth';o.frequency.value=440*2**((m-69)/12);o.detune.value=dt;o.connect(f);o.start(t);return o})}}catch(e){}}
function vOff(k){const v=MI.vo[k];if(!v)return;delete MI.vo[k];try{const t=ac.currentTime;v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(v.g.gain.value,t);v.g.gain.linearRampToValueAtTime(0,t+.06);v.os.forEach(o=>o.stop(t+.08))}catch(e){}}
/* Nota → botones posibles (fila, botón, fuelle) */
function where(m){const c=[];['m','o','i'].forEach(r=>R[r].b.forEach((b,i)=>{if(b.c===m)c.push([r,i,'c']);if(b.a===m)c.push([r,i,'a'])}));return c}
const trebMin=()=>Math.min(...ROWS.map(r=>Math.min(r.b[0].c,r.b[0].a))),off=()=>MI.cal?MI.cal.o:0;
function isBass(ch,n){const c=MI.cal;if(c&&c.bc!=null&&c.bc!==c.tc)return ch===c.bc;return n+off()<trebMin()-1}
function onMsg(e){const[s,n,v]=e.data,ty=s&0xf0,ch=s&15;if(ty!==0x90&&ty!==0x80)return;const on=ty===0x90&&v>0,k=ch+':'+n,T=e.timeStamp||performance.now();
if(MI.cs){if(on)calNote(ch,n);return}
const bass=isBass(ch,n),m=n+(bass&&MI.cal&&MI.cal.bo!=null?MI.cal.bo:off());
if(!on){vOff(k);const g=MI.held[k];if(g){g.classList.remove('on');delete MI.held[k]}return}
if(MI.snd)vOn(k,m,bass);$('mlast').textContent=nm(m)+(bass?' (bajos)':'');
if(bass){if(!LS){MI.bq.push(m);clearTimeout(MI.bt);MI.bt=setTimeout(()=>{const q=MI.bq;MI.bq=[];dl.textContent=q.length>1?'Mano izq.: acorde ('+[...new Set(q.map(nm))].join('‑')+')':'Mano izq.: bajo '+nm(q[0])},40)}return}
const cs=where(m),w=LS&&LS.st[LS.k],p=(w&&cs.find(x=>x[2]===w.d&&w.ps.some(y=>y[0]===x[0]&&y[1]===x[1])))||cs[0];
if(p){setDir(p[2]);const g=$('k'+p[0]+p[1]);if(g){g.classList.add('on');MI.held[k]=g}dl.textContent=`${R[p[0]].pos}, botón ${p[1]+1}, ${p[2]==='c'?'cerrando':'abriendo'}`}
else dl.textContent='Esa nota no está en el teclado: calibra en 🎹 Acordeón';now.textContent=nm(m);if(LS)lsNote(m,p,T)}
/* Calibración: botón 2 del medio cerrando (pitos) y bajo de la tónica cerrando (bajos) */
function calText(){const c=MI.cal,e=$('mcal');if(!e)return;if(!c){e.textContent='Sin calibrar: la app supone que tu Rehber envía cada nota en su altura real. Calibra si el botón que se ilumina no es el que tocaste.';return}
const r=((c.o%12)+12)%12;e.textContent=(r?'⚠ Tu Rehber y la app están en afinaciones distintas: pon las dos iguales y vuelve a calibrar. ':'Calibrado'+(c.o?` (corrección de ${c.o/12>0?'+':''}${c.o/12} octava)`:'')+'. ')+(c.bc==null?'Bajos sin calibrar.':c.bc!==c.tc?'Pitos y bajos llegan por canales distintos.':'Pitos y bajos llegan por el mismo canal.')}
function calStart(){if(!MI.on){$('mcal').textContent='Primero conecta el acordeón.';return}MI.cs=1;$('mcal').innerHTML=fill('Toca el <b>botón 2 del medio, cerrando</b> ({m}).')}
function calNote(ch,n){if(MI.cs===1){MI.cal={o:R.m.b[1].c-n,tc:ch};MI.cs=2;$('mcal').innerHTML=fill('Ahora toca el <b>bajo de {m}</b>, cerrando. <button class="lnk" id="mcsk">Omitir</button>');$('mcsk').onclick=calEnd}
else{MI.cal.bc=ch;MI.cal.bo=BASS[3][0]+TU.t-n;calEnd()}}
function calEnd(){MI.cs=0;ss('midical',JSON.stringify(MI.cal));calText()}
/* Conexión */
function updM(){const b=$('midib');b.textContent=MI.on?'🎹 Conectado':'🎹 Acordeón';b.setAttribute('aria-pressed',!!MI.on);$('lsnb').hidden=!MI.on;$('play').parentElement.classList.toggle('midi',!!MI.on);
$('mneed').hidden=hasMidi;$('mconn').hidden=!hasMidi;$('mconn').textContent=MI.acc?'Buscar de nuevo':'Conectar';
$('mst').textContent=!hasMidi?'Este navegador no recibe MIDI.':MI.err?'No se dio permiso para usar MIDI.':!MI.acc?'Sin conectar.':MI.on?'Conectado: '+MI.nm:'MIDI activo, pero no aparece ningún instrumento. Revisa el cable, el adaptador y que el Rehber esté encendido.'}
function midiConn(){if(!hasMidi)return updM();navigator.requestMIDIAccess().then(a=>{MI.acc=a;MI.err=0;const bind=()=>{const n=[];a.inputs.forEach(i=>{i.onmidimessage=onMsg;n.push(i.name)});MI.on=n.length;MI.nm=n.join(', ');updM()};a.onstatechange=bind;bind();ss('midion',1)}).catch(()=>{MI.err=1;updM()})}
/* Modo escucha: con metrónomo, a tempo; sin metrónomo, espera cada nota */
function want(j){svg.querySelectorAll('.want').forEach(g=>g.classList.remove('want'));const L=LS;if(!L)return;L.k=j;const s=L.st[j];if(!s)return;
s.ps.forEach(([r,i])=>{const g=$('k'+r+i);if(g)g.classList.add('want')});setDir(s.d);now.textContent=s.ns.map(nm).join(' + ');dl.textContent=`Te toca: ${s.ps.map(([r,i])=>R[r].pos.toLowerCase()+' '+(i+1)).join(' + ')}, ${s.d==='c'?'cerrando':'abriendo'}`}
function bad(m){const p=where(m)[0];if(!p)return;const g=$('k'+p[0]+p[1]);if(!g)return;g.classList.add('bad');setTimeout(()=>g.classList.remove('bad'),350)}
function lsStart(){const e=EX[sel.value];if(!e||e.mc){dl.textContent='Elige un ejercicio con notas.';return}stopAll();ctx();
const st=[];let t=0;e.s.forEach(x=>{if(x[0]!==null){const ps=Array.isArray(x[0])?x[0]:[[x[0],x[1]]];st.push({b:t,d:x[2],ps,ns:ps.map(([r,i])=>R[r].b[i][x[2]]),got:[],ok:0})}t+=x[3]});
const m=e.m||4,len=Math.max(m,Math.ceil(t/m-1e-6)*m),L={e,st,k:0,err:0,dl:[],wait:!MET,bpm:bpmP()};LS=L;
const b=$('lsnb');b.textContent='■ Parar';b.setAttribute('aria-pressed','true');board.classList.add('playing');
svg.querySelectorAll('.btn').forEach(g=>g.classList.toggle('dim',!st.some(s=>s.ps.some(([r,i])=>g.dataset.r===r&&+g.dataset.i===i))));
if(L.wait){want(0);return}
const B=6e4/L.bpm;L.W=Math.min(.45*B,350);L.t0=performance.now()+m*B;st.forEach(s=>s.P=L.t0+s.b*B);dl.textContent='Escucha el conteo y empieza en el tiempo 1';
L.q=seqRun({len,m,ev:st.map((s,j)=>[s.b,()=>{if(LS===L)want(j)}]),bpm:()=>L.bpm,loop:()=>false,end:()=>{if(L.ab)return;setTimeout(()=>{if(LS===L)lsEnd()},L.W)}})}
function lsNote(m,p,T){const L=LS;if(L.wait){const s=L.st[L.k];if(!s)return;if(s.ns.includes(m)){if(!s.got.includes(m))s.got.push(m);if(s.got.length>=s.ns.length){s.ok=1;L.k+1>=L.st.length?lsEnd():want(L.k+1)}}else{L.err++;s.got=[];bad(m)}return}
let best=null;L.st.forEach(s=>{if(s.ok||!s.ns.includes(m))return;const d=T-s.P;if(Math.abs(d)<=L.W&&(!best||Math.abs(d)<Math.abs(best.d)))best={s,d}});
if(best){const s=best.s;if(!s.got.length)s.dt=best.d;if(!s.got.includes(m))s.got.push(m);if(s.got.length>=s.ns.length){s.ok=1;L.dl.push(s.dt)}}else{L.err++;bad(m)}}
function lsEnd(ab){const L=LS;if(!L)return;LS=null;L.ab=1;if(L.q&&SQ===L.q)seqStop();
svg.querySelectorAll('.want,.dim').forEach(g=>g.classList.remove('want','dim'));board.classList.remove('playing');const b=$('lsnb');b.textContent='🎹 Tocar';b.setAttribute('aria-pressed','false');if(ab)return;
const n=L.st.length,ok=L.st.filter(s=>s.ok).length,pc=Math.round(ok*100/(n+L.err)),key=L.e.id+(L.wait?'':'@'+L.bpm);
let msg=`${ok} de ${n} notas`+(L.err?` · ${L.err} error${L.err>1?'es':''}`:'');
if(!L.wait&&L.dl.length){const a=Math.round(L.dl.reduce((x,y)=>x+y,0)/L.dl.length);msg+=a<-40?` · vas adelantado (${-a} ms)`:a>40?` · vas atrasado (${a} ms)`:' · a tiempo'}
const pr=MS[key]||0;if(pc>pr){MS[key]=pc;ss('midist',JSON.stringify(MS))}msg+=pr&&pc<=pr?` · tu mejor: ${pr} %`:pr?' · ¡nuevo récord!':'';
if(L.wait&&pc>=90)msg+=' · ahora pruébalo con metrónomo';
if(!L.wait&&pc>=90&&origin&&origin.id&&!DONE[origin.id]){markDone(origin.id,1);msg+=' · ejercicio marcado como hecho'}
now.textContent=pc+' %';dl.textContent=(pc>=90?'✓ ':'')+msg}
/* Conexiones con el resto de la app */
const openM=()=>{updM();calText();const d=$('mididlg');d.showModal?d.showModal():d.setAttribute('open','')};
$('midib').onclick=openM;$('midib2').onclick=openM;$('mconn').onclick=midiConn;$('mcalb').onclick=calStart;
$('mididlg').addEventListener('close',()=>{MI.cs=0;calText()});
$('msnd').checked=MI.snd;$('msnd').onchange=e=>{MI.snd=e.target.checked;ss('midisnd',MI.snd?1:0)};
$('lsnb').onclick=()=>LS?lsEnd(1):lsStart();
pb.addEventListener('click',()=>{if(LS)lsEnd(1)},true);sel.addEventListener('change',()=>lsEnd(1));
const _sa=stopAll;stopAll=function(){_sa();lsEnd(1)};
const _st5=setTuning;setTuning=id=>{lsEnd(1);_st5(id)};
updM();calText();if(hasMidi&&sg('midion')==='1')midiConn();
