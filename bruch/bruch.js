// Steinbruch: Ereignis mit dem Kräutermann. Film A (Weg), Minispiel (fünf Wurzeln ausreissen), Film B (Bergsturz, Dunkelheit, Spital).
// Alle Bilder sind vorgerechnet (werkzeug/bruch), hier laufen nur Ablauf, Zug am Bonsai und Ton. Am Schluss zählt localStorage.bruch eins hoch, die Stadt übernimmt es in S.kr.
(()=>{
'use strict';
const $=i=>document.getElementById(i),ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}},ton=()=>ls('lattesound')!=='off',Q=new URLSearchParams(location.search);
const V='?v=1',FA=$('fa'),FB=$('fb'),ZC=$('zug'),zc=ZC.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Je Wurzel: SPANN Bilder von locker bis kurz vor dem Riss, danach RISS Bilder Riss. Richtung, in die gezogen wird
const SPANN=9,RISS=6,WURZEL=[[-1,0],[1,0],[0,1],[-1,0],[0,-1]],N=WURZEL.length*(SPANN+RISS);
// Untertitel: von, bis (Sekunden im Film), Text
const TEXT={a:[[6.8,8.9,'Da! Bonsi!']],b:[[.9,2.2,'Super! Bonsi!'],[12.4,14.2,'Bonsi?'],[22.3,24,'Latte?'],[26.2,28.3,'Morgen wieder?']],spiel:[[.3,2.4,'Grabi!']]};
const jl=k=>{try{return JSON.parse(ls(k)||'null')}catch{return null}};
let ac=null,laut=null,kl={},bilder=[],stand='vor',wach=null;
const heim=()=>location.href='../';
// ---- Laden: alles als Blob, damit nichts nachlädt
let anteil=[0,0,0,0];const zeigLaden=()=>$('bal').style.width=Math.round((anteil[0]*.25+anteil[1]*.45+anteil[2]*.25+anteil[3]*.05)*100)+'%';
async function hol(u,i){const r=await fetch(u+V);if(!r.ok)throw new Error(u+' '+r.status);const n=+r.headers.get('content-length')||0;if(!r.body||!n){const b=await r.blob();anteil[i]=1;zeigLaden();return b}const l=r.body.getReader(),t=[];let g=0;for(;;){const {done,value}=await l.read();if(done)break;t.push(value);g+=value.length;anteil[i]=Math.min(1,g/n);zeigLaden()}anteil[i]=1;zeigLaden();return new Blob(t,{type:r.headers.get('content-type')||''})}
const film=async(v,u,i)=>{const b=await hol(u,i);v.src=URL.createObjectURL(b.type.startsWith('video')?b:new Blob([b],{type:'video/mp4'}));await new Promise((r,x)=>{v.onloadeddata=r;v.onerror=()=>x(new Error('Film'));setTimeout(r,6000);v.load()})};
// Die Zugbilder liegen in einer Datei: Köpfe der Länge nach, dahinter die Bilder
async function zugbilder(){const b=await hol('zug.bin',2),a=await b.arrayBuffer(),d=new DataView(a),n=d.getUint32(0,true);let o=4+n*4;const l=[];for(let i=0;i<n;i++){const g=d.getUint32(4+i*4,true);l.push(new Blob([new Uint8Array(a,o,g)],{type:'image/webp'}));o+=g}
 bilder=await Promise.all(l.map(q=>new Promise((r,x)=>{const m=new Image();m.onload=()=>r(m);m.onerror=()=>x(new Error('Bild'));m.src=URL.createObjectURL(q)})))}
