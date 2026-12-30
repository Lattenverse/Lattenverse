// Gemeinsamer Unterbau der Tische: Kasse, Ton, Bühne, Teilchen, Fenster. Jedes Spiel meldet sich mit start({...}) an.
const $=k=>document.getElementById(k),fmt=n=>(Math.round(n*10)/10).toLocaleString('de-CH').replace(/’/g,"'"),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SPIEL=document.body.dataset.spiel,MAES=!!document.body.dataset.maes; // data-maes: Spiel der Lozärner Määs statt des Casinos
// ===== Kasse: Die Stadt führt den Bestand, casino.d ist die Differenz seither. Jedes Spiel hat seinen eigenen Platz im selben Eintrag. =====
const alles=()=>{try{return JSON.parse(localStorage.casino||'{}')||{}}catch{return{}}},liesStadt=()=>{try{return JSON.parse(localStorage.stadt||'null')}catch{return null}};
const M=alles()[SPIEL]||{};
// Eine angefangene Hand, Münzen auf dem Schieber: gilt nur im zuletzt geöffneten Fenster. Ein zweiter Tab oder die Zurück-Taste würde dieselbe Hand sonst zweimal auszahlen.
const TAB=Date.now().toString(36)+Math.random().toString(36).slice(2,7);let abgelaufen=false;M.tab=TAB;
const veraltet=()=>{if(abgelaufen)return true;const q=alles()[SPIEL];if(!q||q.tab===undefined||q.tab===TAB)return false;abgelaufen=true;if(!document.hidden)location.reload();return true};
const schreibe=n=>{const a=alles();a.v=1;a.d=(+a.d||0)+n;a[SPIEL]=M;try{localStorage.casino=JSON.stringify(a)}catch{}},merke=(n=0)=>{if(veraltet())return false;schreibe(n);return true};
schreibe(0);addEventListener('pageshow',e=>{if(e.persisted)location.reload()});document.addEventListener('visibilitychange',()=>{if(!document.hidden&&(abgelaufen=false,veraltet()))return});
const konto=()=>max(0,Math.floor((liesStadt()?.blu||0)+(+alles().d||0)+1e-6)),stufe=()=>liesStadt()?.geb?.[MAES?'maes':'casino']?.lv||1,HOCH=()=>BUCH.hoechst(stufe()),WAHL=()=>BUCH.EINSAETZE.filter(e=>e<=HOCH());
// Verbucht wird sofort, gezeigt erst, wenn die Kugel liegt: «verdeckt» ist, was noch niemand gesehen hat
let verdeckt=0,anzK=konto(),anzG=0,zielG=0;
const zahle=e=>merke(-e),gewinne=n=>{if(!n||veraltet())return;verdeckt+=n;merke(n)};
let gesetzt=0; // liegt auf dem Tisch, ist aber noch nicht verbucht
const zeigK=()=>konto()-verdeckt-gesetzt;
async function enthuelle(n,E,still){if(!n){anzG=zielG=0;return}verdeckt-=n;zielG=n;const x=n/E;if(x>=10&&!still)await feiern(n,E);else{if(!still)x>=3?SND.gewinn():SND.klein();await warte(still?0:260+min(900,x*160))}}
const rekord=(liste,x)=>{x=Math.floor(x);if(x<=(M.best||0))return;M.best=x;merke();if(window.BOARD)try{BOARD.result(document.createElement('div'),MAES?'maes':'casino',liste,x)}catch{}};
// ===== Ton =====
let ton=true;try{ton=localStorage.lattesound!=='off'}catch{}
let ac=null,mg=null;
function audio(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=ton?.55:0;const k=ac.createDynamicsCompressor();mg.connect(k);k.connect(ac.destination)}catch{}}
const note=(f,t0,l,v=.2,a='triangle',nach=f)=>{if(!ac||!ton)return;const o=ac.createOscillator(),g=ac.createGain(),z=ac.currentTime+t0;o.type=a;o.frequency.setValueAtTime(f,z);if(nach!==f)o.frequency.exponentialRampToValueAtTime(max(20,nach),z+l);g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.006);g.gain.exponentialRampToValueAtTime(.0008,z+l);o.connect(g);g.connect(mg);o.start(z);o.stop(z+l+.03)};
let rb=null;const rausch=(t0,l,v,f=1800,q=.8,nach=f,a='bandpass')=>{if(!ac||!ton)return;if(!rb){rb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=rb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),z=ac.currentTime+t0;s.buffer=rb;s.loop=true;b.type=a;b.Q.value=q;b.frequency.setValueAtTime(f,z);b.frequency.exponentialRampToValueAtTime(max(40,nach),z+l);g.gain.setValueAtTime(v,z);g.gain.exponentialRampToValueAtTime(.0008,z+l);s.connect(b);b.connect(g);g.connect(mg);s.start(z,Math.random()*.5);s.stop(z+l+.03)};
const hz=n=>440*2**((n-69)/12);
const SND={
 klick(){note(620,0,.06,.12,'square',880)},jeton(i=0){for(const d of [0,.035]){note(2100+i*90+d*3000,d,.05,.09,'square',1500);rausch(d,.04,.12,5200,1.500,3000)}},
 karte(i=0){rausch(0,.1,.2,2600+i*150,.7,900);note(180,.05,.05,.1,'sine',120)},wende(){rausch(0,.08,.18,4200,.9,1700)},
 klein(){[0,4,7].forEach((n,i)=>note(hz(72+n),i*.07,.24,.13))},gewinn(){[0,4,7,12,16].forEach((n,i)=>{note(hz(64+n),i*.08,.32,.15);note(hz(76+n),i*.08,.18,.05,'square')})},
 gross(){const m=[0,4,7,12,11,12,16,12,16,17,16,12,19];m.forEach((n,i)=>{note(hz(60+n),i*.13,.42,.17);note(hz(72+n),i*.13,.26,.06,'square');if(i%2===0)note(hz(36+[0,5,7][Math.floor(i/4)%3]),i*.13,.4,.26,'sine')});rausch(0,1.500,.07,3000,.5,8000)},
 nein(){note(260,0,.22,.13,'triangle',150);note(190,.15,.34,.13,'triangle',90)},gleich(){note(hz(67),0,.16,.12);note(hz(67),.14,.22,.12)},leer(){note(200,0,.14,.12,'square',150)}
};
// ===== Oberfläche =====
const KNOPF=(id,l,p)=>'<button class="rund" id="'+id+'" aria-label="'+l+'"><svg viewBox="0 0 24 24">'+p+'</svg></button>';
document.body.insertAdjacentHTML('afterbegin','<canvas id="feld" aria-label="'+document.title.split(' ·')[0]+'"></canvas><div class="oben"><a class="rund" href="../?ort='+(MAES?'maes':'casino')+'&tisch='+SPIEL+'" aria-label="Zurück"><svg viewBox="0 0 24 24"><path d="M20 12H4m7-7-7 7 7 7"/></svg></a><i></i>'+KNOPF('regel','Regeln','<path d="M4 5h16M4 12h16M4 19h10"/>')+KNOPF('ton','Ton','<path d="M4 9.500v5h4l5 4v-13l-5 4z" fill="#fff6d8"/><path class="w" d="M16.500 9q2 3 0 6m2.700-8.500q4 5.500 0 11"/><path class="x" d="m17 9.500 5 5m0-5-5 5"/>')+'</div>');
document.body.insertAdjacentHTML('beforeend','<div id="box" hidden role="dialog" aria-modal="true"></div>');
const BLUETE="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-13 -13 26 26'%3E%3Cg fill='%233ac85a' stroke='%230a2a14' stroke-width='1.500'%3E%3Cpath id='a' d='M0 3C-3-3-3-8 0-12 3-8 3-3 0 3Z'/%3E%3Cuse href='%23a' transform='rotate(48)'/%3E%3Cuse href='%23a' transform='rotate(-48)'/%3E%3Cuse href='%23a' transform='rotate(96) scale(.8)'/%3E%3Cuse href='%23a' transform='rotate(-96) scale(.8)'/%3E%3C/g%3E%3Cpath d='M0 2V11' stroke='%230a2a14' stroke-width='2.500'/%3E%3C/svg%3E";
$('pult').insertAdjacentHTML('afterbegin','<div class="anz"><div><img alt="Blüten" src="'+BLUETE+'"><b id="k">0</b></div><div><small>Gewinn</small><b id="g">–</b></div></div>');
const box=$('box'),offen=()=>!box.hidden,zu=()=>{box.hidden=true;box.innerHTML='';T.knoepfe?.()};
function dialog(h,k){box.innerHTML='<article class="'+(k||'')+'"><button class="x" aria-label="Schliessen">✕</button>'+h+'</article>';box.hidden=false;box.querySelector('.x').onclick=()=>{SND.klick();zu()};box.onclick=e=>{if(e.target===box)zu()}}
const symUrl=(s,g=96)=>{const o=c,b=symPic(s,g,2);c=o;return b.toDataURL()};
function leer(){SND.leer();dialog('<h2>Keine Blüten mehr</h2><img class="gross" alt="" src="'+symUrl('eichel',120)+'"><a class="gelb" href="../">In die Stadt</a>')}
// Einsatzfeld mit − und +. M.e ist die Stelle in WAHL().
const einsatz=()=>WAHL()[clamp(M.e??1,0,WAHL().length-1)];
const einsatzHtml=()=>'<div class="eins"><button id="min" aria-label="Weniger Einsatz">−</button><span><b id="e">10</b><small>Einsatz</small></span><button id="plus" aria-label="Mehr Einsatz">+</button></div>';
function einsatzAn(){const f=d=>()=>{audio();M.e=clamp(clamp(M.e??1,0,WAHL().length-1)+d,0,WAHL().length-1);SND.jeton();merke();T.knoepfe?.()};$('min').onclick=f(-1);$('plus').onclick=f(1)}
const einsatzZeig=(zu,e=einsatz())=>{$('e').textContent=fmt(e);$('min').disabled=zu||(M.e??1)<=0;$('plus').disabled=zu||(M.e??1)>=WAHL().length-1};
// Reicht es nicht, springt der Einsatz auf den grössten möglichen
function reicht(e=einsatz()){if(zeigK()>=e)return true;const m=WAHL().filter(q=>q<=zeigK()).at(-1);if(m&&$('min')){M.e=WAHL().indexOf(m);merke();SND.klick();T.knoepfe?.()}else leer();return false}
// ===== Bühne =====
const cv=$('feld'),g2=cv.getContext('2d');c=g2;let W=0,HH=0,D=1,OBEN=56,UNTEN=0,t=0,uhren=[],hopp=false,teile=[],feier=null,ruckel=0,blitz=0,vorher=0;
const T={};
const warte=ms=>new Promise(r=>uhren.push({t:ms/1000,r}));
function flaeche(){D=min(devicePixelRatio||1,2.500);W=innerWidth;HH=innerHeight;cv.width=W*D;cv.height=HH*D;for(const k in lager)delete lager[k];OBEN=document.querySelector('.oben').getBoundingClientRect().bottom+8;UNTEN=$('pult').getBoundingClientRect().top-8;T.lage?.()}
const bildPic=(k,w,h,fn)=>pic(k,w,h,fn,D);
const funken=(x,y,n,k)=>{if(RM)n=min(n,4);for(let i=0;i<n;i++){const q=Math.random()*TAU,v=60+Math.random()*170;teile.push({x,y,vx:cos(q)*v,vy:sin(q)*v-60,g:260,l:.5+Math.random()*.5,t:0,a:'funke',k,r:2+Math.random()*4})}};
const regen=n=>{if(RM)n=Math.ceil(n/6);for(let i=0;i<n&&teile.length<220;i++)teile.push({x:Math.random()*W,y:-20-Math.random()*HH*.5,vx:(Math.random()-.5)*40,vy:140+Math.random()*180,g:150,l:4,t:0,a:Math.random()<.4?'blatt':'muenze',w:Math.random()*TAU,dw:3+Math.random()*7,r:8+Math.random()*7})};
function teilchen(dt){teile=teile.filter(p=>(p.t+=dt)<p.l&&p.y<HH+40);for(const p of teile){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.a==='funke'){c.globalAlpha=1-p.t/p.l;funkel(p.x,p.y,p.r*1.600,p.k)}
  else if(p.a==='muenze'){const q=cos(p.w+p.t*p.dw);el(p.x,p.y,max(1.500,abs(q)*p.r)+1.300,p.r+1.300,INK);el(p.x,p.y,max(1.200,abs(q)*p.r),p.r,q>0?'#ffd24a':'#e89a1a');if(abs(q)>.5)at(p.x,p.y+p.r*.5,[abs(q)*p.r*.02,p.r*.02],()=>latte(0))}
  else at(p.x,p.y,p.r/34,()=>{c.rotate(p.w+p.t*p.dw*.5);blatt()});c.globalAlpha=1}}
