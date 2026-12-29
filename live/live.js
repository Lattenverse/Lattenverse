// Wer ist gerade da? Jede offene Seite meldet alle 25 Sekunden ihren Ort über dasselbe Netz wie Ranglisten und Nachbarn.
// In der Stadt sieht man so, wer online ist, trifft sich im Casino und im Item-Shop und grüsst mit festen Sprüchen.
// Auf Spielseiten kommen Grüsse an (abschaltbar), und an den Casino-Tischen sieht man, wer mitspielt und wie es läuft.
// Übertragen werden nur Nummern: Spruch, Einsatz, Gewinn, Karten. Nie freier Text. Neue Sprüche nur hinten anhängen, die Nummern sind Teil des Netzformats.
// Stadt: <script src="live/live.js" data-stadt>. Spielseiten binden die Datei ohne data-stadt ein.
// Ein Tisch kann mitgeben: TISCH_STAND() → {e Einsatz, g Gewinn (-1 läuft, -2 nichts), k Karten, z Zahl}, TISCH_TEXT(stand) → kurzer Text,
// TISCH_SITZ() → {andere:[[x,y]…], ich:[x,y]} für Plätze am Tisch und TISCH_KARTE(k) → Bild einer Karte.
window.LIVE=(()=>{
'use strict';
let N=window.BOARD?.NETZ;if(!N)return null;
const STADT=document.currentScript?.hasAttribute('data-stadt'),TAG='lattenstadt1-live',ALLE=25e3,WEG=75e3,MUEDE=6e5;
const SPRUCH=['Hoi!','Sali zäme!','Latte?','Wie gohts?','Läuft.','Ja!','Nei.','Haha!','Krass!','Merci!','Schöns Huus!','Geili Chappe!','Chunnsch is Casino?','Chunnsch in Shop?','Wer spielt Poker?','Wer isch Nummer 1?','Ich bi pleite.','De Sozi chunnt!','DEA! Renn!','Ranzepfiife!','Hopp Lozärn!','Guete Rutsch!','Guet Nacht.','Tschüss zäme!'];
const TISCH=['buch','roulette','blackjack','poker','plinko','drache','muenz','kran','western'];
const NAMEN={longboard:'Longboard',ausbruch:'Ausbruch',angry:'Angry Latten',jump:'Latten Jump',ninja:'Latten Ninja',jade:'Iced Out',jadefall:'Jadefall',gaggi:'Uhrenpalast',rohr:'Gaggi-Leitung',kanzlei:'Kanzlei',anwalt:'Blaufahrt',knast:'Knast-Ausbruch',spray:'Sprayen',sevderus:'Fünf Prüfungen',michelle:'Akte Hufspur',doener:'Taube Döner',freistoss:'Freistoss',show:'Latte or No Latte',alp:'Alpabzug',latte:'Lattenmann'},
 ORTE={stadt:'In der Stadt',casino:'Im Casino',laden:'Im Item-Shop',jacht:'Auf dem See',rutsche:'Im Strandbad',buch:'Casino, Automat',roulette:'Casino, Roulette',blackjack:'Casino, Blackjack',poker:'Casino, Poker',plinko:'Casino, Plinko',drache:'Casino, Drachenflug',muenz:'Casino, Münzschieber',kran:'Casino, Greifautomat',western:'Casino, Western'};
const E=k=>document.getElementById(k),lies=k=>{try{return localStorage.getItem(k)}catch{return null}},setz=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const aus=()=>lies('latte-live-aus')==='1',stumm=()=>lies('latte-live-spiel')==='0',ich=()=>N.clean(lies('latte-name')),wo_=o=>ORTE[o]||(NAMEN[o]?'Spielt '+NAMEN[o]:'Unterwegs');
// Jede Meldung ersetzt die vorherige, darum muss ihre Zeit immer grösser sein als die letzte
const zeit=()=>{const j=Math.floor(Date.now()/1000),a=+lies('latte-live-t')||0,z=a>=j&&a<j+40?a+1:j;setz('latte-live-t',z);return z};
const melde_=o=>{const z=zeit(),t=[['t',TAG],['expiration',String(Math.floor(Date.now()/1000)+600)]];(N.ruf?N.ruf(TAG,o,t,z):N.schreib(TAG,o,t)).catch(()=>{})};
let regung=Date.now();for(const k of ['pointerdown','keydown'])addEventListener(k,()=>{regung=Date.now()},{passive:true,capture:true});
const da=new Map(),okZ=(v,a,b)=>typeof v==='number'&&isFinite(v)&&v>=a&&v<=b,ganz=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
let letzt=0,gesagt=null,sprT=0,ziel_='',drin=false,U=null; // U: was Stadt und Spielseite verschieden machen
const abmelden=()=>{if(!drin)return;drin=false;melde_({n:ich(),o:''})};
function senden(){const q=U.ort();if(!q||aus()||!ich())return;letzt=Date.now();drin=true;U.gesendet?.(q);melde_({n:ich(),...U.figur(),o:q.o,...(q.p?{p:q.p.map(x=>Math.round(x*100)/100)}:{}),...(q.s?{s:q.s}:{}),...(gesagt&&Date.now()-gesagt[1]<6e3?{w:gesagt}:{})})}
const stand_=s=>s&&typeof s==='object'&&ganz(s.e,0,1e9)&&ganz(s.g,-2,1e12)?{e:s.e,g:s.g,z:ganz(s.z,-1,1e9)?s.z:-1,k:Array.isArray(s.k)?s.k.filter(k=>ganz(k,-1,51)).slice(0,12):[]}:null;
// ===== Empfang =====
function empfang(e){let o;try{o=JSON.parse(e.content)}catch{return}if(!o||typeof o!=='object')return;const alt=da.get(e.pubkey);if(alt&&e.created_at<=alt.z||e.created_at*1000<Date.now()-WEG)return;
  const n=N.clean(o.n);if(!n||N.gesperrt(e.pubkey,n,e.created_at*1000)||n.toLowerCase()===ich().toLowerCase())return;
  if(!o.o){if(alt){da.delete(e.pubkey);zeigen()}return}
  if(typeof o.o!=='string'||!/^[a-z-]{2,14}$/.test(o.o)||!alt&&da.size>=24)return;
  const q=alt||{key:e.pubkey,n:da.size*3+7,live:1},vor=q.o,altS=q.s;if(U.person&&!U.person(q,o,n))return;
  Object.assign(q,{z:e.created_at,at:Date.now(),name:n,o:o.o,s:stand_(o.s)});da.set(e.pubkey,q);
  if(vor!==o.o||JSON.stringify(altS)!==JSON.stringify(q.s))zeigen();if(altS&&q.s&&q.o===vor&&q.s.g!==altS.g)U.ergebnis?.(q);
  const w=o.w;if(Array.isArray(w)&&Number.isInteger(w[0])&&SPRUCH[w[0]]&&okZ(w[1],Date.now()-3e4,Date.now()+3e4)&&w[1]>(q.wz||0)){const schnell=Date.now()-(q.wt||0)<900;q.wz=w[1];if(!schnell){q.wt=Date.now();U.hoeren(q,SPRUCH[w[0]],typeof w[2]==='string'&&w[2]===BOARD.me.slice(0,16))}}}
// ===== Oberfläche =====
document.head.insertAdjacentHTML('beforeend',`<style>#liveB{position:fixed;z-index:4;left:var(--left,10px);top:calc(var(--top,10px) + 66px);width:50px;height:50px;border-radius:17px;border:2px solid #fff5da;background:#14304a;box-shadow:0 3px 0 #061827;display:grid;place-items:center;padding:0}#liveB[hidden]{display:none}#liveB svg{width:27px;height:27px}#liveB i{position:absolute;right:-7px;top:-7px;min-width:22px;height:22px;box-sizing:border-box;padding:0 5px;border-radius:12px;background:#28b45a;border:2px solid #fff;color:#fff;font:800 12px/18px system-ui,sans-serif;font-style:normal}
body.zu:not(.imCasino):not(.imLaden) #liveB,body.start #liveB,body.imKeller #liveB,body.casShow #liveB,body.casTanz #liveB{display:none}body.imCasino #liveB{top:calc(env(safe-area-inset-top,0px) + 116px);left:max(10px,env(safe-area-inset-left,0px))}body.imLaden #liveB{top:calc(env(safe-area-inset-top,0px) + 62px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px}
#liveT{position:fixed;z-index:9;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 66px);display:grid;gap:6px;justify-items:center;pointer-events:none;width:min(400px,calc(100vw - 140px))}#liveT button{pointer-events:auto;display:flex;align-items:center;gap:7px;max-width:100%;min-height:44px;padding:4px 14px 4px 5px;border-radius:23px;border:2px solid #14304a;background:#fffaf0;color:#14304a;box-shadow:0 3px 0 #061827;font:700 14px/1.2 system-ui,sans-serif;animation:liveRein .25s}#liveT img{width:34px;height:34px;border-radius:50%;background:#bfe4f0;object-fit:cover;object-position:50% 20%}#liveT b{color:#1f7a44;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#liveT span{white-space:nowrap}@keyframes liveRein{from{transform:translateY(-14px);opacity:0}}
#liveV{position:fixed;inset:0;z-index:10;display:none;align-items:flex-end;justify-content:center;background:#06182766}#liveV.on{display:flex}#liveS{width:min(480px,100vw);max-height:min(78vh,620px);box-sizing:border-box;display:flex;flex-direction:column;gap:10px;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px));border-radius:24px 24px 0 0;background:#fffaf0;border:2.500px solid #14304a;border-bottom:0;color:#14304a;font-family:system-ui,sans-serif;animation:liveHoch .22s}@keyframes liveHoch{from{transform:translateY(40px);opacity:.3}}
#liveS .lk{display:flex;align-items:center;justify-content:space-between}#liveS .lk b{font-size:20px;font-weight:900}#liveS .lk button{width:44px;height:44px;margin:-6px -4px -6px 0;border:0;border-radius:50%;background:#ece4d4;color:#14304a;font:900 17px system-ui}
#liveS .lp{display:flex;gap:8px;overflow-x:auto;flex:none;padding:2px 2px 6px}#liveS .lp button{flex:none;display:flex;align-items:center;gap:8px;min-height:50px;padding:4px 13px 4px 6px;border-radius:16px;border:2px solid #d6cbb2;background:#fff;color:#14304a;text-align:left;font:800 14px/1.2 system-ui}#liveS .lp button.an{border-color:#1f8a4a;background:#e8f8ea}#liveS .lp img{width:38px;height:38px;border-radius:12px;background:#bfe4f0;object-fit:cover;object-position:50% 20%}#liveS .lp small{display:block;font:600 12px/1.3 system-ui;color:#4a6472}
#liveS .lh{min-height:48px;border-radius:14px;border:0;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 16px system-ui}#liveS .lh[hidden]{display:none}
#liveS .lw{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:7px;overflow-y:auto;min-height:0;overscroll-behavior:contain;padding:1px 1px 3px}#liveS .lw button{min-height:46px;border-radius:14px 14px 14px 5px;border:2px solid #14304a;background:#fff;color:#14304a;font:750 14px/1.2 system-ui;padding:4px 7px}#liveS .lw button:active{background:#dff2e4}#liveS .lw.matt{opacity:.35;pointer-events:none}
#liveS .lz{flex:none;display:grid}#liveS .ls{display:flex;align-items:center;justify-content:space-between;min-height:44px;border:0;background:none;color:#14304a;font:700 14px system-ui;padding:0 2px;flex:none}#liveS .ls i{width:46px;height:27px;border-radius:14px;background:#b8b0a0;position:relative}#liveS .ls i:after{content:'';position:absolute;left:3px;top:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:left .15s}#liveS .ls[aria-checked=true] i{background:#28a455}#liveS .ls[aria-checked=true] i:after{left:22px}
#liveT.spiel{top:calc(env(safe-area-inset-top,0px) + 62px)}
#liveP{display:flex;gap:6px;justify-content:center;min-width:0;height:44px;overflow:visible}#liveP button{pointer-events:auto;position:relative;display:flex;align-items:center;gap:6px;min-width:44px;max-width:132px;height:44px;padding:2px 9px 2px 3px;border-radius:15px;border:2px solid #ffd98a;background:#1a0d14e6;color:#fff6d8;text-align:left;font:750 12px/1.15 system-ui,sans-serif}#liveP img{width:34px;height:36px;border-radius:10px;background:#bfe4f0;object-fit:cover;object-position:50% 15%;flex:none}#liveP span{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}#liveP small{display:block;font:800 12px/1.2 system-ui;color:#ffe27a;overflow:hidden;text-overflow:ellipsis}#liveP .viele{padding:0;justify-content:center;border-radius:14px}#liveP .viele svg{width:24px;height:24px}#liveP .viele i{position:absolute;right:-6px;top:-6px;min-width:20px;height:20px;border-radius:10px;background:#28b45a;border:2px solid #fff;color:#fff;font:800 11px/16px system-ui;font-style:normal;text-align:center;box-sizing:border-box;flex:none}
.liveS{position:fixed;z-index:1;width:92px;margin:-62px 0 0 -46px;display:grid;justify-items:center;border:0;background:none;padding:0;color:#fff;transition:left .4s,top .4s;animation:liveSitz .5s cubic-bezier(.2,1.3,.4,1)}@keyframes liveSitz{from{transform:translateY(46px);opacity:0}}.liveS>img{width:66px;height:66px;object-fit:contain;filter:drop-shadow(0 3px 2px #0008)}.liveS b{max-width:92px;padding:2px 9px;border-radius:10px;background:#1f7a40;border:1.500px solid #ffd98a;font:800 12px/1.25 system-ui;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:-5px;z-index:1;box-sizing:border-box}.liveS.ich b{background:#a8322a}.liveS .kk{display:flex;height:37px;margin-top:3px}.liveS .kk img{width:26px;height:37px;margin-left:-7px;filter:drop-shadow(0 1px 1px #0009)}.liveS .kk img:first-child{margin-left:0}.liveS em{font:800 12px/1.2 system-ui;font-style:normal;color:#ffe9b0;text-shadow:0 1px 2px #000,0 0 3px #000;margin-top:2px;white-space:nowrap}.liveS em.gut{color:#8affa0}.liveS em.schlecht{color:#ffb0a0}.liveS u{position:absolute;bottom:calc(100% - 4px);left:50%;transform:translateX(-50%);padding:6px 11px;border-radius:13px;background:#fff;border:2px solid #1a0d14;color:#1a0d14;font:800 13px/1.15 system-ui;text-decoration:none;white-space:nowrap;animation:liveRein .2s;z-index:3}.liveS.links u{left:4px;transform:none}.liveS.rechts u{left:auto;right:4px;transform:none}
@media(orientation:landscape) and (max-height:520px){#liveV{align-items:stretch;justify-content:flex-end}#liveS{width:min(430px,60vw);max-height:none;border-radius:24px 0 0 24px;border:2.500px solid #14304a;border-right:0;padding-right:calc(14px + env(safe-area-inset-right,0px))}#liveB{width:44px;height:44px;top:calc(var(--top,10px) + 52px)}body.imCasino #liveB{top:calc(env(safe-area-inset-top,0px) + 108px)}}
@media(prefers-reduced-motion:reduce){#liveS,#liveT button{animation:none}}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="liveB" hidden><svg viewBox="0 0 32 32"><path d="M5 5h22a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H15l-7 6v-6H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" fill="#fffaf0"/><circle cx="10" cy="14" r="2.300" fill="#14304a"/><circle cx="16" cy="14" r="2.300" fill="#14304a"/><circle cx="22" cy="14" r="2.300" fill="#14304a"/></svg><i></i></button><div id="liveT" aria-live="polite"></div><div id="liveV"><section id="liveS" role="dialog" aria-modal="true" aria-label="Grüssen"><div class="lk"><b>Grüssen</b><button aria-label="Schliessen">✕</button></div><div class="lp"></div><button class="lh" hidden></button><div class="lw"></div><div class="lz"><button class="ls" role="switch" data-w="spiel">Grüsse im Spiel zeigen<i></i></button><button class="ls" role="switch" data-w="sicht">Für andere sichtbar<i></i></button></div></section></div>');
const V=E('liveV'),offen=()=>V.classList.contains('on'),zu=()=>V.classList.remove('on'),liste=()=>[...da.values()].sort((a,b)=>a.name.localeCompare(b.name));
function meldung(q,s,eig){const T=E('liveT'),b=document.createElement('button'),i=document.createElement('img'),n=document.createElement('b'),x=document.createElement('span');i.alt='';i.src=eig?U.eigen():U.bild(q);n.textContent=eig?'Du':q.name;x.textContent=s;b.append(i,n,x);b.onclick=e=>{e.stopPropagation();b.remove();if(!eig)oeffnen(q.key)};T.prepend(b);while(T.children.length>3)T.lastChild.remove();setTimeout(()=>b.remove(),eig?2200:6000)}
function sagen(i,an){const j=Date.now();if(j-sprT<1300||aus())return;sprT=j;gesagt=[i,j,...(an?[an.slice(0,16)]:[])];senden();U.gesagt(SPRUCH[i]);zu()}
function oeffnen(key){ziel_=key&&da.has(key)?key:'';U.klick();V.classList.add('on');malen()}
function malen(){const L=liste(),P=V.querySelector('.lp');if(ziel_&&!da.has(ziel_))ziel_='';
  const chip=(k,name,s,bild)=>{const b=document.createElement('button'),t=document.createElement('span');if(bild){const i=document.createElement('img');i.alt='';i.src=bild;b.append(i)}t.textContent=name;if(s){const m=document.createElement('small');m.textContent=s;t.append(m)}b.append(t);b.className=k===ziel_?'an':'';b.setAttribute('aria-pressed',k===ziel_);b.onclick=()=>{U.klick();ziel_=k;malen()};return b};
  P.replaceChildren(chip('','Alle',L.length+' online'),...L.map(q=>chip(q.key,q.name,wo_(q.o),U.bild(q))));
  const h=V.querySelector('.lh'),z=U.hin?.(da.get(ziel_));h.hidden=!z;if(z){h.textContent=z[0];h.onclick=()=>{zu();z[1]()}}
  const w=V.querySelector('.lw');w.classList.toggle('matt',aus());if(!w.children.length)w.append(...SPRUCH.map((s,i)=>{const b=document.createElement('button');b.textContent=s;b.onclick=()=>sagen(i,ziel_);return b}));
  V.querySelector('[data-w=sicht]').setAttribute('aria-checked',!aus());V.querySelector('[data-w=spiel]').setAttribute('aria-checked',!stumm())}
// Eingaben im Fenster gehen das Spiel dahinter nichts an
for(const k of ['pointerdown','pointerup','pointermove','touchstart','touchmove','touchend','mousedown','mouseup','click','wheel'])for(const id of ['liveV','liveT'])E(id).addEventListener(k,e=>e.stopPropagation(),{passive:true});
V.onclick=e=>{if(e.target===V)zu()};V.querySelector('.lk button').onclick=()=>{U.klick();zu()};
V.querySelector('[data-w=sicht]').onclick=()=>{U.klick();setz('latte-live-aus',aus()?'0':'1');if(aus())abmelden();else senden();malen()};V.querySelector('[data-w=spiel]').onclick=()=>{U.klick();setz('latte-live-spiel',stumm()?'1':'0');malen()};
addEventListener('keydown',e=>{if(!offen())return;if(e.key==='Escape')zu();if(e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.preventDefault();e.stopPropagation()},true);E('liveB').onclick=()=>oeffnen();
const zeigen=()=>{U.zeigen();if(offen()){if(!da.size)zu();else malen()}};
// ===== Takt =====
function takt(){const j=Date.now();for(const [k,q] of da)if(j-q.at>WEG){da.delete(k);zeigen()}
  const O=U.ort(),wach=!document.hidden&&j-regung<MUEDE;if(!O||!wach||aus()){if(drin&&(!wach||aus()))abmelden()}else if(!drin||j-letzt>ALLE||U.neu(O)&&j-letzt>1100)senden();U.takt?.()}
let laeuft=false;function start_(){if(laeuft)return;laeuft=true;N.sperre().finally(()=>{N.offen(()=>({'#t':[TAG],since:Math.floor(Date.now()/1000)-80}),empfang);takt();setInterval(takt,400)})}
document.addEventListener('visibilitychange',()=>{if(document.hidden)abmelden();else regung=Date.now()});addEventListener('pagehide',abmelden);
const BILDER='latte-live-bilder',bilder=()=>{try{const b=JSON.parse(lies(BILDER)||'{}');return b&&typeof b==='object'?b:{}}catch{return{}}};
// ===== Spielseite =====
if(!STADT){const spiel=location.pathname.match(/\/([\w-]+)\/(?:index\.html)?$/)?.[1];if(!spiel)return null;
  const tisch=TISCH.includes(spiel),stadt_=(()=>{try{return JSON.parse(lies('stadt')||'null')}catch{return null}})();if(!stadt_?.figur||!ich())return null;
  const B=bilder(),ersatz=n=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60"><circle cx="30" cy="30" r="28" fill="#2c5d95"/><text x="30" y="40" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="28" fill="#fff">'+(/[\p{L}\p{N}]/u.exec(n)?.[0]||'?')+'</text></svg>'),gut=u=>typeof u==='string'&&u.startsWith('data:image/')?u:'';
  const zahl=n=>n.toLocaleString('de-CH'),text=s=>!s?'':window.TISCH_TEXT?String(window.TISCH_TEXT(s)??''):s.g>0?'+'+zahl(s.g):s.e?'Einsatz '+zahl(s.e):'';
  let altS='',sitze=new Map(),P=null;const lage=()=>{try{return window.TISCH_STAND?window.TISCH_STAND():tisch&&typeof einsatz==='function'&&typeof zielG==='number'?{e:einsatz(),g:Math.round(zielG)}:null}catch{return null}};
  if(tisch){const m=document.querySelector('.oben i');if(m){P=document.createElement('div');P.id='liveP';m.append(P)}}E('liveT').classList.add('spiel');
  const nah=q=>q.o===spiel,casino=q=>tisch&&(q.o==='casino'||TISCH.includes(q.o));
  // Platz am Tisch: Figur, Name, Karten, Stand
  const platz=(k,name,bild,s,xy,i)=>{let b=sitze.get(k);if(!b){b=document.createElement('button');b.className='liveS';b.innerHTML='<img alt=""><b></b><div class="kk"></div><em></em>';b.onclick=()=>oeffnen(k==='ich'?'':k);document.body.append(b);sitze.set(k,b)}
    b.classList.toggle('ich',i);b.style.left=xy[0]+'px';b.style.top=xy[1]+'px';b.classList.toggle('links',xy[0]<70);b.classList.toggle('rechts',xy[0]>innerWidth-70);if(b.firstChild.src!==bild)b.firstChild.src=bild;b.querySelector('b').textContent=name;
    const kk=b.querySelector('.kk'),ks=i?'':(s?.k||[]).join();if(kk.dataset.k!==ks){kk.dataset.k=ks;kk.replaceChildren(...(ks&&window.TISCH_KARTE?s.k.slice(0,7):[]).map(k=>{const m=document.createElement('img');m.alt='';m.src=window.TISCH_KARTE(k);return m}))}kk.hidden=!ks;
    const e=b.querySelector('em'),t=i?'':text(s);e.textContent=t;e.className=s&&s.g>=0?s.g>s.e?'gut':s.g<s.e?'schlecht':'':''};
  const sagt=(k,s)=>{const b=sitze.get(k);if(!b)return false;b.querySelector('u')?.remove();const u=document.createElement('u');u.textContent=s;b.append(u);setTimeout(()=>u.remove(),4200);return true};
  const pling=()=>{try{if(tisch&&typeof note==='function'){note(780,0,.1,.07,'sine',980);note(1170,.09,.16,.06,'sine')}}catch{}};
  U={ort:()=>({o:spiel,s:lage()}),neu:O=>JSON.stringify(O.s)!==altS,gesendet:q=>{altS=JSON.stringify(q.s)},figur:()=>({f:stadt_.figur,...(Array.isArray(stadt_.ich)?{c:stadt_.ich}:{})}),
    bild:q=>gut(B[q.key]?.[1])||ersatz(q.name),eigen:()=>gut(B.ich?.[1])||ersatz(ich()),klick(){try{if(tisch){audio();SND.klick()}}catch{}},
    gesagt(s){if(!sagt('ich',s))meldung(null,s,1)},
    hoeren(q,s,mir){if(stumm()||!mir&&!nah(q)&&!casino(q))return;pling();if(!sagt(q.key,s)||mir&&!nah(q))meldung(q,s)},
    zeigen(){const L=liste(),hier=L.filter(nah),fern=L.filter(q=>!nah(q)&&casino(q)),Z=hier.length?window.TISCH_SITZ?.():null,fest=Z?hier.slice(0,Z.andere.length):[];
      for(const [k,b] of [...sitze])if(!(k==='ich'?fest.length&&Z.ich:fest.some(q=>q.key===k))){b.remove();sitze.delete(k)}
      fest.forEach((q,i)=>platz(q.key,q.name,this.bild(q),q.s,Z.andere[i],false));if(fest.length&&Z.ich)platz('ich',ich(),this.eigen(),null,Z.ich,true);
      if(!P)return;const rest=hier.slice(fest.length,fest.length+(innerWidth>700?4:innerWidth>420?2:1)),n=fern.length+hier.length-rest.length;
      P.replaceChildren(...rest.map(q=>{const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('span'),m=document.createElement('small');i.alt='';i.src=this.bild(q);t.textContent=q.name;m.textContent=text(q.s);t.append(m);b.append(i,t);b.onclick=()=>oeffnen(q.key);return b}),...(n?[(()=>{const b=document.createElement('button'),z=document.createElement('i');b.className='viele';b.setAttribute('aria-label','Grüssen');b.innerHTML=E('liveB').querySelector('svg').outerHTML;z.textContent=n;b.append(z);b.onclick=()=>oeffnen(fest.length===1&&!fern.length?fest[0].key:'');return b})()]:[]))},
    takt(){if(!sitze.size)return;const j=JSON.stringify(window.TISCH_SITZ?.());if(j!==this.sj){this.sj=j;this.zeigen()}}};
  addEventListener('resize',()=>U.zeigen());
  // Ältere Spielseiten tragen das Netz ohne Zuhören in sich, dort kommt die aktuelle Fassung dazu
  const los=()=>setTimeout(start_,900);if(N.offen)los();else{const s=document.createElement('script');s.src='../casino/board.js';s.onload=()=>{N=window.BOARD.NETZ;los()};document.head.append(s)}
  return{oeffnen,sagen,get alle(){return liste()},empfang,SPRUCH}}
// ===== Stadt =====
const RAUM={casino:[0,28],laden:[-6.2,6.2]},HAUS={jacht:'hafen',rutsche:'lido',laden:'laden',casino:'casino'};
const hausVon=o=>TISCH.includes(o)?'casino':HAUS[o]||ORD.find(k=>GEB[k].sp.some(s=>s[0]===o))||null,strasse=q=>spieler.find(s=>s.id===q.key),imBild=f=>{const [x,y]=zuS(...P3(...wo(f)));return x>20&&x<W-20&&y>90&&y<HH-60};
let sO='',sP=null,bT=0;
// Kleine Bilder der Figuren für die Spielseiten, dort fehlt die Zeichnung
function ablegen(){const alt=bilder(),neu={},l=[{key:'ich',d:ichD(),becher:!S.ich&&S.figur==='becher'},...da.values(),...nachbarn.filter(Boolean).map(n=>({key:n.key,d:n.c||VOR[n.f],becher:!n.c&&n.f==='becher'}))].slice(0,16);let anders=false;for(const q of l){if(neu[q.key])continue;const g=q.d.join('.')+(q.becher?'b':'');if(alt[q.key]?.[0]===g){neu[q.key]=alt[q.key];continue}const b=document.createElement('canvas');b.width=b.height=112;const o=c;c=b.getContext('2d');at(56,109,grossFig(q.d)&&!q.becher?1.010:1.270,()=>q.becher?becherLauf(null):kerl(q.d,null,{m:'da'}));c=o;neu[q.key]=[g,b.toDataURL('image/webp',.82)];anders=true}if(anders||Object.keys(alt).length!==Object.keys(neu).length)setz(BILDER,JSON.stringify(neu))}
U={
  ort(){if(!S||document.body.classList.contains('start'))return null;const B=document.body.classList;
    if(B.contains('imCasino')&&SAAL.ich){const i=SAAL.ich,z=i.pfad?.at(-1);return{o:'casino',p:z||[i.u,i.v]}}
    if(LADEN.R){const i=LADEN.R.ich,z=i.w.at(-1);return{o:'laden',p:z||[i.u,i.v]}}
    return{o:mode==='jacht'?'jacht':mode==='rutsche'?'rutsche':'stadt'}},
  neu:O=>sO!==O.o||!!O.p&&!!sP&&Math.hypot(O.p[0]-sP[0],O.p[1]-sP[1])>.3,gesendet(q){sO=q.o;sP=q.p},
  figur:()=>({f:S.figur,...(okFigur(S.ich)?{c:S.ich}:{})}),bild:q=>kerlURL(q.d,q.becher),eigen:()=>kerlURL(ichD(),!S.ich&&S.figur==='becher'),klick(){audio();SND.ui()},
  person(q,o,n){if(!FIGUR.includes(o.f))return false;const c0=o.c?voll(o.c):null,eigen=okFigur(c0)?c0:null;q.r??=1;q.weg??=0;q.pfad??=[];q.w??=[];q.d=(eigen||VOR[o.f]||VOR.latte).slice();q.becher=!eigen&&o.f==='becher';q.schild=n;
    const R=RAUM[o.o],p=R&&Array.isArray(o.p)&&okZ(o.p[0],...R)&&okZ(o.p[1],...R)?[o.p[0],o.p[1]]:null;
    // Etwas versetzt, damit sich zwei am gleichen Punkt nicht verdecken
    if(p){const h=hash(q.n+n.length*3)*TAU;p[0]+=cos(h)*.55;p[1]+=sin(h)*.55;if(q.o!==o.o||q.u===undefined){q.u=p[0];q.v=p[1];q.pfad=[];q.w=[]}else if(!q.zl||Math.hypot(p[0]-q.zl[0],p[1]-q.zl[1])>.2)q.neu=p;q.zl=p}return true},
  // Wer am Tisch gewinnt, sagt es im Saal
  ergebnis(q){if(document.body.classList.contains('imCasino')&&!SAAL.H.nah&&TISCH.includes(q.o)&&q.s.g>q.s.e&&q.u!==undefined)SAAL.H.sag(q,'+'+fmt(q.s.g-q.s.e)+'!',2.600)},
  // Ein Spruch kommt an: über der Figur, wenn man sie sieht, sonst als Meldung oben
  hoeren(q,s,mir){const O=U.ort();if(!O||mode==='kampf'||mode==='battle')return;
    if(O.o==='casino'&&(q.o==='casino'||TISCH.includes(q.o)&&q.u!==undefined)&&!SAAL.H.nah){SAAL.H.sag(q,s,3.800);if(!mir)return}
    else if(O.o==='laden'&&q.o==='laden'){q.satz=s;q.red=3.800;if(!mir){STIMME.sprich(s,q.name);return}}
    else if(mode==='stadt'&&q.o==='stadt'){const f=strasse(q);if(f){f.satz=s;f.red=4;f.w=max(f.w||0,3.500);if(imBild(f)&&!mir)return}}
    meldung(q,s);STIMME.sprich(s,q.name)},
  gesagt(s){audio();const O=U.ort();if(O?.o==='casino')SAAL.H.sag(SAAL.ich,s,3.400);else if(O?.o==='laden'){Object.assign(LADEN.R.ich,{satz:s,red:3.400});STIMME.sprich(s,ich())}
    else{const f=ichL();if(f){f.satz=s;f.red=3.500;f.w=max(f.w||0,3)}if(mode!=='stadt'||!f||!imBild(f)){meldung(null,s,1);STIMME.sprich(s,ich());if(f)f.laut=s}}
    if(S.lgr!==new Date().toDateString()){S.lgr=new Date().toDateString();LH.ziel(S,'reden',1);save()}},
  hin(q){const z=q&&(q.o==='laden'?'laden':hausVon(q.o)==='casino'?'casino':'');return z&&U.ort()?.o==='stadt'?z==='laden'?['In den Shop',()=>{audio();LADEN.rein()}]:['Ins Casino',()=>{audio();SAAL.rein()}]:null},
  zeigen(){const n=da.size,b=E('liveB');b.hidden=!n||!U.ort()||mode==='kampf'||mode==='battle'||mode==='jacht'||mode==='rutsche';b.querySelector('i').textContent=n;b.setAttribute('aria-label',n+' online, grüssen');for(const s of spieler)if(s.nb){const q=da.get(s.id);s.live=!!q;s.fern=!!q&&q.o!=='stadt'}},
  takt(){U.zeigen();if(Date.now()-bT>12e3){bT=Date.now();try{ablegen()}catch{}}}};
const wart=setInterval(()=>{if(window.READY&&S&&!document.body.classList.contains('start')){clearInterval(wart);start_()}},700);
// ===== Für die Räume =====
const im=o=>o==='casino'?[...da.values()].filter(q=>{if(q.o==='casino'){q.am='';return q.u!==undefined}if(!TISCH.includes(q.o))return false;const p=SAAL.PLATZ_AM[q.o];if(q.am!==q.o){q.am=q.o;q.u=p[0]+.4;q.v=p[1]+.3;q.pfad=[];q.lauft=0}return true}):[...da.values()].filter(q=>q.o===o&&q.u!==undefined);
// Auf der Karte: Namensschild über dem Haus, in dem jemand gerade ist
function karte(){const l={};for(const q of da.values()){const h=q.o==='stadt'?null:hausVon(q.o);if(h)(l[h]??=[]).push(q)}for(const h in l){const [wx,wy]=P3(...ortVon(h)),[x,y]=zuS(wx,wy+GROSS[h]*10);if(x<-40||x>W+40||y<0||y>HH)continue;const s=l[h].map(q=>q.name).slice(0,2).join(', ')+(l[h].length>2?' +'+(l[h].length-2):''),w=min(170,30+s.length*7.200);platte(x,y,w,24,'#1f8a4a','#0a3a1c');el(x-w/2+12,y,4,4,'#b8ffc8');etikett(s,x+6,y,12,'#fff',w-28);const k=l[h][0].key;blasen.unshift({x,y,w:w/2+4,h:22,f:()=>oeffnen(k)})}}
return{im,karte,oeffnen,sagen,zu,da:k=>da.get(k),wo:k=>{const q=da.get(k);return q?wo_(q.o):''},get alle(){return liste()},SPRUCH,empfang,takt}})();