let roh=null;async function klaenge(){const b=await hol('klang.m4a',3);roh=await b.arrayBuffer()}
// Klangbogen: ein Tonstück, darin die Abschnitte [Anfang, Dauer]
const BOGEN={knarz:[0,2.4],riss0:[2.5,.8],riss1:[3.4,.8],riss2:[4.3,.8],kies0:[5.2,.6],kies1:[5.9,.6],grollen:[6.6,4],wind:[10.7,5]};
async function tonAn(){try{ac??=new (window.AudioContext||window.webkitAudioContext)();ac.resume();if(!laut){laut=ac.createGain();laut.gain.value=ton()?1:0;laut.connect(ac.destination)}if(!kl.b&&roh)kl.b=await ac.decodeAudioData(roh.slice(0))}catch{}}
const spiel=(k,g=1,r=1,schleife=false)=>{if(!ac||!kl.b)return null;const s=ac.createBufferSource(),v=ac.createGain(),[a,d]=BOGEN[k];s.buffer=kl.b;s.playbackRate.value=r;v.gain.value=g;s.connect(v).connect(laut);if(schleife){s.loop=true;s.loopStart=a+.05;s.loopEnd=a+d-.05;s.start(0,a+.05)}else s.start(0,a,d);return{s,v}};
const tonBild=()=>{$('ton').classList.toggle('aus',!ton());FA.muted=FB.muted=!ton();if(laut)laut.gain.value=ton()?1:0};
$('ton').onclick=()=>{ls('lattesound',ton()?'off':'on');tonBild();tonAn()};$('zu').onclick=heim;
// ---- Bühne
const lage=()=>document.body.classList.toggle('quer',innerWidth/innerHeight>.8);addEventListener('resize',lage);lage();
const zeig=e=>{for(const q of [FA,ZC,FB])q.classList.toggle('an',q===e)};
const rc=$('rand').getContext('2d');let randT=0;
function wort(l,z){const q=l.find(([a,b])=>z>=a&&z<b),e=$('wort');if(q){if(e.dataset.s!==q[2]){e.textContent=q[2];e.dataset.s=q[2]}e.classList.add('an')}else{e.classList.remove('an');delete e.dataset.s}}
function spielFilm(v,k){return new Promise(r=>{stand=k;document.body.classList.add('film');document.body.classList.remove('spiel');v.currentTime=0;zeig(v);let fertig=0;const ende=()=>{if(!fertig){fertig=1;r()}};v.onended=ende;v.onerror=ende;
 // Läuft der Film mit Ton nicht an, dann ohne
 const p=v.play();p&&p.catch(()=>{v.muted=true;$('ton').classList.add('aus');v.play().catch(ende)})})}
