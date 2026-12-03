const $=(s,e=document)=>e.querySelector(s),R=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ===== CONTENIDO EDITABLE ===== */
/* Cada texto de "tiles" es una foto del collage: images/<id>-<número>.jpg  (número = posición, empezando en 1).
   Con 5 o 6 fotos por hoja el collage usa un acomodo especial; con otra cantidad se acomoda en cuadrícula. */
const CATS={
ropa:{ic:'🧥',clue:'Pista: se usa de pies a cabeza, tiene que ser cómodo y bonito... y por favor, nada de cuadros. Tallas: M para oversize, CH para talla justa.',t:'Ropa y estilo',note:'Comodidad y color para el día a día. Eso sí: las camisas de cuadros, mejor no 😅',tiles:['Pantalones baggy','Playeras coloridas','Camisas de vestir manga larga lisas','Calcetines','Bóxers']},
tenis:{ic:'👟',clue:'Pista: van en los pies, y tienen que combinar con los baggy. Talla: MX 27 cm.',t:'Tenis',note:'Que combinen con todo, aguanten el año completo y se vean bien.',tiles:['Tenis para diario','Tenis blancos o lisos','Tenis de color','Tenis edición especial','Otros tenis']},
setup:{ic:'🖥️',clue:'Pista: hace que mi escritorio brille, que me escuchen mejor y que mi cuello no sufra.',t:'Setup y tecnología',note:'Pequeñas mejoras para que mi rincón de trabajo se vea y se sienta mejor.',tiles:['Lámpara para monitor / light bar','Soporte para audífonos','Micrófono para PC','Brazo para monitor','Otros accesorios del setup']},
cubos:{ic:'🧩',clue:'Pista: tiene muchas caras y todas me quitan el sueño.',t:'Rompecabezas y cubos',note:'Para mantener la mente ocupada (y las manos también).',deco:'<div class="cubes"><i></i><i></i><i></i><i></i><i></i><i></i></div>',tiles:['Cubo 2x2','Cubo 5x5','Cubo Mirror','Square-1','Megaminx (preferentemente)']},
perfinv:{ic:'❄️',clue:'Pista: no se ve, pero se nota cuando llego. Hay uno para el frío y otro para el calor.',t:'Perfumes de invierno',note:'Aromas cálidos, amaderados y con cuerpo, para las noches frías y las fiestas.',tiles:['Perfume amaderado','Perfume especiado o ambarado','Perfume dulce y cálido','Perfume intenso para la noche','Otro perfume de invierno']},
perfcal:{ic:'☀️',noclue:1,t:'Perfumes para el calor',note:'Aromas frescos, cítricos y ligeros para los días de sol.',tiles:['Perfume cítrico','Perfume acuático','Perfume fresco de diario','Perfume aromático y ligero','Otro perfume fresco']},
f1:{ic:'🏎️',clue:'Pista: corre rapidísimo, pero este cabe en la palma de mi mano (o en una repisa).',t:'Fórmula 1',note:'Autos, LEGO y coleccionables. Lo mero bueno viene en la siguiente hoja.',car:1,tiles:['Gorras','Playeras','LEGO de F1','Hot Wheels y autos a escala','Otros coleccionables']},
p81:{ic:'🧡',clue:'Pista: es naranja papaya y el número de su auto viene justo después del 80.',t:'Oscar Piastri #81',note:'Si tiene el número 81, ya me ganó el corazón. Gracias por no juzgar mis decisiones deportivas 😄',car:1,deco:'<div class="big81">81</div>',tiles:['Merchandising #81','Merchandising #81','Merchandising #81','Merchandising #81','Merchandising #81','Merchandising #81']}};
const ORDER=['carta','ropa','tenis','setup','cubos','perfinv','perfcal','f1','p81','cierre'];
const SECRET='¡Encontraste mi botón secreto! Gracias por leer mi carta hasta aquí. Lo mejor de esta Navidad es pasarla con ustedes. Los quiero mucho 💛';
const EXTS=['jpg','jpeg','png','webp'],EDIT=location.search.includes('edit');
/* ===== CONSTRUCCIÓN DEL LIBRO ===== */
const CAR='<svg class="car" viewBox="0 0 120 30" aria-hidden="true"><path d="M2 22h116l-8-6H80l-10-8H50l-8 8H10z" fill="#ff8000"/><circle cx="30" cy="23" r="6" fill="#111"/><circle cx="95" cy="23" r="6" fill="#111"/></svg>';
function load(f,name){(function t(k){if(k>=EXTS.length)return;const i=new Image();i.alt=f.textContent;i.decoding='async';i.onload=()=>{const bk=document.createElement('i');bk.className='bk';bk.style.backgroundImage=`url("${i.src}")`;f.classList.add('has');f.prepend(i);f.prepend(bk);const fit=()=>{const r=i.naturalWidth/i.naturalHeight,t=f.clientWidth/f.clientHeight;f.classList.toggle('contain',Math.max(r/t,t/r)>1.4)};fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(f);else addEventListener('resize',fit)};i.onerror=()=>t(k+1);i.src=`images/${name}.${EXTS[k]}`})(0)}
function collage(id,c){const p=document.createElement('section');p.className='pg '+id;
p.innerHTML=`<div class="pgin"><header class="ph">${c.car?CAR:''}<div><h2>${c.ic} ${c.t}</h2><p class="note">${c.note}</p></div>${c.deco||''}</header><div class="collage n${c.tiles.length}"></div></div>`;
c.tiles.forEach((t,i)=>{const key=`${id}-${i+1}`,u=(window.LINKS||{})[key]||'',ok=/^https?:\/\//i.test(u.trim()),f=document.createElement(ok?'a':'figure');f.className='tile';if(ok){f.href=u.trim();f.target='_blank';f.rel='noopener noreferrer';f.setAttribute('aria-label',t+' (abre la tienda en otra pestaña)')}f.style.setProperty('--r',(i%2?1:-1)*(.8+i%3*.5)+'deg');if(c.tiles.length==5||c.tiles.length==6)f.style.gridArea='abcdef'[i];
f.innerHTML=`<span class="pt">Aquí va mi referencia${EDIT?`<small>images/${id}-${i+1}.jpg</small>${(window.SUGERENCIAS||{})[key]?`<small class="sug">💡 ${(window.SUGERENCIAS||{})[key]}</small>`:''}`:''}</span><span class="cap">${t}</span>${ok?'<b class="go">🛒 Ver en tienda</b>':''}`;load(f,`${id}-${i+1}`);$('.collage',p).append(f)});return p}
function cluePage(c,n,tot){const p=document.createElement('section');p.className='pg cluepg';
p.innerHTML=`<div class="pgin"><p class="hint">Pista ${n} de ${tot}</p><button class="gift big" aria-label="Abrir regalito con una pista">🎁</button><p class="cq" aria-live="polite">Abre el regalito antes de pasar la hoja</p></div>`;
const g=$('.gift',p);g.onclick=()=>{g.classList.add('on');g.textContent='🎉';$('.cq',p).textContent=c.clue;sfx([523,659,784,1047])};return p}
const TOT=ORDER.filter(id=>CATS[id]&&!CATS[id].noclue).length;let cn=0;
const book=$('#book');const pages=ORDER.flatMap(id=>CATS[id]?(CATS[id].noclue?[collage(id,CATS[id])]:[cluePage(CATS[id],++cn,TOT),collage(id,CATS[id])]):[$('#pg-'+id)]);pages.forEach(p=>book.append(p));
/* ===== PASAR HOJAS ===== */
let cur=0;
function go(n){n=Math.max(0,Math.min(pages.length-1,n));if(n!=cur)sfx([440,330]);cur=n;
pages.forEach((p,i)=>{p.classList.toggle('turned',i<n);p.classList.toggle('hid',i>n);p.style.zIndex=pages.length-i;p.inert=i!=n});
$('#pcount').textContent=`Hoja ${n+1} de ${pages.length}`;$('#prev').disabled=!n;$('#next').disabled=n==pages.length-1;
$('#prog').style.width=(n/(pages.length-1)*100)+'%';document.documentElement.style.setProperty('--sy',n);
}
$('#next').onclick=()=>go(cur+1);$('#prev').onclick=()=>go(cur-1);$('#home').onclick=()=>go(0);document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(+b.dataset.go));
addEventListener('keydown',e=>{if(e.target.tagName=='TEXTAREA'||$('#main').hidden)return;if(e.key=='ArrowRight')go(cur+1);if(e.key=='ArrowLeft')go(cur-1)});
let tx=null;book.addEventListener('touchstart',e=>{tx=e.target.closest('textarea')?null:e.touches[0].clientX},{passive:true});
book.addEventListener('touchend',e=>{if(tx===null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>60)go(cur+(d<0?1:-1));tx=null});
go(0);
/* ===== AUDIO (sintetizado, sin archivos) ===== */
let ac,mg,bg,on=false,lt,muted=false;
const N={E:659,G:784,C:523,D:587,F:698},MEL=[['E',1],['E',1],['E',2],['E',1],['E',1],['E',2],['E',1],['G',1],['C',1.5],['D',.5],['E',4],['F',1],['F',1],['F',1.5],['F',.5],['F',1],['E',1],['E',1],['E',.5],['E',.5],['E',1],['D',1],['D',1],['E',1],['D',2],['G',2]];
function tone(f,t,d,v,type,dest){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(dest);o.start(t);o.stop(t+d+.05)}
function initAudio(){if(ac)return;ac=new(window.AudioContext||window.webkitAudioContext)();ac.resume();mg=ac.createGain();mg.connect(ac.destination)}
function sfx(a){if(!ac)return;a.forEach((f,i)=>tone(f,ac.currentTime+i*.09,.5,.15,'sine',mg))}
function loop(){if(!on)return;let t=ac.currentTime+.1;MEL.forEach(([n,b])=>{tone(N[n],t,b*.45,.07,'triangle',bg);tone(N[n]/2,t,b*.45,.04,'sine',bg);t+=b*.4});lt=setTimeout(loop,(t-ac.currentTime)*1000+800)}
function music(p){initAudio();clearTimeout(lt);if(bg)bg.disconnect();on=p;if(p){bg=ac.createGain();bg.connect(mg);loop()}$('#mus').textContent=p?'⏸':'♪'}
$('#mus').onclick=()=>music(!on);$('#mute').onclick=()=>{initAudio();muted=!muted;mg.gain.value=muted?0:1;$('#mute').textContent=muted?'🔇':'🔊'};
/* ===== INTRO ===== */
$('#open').onclick=()=>{initAudio();sfx([392,523,659,784]);const i=$('#intro');i.classList.add('open');$('#open').disabled=true;
setTimeout(()=>i.classList.add('zoom'),1900);setTimeout(()=>{i.remove();$('#main').hidden=false;music(true)},3300)};
/* ===== UTILIDADES ===== */
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t.h);t.h=setTimeout(()=>t.classList.remove('on'),4500)}
$('#secret').onclick=()=>{toast(SECRET);sfx([784,659,988,1319])};
$('#share').onclick=async()=>{try{if(navigator.share)await navigator.share({title:document.title,url:location.href});else{await navigator.clipboard.writeText(location.href);toast('Enlace copiado')}}catch(e){}};
const DEER='<svg viewBox="0 0 100 70" aria-hidden="true"><g fill="#8b5a2b"><ellipse cx="45" cy="36" rx="26" ry="13"/><path d="M62 32l14-14 11 6-6 17z"/><ellipse cx="86" cy="22" rx="10" ry="7"/><rect class="lg a" x="26" y="44" width="5" height="22" rx="2"/><rect class="lg b" x="35" y="44" width="5" height="22" rx="2"/><rect class="lg b" x="56" y="44" width="5" height="22" rx="2"/><rect class="lg a" x="65" y="44" width="5" height="22" rx="2"/></g><circle cx="19" cy="33" r="4" fill="#f4f8ff"/><circle cx="95" cy="23" r="3.5" fill="#d32f2f"/><circle cx="87" cy="19" r="1.6" fill="#111"/><path d="M84 16L82 3M82 8l-5-3M88 16l4-12M91 8l5-2" stroke="#5b3a1a" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>';
if(!R)setInterval(()=>{if($('#main').hidden)return;const d=document.createElement('div');d.className='deer';d.innerHTML=DEER;d.onanimationend=e=>{if(e.target===d)d.remove()};document.body.append(d)},28000);
/* ===== NIEVE Y CHISPAS ===== */
const cv=$('#fx'),x=cv.getContext('2d');let W,H,fl=[],sp=[];
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
if(!R){for(let i=0;i<110;i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.5+.8,v:Math.random()+.3,d:Math.random()*6});
addEventListener('pointermove',e=>{for(let i=0;i<2;i++)sp.push({x:e.clientX,y:e.clientY,vx:Math.random()*2-1,vy:Math.random()*2-1,l:1})});
(function f(){x.clearRect(0,0,W,H);x.fillStyle='#fff';fl.forEach(s=>{s.y+=s.v;s.x+=Math.sin(s.d+=.01)*s.r/3;if(s.y>H){s.y=-5;s.x=Math.random()*W}x.globalAlpha=.3+s.r/6;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()});
x.fillStyle='#e8c06a';sp=sp.filter(p=>p.l>0);sp.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.l-=.03;x.globalAlpha=p.l;x.fillRect(p.x,p.y,3,3)});requestAnimationFrame(f)})()}