const auf=u=>u<1?1+2.700*(u-1)**3+1.700*(u-1)**2:1,sanft=u=>u<=0?0:u>=1?1:1-(1-u)**3;
const strahlen=(x,y,r,k,n=16)=>{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const q=i*TAU/n+(RM?0:t*.25);c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(q-.09)*r,y+sin(q-.09)*r);c.lineTo(x+cos(q+.09)*r,y+sin(q+.09)*r);c.fillStyle=rad(x,y,r,k+'66',k+'00');c.fill()}c.restore()};
const NAMEN=[[10,'LATTE!'],[25,'DOPPELLATTE!'],[60,'GRAND LATTE!'],[200,'LATTENVERSUM!']];
async function feiern(n,E){const x=n/E,name=NAMEN.findLast(q=>x>=q[0])?.[1]||'LATTE!';hopp=false;feier={n:0,ziel:n,name,t:0,x};SND.gross();ruckel=RM?0:.5;blitz=.8;const l=x>=60?4.600:x>=25?3.400:2.400,s=t;let z=0;while(t-s<l&&!hopp){feier.n=n*(1-(1-(t-s)/l)**2);if(t-z>.08){note(hz(72+Math.round((t-s)/l*19)),0,.05,.05,'square');regen(4);z=t}await warte(8)}feier.n=n;hopp=false;funken(W/2,HH*.42,30,'#ffe58a');await warte(1100);feier=null}
// Schild mitten auf der Bühne: kurzer Text und Betrag
let schildT=null;const melden=(a,b,k='#ffd24a',l=1.500)=>{schildT={a,b,k,t:0,l}};
function bild(z){const dt=min(.05,(z-vorher)/1000||.016);vorher=z;requestAnimationFrame(bild);if(document.hidden)return;schritt(dt);
  c=g2;c.setTransform(D,0,0,D,0,0);c.save();if(ruckel>0){ruckel-=dt;c.translate((Math.random()-.5)*9*ruckel*2,(Math.random()-.5)*9*ruckel*2)}T.zeichne(dt);
  if(schildT){const q=schildT;q.t+=dt;const u=min(1,q.t/.35),w=q.t>q.l-.25?max(0,(q.l-q.t)/.25):1,y=T.schildY?.()??(OBEN+UNTEN)/2;c.globalAlpha=w;at(T.schildX?.()??W/2,y,auf(u)*(T.schildX&&W>HH?.72:1),()=>{const g=passt(q.a,min(W*.7,440),40),b=max(breit(q.a,g),q.b?breit(q.b,30):0)+52,h=q.b?112:76;rr(-b/2-4,-h/2-4,b+8,h+8,26,INK);rr(-b/2,-h/2,b,h,22,lin(0,-h/2,0,h/2,'#8a1a34','#3a0614'));rr(-b/2+5,-h/2+5,b-10,h-10,18,null,'#ffd24a',2);txt(q.a,0,q.b?-19:0,g,q.k,8);if(q.b)txt(q.b,0,26,30,'#fff',6)});c.globalAlpha=1;if(q.t>q.l)schildT=null}
  if(feier){feier.t+=dt;c.fillStyle='rgba(10,4,24,'+.66*min(1,feier.t*5)+')';c.fillRect(-9,-9,W+18,HH+18);const x=W/2,y=HH*.4;strahlen(x,y,max(W,HH)*.6,'#ffd24a');at(x,y,auf(min(1,feier.t/.42))*(1+.02*sin(t*9)),()=>{const z=passt(feier.name,min(W*.9,760),72);txt(feier.name,0,-z*.9,z,GOLD(0,-z*1.350,0,-z*.45),z*.2);txt(fmt(Math.round(feier.n)),0,z*.45,passt(fmt(feier.ziel),W*.8,64),'#fff',11);txt('× '+fmt(feier.x),0,z*.45+56,26,'#ffd24a',7)})}
  teilchen(dt);if(blitz>0){blitz-=dt*2;c.fillStyle='rgba(255,250,225,'+max(0,blitz)*.6+')';c.fillRect(0,0,W,HH)}c.restore();
  // Anzeigen laufen den echten Werten nach
  const k=zeigK();anzK=abs(k-anzK)<1?k:mix(anzK,k,min(1,dt*9));anzG=abs(zielG-anzG)<1?zielG:mix(anzG,zielG,min(1,dt*9));const a=fmt(Math.round(anzK)),b=zielG?fmt(Math.round(anzG)):'–';if($('k').textContent!==a)$('k').textContent=a;if($('g').textContent!==b)$('g').textContent=b}
