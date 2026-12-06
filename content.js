const PLAN=[['1','Postura, correas, botón de aire. Notas sueltas de la hilera del medio cerrando y abriendo.','Ubica el bajo y el acorde de Do sin mirar.','Abrir y cerrar parejo, sin cortes de sonido.'],
['2','Escala de Do (fila del medio) subiendo y bajando, lenta.','Bajo–acorde de Do cerrando y de Sol abriendo.','Escala limpia a 60 ppm.'],
['3','Escalas de Sol (afuera) y Fa (adentro). Arpegios.','Ejercicio de bajeo del paseo.','Las 3 escalas de memoria.'],
['4','Melodías simples: Estrellita e Himno a la alegría.','Bajeo continuo 2 minutos sin parar.','Primera melodía completa.'],
['5','Melodía + bajos juntos, muy lento (empieza solo con el bajo en el tiempo 1).','Agrega el bajo de Fa y el de La menor.','Coordinar ambas manos.'],
['6','Primer vallenato: primera parte de una canción de la lista.','Cambios Do → Sol → Fa a tiempo.','Una estrofa a dúo con el video.'],
['7','Canción completa a media velocidad.','Patrón de merengue (6/8).','Tocar de principio a fin.'],
['8','Segunda canción y adornos sencillos.','Son y repaso de paseo y merengue (la puya, después).','Repertorio de 2 temas.']];
const HL=['Semana','Pitos','Bajos','Meta'];$('planb').innerHTML=PLAN.map(r=>`<tr>${r.map((c,i)=>`<td data-l="${HL[i]}">${c}</td>`).join('')}</tr>`).join('');
const AI=[['Paseo','var(--red)','El más común y el mejor para empezar. Compás de 2/4 (o 4/4), tempo medio, bajo–acorde regular.'],['Merengue','var(--gold)','Compás ternario (6/8), más saltarín. El bajo cae cada tres pulsos.'],['Son','var(--teal)','Parecido al paseo pero más lento y cadencioso; lo distingue la forma de tocar los bajos, muy marcados. Ejemplo clásico: <i>Alicia adorada</i>.'],['Puya','var(--ink)','En 6/8 como el merengue, pero mucho más rápido: el aire más difícil. Déjalo para después de dominar paseo y merengue.']];
$('airesl').innerHTML=AI.map(a=>`<div class="aire" style="border-color:${a[1]}"><h3>${a[0]}</h3><p>${a[2]}</p></div>`).join('');
const TI=[['Afinación','antes de practicar, selecciona Sol (GCF) con el botón de afinación. Si un tutorial usa otra afinación (por ejemplo “5 letras”, Sib‑Mib‑Lab), los números de botón sirven igual, pero sonará en otro tono.'],['Audífonos','practica con audífonos para escuchar bien cada nota sin molestar.'],['Correas','la del hombro derecho firme; la de los bajos con espacio para mover los dedos.'],['Fuelle','cambia de dirección solo cuando la nota lo pide. El botón de aire (junto a los bajos) sirve para cerrar sin sonar.'],['Dedos','índice, medio y anular en los pitos; incorpora el meñique cuando te sientas cómodo. En los bajos: el anular o el medio para el bajo y el índice para el acorde.'],['Lento primero','usa la velocidad de YouTube en 0,5× o 0,75× y sube cuando te salga limpio tres veces seguidas.'],['MIDI','si conectas el acordeón a un computador o a una app, grábate para comparar con el tutorial.'],['Constancia','20 minutos diarios rinden más que 2 horas el fin de semana.']];
$('tipsl').innerHTML=TI.map(t=>`<li><b>${t[0]}:</b> ${t[1]}</li>`).join('');
const yt=id=>'https://www.youtube.com/watch?v='+id,q=s=>'https://www.youtube.com/results?search_query='+encodeURIComponent('tutorial acordeón vallenato '+s+' GCF');
const V=[['Paso 1','Primera clase de acordeón vallenato, explicación paso a paso',yt('kS_2e4SB0KU'),'Postura, partes del acordeón y primeros sonidos'],
['Paso 1','Curso de acordeón vallenato para principiantes: primera lección',yt('vyfV9GvZXe0'),'Método paso a paso de pitos y bajos'],
['Paso 2','Acordeón vallenato clase #1 para principiantes (escalas)',yt('WZpY7vL3LW8'),'Escalas en las tres hileras'],
['Paso 3','Bajos en el acordeón (tutorial básico)',yt('f1Tb4tZsw7w'),'Cómo funciona la mano izquierda'],
['Paso 3','Notas de los bajos – acordeón Sol',yt('j_C-2S9P33M'),'Qué suena en cada bajo de un acordeón en Sol'],
['Paso 3','Clase 01 – curso de bajos para acordeón',yt('sjL35pKeocs'),'Clase 01 de un curso de bajos'],
['Paso 4','Cómo hacer los acordes en el acordeón vallenato',yt('GXKjToRhfxU'),'Acordes con números, pitos y bajos'],
['Paso 4','Cómo aprender cualquier canción nota a nota',yt('Rpjr3uTXVJM'),'Método para sacar canciones por tu cuenta'],
['Lista','Clases de acordeón – primeros pasos (lista)','https://www.youtube.com/playlist?list=PLOwkzRdNoxIu9t8l4WHaQIMr479z-SVYw','Serie de clases para empezar']];
const SG=[['Video','10 canciones fáciles para principiantes',yt('e2-N7UTnVFM'),'Buen punto de partida para elegir tu primera canción'],
['Búsqueda','Pedazo de acordeón (Alejo Durán)',q('pedazo de acordeon'),'Paseo; usado en material pedagógico'],
['Búsqueda','Matilde Lina (Leandro Díaz)',q('matilde lina'),'Paseo clásico y accesible'],
['Búsqueda','El cantor de Fonseca',q('el cantor de fonseca'),'Paseo tradicional'],
['Búsqueda','Alicia adorada',q('alicia adorada'),'Son lento: perfecto para bajos'],
['Búsqueda','La gota fría (Emiliano Zuleta)',q('la gota fria'),'Buena como primer merengue'],
['Video','Zenaida (Lisandro Meza), paso a paso',yt('r_JOgoxyA2U'),'Hecho en acordeón 5 letras: mismos botones, otro tono'],
['Video','María Espejo, parte I',yt('YwtU3caodL0'),'Explicada por segmentos'],
['Búsqueda','La casa en el aire (Rafael Escalona)',q('la casa en el aire'),'Melodía más elaborada: déjala para después'],
['Video','7 canciones de Navidad en acordeón',yt('ilyODNfXMKI'),'Ideal para estas fechas'],
['Lista','Tutoriales de canciones vallenatas (lista)','https://www.youtube.com/playlist?list=PL5SzpfsqvoMXip5YePZWFBBQhRwa89k9T','Varias canciones con su estructura completa'],
['Lista','Tutoriales para aprender acordeón vallenato (lista)','https://www.youtube.com/playlist?list=PLQT2Iq_o0G7ViuPcYvjtuLdwOFu-jTCUc','Acordeón de botones paso a paso']];
const card=v=>`<a class="vid" href="${v[2]}" target="_blank" rel="noopener"><span class="tag">${v[0]}</span><b>${v[1]}</b><span>${v[3]}</span></a>`;
$('vl').innerHTML=V.map(card).join('');$('sl').innerHTML=SG.map(card).join('');
if('serviceWorker' in navigator&&location.protocol==='https:'&&!/claude/.test(location.host))try{navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}
