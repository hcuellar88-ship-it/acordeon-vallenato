const NM={mix:['Do','Do#','Re','Mib','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si'],sh:['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','La#','Si'],fl:['Do','Reb','Re','Mib','Mi','Fa','Solb','Sol','Lab','La','Sib','Si']};
const TUN=[{id:'GCF',n:'Sol · GCF (Sol‑Do‑Fa)',t:0,s:'mix'},{id:'ADG',n:'La · ADG (La‑Re‑Sol)',t:2,s:'sh'},{id:'BbEbAb',n:'5 letras · Sib‑Mib‑Lab',t:3,s:'fl'},{id:'FBbEb',n:'Fa · Fa‑Sib‑Mib',t:-2,s:'fl'},{id:'EAD',n:'Mi · EAD (Mi‑La‑Re)',t:-3,s:'sh'},{id:'BEA',n:'Si · BEA (Si‑Mi‑La)',t:4,s:'sh'}];
const sg=k=>{try{return localStorage.getItem(k)}catch(e){return null}},ss=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let TU=TUN.find(x=>x.id===sg('afin'))||TUN[0];
const nm=m=>NM[TU.s][((m%12)+12)%12];
const S={1:0,2:2,3:4,4:5,5:7,6:9,7:11};
const ROWS=[{id:'o',pos:'Afuera',base:67,n:10,col:'--row-o'},{id:'m',pos:'Medio',base:72,n:11,col:'--row-m'},{id:'i',pos:'Adentro',base:65,n:10,col:'--row-i'}];
const R=Object.fromEntries(ROWS.map(r=>[r.id,r]));
/* Cerrando, cada hilera repite 5‑1‑3 cada 3 botones; abriendo, 7‑2‑4‑6 cada 4 botones */
function build(){ROWS.forEach(r=>{r.root=r.base+TU.t;let pp=-1e9,pl=-1e9;r.b=[];for(let i=0;i<r.n;i++){let c=r.root+S[[5,1,3][i%3]]-12;while(c<=pp)c+=12;pp=c;let a=r.root+S[[7,2,4,6][i%4]]-12;while(a<=pl)a+=12;pl=a;r.b.push({c,a})}})}
build();
const key=(id,d=1)=>nm(R[id].root+S[d]);
const fill=s=>s.replace(/\{([omi])(\d?)\}/g,(_,r,d)=>key(r,+(d||1))).replace(/\{T\}/g,TU.n);
const rname=id=>`${R[id].pos} · ${key(id)}`;
let dir='c',ac=null;
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const ctx=()=>{try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
['touchend','click'].forEach(t=>document.addEventListener(t,()=>ctx(),{once:true,capture:true}));
function tone(m,d=.35,v=.12,lp=2600){const a=ctx();if(!a)return;document.body.classList.add('snd');try{const t=a.currentTime,g=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+Math.max(.03,d-.06));g.gain.linearRampToValueAtTime(0,t+d);f.connect(g);g.connect(a.destination);[0,7].forEach(dt=>{const o=a.createOscillator();o.type='sawtooth';o.frequency.value=440*2**((m-69)/12);o.detune.value=dt;o.connect(f);o.start(t);o.stop(t+d+.02)})}catch(e){}}
/* Metrónomo: el tiempo 1 suena más agudo */
function click(acc){const a=ctx();if(!a)return;try{const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=acc?1760:1180;g.gain.setValueAtTime(acc?.16:.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.05);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.06)}catch(e){}}
const $=id=>document.getElementById(id);
const svg=$('kbsvg'),fu=$('fu'),fut=$('fut'),dl=$('dir'),now=$('now'),board=$('board');
let vert=null;
/* Teclado: vertical compacto (como se ve el instrumento, botón 1 arriba) en pantallas angostas; horizontal en anchas */
function draw(){vert=svg.parentElement.clientWidth<560;let h='';
if(vert){const G=50,r=22,W=60,Y=58;svg.setAttribute('viewBox',`0 0 186 ${Y+10*G+26}`);['i','m','o'].forEach((id,ci)=>{const row=R[id],x=30+ci*W;h+=`<text x="${x}" y="16" text-anchor="middle" font-size="16" font-weight="800" fill="var(${row.col}-t)">${key(id)}</text><text x="${x}" y="30" text-anchor="middle" font-size="11" fill="var(--muted)">${row.pos.toLowerCase()}</text>`;row.b.forEach((b,i)=>{h+=btn(id,i,x,Y+i*G+(id==='m'?0:G/2),r)})})}
else{const G=58,r=24;svg.setAttribute('viewBox',`0 0 ${110+11*G} 232`);['o','m','i'].forEach((id,ri)=>{const row=R[id],y=40+ri*68;h+=`<text x="6" y="${y}" font-size="16" font-weight="800" fill="var(${row.col}-t)">${key(id)}</text><text x="6" y="${y+16}" font-size="12" fill="var(--muted)">${row.pos.toLowerCase()}</text>`;row.b.forEach((b,i)=>{h+=btn(id,i,90+i*G+(id==='m'?0:G/2),y,r)})});h+=`<text x="90" y="226" font-size="13" fill="var(--muted)">← barbilla (botón 1) · · · rodilla →   fuelle abajo</text>`}
svg.innerHTML=h;
svg.querySelectorAll('.btn').forEach(g=>{g.addEventListener('pointerdown',e=>{e.preventDefault();press(g.dataset.r,+g.dataset.i,dir,.45)});g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();press(g.dataset.r,+g.dataset.i,dir,.45)}})})}
const lab=(id,i)=>{const b=R[id].b[i];return `${rname(id)}, botón ${i+1}: ${nm(dir==='c'?b.c:b.a)}`};
function btn(id,i,x,y,r){const b=R[id].b[i];return `<g class="btn" data-r="${id}" data-i="${i}" id="k${id}${i}" role="button" tabindex="0" aria-label="${lab(id,i)}" style="--rc:var(${R[id].col});--ro:var(--on-${id})"><circle cx="${x}" cy="${y}" r="${r+3}" fill="transparent"/><circle class="face" cx="${x}" cy="${y}" r="${r}" fill="var(--pearl)" stroke="var(${R[id].col})" stroke-width="4"/><text class="nt" x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" pointer-events="none">${nm(dir==='c'?b.c:b.a)}</text><text x="${x+r-2}" y="${y-r+6}" font-size="12" fill="var(--muted)" pointer-events="none">${i+1}</text></g>`}
function setDir(d){if(d===dir)return;dir=d;document.querySelectorAll('[data-dir]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.dir===d));fu.dataset.d=d;fut.innerHTML=d==='c'?'▸◂ Cerrando<small>empuja</small>':'◂ ▸ Abriendo<small>hala</small>';
svg.querySelectorAll('.btn').forEach(g=>{const id=g.dataset.r,i=+g.dataset.i,b=R[id].b[i];g.querySelector('.nt').textContent=nm(d==='c'?b.c:b.a);g.setAttribute('aria-label',lab(id,i))})}
function press(id,i,d,dur){fu.style.transitionDuration=Math.min(dur,.6)+'s';setDir(d);const m=d==='c'?R[id].b[i].c:R[id].b[i].a;tone(m,dur);now.textContent=nm(m);dl.textContent=`${R[id].pos}, botón ${i+1}`;const g=$('k'+id+i);if(g){g.classList.add('on');setTimeout(()=>g.classList.remove('on'),Math.max(120,dur*800))}}
document.querySelectorAll('[data-dir]').forEach(b=>b.onclick=()=>setDir(b.dataset.dir));
new ResizeObserver(()=>{const v=svg.parentElement.clientWidth<560;if(v!==vert)draw()}).observe(svg.parentElement);
/* Notación: fila + botón + fuelle (m2c = medio, botón 2, cerrando); ":n" = pulsos; "x:n" = silencio */
const PQ=s=>s.trim().split(/\s+/).map(t=>{const[a,l]=t.split(':');return a==='x'?[null,0,'c',+l]:[a[0],+a.slice(1,-1)-1,a.slice(-1),+(l||1)]});
/* Campos de un ejercicio: id, n nombre, s secuencia, t consejos; m pulsos por compás (4); lh admite bajos;
   k hilera del tono (m); h armonía "pulso:acorde …" (si falta: cerrando I, abriendo V7, la 6.ª abriendo IV); bd bajos por pulso (1) */
const EX=[
{id:'metro',n:'Solo metrónomo',s:PQ('x:4'),mc:1,t:['Suena solo el metrónomo, en bucle: úsalo para el fuelle o para tocar en tu acordeón.','El tiempo 1 suena más agudo. Ajusta el tempo y pulsa ■ para parar.']},
{id:'esc',n:'Escala de {m} (medio)',lh:1,s:PQ('m2c m2a m3c m3a m4c m4a m5a m5c m5a m4a m4c m3a m3c m2a m2c:2'),t:['Dedos: índice 2, medio 3, anular 4, meñique 5; el pulgar descansa detrás del teclado.','{m} cerrando, {m2} abriendo, {m3} cerrando, {m4} abriendo…','Ojo: {m7} y {m} salen del botón 5 (abriendo y luego cerrando).']},
{id:'esco',n:'Escala de {o} (afuera)',s:PQ('o2c o2a o3c o3a o4c o4a o5a o5c o5a o4a o4c o3a o3c o2a o2c:2'),t:['Dedos: índice 2, medio 3, anular 4, meñique 5.','Mismo movimiento que en la fila del medio, ahora afuera.','{o7} sale abriendo en el botón 5.']},
{id:'esci',n:'Escala de {i} (adentro)',s:PQ('i2c i2a i3c i3a i4c i4a i5a i5c i5a i4a i4c i3a i3c i2a i2c:2'),t:['Dedos: índice 2, medio 3, anular 4, meñique 5.','Fila junto al fuelle.','{i4} sale abriendo en el botón 3.']},
{id:'arp',n:'Arpegio de {m} (cerrando)',lh:1,s:PQ('m2c m3c m4c m5c m4c m3c m2c:2'),t:['Dedos: índice 2, medio 3, anular 4, meñique 5.','Cerrando, los botones dan {m}‑{m3}‑{m5}: el acorde mayor.']},
{id:'estr',n:'Estrellita',lh:1,h:'0:C 4:F 6:C 8:F 10:C 12:G 14:C',s:PQ('m2c m2c m4c m4c m4a m4a m4c:2 m3a m3a m3c m3c m2a m2a m2c:2'),t:['Dedos: índice 2, medio 3, anular 4; la mano no se mueve. Dominio público.','Con bajos: bajo de {m} cerrando y de {o} abriendo; en "{m6} {m6}" y "{m4} {m4}" (abriendo) va {m2} menor, porque abriendo no hay acorde de {i}.']},
{id:'himno',n:'Himno a la alegría',lh:1,s:PQ('m3c m3c m3a m4c m4c m3a m3c m2a m2c m2c m2a m3c m3c:1.5 m2a:0.5 m2a:2'),t:['Dedos: índice 2, medio 3, anular 4. Dominio público.','Fíjate cuándo cambia el fuelle: es la clave del diatónico.','Final: {m3} de pulso y medio, {m2} de medio pulso y {m2} largo.']}];
const exi=id=>EX.findIndex(e=>e.id===id);
const sel=$('ex'),tip=$('tip');
/* Mano izquierda en Pitos: no, tiempo 1 (solo bajo) o bajo‑acorde */
let MET=sg('met')!=='0',LOOP=sg('loop')==='1',LH=sg('lh')||'no';
const LHN={no:'no',b1:'tiempo 1',ba:'bajo‑acorde'},lhOk=()=>!!(EX[sel.value]||{}).lh,lhOn=()=>lhOk()&&LH!=='no';
function updLH(){const b=$('lhm');if(!b)return;b.disabled=!lhOk();b.textContent='Mano izq.: '+(lhOk()?LHN[LH]:'—');b.setAttribute('aria-pressed',lhOn());$('lh').hidden=!lhOn()}
function setLH(v){LH=LHN[v]?v:'no';ss('lh',LH);updLH();showTip()}
const renderEx=()=>{const v=sel.value||exi('esc');sel.innerHTML=EX.map((e,i)=>`<option value="${i}">${fill(e.n)}</option>`).join('');sel.value=v;showTip()};
const showTip=()=>{const e=EX[sel.value];if(!e)return;const t=e.t.map(fill);if(lhOn())t.push('Mano izquierda: dedo medio en el bajo, índice en el acorde. '+(LH==='b1'?'Solo el bajo, en el tiempo 1 de cada compás.':'Bajo en el tiempo fuerte, acorde en el débil.'));tip.innerHTML=t.map(x=>`<li>${x}</li>`).join('');$('tipall').innerHTML=tip.innerHTML;updLH();chkTip()};
const chkTip=()=>{const m=$('tipmore');if(m)m.hidden=!tip.clientHeight||tip.scrollHeight<=tip.clientHeight+2};
new ResizeObserver(chkTip).observe(tip);
$('tipmore').onclick=()=>{const d=$('tipdlg');$('tipdt').textContent=sel.selectedOptions[0]?.text||'Consejos';d.showModal?d.showModal():d.setAttribute('open','')};
$('lhm').onclick=()=>setLH(LH==='no'?'b1':LH==='b1'?'ba':'no');
/* Interruptores de metrónomo y bucle (una copia en cada panel) */
function syncTg(){document.querySelectorAll('[data-tg]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tg==='met'?MET:LOOP))}
document.querySelectorAll('[data-tg]').forEach(b=>b.onclick=()=>{if(b.dataset.tg==='met'){MET=!MET;ss('met',MET?1:0)}else{LOOP=!LOOP;ss('loop',LOOP?1:0)}syncTg()});syncTg();
/* Tempo: un deslizador por panel */
const tempo=(id,lb)=>{const s=$(id);s.oninput=()=>$(lb).textContent=s.value;s.oninput();return()=>+s.value};
function setBpm(id,v){const s=$(id);if(s&&v){s.value=v;s.oninput()}}
const bpmP=tempo('spd','bpm'),bpmB=tempo('spdb','bpmb');
/* Secuenciador: eventos [pulso, función]; conteo previo de 1 compás si el metrónomo está activo; bucle opcional */
let SQ=null;
function seqStop(){const q=SQ;if(!q)return;SQ=null;clearTimeout(q.h);if(q.end)q.end()}
function seqRun(o){seqStop();ctx();const me={end:o.end};SQ=me;let first=1,L,k,tb,tm=performance.now();
const mk=()=>{L=[];const ci=first&&MET?o.m:0;if(MET||o.click)for(let b=-ci;b<o.len;b++)L.push([b,()=>click(((b%o.m)+o.m)%o.m===0)]);L.push(...o.ev);L.sort((a,b)=>a[0]-b[0]);k=0;tb=-ci;first=0};mk();
const run=()=>{if(SQ!==me)return;while(k<L.length&&L[k][0]<=tb+1e-6)L[k++][1]();
if(k>=L.length&&tb>=o.len-1e-6){if(o.loop()){mk();return run()}SQ=null;if(o.end)o.end();return}
const nt=k<L.length?L[k][0]:o.len;tm+=(nt-tb)*6e4/o.bpm();tb=nt;me.h=setTimeout(run,Math.max(0,tm-performance.now()))};
run();return me}
/* Bajos: pares [cerrando, abriendo, tipo, menor cerrando, menor abriendo]; los pares van acorde (índice par) + bajo (impar) */
const BASS=[[43,38,'acorde'],[43,38,'bajo'],[36,43,'acorde'],[36,43,'bajo'],[41,36,'acorde'],[41,36,'bajo'],[40,45,'acorde',0,1],[40,45,'bajo'],[45,38,'acorde',0,1],[45,38,'bajo'],[46,46,'acorde'],[46,46,'bajo']];
/* Qué par da cada acorde (en GCF) cerrando / abriendo; si no existe en esa dirección, el sustituto más cercano */
const HB={C:[1,2],G:[0,1],F:[2,4],Dm:[2,4],D:[0,0],Am:[1,3],Bb:[5,5],E:[3,3],A:[4,4]},KEYS={m:['C','G','F'],o:['G','D','C'],i:['F','C','Bb']};
function pairAt(e,b,x){const d=x[2];let c;if(e.h)e.h.split(' ').forEach(z=>{const[q,n]=z.split(':');if(+q<=b+1e-6)c=n});
else{const k=e.k||'m',K=KEYS[k],[r,i]=Array.isArray(x[0])?x[0][0]:x,g=(((d==='c'?R[r].b[i].c:R[r].b[i].a)-R[k].root)%12+12)%12;c=d==='c'?K[0]:g===9?K[2]:K[1]}
return HB[c][d==='c'?0:1]}
const bq=$('bass');
const bn=(b,d)=>nm((d==='c'?b[0]:b[1])+TU.t)+(b[2]==='acorde'&&(d==='c'?b[3]:b[4])?' m':'');
const renderBass=()=>{bq.innerHTML=BASS.map((b,i)=>`<button class="bb" id="bb${i}" aria-label="${b[2]}: ${bn(b,'c')} cerrando, ${bn(b,'a')} abriendo">${bn(b,'c')}<small>${bn(b,'a')} abriendo</small><small>${b[2]}</small></button>`).join('');bq.querySelectorAll('.bb').forEach((e,i)=>e.onclick=()=>pb2(i,dir))};
const pb2=(i,d,dur=.3)=>{const b=BASS[i],r=(d==='c'?b[0]:b[1])+TU.t,mi=d==='c'?b[3]:b[4],ch=b[2]==='acorde';(ch?[0,mi?3:4,7].map(x=>r+12+x):[r]).forEach(m=>tone(m,dur,ch?.06:.2,ch?1800:900));const e=$('bb'+i);e.classList.add('on');setTimeout(()=>e.classList.remove('on'),dur*700)};
/* Panel de mano izquierda en Pitos */
function lhPlay(p,isB,d,dur){pb2(2*p+(isB?1:0),d,dur);const b=$('lhb'),a=$('lha');b.innerHTML=`Bajo <b>${bn(BASS[2*p+1],d)}</b>`;a.innerHTML=`Acorde <b>${bn(BASS[2*p],d)}</b>`;const e=isB?b:a;(isB?a:b).classList.remove('on');e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),dur*900)}
let timer=null;const pb=$('play');
const stop=()=>{if(timer)seqStop()};
function start(){const e=EX[sel.value],s=e.s,m=e.m||4,bd=e.bd||1,mode=lhOn()?LH:'no',used=new Set();
s.forEach(x=>{if(x[0]!==null)(Array.isArray(x[0])?x[0]:[[x[0],x[1]]]).forEach(([r,i])=>used.add(r+i))});
svg.querySelectorAll('.btn').forEach(g=>g.classList.toggle('dim',!used.has(g.dataset.r+g.dataset.i)));board.classList.add('playing');pb.textContent='■ Detener';
const ev=[],N=[];let t=0;s.forEach(x=>{const[r,i,d,l]=x,t0=t;N.push([t0,t0+l,x]);if(r!==null)ev.push([t0,()=>press(r,i,d,l*54/bpmP())]);t+=l});
const len=Math.max(m,Math.ceil(t/m-1e-6)*m),sb=m*bd;
if(mode!=='no')for(let j=0;j<len*bd;j++){const b=j/bd,jj=j%sb,isB=jj===0||(sb%2===0&&jj%2===0);if(mode==='b1'&&jj)continue;const q=N.find(z=>z[0]<=b+1e-6&&b<z[1]-1e-6);if(!q||q[2][0]===null)continue;const x=q[2],p=pairAt(e,b,x);ev.push([b,()=>lhPlay(p,isB,x[2],Math.min(.45,48/bpmP()/bd))])}
timer=seqRun({len,m,ev,bpm:bpmP,click:e.mc,loop:()=>LOOP||!!e.mc,end:()=>{timer=null;pb.textContent='▶ Reproducir';board.classList.remove('playing');svg.querySelectorAll('.dim').forEach(g=>g.classList.remove('dim'));['lhb','lha'].forEach(i=>$(i).classList.remove('on'))}})}
pb.onclick=()=>timer?stop():start();
sel.onchange=()=>{stop();showTip()};
$('go').onclick=()=>practice({ex:'esc'},{view:'mas',label:'Más',el:'go'});
/* Bajeo: 2 compases cerrando y 2 abriendo con el mismo botón; se repite hasta que lo detengas. b = pulsos por compás */
const AIRES={paseo:{p:'BABA',b:2,v:70},merengue:{p:'BAABAA',b:2,v:70},puya:{p:'BAABAA',b:2,v:110},son:{p:'B-BA',b:2,v:60}};
const beats=$('beats'),rd=$('rdir'),ab=$('aire');
const drawBeats=()=>{beats.innerHTML=[...AIRES[ab.value].p].map(c=>`<div class="beat">${c==='B'?'Bajo':c==='A'?'Acorde':'·'}</div>`).join('')};
ab.onchange=()=>{if(rt)seqStop();drawBeats();setBpm('spdb',AIRES[ab.value].v)};drawBeats();
let rt=null;const rb=$('rplay');
rb.onclick=()=>{if(rt){seqStop();return}const A=AIRES[ab.value],L=A.p.length,ev=[];
for(let bar=0;bar<4;bar++){const d=bar<2?'c':'a';for(let k=0;k<L;k++){const c=A.p[k];ev.push([bar*A.b+k*A.b/L,()=>{[...beats.children].forEach((e,j)=>e.classList.toggle('on',j===k));setDir(d);rd.textContent=(d==='c'?'Cerrando · '+key('m'):'Abriendo · '+key('o'))+' · compás '+(bar+1);if(c==='B')pb2(3,d,.28);else if(c==='A')pb2(2,d,.22)}])}}
rb.textContent='■ Detener';rt=seqRun({len:4*A.b,m:A.b,ev,bpm:bpmB,loop:()=>true,end:()=>{rt=null;rb.textContent='▶ Bajear';rd.textContent='—';[...beats.children].forEach(e=>e.classList.remove('on'))}})};
function setTuning(id){TU=TUN.find(x=>x.id===id)||TUN[0];ss('afin',TU.id);stop();build();draw();renderBass();renderEx();
document.querySelectorAll('select.afin').forEach(s=>s.value=TU.id);document.querySelectorAll('[data-k]').forEach(e=>e.innerHTML=fill(e.dataset.k));if(window.renderContent)renderContent()}
document.querySelectorAll('select.afin').forEach(s=>{s.innerHTML=TUN.map(t=>`<option value="${t.id}">${t.n}</option>`).join('');s.onchange=()=>setTuning(s.value)});