// ---- Minispiel
const G={i:0,z:0,halt:0,riss:-1,x0:0,y0:0,dx:0,dy:0,an:false,t:0,knarz:null,groll:null};
const zieher=()=>{const [x,y]=WURZEL[G.i]||[0,0];$('pfeil').style.transform='rotate('+Math.atan2(y,x)*180/Math.PI+'deg)'};
let spielFertig=null;
function minispiel(){return new Promise(r=>{stand='spiel';spielFertig=r;Object.assign(G,{i:0,z:0,halt:0,riss:-1,t:0,an:false,dx:0,dy:0});zieher();male(0);zeig(ZC);document.body.classList.remove('film');document.body.classList.add('spiel');G.wind=spiel('wind',.5,1,true)})}
function male(f,wx=0,wy=0,gr=1,dreh=0){const a=Math.max(0,Math.min(N-1,Math.floor(f))),b=Math.min(N-1,a+1),u=f-a,W=ZC.width,H=ZC.height;if(!bilder[a])return;zc.save();zc.translate(W/2+wx,H/2+wy);zc.rotate(dreh);zc.scale(gr,gr);zc.globalAlpha=1;zc.drawImage(bilder[a],-W/2,-H/2,W,H);if(u>.02){zc.globalAlpha=u;zc.drawImage(bilder[b],-W/2,-H/2,W,H)}zc.restore()}
addEventListener('pointerdown',e=>{if(stand!=='spiel'||e.target.closest('button'))return;e.preventDefault();G.an=true;G.id=e.pointerId;G.x0=e.clientX;G.y0=e.clientY;G.dx=G.dy=0;tonAn()});
addEventListener('pointermove',e=>{if(!G.an||e.pointerId!==G.id)return;G.dx=e.clientX-G.x0;G.dy=e.clientY-G.y0});
for(const k of ['pointerup','pointercancel'])addEventListener(k,e=>{if(e.pointerId===G.id){G.an=false;G.dx=G.dy=0}});
const TASTE={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
addEventListener('keydown',e=>{if(e.key==='Escape')return heim();const q=TASTE[e.key];if(q&&stand==='spiel'){e.preventDefault();G.an=true;G.id='t';G.dx=q[0]*999;G.dy=q[1]*999}});addEventListener('keyup',e=>{if(TASTE[e.key]&&G.id==='t'){G.an=false;G.dx=G.dy=0}});
function takt(dt){G.t+=dt;const j=G.i*(SPANN+RISS);
 if(G.riss>=0){G.riss+=dt/.42;const f=j+SPANN-1+Math.min(1,G.riss)*RISS;const k=Math.exp(-G.riss*3.2)*(RM?.2:1),w=Math.sin(G.t*71)*k;male(Math.min(f,j+SPANN+RISS-1),w*11,Math.cos(G.t*63)*k*9,1.02+k*.03,w*.006);if(G.riss>=1.25){G.riss=-1;G.z=0;G.halt=0;G.i++;if(G.an){G.x0+=G.dx;G.y0+=G.dy;G.dx=G.dy=0;if(G.id==='t')G.an=false}if(G.i>=WURZEL.length){stand='zwischen';document.body.classList.remove('spiel');G.wind?.v.gain.setTargetAtTime(0,ac.currentTime,.2);return spielFertig()}zieher()}return}
 const [x,y]=WURZEL[G.i],weg=Math.min(innerWidth,innerHeight)*.30,p=G.an?Math.max(0,Math.min(1.1,(G.dx*x+G.dy*y)/weg)):0;
 // Zäh: Die Wurzel gibt nur langsam nach, je länger man zieht, desto weiter
 if(p>.25)G.halt+=dt*p;else G.halt=Math.max(0,G.halt-dt*2.5);const grenze=.42+G.halt*(.41-G.i*.02),ziel=Math.min(p*1.02,grenze);G.z+=(ziel-G.z)*(1-Math.exp(-dt*(ziel>G.z?6.5:9)));
 const zi=G.z*G.z*(RM?.15:1),wx=(Math.sin(G.t*53)+Math.sin(G.t*37.3))*2.1*zi+x*G.z*9,wy=(Math.cos(G.t*47)+Math.sin(G.t*61))*2.1*zi+y*G.z*9;
 male(j+Math.min(.999,G.z)*(SPANN-1),wx+Math.sin(G.t*.9)*2.4,wy+Math.cos(G.t*.7)*2.8,1.02+G.z*.012,Math.sin(G.t*41)*.0012*zi);
 document.body.classList.toggle('haelt',G.z>.12);$('kraft').style.strokeDasharray=Math.max(.01,Math.min(1,G.z)*364)+' 400';
 if(G.z>.1&&!G.knarz)G.knarz=spiel('knarz',0,.9+G.i*.05,true);if(G.knarz){G.knarz.v.gain.value=Math.min(1,G.z*1.15)*.75;G.knarz.s.playbackRate.value=.75+G.z*.55+G.i*.03;if(G.z<.06){try{G.knarz.s.stop()}catch{}G.knarz=null}}
 if(G.z>.55&&Math.random()<dt*9)navigator.vibrate?.(6);
 if(G.z>=.975){G.riss=0;try{G.knarz?.s.stop()}catch{}G.knarz=null;spiel('riss'+G.i%3,1,.92+Math.random()*.16);setTimeout(()=>spiel('kies'+G.i%2,.35+G.i*.13,.8+Math.random()*.4),260);navigator.vibrate?.([28,30,55]);$('kraft').style.strokeDasharray='0 400';
  // Der Berg hat es gehört
  if(G.i>=1){if(!G.groll)G.groll=spiel('grollen',0,.8,true);G.groll?.v.gain.setTargetAtTime([0,.10,.22,.42,.75][G.i],ac.currentTime+.3,.5)}}}
// ---- Ablauf
let lz=0;function lauf(z){requestAnimationFrame(lauf);const dt=Math.min(.05,(z-lz)/1000);lz=z;if(stand==='spiel')takt(dt);if(stand==='a')wort(TEXT.a,FA.currentTime);else if(stand==='b')wort(TEXT.b,FB.currentTime);else if(stand==='spiel')wort(TEXT.spiel,G.t);else wort([],0);
 if(document.body.classList.contains('quer')&&z-randT>90){randT=z;const q=stand==='a'?FA:stand==='b'?FB:stand==='spiel'?ZC:null;if(q)try{rc.drawImage(q,0,0,54,96)}catch{}}}
async function start(){if(stand!=='vor')return;stand='los';tonAn();try{navigator.wakeLock?.request('screen').then(w=>wach=w,()=>{})}catch{}
 // Film B im selben Fingertipp freischalten, damit er später mit Ton startet
 FB.muted=true;const p=FB.play();p&&p.then(()=>{if(stand!=='b'){FB.pause();FB.currentTime=0}FB.muted=!ton()},()=>{FB.muted=!ton()});
 const a=spielFilm(FA,'a');document.body.classList.add('los');await a;await minispiel();G.groll?.v.gain.setTargetAtTime(0,ac.currentTime+.8,.5);setTimeout(()=>{try{G.groll?.s.stop();G.wind?.s.stop()}catch{}},4000);
 const b=spielFilm(FB,'b');await b;stand='fertig';ls('bruch',String(Math.max(+ls('bruch')||0,+(jl('stadt')?.kr||0))+1));$('weiss').classList.add('an');try{wach?.release()}catch{}setTimeout(heim,650)}
document.addEventListener('visibilitychange',()=>{const v=stand==='a'?FA:stand==='b'?FB:null;if(document.hidden){v?.pause();ac?.suspend()}else{v?.play().catch(()=>{});ac?.resume()}});
$('los').onclick=start;tonBild();requestAnimationFrame(lauf);
Promise.all([film(FA,'a.mp4',0),film(FB,'b.mp4',1),zugbilder(),klaenge()]).then(()=>{document.body.classList.add('bereit');const l=$('los');l.disabled=false;l.textContent='Mitgehen';window.BRUCH_BEREIT=1}).catch(e=>{console.error(e);const l=$('los');l.disabled=false;l.textContent='Nochmals laden';l.onclick=()=>location.reload()});
window.BRUCH={G,start,get stand(){return stand},FA,FB};
})();
