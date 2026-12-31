// Seite zum Videodreh: Laden, Ton, Knöpfe, Fame und Abspann. Der Film selbst steht in film.js
import {film} from './film.js';
const $=i=>document.getElementById(i),ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}},jl=(k)=>{try{return JSON.parse(ls(k)||'null')}catch{return null}};
const Q=new URLSearchParams(location.search),stadt=jl('stadt')||{},name=String(jl('latte-name')||'').slice(0,14)||'Du';
const VOR={michelle:[1,9,2,0,0,0,10,9,10,4,10,1,0,0,0,0,0],latte:[0,8,1,0,4,1,4,1,4,3,4,0,2,1,0,0,0],jade:[0,1,0,3,0,0,0,3,7,3,1,0,1,0,0,0,0],gaggi:[0,0,3,1,3,0,0,0,3,1,10,3,7,0,0,0,0],anwalt:[1,3,0,0,0,0,0,2,10,0,10,1,1,0,0,0,0],samshel:[0,4,6,0,0,2,5,1,9,0,1,3,6,1,0,0,0],sevderus:[1,4,3,0,0,4,0,4,0,2,0,13,3,0,0,0,0],becher:[0,13,0,2,0,9,3,0,3,1,1,0,2,0,0,0,0],benno:[0,2,5,0,0,6,3,5,1,0,1,0,0,1,0,0,0]};let fig=Array.isArray(stadt.ich)&&stadt.ich.length>=14?stadt.ich:VOR[stadt.figur]||VOR.latte;
const mobil=matchMedia('(pointer:coarse)').matches,schwach=(navigator.deviceMemory&&navigator.deviceMemory<4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4&&mobil);let stufe=Q.has('q')?+Q.get('q'):schwach?0:mobil?1:2;
let f=null,ac=null,buf=null,src=null,t0=0,laeuft=false,pause=0,fertig=false,wach=null;
const ton=()=>ls('lattesound')!=='off';
const cv=$('film'),dpr=()=>Math.min(devicePixelRatio||1,stufe>1?1.5:stufe?1.5:1.1);
const groesse=()=>{if(f)f.groesse(innerWidth,innerHeight,dpr())};
const sag=t=>{$('los').textContent=t},pause_=ms=>new Promise(r=>setTimeout(r,ms));
async function laden(){
  // Ton schon beim Laden entpacken, damit «Action!» sofort startet
  const lied=fetch('../lied.mp3').then(r=>{if(!r.ok)throw new Error('lied '+r.status);return r.arrayBuffer()}).then(async a=>{const O=window.OfflineAudioContext||window.webkitOfflineAudioContext;try{buf=await new O(2,44100,44100).decodeAudioData(a.slice(0))}catch{}return a}).catch(()=>null);
  f=await film({leinwand:cv,weg:'./',stufe,figur:fig,fort:p=>{$('bal').style.width=Math.round(p*70)+'%'}});groesse();
  // Alle Kulissen einmal zeichnen, damit im Film nichts ruckelt
  const L=[.5,4.5,8.6,21.5,26.5,34.5,37.5,60.5,62.8,56.7];sag('Licht wird eingerichtet');await pause_(40);
  // Shader und Kulissen in kleiner Auflösung vorwärmen. Erst danach das Gerät messen.
  f.setzSkala(.38);
  for(const [i,b] of L.entries()){f.male(f.V0+b*f.TAKT,0);f.r.info.reset();$('bal').style.width=70+Math.round((i+1)/L.length*26)+'%';await pause_(30)}
  f.setzSkala(1);
  // Messen, wie schnell das Gerät ist, und die Auflösung gleich passend setzen
  const g=f.r.getContext(),px=new Uint8Array(4),mess=()=>{const t=performance.now();for(let i=0;i<2;i++)f.male(f.V0+56.72*f.TAKT,0);g.readPixels(0,0,1,1,g.RGBA,g.UNSIGNED_BYTE,px);f.r.info.reset();return(performance.now()-t)/2};mess();const ms=mess();if(mobil&&ms>26)f.setzSkala(ms>70?.5:ms>42?.66:.8);
  window.__lied=await Promise.race([lied,pause_(9000)]);f.male(f.V0+(stufe>1?20.4:56.75)*f.TAKT,0);f.r.info.reset();$('bal').style.width='100%';document.body.classList.add('bereit');$('los').disabled=false;sag('Action!')}
// Uhr: normal der Ton, ohne laufenden Ton die Systemzeit
let u0=0;const jetzt=()=>{if(!laeuft)return 0;const s=(performance.now()-u0)/1000;if(ac&&src&&ac.state==='running'){const a=Math.max(0,ac.currentTime-t0-(ac.outputLatency||0));if(Math.abs(a-s)>.05)u0=performance.now()-a*1000;return a}return s};
function klang(ab){if(!buf||!ac)return;try{src?.stop()}catch{}src=ac.createBufferSource();src.buffer=buf;const g=ac.createGain();g.gain.value=ton()?.9:0;src.connect(g).connect(ac.destination);f.klang=g;t0=ac.currentTime+.06-ab;src.start(ac.currentTime+.06,ab)}
function start(ab=0){if(!f)return;u0=performance.now()-ab*1000;laeuft=true;fertig=false;Object.assign(f.SP,{art:'',seit:-99,pkt:0,tr:0,n:0,nahT:undefined});document.body.className='bereit spielt';fame(0);
  try{ac??=new (window.AudioContext||window.webkitAudioContext)();const los=()=>klang((performance.now()-u0)/1000);const r=ac.resume();if(buf){if(ac.state==='running')los();else(r||Promise.resolve()).then(los,()=>{})}else if(window.__lied)ac.decodeAudioData(window.__lied.slice(0)).then(b=>{buf=b;los()},()=>{})}catch{}
  try{navigator.wakeLock?.request('screen').then(w=>wach=w,()=>{})}catch{}}
