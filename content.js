const PLAN=[['1','Postura, correas, botón de aire. Notas sueltas de la hilera del medio cerrando y abriendo.','Ubica el bajo y el acorde de {m} sin mirar.','Abrir y cerrar parejo, sin cortes de sonido.'],
['2','Escala de {m} (fila del medio) subiendo y bajando, lenta.','Bajo–acorde de {m} cerrando y de {o} abriendo.','Escala limpia a 60 ppm.'],
['3','Escalas de {o} (afuera) y {i} (adentro). Arpegios.','Ejercicio de bajeo del paseo.','Las 3 escalas de memoria.'],
['4','Melodías simples: Estrellita e Himno a la alegría.','Bajeo continuo 2 minutos sin parar.','Primera melodía completa.'],
['5','Melodía + bajos juntos, muy lento (empieza solo con el bajo en el tiempo 1).','Agrega el bajo de {i} y el de {m6} menor.','Coordinar ambas manos.'],
['6','Primer vallenato: primera parte de la canción más fácil de la lista.','Cambios {m} → {o} → {i} a tiempo.','Una estrofa a dúo con el video.'],
['7','Canción completa a media velocidad.','Patrón de merengue (6/8).','Tocar de principio a fin.'],
['8','Segunda canción y adornos sencillos.','Son y repaso de paseo y merengue (la puya, después).','Repertorio de 2 temas.']];
const HL=['Semana','Pitos','Bajos','Meta'];
const AI=[['Paseo','var(--row-m)','El más común y el mejor para empezar. Compás de 2/4 (o 4/4), tempo medio, bajo–acorde regular.'],['Merengue','var(--row-o)','Compás ternario (6/8), más saltarín. El bajo cae cada tres pulsos.'],['Son','var(--row-i)','Parecido al paseo pero más lento y cadencioso; lo distingue la forma de tocar los bajos, muy marcados. Ejemplo clásico: <i>Alicia adorada</i>.'],['Puya','var(--ink)','En 6/8 como el merengue, pero mucho más rápido: el aire más difícil. Déjalo para después de dominar paseo y merengue.']];
const TI=[['Afinación','la guía está en {T}. Pon tu acordeón en esa misma afinación; si un tutorial usa otra, los números de botón sirven igual, pero sonará en otro tono.'],['Audífonos','practica con audífonos para escuchar bien cada nota sin molestar.'],['Correas','la del hombro derecho firme; la de los bajos con espacio para mover los dedos.'],['Fuelle','cambia de dirección solo cuando la nota lo pide. El botón de aire (junto a los bajos) sirve para cerrar sin sonar.'],['Dedos','índice, medio y anular en los pitos; incorpora el meñique cuando te sientas cómodo. En los bajos: el anular o el medio para el bajo y el índice para el acorde.'],['Lento primero','usa la velocidad de YouTube en 0,5× o 0,75× y sube cuando te salga limpio tres veces seguidas.'],['MIDI','si conectas el acordeón a un computador o a una app, grábate para comparar con el tutorial.'],['Constancia','20 minutos diarios rinden más que 2 horas el fin de semana.']];
const yt=id=>'https://www.youtube.com/watch?v='+id,q=s=>'https://www.youtube.com/results?search_query='+encodeURIComponent('tutorial acordeón '+s);
const V=[['Paso 1','Primera clase de acordeón vallenato, explicación paso a paso',yt('kS_2e4SB0KU'),'Postura, partes del acordeón y primeros sonidos'],
['Paso 1','Curso de acordeón vallenato para principiantes: primera lección',yt('vyfV9GvZXe0'),'Método paso a paso de pitos y bajos'],
['Paso 2','Acordeón vallenato clase #1 para principiantes (escalas)',yt('WZpY7vL3LW8'),'Escalas en las tres hileras'],
['Paso 3','Bajos en el acordeón (tutorial básico)',yt('f1Tb4tZsw7w'),'Cómo funciona la mano izquierda'],
['Paso 3','Notas de los bajos – acordeón Sol',yt('j_C-2S9P33M'),'Qué suena en cada bajo de un acordeón en Sol'],
['Paso 3','Clase 01 – curso de bajos para acordeón',yt('sjL35pKeocs'),'Clase 01 de un curso de bajos'],
['Paso 4','Cómo hacer los acordes en el acordeón vallenato',yt('GXKjToRhfxU'),'Acordes con números, pitos y bajos'],
['Paso 4','Cómo aprender cualquier canción nota a nota',yt('Rpjr3uTXVJM'),'Método para sacar canciones por tu cuenta'],
['Lista','Clases de acordeón – primeros pasos (lista)','https://www.youtube.com/playlist?list=PLOwkzRdNoxIu9t8l4WHaQIMr479z-SVYw','Serie de clases para empezar']];
/* SONGS: [título, artista (acordeonero), aire, nivel, video, canal, afinación del tutorial (id) o null, nota del tutorial, grabación original, razón] */
const SONGS=[
['Mi hermano y yo','Los Hermanos Zuleta (acordeón: Emilianito Zuleta)','Paseo',4,'cOV8HgRUIIU','Escuela de Acordeón Ludin Marrugo',null,'el video no la indica','no confirmada','Paseo de tempo medio, frases repetitivas y acompañamiento sencillo.'],
['Una hoja en blanco','Los Diablitos (acordeón: Omar Geles)','Paseo romántico',4,'7drdT54km3o','David Daniel Acordeón','BbEbAb','','en Fa# según el tutorial (sin confirmar)','Lenta y melódica, con pocos adornos.'],
['Matilde Lina','Leandro Díaz (compositor)','Paseo',4,'yXEcCjZsSHg','Matilde Lina (Tutorial acordeón)','BbEbAb','en Sib mayor, hilera de afuera','no confirmada','Paseo clásico y accesible; buen primer reto.'],
['La celosa','Carlos Vives (acordeón: Egidio Cuadrado)','Paseo',5,'k38hpFtr5ZE','José Víctor Escorcia','GCF','tocada en Do','no confirmada','Los pases de Egidio exigen agilidad.'],
['Ayer y hoy','Jean Carlos Centeno · La Combinación Vallenata','Paseo romántico',5,'ZLVdyxKU9SY','Harold Ortega','',  'el video no la indica','no confirmada','Melodía clara a tempo moderado.'],
['El invierno pasado','Jorge Celedón (acordeón: Jimmy Zambrano)','Paseo romántico',6,'c4maSaAaaaA','Academia Arte Sin Fronteras',null,'el video no la indica','no confirmada','Intro con adornos típicos de Zambrano.'],
['Realízame mis sueños','Binomio de Oro (acordeón: Israel Romero)','Paseo romántico',6,'5q2w_6T7t58','Carlos Rey Music',null,'el video no la indica','no confirmada','Intro y pases melódicos largos.'],
['Me vas a extrañar','Binomio de Oro (acordeón: Israel Romero)','Paseo romántico',6,'OsaaN1pgq-s','Carlos Rey Music',null,'el video no la indica','no confirmada','Intro reconocible con cambios de hilera.'],
['No pude olvidarte','Binomio de Oro (acordeón: Israel Romero)','Paseo romántico',6,'xL3QlV3xgZo','David Daniel Acordeón',null,'no la indica; ese canal suele enseñar en 5 letras','no confirmada','Fraseo lento pero con pases ornamentados.'],
['Cómo te olvido','Binomio de Oro (voz: Jean Carlos Centeno) · compositor: Luis Egurrola','Paseo romántico',6,'qWvnRta5gJg','Nota A Nota',null,'el video no la indica','en Fa mayor, con acordeón Do‑Fa‑Sib (según El Profe Durán)','Intro y pases con adornos; el tutorial la explica nota a nota.'],
['Muere una flor','Binomio de Oro (acordeón: Israel Romero)','Paseo romántico',7,'v5xEaLCCNRc','FZ Academia Vallenato',null,'el video no la indica','no confirmada','Intro y pases rápidos y adornados.'],
['Olvídala','Binomio de Oro (acordeón: Israel Romero)','Paseo romántico',8,'g6d7SBZtxlA','Carlos Rey Music',null,'el video no la indica','no confirmada','Para semiavanzados: la intro imita un piano.']];
const tn=id=>(TUN.find(t=>t.id===id)||{n:id}).n;
const song=(s,k)=>{const t=s[6],m=t&&t===TU.id;return `<a class="vid song" href="${yt(s[4])}" target="_blank" rel="noopener"><span class="tag">${k+1}. Nivel ${s[3]}/10 · ${s[2]}</span><b>${s[0]}</b><span>${s[1]}</span><span class="af">Afinación del tutorial: <b>${t?tn(t):'—'}</b>${s[7]?' ('+s[7]+')':''}</span><span class="af">Grabación original: ${s[8]}</span><span class="${m?'ok':'warn'}">${m?'✓ Coincide con tu afinación':t?'Con tu '+TU.n.split(' · ')[0]+': mismos botones, otro tono':'Sigue los números de botón: sirven en tu '+TU.n.split(' · ')[0]}</span><span>${s[9]} Video: ${s[5]}.</span></a>`};
const card=v=>`<a class="vid" href="${v[2]}" target="_blank" rel="noopener"><span class="tag">${v[0]}</span><b>${v[1]}</b><span>${v[3]}</span></a>`;
function renderContent(){
$('planb').innerHTML=PLAN.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${HL[i]}">${fill(c)}</td>`).join('')}</tr>`).join('');
$('airesl').innerHTML=AI.map(a=>`<div class="aire" style="border-top-color:${a[1]}"><h3>${a[0]}</h3><p>${a[2]}</p></div>`).join('');
$('tipsl').innerHTML=TI.map(t=>`<li><b>${t[0]}:</b> ${fill(t[1])}</li>`).join('');
$('vl').innerHTML=V.map(card).join('');
$('sl').innerHTML=SONGS.map(song).join('')+[['Lista','Tutoriales de canciones vallenatas (lista)','https://www.youtube.com/playlist?list=PL5SzpfsqvoMXip5YePZWFBBQhRwa89k9T','Más canciones con su estructura completa']].map(card).join('')}
setTuning(TU.id);
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.host))try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
