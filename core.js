const NM={mix:['Do','Do#','Re','Mib','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si'],sh:['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','La#','Si'],fl:['Do','Reb','Re','Mib','Mi','Fa','Solb','Sol','Lab','La','Sib','Si']};
const TUN=[{id:'GCF',n:'Sol · GCF (Sol‑Do‑Fa)',t:0,s:'mix'},{id:'ADG',n:'La · ADG (La‑Re‑Sol)',t:2,s:'sh'},{id:'BbEbAb',n:'5 letras · Sib‑Mib‑Lab',t:3,s:'fl'},{id:'FBbEb',n:'Fa · Fa‑Sib‑Mib',t:-2,s:'fl'},{id:'EAD',n:'Mi · EAD (Mi‑La‑Re)',t:-3,s:'sh'},{id:'BEA',n:'Si · BEA (Si‑Mi‑La)',t:4,s:'sh'}];
let TU=TUN[0];try{const k=localStorage.getItem('afin');TU=TUN.find(x=>x.id===k)||TU}catch(e){}
const nm=m=>NM[TU.s][((m%12)+12)%12];
const S={1:0,2:2,3:4,4:5,5:7,6:9,7:11};
const ROWS=[{id:'o',pos:'Afuera',base:67,n:10,col:'--row-o'},{id:'m',pos:'Medio',base:72,n:11,col:'--row-m'},{id:'i',pos:'Adentro',base:65,n:10,col:'--row-i'}];
const R=Object.fromEntries(ROWS.map(r=>[r.id,r]));
function build(){ROWS.forEach(r=>{r.root=r.base+TU.t;let pp=-1e9,pl=-1e9;r.b=[];for(let i=0;i<r.n;i++){let c=r.root+S[[5,1,3][i%3]]-12;while(c<=pp)c+=12;pp=c;let a=r.root+S[[7,2,4,6][i%4]]-12;while(a<=pl)a+=12;pl=a;r.b.push({c,a})}})}
build();
const key=(id,d=1)=>nm(R[id].root+S[d]);
const fill=s=>s.replace(/\{([omi])(\d?)\}/g,(_,r,d)=>key(r,+(d||1))).replace(/\{T\}/g,TU.n);
const rname=id=>`${R[id].pos} · ${key(id)}`;
let dir='c',ac=null;
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
const ctx=()=>{try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}return ac};
['touchend','click'].forEach(t=>document.addEventListener(t,()=>ctx(),{once:true,capture:true}));
function tone(m,d=.35,v=.12,lp=2600){const a=ctx();if(!a)return;try{const t=a.currentTime,g=a.createGain(),f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.setValueAtTime(v,t+Math.max(.03,d-.06));g.gain.linearRampToValueAtTime(0,t+d);f.connect(g);g.connect(a.destination);[0,7].forEach(dt=>{const o=a.createOscillator();o.type='sawtooth';o.frequency.value=440*2**((m-69)/12);o.detune.value=dt;o.connect(f);o.start(t);o.stop(t+d+.02)})}catch(e){}}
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
const P=s=>s.split(' ').map(t=>{const L=t.endsWith('-');t=t.replace('-','');return[t[0],+t.slice(1,-1)-1,t.slice(-1),L?2:1]});
const EX=[
{n:'Escala de {m} (fila del medio)',s:P('m2c m2a m3c m3a m4c m4a m5a m5c- m5a m4a m4c m3a m3c m2a m2c-'),t:['Botones 2 a 5 de la fila del medio.','{m} cerrando, {m2} abriendo, {m3} cerrando, {m4} abriendo…','Ojo: {m7} y {m} salen del botón 5 (abriendo y luego cerrando).']},
{n:'Escala de {o} (fila de afuera)',s:P('o2c o2a o3c o3a o4c o4a o5a o5c- o5a o4a o4c o3a o3c o2a o2c-'),t:['Mismo movimiento que en la fila del medio, ahora afuera.','{o7} sale abriendo en el botón 5.']},
{n:'Escala de {i} (fila de adentro)',s:P('i2c i2a i3c i3a i4c i4a i5a i5c- i5a i4a i4c i3a i3c i2a i2c-'),t:['Fila junto al fuelle.','{i4} sale abriendo en el botón 3.']},
{n:'Arpegio de {m} (todo cerrando)',s:P('m2c m3c m4c m5c- m4c m3c m2c-'),t:['Cerrando, los botones dan {m}‑{m3}‑{m5}: el acorde mayor.','Úsalo para soltar los dedos.']},
{n:'Estrellita (dominio público)',s:P('m2c m2c m4c m4c m4a m4a m4c- m3a m3a m3c m3c m2a m2a m2c-'),t:['Solo botones 2, 3 y 4 de la fila del medio.','Primera melodía para coordinar fuelle y dedos.']},
{n:'Himno a la alegría (dominio público)',s:P('m3c m3c m3a m4c m4c m3a m3c m2a m2c m2c m2a m3c m3c- m2a m2a-'),t:['Fila del medio, botones 2 a 4.','Fíjate cuándo cambia el fuelle: es la clave del diatónico.']}];
const sel=$('ex'),tip=$('tip');
const renderEx=()=>{const v=sel.value||0;sel.innerHTML=EX.map((e,i)=>`<option value="${i}">${fill(e.n)}</option>`).join('');sel.value=v;showTip()};
const showTip=()=>tip.innerHTML=EX[sel.value].t.map(x=>`<li>${fill(x)}</li>`).join('');sel.onchange=showTip;
const spd=$('spd');spd.oninput=()=>$('bpm').textContent=spd.value;spd.setAttribute('aria-label','Velocidad en pulsos por minuto');
let timer=null;const pb=$('play');
const stop=()=>{clearTimeout(timer);timer=null;pb.textContent='▶ Reproducir';board.classList.remove('playing');svg.querySelectorAll('.dim').forEach(g=>g.classList.remove('dim'))};
const start=()=>{ctx();const s=EX[sel.value].s,used=new Set(s.map(x=>x[0]+x[1]));svg.querySelectorAll('.btn').forEach(g=>g.classList.toggle('dim',!used.has(g.dataset.r+g.dataset.i)));board.classList.add('playing');let k=0;pb.textContent='■ Detener';const step=()=>{if(k>=s.length){stop();return}const[r,i,d,l]=s[k++],beat=60/spd.value;press(r,i,d,beat*l*.9);timer=setTimeout(step,beat*l*1000)};timer=1;step()};
pb.onclick=()=>timer?stop():start();
$('go').onclick=()=>practice({ex:0},{view:'mas',label:'Más',el:'go'});
const BASS=[[43,38,'acorde'],[43,38,'bajo'],[36,43,'acorde'],[36,43,'bajo'],[41,36,'acorde'],[41,36,'bajo'],[40,45,'acorde',0,1],[40,45,'bajo'],[45,38,'acorde',0,1],[45,38,'bajo'],[46,46,'acorde'],[46,46,'bajo']];
const bq=$('bass');
const bn=(b,d)=>nm((d==='c'?b[0]:b[1])+TU.t)+(b[2]==='acorde'&&(d==='c'?b[3]:b[4])?' m':'');
const renderBass=()=>{bq.innerHTML=BASS.map((b,i)=>`<button class="bb" id="bb${i}" aria-label="${b[2]}: ${bn(b,'c')} cerrando, ${bn(b,'a')} abriendo">${bn(b,'c')}<small>${bn(b,'a')} abriendo</small><small>${b[2]}</small></button>`).join('');bq.querySelectorAll('.bb').forEach((e,i)=>e.onclick=()=>pb2(i,dir))};
const pb2=(i,d,dur=.3)=>{const b=BASS[i],r=(d==='c'?b[0]:b[1])+TU.t,mi=d==='c'?b[3]:b[4],ch=b[2]==='acorde';(ch?[0,mi?3:4,7].map(x=>r+12+x):[r]).forEach(m=>tone(m,dur,ch?.06:.2,ch?1800:900));const e=$('bb'+i);e.classList.add('on');setTimeout(()=>e.classList.remove('on'),dur*700)};
const AIRES={paseo:{p:'BABA',bpm:180},merengue:{p:'BAABAA',bpm:260},puya:{p:'BAABAA',bpm:380},son:{p:'B-BA',bpm:140}};
const beats=$('beats'),rd=$('rdir'),ab=$('aire');
const drawBeats=()=>{beats.innerHTML=[...AIRES[ab.value].p].map(c=>`<div class="beat">${c==='B'?'Bajo':c==='A'?'Acorde':'·'}</div>`).join('')};ab.onchange=drawBeats;drawBeats();
let rt=null;const rb=$('rplay');
rb.onclick=()=>{if(rt){clearTimeout(rt);rt=null;rb.textContent='▶ Bajear';return}ctx();rb.textContent='■ Detener';const A=AIRES[ab.value],L=A.p.length,ms=60000/A.bpm;let k=0;const tot=L*4;const go=()=>{if(k>=tot*2){rt=null;rb.textContent='▶ Bajear';rd.textContent='—';return}const pos=k%L,bar=Math.floor(k/L)%4,d=bar<2?'c':'a',c=A.p[pos];[...beats.children].forEach((e,j)=>e.classList.toggle('on',j===pos));setDir(d);rd.textContent=d==='c'?'Cerrando · '+key('m'):'Abriendo · '+key('o');if(c==='B')pb2(3,d,.28);else if(c==='A')pb2(2,d,.22);k++;rt=setTimeout(go,ms)};go()};
function setTuning(id){TU=TUN.find(x=>x.id===id)||TUN[0];try{localStorage.setItem('afin',TU.id)}catch(e){}if(timer)stop();build();draw();renderBass();renderEx();
document.querySelectorAll('select.afin').forEach(s=>s.value=TU.id);document.querySelectorAll('[data-k]').forEach(e=>e.innerHTML=fill(e.dataset.k));if(window.renderContent)renderContent()}
document.querySelectorAll('select.afin').forEach(s=>{s.innerHTML=TUN.map(t=>`<option value="${t.id}">${t.n}</option>`).join('');s.onchange=()=>setTuning(s.value)});