function schritt(dt){t+=dt;const f=uhren;uhren=[];for(const u of f){u.t-=dt;if(u.t<=0)u.r();else uhren.push(u)}T.schritt?.(dt)}
// ===== Saal: Tapete, Vorhang, Leuchter =====
function saal(W,H,o={}){const f=o.farbe||['#5a0c22','#2a0410'],b=o.boden??H;c.fillStyle=lin(0,0,0,H,f[0],f[1]);c.fillRect(0,0,W,H);
  c.save();c.globalAlpha=.16;const g=46;for(let r=0,y=10;y<b;y+=g*.8,r++)for(let x=(r%2)*g/2;x<W+g;x+=g)at(x,y,.34,()=>{pa('M0,-40 C22,-22 22,6 0,30 C-22,6 -22,-22 0,-40Z',null,'#ffd98a',4);el(0,-6,6,11,'#ffd98a');for(const d of [-1,1])pa(`M${d*6},30 C${d*26},26 ${d*32},8 ${d*24},-6`,null,'#ffd98a',4)});c.restore();
  for(let i=0;i<18;i++){const x=hash(i+4)*W,y=hash(i+31)*b*.55,r=9+hash(i+8)*26;el(x,y,r,r,rad(x,y,r,'#ffcf6a3c','#ffcf6a00'))}
  if(o.leuchter!==false){const x=W/2,s=min(1.300,W/390);glow(x,30*s,190*s,'#ffcf7a',.5);ln('#e8b04a',3,x,-10,x,14*s);for(const [r,y,n] of [[88,34,9],[54,18,7]]){pa(`M${x-r*s},${y*s} Q${x},${(y+26)*s} ${x+r*s},${y*s}`,null,INK,7*s);pa(`M${x-r*s},${y*s} Q${x},${(y+26)*s} ${x+r*s},${y*s}`,null,'#ffd24a',3.500*s);for(let i=0;i<n;i++){const u=i/(n-1),X=x+(u*2-1)*r*s,Y=(y+26*.5*(1-(u*2-1)**2))*s;el(X,Y-9*s,3.600*s,6.500*s,'#fff6c8');glow(X,Y-9*s,20*s,'#ffd98a',.65);el(X,Y+8*s,2.400*s,4.500*s,'#dff4ff')}}}
  for(const d of [-1,1]){const b0=min(W*.13,90),X=d<0?0:W;for(let i=3;i>=0;i--){const w=b0*(.4+i*.2);pa(`M${X},0 L${X-d*w},0 Q${X-d*w*.75},${b*.34} ${X-d*w*.35},${b*.52} Q${X-d*w*.6},${b*.7} ${X-d*w*.5},${b} L${X},${b}Z`,lin(X,0,X-d*w,0,'#5a0616',i%2?'#b01830':'#8a1024'),'#2a0008',1.500)}rr(d<0?-6:X-b0*.42,b*.5,b0*.42+6,10,4,GOLD(X-30,b*.5,X+30,b*.5+10),INK,2)}}