// ---- Knöpfe im Takt
let anz=0;const fame=n=>{anz=n;$('fame').textContent=Math.round(n)};
const tipp=(a,e)=>{e?.preventDefault();if(!laeuft||fertig)return;const g=f.druck(a),b=document.querySelector('[data-a="'+a+'"]');fame(f.SP.pkt);b.classList.remove('gut','spitze');void b.offsetWidth;if(g)b.classList.add(g>1?'spitze':'gut');navigator.vibrate?.(g>1?18:8);const p=document.createElement('i');p.className='plus'+(g>1?' top':'');p.textContent=g>1?'Im Takt!':g?'+6':'+2';b.append(p);setTimeout(()=>p.remove(),700)};
document.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('pointerdown',e=>tipp(b.dataset.a,e)));
addEventListener('keydown',e=>{const a={1:'tanz',2:'flagge',3:'zeichen',4:'nah'}[e.key];if(a&&!e.repeat)tipp(a);if(e.key==='Escape')location.href='../'});
$('los').onclick=()=>start(+(Q.get('b')||0)*2.526);$('zu').onclick=()=>location.href='../';$('ton').onclick=()=>{ls('lattesound',ton()?'off':'on');tonBild();if(f?.klang)f.klang.gain.value=ton()?.9:0};const tonBild=()=>$('ton').classList.toggle('aus',!ton());tonBild();
$('nochmal').onclick=()=>start(0);$('heim').onclick=()=>location.href='../';
// ---- Abspann
const RANG=[[0,'Statist'],[250,'Komparse'],[600,'Nebenrolle'],[1100,'Publikumsliebling'],[1800,'Hauptrolle'],[2600,'Superstar']];
function abspann(){fertig=true;laeuft=false;try{wach?.release()}catch{}const p=Math.round(f.SP.pkt),r=RANG.findLast(q=>p>=q[0])[1],alt=jl('dreh')||{},best=Math.max(alt.b||0,p);ls('dreh',JSON.stringify({n:(alt.n||0)+1,b:best}));document.body.className='bereit ende';$('rolle').textContent=r;$('wer').textContent=name;$('pkt').textContent=p;$('neu').hidden=!(p>(alt.b||0)&&p>0);if(window.BOARD&&p>(alt.b||0))try{BOARD.result(document.createElement('div'),'dreh','fame',p)}catch{}}
// ---- Bildschleife mit angepasster Auflösung
let lz=0,sum=0,nb=0,tz=0;
function bild(z){requestAnimationFrame(bild);if(!f)return;const d=z-lz;lz=z;if(document.hidden)return;
  if(laeuft){const s=jetzt();if(s>=f.ENDE-.05)return abspann();f.male(s,s);f.r.info.reset();const u=(f.Z.s%1+1)%1;document.documentElement.style.setProperty('--t',u.toFixed(3));const ti=Math.floor(s*25);if(ti!==tz){tz=ti;const q=n=>String(Math.floor(n)).padStart(2,'0');$('tc').textContent='00:'+q(s/60)+':'+q(s%60)+':'+q(ti%25)}
    $('titel').classList.toggle('an',f.Z.b>.7&&f.Z.b<2);
    if(d<200){sum+=d;nb++}if(nb>=30){const m=sum/nb;nb=sum=0;const k=f.skala();if(m>30&&k>.5)f.setzSkala(Math.max(.5,k*(m>45?.78:.88)));else if(m<18.5&&k<1)f.setzSkala(Math.min(1,k*1.08))}}
  else if(!mobil&&!fertig&&document.body.classList.contains('bereit')){const s=f.V0+(20.4+(z*.00012)%1.4)*f.TAKT;f.male(s,z/1000);f.r.info.reset()}}
addEventListener('resize',groesse);document.addEventListener('visibilitychange',()=>{if(!ac||!laeuft)return;document.hidden?ac.suspend():ac.resume()});
const geht=(()=>{try{const g=document.createElement('canvas').getContext('webgl2');return !!g&&!!g.getExtension('EXT_color_buffer_float')||!!g&&!!g.getExtension('EXT_color_buffer_half_float')}catch{return false}})();
if(geht)laden().then(()=>requestAnimationFrame(bild)).catch(e=>{console.error(e);kaputt(e)});else kaputt('WebGL2 fehlt');
function kaputt(e){const m=document.createElement('p');m.style.cssText='margin:0;opacity:.6;font-size:12px;text-align:center;max-width:300px;overflow-wrap:anywhere';m.textContent=String(e?.message||e||'').slice(0,160);$('vorn').append(m);$('los').textContent='Geht auf diesem Gerät nicht';const a=jl('dreh')||{};ls('dreh',JSON.stringify({n:(a.n||0)+1,b:a.b||0}));$('los').disabled=false;$('los').onclick=()=>location.href='../'}
window.DF=()=>f;
