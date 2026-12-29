// Wer ist gerade da? Jede offene Seite meldet alle 25 Sekunden ihren Ort über dasselbe Netz wie Ranglisten und Nachbarn.
// In der Stadt sieht man so, wer online ist, trifft sich im Casino und im Item-Shop und grüsst mit festen Sprüchen.
// Übertragen wird nur die Nummer des Spruchs, nie freier Text. Neue Sprüche nur hinten anhängen, die Nummern sind Teil des Netzformats.
// Stadt: <script src="live/live.js" data-stadt>. Spielseiten binden die Datei ohne data-stadt ein und melden nur ihren Ort.
window.LIVE=(()=>{
'use strict';
const N=window.BOARD?.NETZ;if(!N)return null;
const STADT=document.currentScript?.hasAttribute('data-stadt'),TAG='lattenstadt1-live',ALLE=25e3,WEG=75e3,MUEDE=6e5;
const SPRUCH=['Hoi!','Sali zäme!','Latte?','Wie gohts?','Läuft.','Ja!','Nei.','Haha!','Krass!','Merci!','Schöns Huus!','Geili Chappe!','Chunnsch is Casino?','Chunnsch in Shop?','Wer spielt Poker?','Wer isch Nummer 1?','Ich bi pleite.','De Sozi chunnt!','DEA! Renn!','Ranzepfiife!','Hopp Lozärn!','Guete Rutsch!','Guet Nacht.','Tschüss zäme!'];
const lies=k=>{try{return localStorage.getItem(k)}catch{return null}},setz=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const aus=()=>lies('latte-live-aus')==='1',ich=()=>N.clean(lies('latte-name'));
// Jede Meldung ersetzt die vorherige, darum muss ihre Zeit immer grösser sein als die letzte
const zeit=()=>{const j=Math.floor(Date.now()/1000),a=+lies('latte-live-t')||0,z=a>=j&&a<j+40?a+1:j;setz('latte-live-t',z);return z};
const tags=()=>[['t',TAG],['expiration',String(Math.floor(Date.now()/1000)+600)]];
const melde_=o=>{const z=zeit();(N.ruf?N.ruf(TAG,o,tags(),z):N.schreib(TAG,o,tags())).catch(()=>{})};
let regung=Date.now();for(const k of ['pointerdown','keydown'])addEventListener(k,()=>{regung=Date.now()},{passive:true,capture:true});
if(!STADT){ // ===== Spielseite =====
  const spiel=location.pathname.match(/\/([\w-]+)\/(?:index\.html)?$/)?.[1];if(!spiel)return null;let war=false;
  const an=()=>{let s;try{s=JSON.parse(lies('stadt')||'null')}catch{}if(!s?.figur||!ich()||aus()||document.hidden||Date.now()-regung>MUEDE)return weg();war=true;melde_({n:ich(),f:s.figur,...(Array.isArray(s.ich)?{c:s.ich}:{}),o:spiel})},weg=()=>{if(war){war=false;melde_({n:ich(),o:''})}};
  setTimeout(an,1200);setInterval(an,ALLE);document.addEventListener('visibilitychange',()=>document.hidden?weg():an());addEventListener('pagehide',weg);return{an}}
// ===== Stadt =====
const da=new Map();let letzt=0,sig='',gesagt=null,sprT=0,ziel_='';
const okZ=(v,a,b)=>typeof v==='number'&&isFinite(v)&&v>=a&&v<=b,RAUM={casino:[0,28],laden:[-6.2,6.2]},TISCH=['buch','roulette','blackjack','poker','plinko','drache'];
const HAUS={jacht:'hafen',rutsche:'lido',laden:'laden',casino:'casino'};
const sp=o=>{for(const k of ORD)for(const s of GEB[k].sp)if(s[0]===o)return[k,s[1]];return null},hausVon=o=>TISCH.includes(o)?'casino':HAUS[o]||sp(o)?.[0]||null;
const wo_=o=>({stadt:'In der Stadt',casino:'Im Casino',laden:'Im Item-Shop',jacht:'Auf dem See',rutsche:'Im Strandbad',buch:'Casino, Automat',roulette:'Casino, Roulette',blackjack:'Casino, Blackjack',poker:'Casino, Poker',plinko:'Casino, Plinko',drache:'Casino, Drachenflug'}[o]||(sp(o)?'Spielt '+sp(o)[1]:'Unterwegs'));
function ort(){if(!S||document.body.classList.contains('start'))return null;const B=document.body.classList;
  if(B.contains('imCasino')&&SAAL.ich){const i=SAAL.ich,z=i.pfad?.at(-1);return{o:'casino',p:z||[i.u,i.v]}}
  if(LADEN.R){const i=LADEN.R.ich,z=i.w.at(-1);return{o:'laden',p:z||[i.u,i.v]}}
  return{o:mode==='jacht'?'jacht':mode==='rutsche'?'rutsche':'stadt'}}
const rund_=x=>Math.round(x*100)/100;
function senden(){const q=ort();if(!q||aus()||!ich())return;letzt=Date.now();sig=q.o;sP=q.p;melde_({n:ich(),f:S.figur,...(okFigur(S.ich)?{c:S.ich}:{}),o:q.o,...(q.p?{p:q.p.map(rund_)}:{}),...(gesagt&&Date.now()-gesagt[1]<6e3?{w:gesagt}:{})})}
let sP=null,drin=false;const abmelden=()=>{if(!drin)return;drin=false;sig='';melde_({n:ich(),o:''})};
function empfang(e){let o;try{o=JSON.parse(e.content)}catch{return}if(!o||typeof o!=='object')return;const alt=da.get(e.pubkey);if(alt&&e.created_at<=alt.z)return;if(e.created_at*1000<Date.now()-WEG)return;
  const n=N.clean(o.n);if(!n||N.gesperrt(e.pubkey,n,e.created_at*1000)||n.toLowerCase()===ich().toLowerCase())return;
  if(!o.o){if(alt){da.delete(e.pubkey);zeigen()}return}
  if(typeof o.o!=='string'||!/^[a-z-]{2,14}$/.test(o.o)||!FIGUR.includes(o.f))return;const c0=o.c?voll(o.c):null,eigen=okFigur(c0)?c0:null,d=(eigen||VOR[o.f]||VOR.latte).slice();
  if(!alt&&da.size>=24)return;const q=alt||{key:e.pubkey,n:da.size*3+7,r:1,weg:0,pfad:[],w:[],live:1};const vor=q.o;
  Object.assign(q,{z:e.created_at,at:Date.now(),name:n,d,becher:!eigen&&o.f==='becher',o:o.o});q.schild=n;
  const R=RAUM[o.o],p=R&&Array.isArray(o.p)&&okZ(o.p[0],...R)&&okZ(o.p[1],...R)?[o.p[0],o.p[1]]:null;
  // Etwas versetzt, damit sich zwei am gleichen Punkt nicht verdecken
  if(p){const h=hash(q.n+n.length*3)*TAU;p[0]+=cos(h)*.55;p[1]+=sin(h)*.55;if(vor!==o.o||q.u===undefined){q.u=p[0];q.v=p[1];q.pfad=[];q.w=[]}else if(!q.zl||Math.hypot(p[0]-q.zl[0],p[1]-q.zl[1])>.2)q.neu=p;q.zl=p}
  da.set(e.pubkey,q);if(vor!==o.o)zeigen();
  const w=o.w;if(Array.isArray(w)&&Number.isInteger(w[0])&&SPRUCH[w[0]]&&okZ(w[1],Date.now()-3e4,Date.now()+3e4)&&w[1]>(q.wz||0)){const zuSchnell=Date.now()-(q.wt||0)<900;q.wz=w[1];if(!zuSchnell){q.wt=Date.now();hoeren(q,SPRUCH[w[0]],typeof w[2]==='string'&&w[2]===BOARD.me.slice(0,16))}}}
const strasse=q=>spieler.find(s=>s.id===q.key),imBild=f=>{const [x,y]=zuS(...P3(...wo(f)));return x>20&&x<W-20&&y>90&&y<HH-60};
// Ein Spruch kommt an: über der Figur, wenn man sie sieht, sonst als Meldung oben
function hoeren(q,s,mir){const O=ort();if(!O||mode==='kampf'||mode==='battle')return;
  if(O.o==='casino'&&q.o==='casino'&&!SAAL.H.nah){SAAL.H.sag(q,s,3.800);if(!mir)return}
  else if(O.o==='laden'&&q.o==='laden'){q.satz=s;q.red=3.800;if(!mir){STIMME.sprich(s,q.name);return}}
  else if(mode==='stadt'&&q.o==='stadt'){const f=strasse(q);if(f){f.satz=s;f.red=4;f.w=max(f.w||0,3.500);if(imBild(f)&&!mir)return}}
  meldung(q,s);STIMME.sprich(s,q.name)}
function meldung(q,s,eig){const T=$('liveT'),b=document.createElement('button'),i=document.createElement('img'),n=document.createElement('b'),x=document.createElement('span');i.alt='';i.src=eig?kerlURL(ichD()):kerlURL(q.d,q.becher);n.textContent=eig?'Du':q.name;x.textContent=s;b.append(i,n,x);b.onclick=()=>{b.remove();if(!eig)oeffnen(q.key)};T.prepend(b);while(T.children.length>3)T.lastChild.remove();setTimeout(()=>b.remove(),eig?2200:6000)}
function sagen(i,an){const j=Date.now();if(j-sprT<1300||aus())return;sprT=j;gesagt=[i,j,...(an?[an.slice(0,16)]:[])];const s=SPRUCH[i],O=ort();senden();
  if(O?.o==='casino'){SAAL.H.sag(SAAL.ich,s,3.400)}else if(O?.o==='laden'){Object.assign(LADEN.R.ich,{satz:s,red:3.400});STIMME.sprich(s,ich())}
  else{const f=ichL();if(f){f.satz=s;f.red=3.500;f.w=max(f.w||0,3)}if(mode!=='stadt'||!f||!imBild(f)){meldung(null,s,1);STIMME.sprich(s,ich());if(f)f.laut=s}}
  if(!S.lgr||S.lgr!==new Date().toDateString()){S.lgr=new Date().toDateString();LH.ziel(S,'reden',1);save()}zu()}
// ===== Bedienung =====
document.head.insertAdjacentHTML('beforeend',`<style>#liveB{position:fixed;z-index:4;left:var(--left,10px);top:calc(var(--top,10px) + 66px);width:50px;height:50px;border-radius:17px;border:2px solid #fff5da;background:#14304a;box-shadow:0 3px 0 #061827;display:grid;place-items:center;padding:0}#liveB[hidden]{display:none}#liveB svg{width:27px;height:27px}#liveB i{position:absolute;right:-7px;top:-7px;min-width:22px;height:22px;box-sizing:border-box;padding:0 5px;border-radius:12px;background:#28b45a;border:2px solid #fff;color:#fff;font:800 12px/18px system-ui,sans-serif;font-style:normal}
body.zu:not(.imCasino):not(.imLaden) #liveB,body.start #liveB,body.imKeller #liveB,body.casShow #liveB,body.casTanz #liveB{display:none}body.imCasino #liveB{top:calc(env(safe-area-inset-top,0px) + 116px);left:max(10px,env(safe-area-inset-left,0px))}body.imLaden #liveB{top:calc(env(safe-area-inset-top,0px) + 62px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px}
#liveT{position:fixed;z-index:9;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 66px);display:grid;gap:6px;justify-items:center;pointer-events:none;width:min(400px,calc(100vw - 140px))}#liveT button{pointer-events:auto;display:flex;align-items:center;gap:7px;max-width:100%;min-height:44px;padding:4px 14px 4px 5px;border-radius:23px;border:2px solid #14304a;background:#fffaf0;color:#14304a;box-shadow:0 3px 0 #061827;font:700 14px/1.2 system-ui,sans-serif;animation:liveRein .25s}#liveT img{width:34px;height:34px;border-radius:50%;background:#bfe4f0;object-fit:cover;object-position:50% 20%}#liveT b{color:#1f7a44;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#liveT span{white-space:nowrap}@keyframes liveRein{from{transform:translateY(-14px);opacity:0}}
#liveV{position:fixed;inset:0;z-index:10;display:none;align-items:flex-end;justify-content:center;background:#06182766}#liveV.on{display:flex}#liveS{width:min(480px,100vw);max-height:min(78vh,620px);box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;background:#fffaf0;border:2.500px solid #14304a;border-bottom:0;color:#14304a;font-family:system-ui,sans-serif;animation:liveHoch .22s}@keyframes liveHoch{from{transform:translateY(40px);opacity:.3}}
#liveS .lk{display:flex;align-items:center;justify-content:space-between}#liveS .lk b{font-size:20px;font-weight:900}#liveS .lk button{width:44px;height:44px;margin:-6px -4px -6px 0;border:0;border-radius:50%;background:#ece4d4;color:#14304a;font:900 17px system-ui}
#liveS .lp{display:flex;gap:8px;overflow-x:auto;flex:none;padding:2px 2px 6px}#liveS .lp button{flex:none;display:flex;align-items:center;gap:8px;min-height:50px;padding:4px 13px 4px 6px;border-radius:16px;border:2px solid #d6cbb2;background:#fff;color:#14304a;text-align:left;font:800 14px/1.2 system-ui}#liveS .lp button.an{border-color:#1f8a4a;background:#e8f8ea}#liveS .lp img{width:38px;height:38px;border-radius:12px;background:#bfe4f0;object-fit:cover;object-position:50% 20%}#liveS .lp small{display:block;font:600 12px/1.3 system-ui;color:#4a6472}
#liveS .lh{min-height:48px;border-radius:14px;border:0;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 16px system-ui}#liveS .lh[hidden]{display:none}
#liveS .lw{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px;overflow-y:auto;min-height:0;overscroll-behavior:contain;padding:1px 1px 3px}#liveS .lw button{min-height:46px;border-radius:14px 14px 14px 5px;border:2px solid #14304a;background:#fff;color:#14304a;font:750 14px/1.2 system-ui;padding:4px 7px}#liveS .lw button:active{background:#dff2e4}#liveS .lw.matt{opacity:.35;pointer-events:none}
#liveS .ls{display:flex;align-items:center;justify-content:space-between;min-height:44px;border:0;background:none;color:#14304a;font:700 14px system-ui;padding:0 2px;flex:none}#liveS .ls i{width:46px;height:27px;border-radius:14px;background:#b8b0a0;position:relative}#liveS .ls i:after{content:'';position:absolute;left:3px;top:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:left .15s}#liveS .ls[aria-checked=true] i{background:#28a455}#liveS .ls[aria-checked=true] i:after{left:22px}
@media(orientation:landscape) and (max-height:520px){#liveV{align-items:stretch;justify-content:flex-end}#liveS{width:min(430px,60vw);max-height:none;border-radius:24px 0 0 24px;border:2.500px solid #14304a;border-right:0;padding-right:calc(14px + env(safe-area-inset-right,0px))}#liveB{width:44px;height:44px;top:calc(var(--top,10px) + 52px)}body.imCasino #liveB{top:calc(env(safe-area-inset-top,0px) + 108px)}}
@media(prefers-reduced-motion:reduce){#liveS,#liveT button{animation:none}}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="liveB" hidden><svg viewBox="0 0 32 32"><path d="M5 5h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H15l-7 6v-6H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="#fffaf0"/><circle cx="10" cy="14" r="2.300" fill="#14304a"/><circle cx="16" cy="14" r="2.300" fill="#14304a"/><circle cx="22" cy="14" r="2.300" fill="#14304a"/></svg><i></i></button><div id="liveT" aria-live="polite"></div><div id="liveV"><section id="liveS" role="dialog" aria-modal="true" aria-label="Grüssen"><div class="lk"><b>Grüssen</b><button aria-label="Schliessen">✕</button></div><div class="lp"></div><button class="lh" hidden></button><div class="lw"></div><button class="ls" role="switch">Für andere sichtbar<i></i></button></section></div>');
const V=$('liveV'),offen=()=>V.classList.contains('on'),zu=()=>V.classList.remove('on');
const liste=()=>[...da.values()].sort((a,b)=>a.name.localeCompare(b.name));
function oeffnen(key){ziel_=key&&da.has(key)?key:'';audio();SND.ui();V.classList.add('on');malen()}
function malen(){const L=liste(),P=V.querySelector('.lp'),O=ort();if(ziel_&&!da.has(ziel_))ziel_='';
  const chip=(k,name,s,bild)=>{const b=document.createElement('button'),t=document.createElement('span');if(bild){const i=document.createElement('img');i.alt='';i.src=bild;b.append(i)}t.textContent=name;if(s){const m=document.createElement('small');m.textContent=s;t.append(m)}b.append(t);b.className=k===ziel_?'an':'';b.setAttribute('aria-pressed',k===ziel_);b.onclick=()=>{SND.ui();ziel_=k;malen()};return b};
  P.replaceChildren(chip('','Alle',L.length+' online'),...L.map(q=>chip(q.key,q.name,wo_(q.o),kerlURL(q.d,q.becher))));
  const q=da.get(ziel_),h=V.querySelector('.lh'),z=q&&(q.o==='laden'?'laden':hausVon(q.o)==='casino'?'casino':'');h.hidden=!(z&&O?.o==='stadt');h.textContent=z==='laden'?'In den Shop':'Ins Casino';h.onclick=()=>{zu();audio();z==='laden'?LADEN.rein():SAAL.rein()};
  const w=V.querySelector('.lw');w.classList.toggle('matt',aus());if(!w.children.length)w.append(...SPRUCH.map((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>{audio();sagen(i,ziel_)};return b}));
  V.querySelector('.ls').setAttribute('aria-checked',!aus())}
V.onclick=e=>{if(e.target===V)zu()};V.querySelector('.lk button').onclick=()=>{SND.ui();zu()};V.querySelector('.ls').onclick=()=>{SND.ui();setz('latte-live-aus',aus()?'0':'1');if(aus())abmelden();else{drin=true;senden()}malen()};
$('liveB').onclick=()=>oeffnen();addEventListener('keydown',e=>{if(e.key==='Escape'&&offen()){e.stopPropagation();zu()}},true);
const zeigen=()=>{const n=da.size,b=$('liveB'),O=ort();b.hidden=!n||!O||mode==='kampf'||mode==='battle'||mode==='jacht'||mode==='rutsche';b.querySelector('i').textContent=n;b.setAttribute('aria-label',n+' online, grüssen');for(const s of spieler)if(s.nb){const q=da.get(s.id);s.live=!!q;s.fern=!!q&&q.o!=='stadt'}if(!n&&offen())zu();else if(offen())malen()};
// ===== Takt =====
function takt(){const j=Date.now();for(const [k,q] of da)if(j-q.at>WEG)da.delete(k);
  const O=ort(),wach=!document.hidden&&j-regung<MUEDE;if(!O||!wach||aus()){if(drin&&(!wach||aus()))abmelden()}
  else{const weit=O.p&&sP&&Math.hypot(O.p[0]-sP[0],O.p[1]-sP[1])>.3;if(!drin||j-letzt>ALLE||(sig!==O.o||weit)&&j-letzt>1100){drin=true;senden()}}zeigen()}
let laeuft=false;function start_(){if(laeuft)return;laeuft=true;N.sperre().finally(()=>{N.offen(()=>({'#t':[TAG],since:Math.floor(Date.now()/1000)-80}),empfang);setInterval(takt,400)})}
const wart=setInterval(()=>{if(window.READY&&S&&!document.body.classList.contains('start')){clearInterval(wart);start_()}},700);
document.addEventListener('visibilitychange',()=>{if(document.hidden)abmelden();else regung=Date.now()});addEventListener('pagehide',abmelden);
// ===== Für die Räume =====
const im=o=>o==='casino'?[...da.values()].filter(q=>{if(q.o==='casino')return q.u!==undefined;if(!TISCH.includes(q.o))return false;const p=SAAL.PLATZ_AM[q.o];if(q.am!==q.o){q.am=q.o;q.u=p[0]+.4;q.v=p[1]+.3;q.pfad=[];q.lauft=0}return true}):[...da.values()].filter(q=>q.o===o&&q.u!==undefined);
// Auf der Karte: Namensschild über dem Haus, in dem jemand gerade ist
function karte(){const l={};for(const q of da.values()){const h=q.o==='stadt'?null:hausVon(q.o);if(h)(l[h]??=[]).push(q)}for(const h in l){const [wx,wy]=P3(...ortVon(h)),[x,y]=zuS(wx,wy+GROSS[h]*10);if(x<-40||x>W+40||y<0||y>HH)continue;const s=l[h].map(q=>q.name).slice(0,2).join(', ')+(l[h].length>2?' +'+(l[h].length-2):''),w=min(170,30+s.length*7.200);platte(x,y,w,24,'#1f8a4a','#0a3a1c');el(x-w/2+12,y,4,4,'#b8ffc8');etikett(s,x+6,y,12,'#fff',w-28);const k=l[h][0].key;blasen.unshift({x,y,w:w/2+4,h:22,f:()=>oeffnen(k)})}}
return{im,karte,oeffnen,sagen,zu,da:k=>da.get(k),wo:k=>{const q=da.get(k);return q?wo_(q.o):''},get alle(){return liste()},SPRUCH,empfang,takt}})();