// Filz mit goldenem Rand
function filz(x,y,b,h,r,k=['#1a8a5a','#0a4a32']){rr(x-14,y-12,b+28,h+28,r+12,'#00000055');rr(x-13,y-13,b+26,h+26,r+12,lin(x,y,x+b,y+h,'#8a4a22','#c87a3a',[.5,'#7a3a18'],'#4a1e0a'),INK,3);rr(x-4,y-4,b+8,h+8,r+3,null,'#ffd24a',2.500);rr(x,y,b,h,r,rad(x+b/2,y+h*.35,max(b,h)*.8,k[0],k[1]),INK,2)}
// Jeton mit Wert, Farbe nach Stelle in der Einsatzliste
const JF=['#e8e4da','#e0143c','#1f6ad0','#14a06a','#22243a','#8a3af0','#ff8a1a','#d84a9a','#0a9aa8'];
const kurz=n=>n>=1e6?fmt(Math.floor(n/1e5)/10)+'M':n>=1e4?fmt(Math.floor(n/1e3))+'K':n>=1e3?fmt(Math.floor(n/100)/10)+'K':fmt(n);
function chip(x,y,r,wert,f){const k=f||JF[max(0,BUCH.EINSAETZE.findLastIndex(e=>e<=wert))%JF.length],hell=k==='#e8e4da';el(x,y+r*.12,r+1.500,r+1.500,INK);el(x,y,r+1.200,r+1.200,INK);el(x,y,r,r,k);c.save();c.setLineDash([r*.5,r*.547]);c.beginPath();c.arc(x,y,r*.84,0,TAU);c.strokeStyle=hell?'#c8102c':'#fff';c.lineWidth=r*.28;c.stroke();c.restore();el(x,y,r*.66,r*.66,hell?'#fff':'#fffdf2',INK,r*.05);const s=kurz(wert);txt(s,x,y,passt(s,r*1.080,r*.62),INK)}
// Bedienung oben und Rahmen
$('regel').onclick=()=>{audio();SND.klick();dialog(T.regeln(),'breit');const r=$('rang');if(r)r.onclick=()=>{SND.klick();dialog('<h2>Rangliste</h2><div id="lb"></div>');window.BOARD?.panel($('lb'),MAES?'maes':'casino',r.dataset.l)}};
const tonBild=()=>{$('ton').classList.toggle('aus',!ton);$('ton').setAttribute('aria-pressed',ton)};$('ton').onclick=()=>{audio();ton=!ton;try{localStorage.lattesound=ton?'on':'off'}catch{}if(mg)mg.gain.value=ton?.55:0;tonBild();SND.klick()};
const regelHtml=(l,extra='')=>'<h2>'+document.title.split(' ·')[0]+'</h2><div class="regel">'+l.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>'+extra+'<p class="leise">Nur THC-Blüten, nie echtes Geld.</p>',rangKnopf=l=>'<button class="gelb" id="rang" data-l="'+l+'">Rangliste</button>';
const druck=(k,f)=>{$(k).onclick=()=>{audio();f()}};
const druecken=k=>{const b=$(k);if(b&&!b.disabled&&!b.hidden)b.click()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&offen())zu();else if((e.key===' '||e.key==='Enter')&&!offen()&&(e.target===document.body||e.target===cv)){e.preventDefault();if(!e.repeat)T.taste?.()}});
addEventListener('resize',flaeche);document.addEventListener('visibilitychange',()=>{if(document.hidden){T.weg?.();ac?.suspend?.()}else{ac?.resume?.();T.knoepfe?.()}});
async function start(o){Object.assign(T,o);tonBild();await document.fonts.load('40px "Dela Gothic One"','LATTE 0123').catch(()=>{});T.knoepfe?.();flaeche();T.knoepfe?.();requestAnimationFrame(bild);T.bereit?.();window.READY=1}
