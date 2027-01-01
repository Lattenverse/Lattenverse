// Mit Gaggimann in den Zuli: Titelbild -> Parkplatz (park.js) -> im Auto (auto.js) -> Autobahn (jagd.js Regeln, fahrt.js Bild) -> Halle (halle.js) -> zurück in die Stadt.
// Speichert: localStorage.zuli = {v:1,k:[gekaufte Nummern],z:Fahrten}, localStorage['zuli-lauf'] = erreichter Abschnitt (1 bis 5 Fahrt, 6 Halle), damit nach einem Abbruch niemand von vorne beginnt.
import * as T from 'three';
import {Jagd,KURS,ausfahrt} from './jagd.js';
import {Fahrt} from './fahrt.js';
import {hol,bild,fahrtdaten} from './laden.js';
import {Park,binbilder,laufbilder} from './park.js';
import {Auto} from './auto.js';
import {SICHT} from './sicht.js';
import {Klang,tonAn} from './klang.js';
import {sprecher} from './sprueche.js';
const V='?v=4',$=i=>document.getElementById(i),ls=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{return null}},jl=k=>{try{return JSON.parse(ls(k)||'null')}catch{return null}};
const Q=new URLSearchParams(location.search),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,mobil=matchMedia('(pointer:coarse)').matches,kl=(x,a=0,b=1)=>x<a?a:x>b?b:x,warte=ms=>new Promise(r=>setTimeout(r,ms)),K=document.body.classList;
// Filmszene nach dem Radar. Fehlt die Datei, kommt die Tafel. NAME: von, bis (Sekunden), in denen der Name im Film steht
const FILM='michelle.mp4',NAME=[3.96,5.38];
// Was es schon gibt, schreibt bau_fahrt.sh hinein (hinten.webp, michelle.mp4)
const EXTRA=typeof __EXTRA__==='undefined'?{}:__EXTRA__;
const heim=()=>location.href='../',stadt=jl('stadt')||{},fahrten=()=>Math.max(+jl('zuli')?.z||0,+stadt.zz||0);
let stand='vor',lauf=Math.max(0,Math.min(6,+ls('zuli-lauf')||0)),wach=null,r=null,F=null,J=null,P=null,A=null,D=null,klang=new Klang,zeit=0,hand=false,film=null,skala=1,ende=null;
const merk=n=>{lauf=n;ls('zuli-lauf',n?String(n):null)};
// ---- Untertitel. Gaggimann redet, der Besitzer ruft
let wt=0;const wort=(s,d=2,art='')=>{const e=$('wort');e.textContent=s;e.className='an '+art;clearTimeout(wt);wt=setTimeout(()=>e.classList.remove('an'),d*1000)};
const G=sprecher((s,d)=>{wort(s,d);klang.murmel(s);F?.redet(d*.8)}),sag=(l,g=0)=>G.sag(l,zeit,g);
// ---- Laden: Parkplatz und Ton zuerst, die Fahrt läuft im Hintergrund weiter
const an={p:0,k:0,f:0},zeig=()=>$('bal').style.width=Math.round((an.p*.3+an.k*.2+an.f*.5)*100)+'%';
const teil={};async function ladePark(){const l=['weg.bin','herr.webp','gaggi.webp','blick.webp','lauf.bin'],a=l.map(()=>0),B=await Promise.all(l.map((u,i)=>hol(u+V,p=>{a[i]=p;an.p=a.reduce((x,y)=>x+y)/l.length;zeig()})));teil.weg=await binbilder(B[0],bild);[teil.herr,teil.gaggi,teil.blick]=await Promise.all(B.slice(1,4).map(bild));teil.lauf=await laufbilder(B[4],bild);teil.hinten=EXTRA.hinten?await hol('hinten.webp'+V).then(bild).catch(()=>null):null}
const stufe=()=>Q.has('q')?+Q.get('q'):(navigator.deviceMemory&&navigator.deviceMemory<4)||(mobil&&navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4)?0:mobil?1:2,ST=stufe();
async function ladeFahrt(){D=await fahrtdaten('',V,p=>{an.f=p;zeig()});r=new T.WebGLRenderer({canvas:$('bild'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:hand});r.autoClear=false;r.outputColorSpace=T.LinearSRGBColorSpace;if(!r.extensions.has('EXT_color_buffer_float')&&!r.extensions.has('EXT_color_buffer_half_float'))throw new Error('WebGL');$('bild').addEventListener('webglcontextlost',e=>{e.preventDefault();if(stand!=='halle'&&stand!=='fertig')location.reload()});F=new Fahrt(r,D,{stark:ST>1,ruhig:RM});F.gegen(ST?9:5);groesse();
 // Alle Schattierer einmal zeichnen, damit unterwegs nichts stockt
 const j=new Jagd(D.fz,5,(n,d)=>{if(n==='sperre')F.sperre(d)});for(const[i,s]of[[1,1200],[2,1850],[3,2700],[4,ausfahrt(0)-60]]){j.abschnitt(i);j.s=s;j.schritt(.02);F.lage(j,.02);F.male(px.w,px.h,.02,sicht);await warte(0)}F.leeren();A=null}
const px={w:2,h:2};let sicht=SICHT(390,844);
function groesse(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,ST>1?1.5:ST?1.6:1.15)*skala;px.w=Math.max(2,Math.round(w*d));px.h=Math.max(2,Math.round(h*d));sicht=SICHT(w,h);K.toggle('quer',w/h>.8);r?.setSize(px.w,px.h,false)}
// ---- Ton
const tonBild=()=>$('ton').classList.toggle('aus',!tonAn());$('ton').onclick=()=>{ls('lattesound',tonAn()?'off':'on');tonBild();klang.wecken().then(()=>klang.schalten());if(film)film.muted=!tonAn()};$('zu').onclick=heim;tonBild();
const zeigEbene=k=>{for(const q of['bild','park','film','halle'])$(q).classList.toggle('an',q===k)},blende=(an,ms=350)=>{const e=$('schwarz');e.style.transitionDuration=ms+'ms';e.classList.toggle('an',an);return warte(ms)};
// ---- Parkplatz
function parkplatz(){return new Promise(fertig=>{stand='park';K.add('spiel');P=new Park($('park'),teil,(n,d)=>{
  if(n==='schritt')klang.spiel('schritt'+d%3,.35,.95+Math.random()*.15,d%2?.12:-.12);
  if(n==='laut'){G.setz();sag('laut',2)||sag('leer',2)}
  if(n==='dreht')klang.spiel('schritt1',.12,.8,.3);
  if(n==='he'){G.setz();wort('He!',1.1,'laut');klang.murmel('He',112,.2);navigator.vibrate?.([30,40,60]);setTimeout(()=>{if(stand==='park'){G.setz();sag('ertappt',2)}},1250)}
  if(n==='tuer'){haltEnde();fertig()}},{ruhig:RM});zeigEbene('park');tat('Halten');$('zeichen').className='halten an';G.setz();setTimeout(()=>{if(stand==='park'&&P.e<.1)wort('Das rote da. Ich stehe Schmiere.',3)},500)})}
// Ein Wort zum Zeichen: was der Finger jetzt tun soll
let tatW='';const tat=s=>{if(s!==tatW)$('tat').textContent=tatW=s},mal=n=>[...$('mal').children].forEach((e,i)=>e.classList.toggle('an',i<n));
function parkTat(){const a=P.zurueck>0||['horcht','dreht','schaut'].includes(P.z);K.toggle('achtung',a);tat(P.zurueck>0?'':a?P.haelt?'Loslassen':'Warten':'Halten');$('zeichen').querySelector('.w').setAttribute('stroke-dasharray',(P.e*100).toFixed(1)+' 200')}
const haltEnde=()=>{if(P)P.haelt=false;K.remove('haelt','achtung');$('zeichen').classList.remove('an')};
// ---- Im Auto
let autoFertig=null;function imAuto(){return new Promise(async fertig=>{autoFertig=fertig;A??=new Auto(r,D,teil);A.neu();A.poch=()=>{klang.spiel('pochen',.8,1,-.6);A.schlag=.5};stand='auto';zeigEbene('bild');K.remove('spiel');K.add('cockpit');klang.dauer('see',.10);await blende(false,500);G.setz();sag('schluessel',2);tat('Tippen');mal(0);$('zeichen').className='zuend an'})}
function zuenden(){if(stand!=='auto'||!A)return;const n=A.dreh();if(!n)return;mal(n);navigator.vibrate?.(n<3?[14,30,14,30,14]:[20,20,90]);klang.spiel(['anlasser','anlasser2','anlasser3'][n-1],.75);if(n===1)setTimeout(()=>{G.setz();sag('kaputt',2)},1350);if(n===2)setTimeout(()=>{G.setz();sag('rennt',2)},1050);
 if(n===3){$('zeichen').classList.remove('an');klang.spiel('anspringen',.95,1,0,.42);setTimeout(()=>klang.spiel('bremsen',.55,.9),1900);setTimeout(async()=>{await blende(true,160);klang.stille();stand='zwischen';autoFertig()},2350)}}
// ---- Fahrt
let spurZ=0;function melde(n,d){const o=klang;
 if(n==='spur'){if(tatW==='Tippen')$('zeichen').classList.remove('an');if(Math.random()<.22)sag('spur')}
 else if(n==='auffahren'){F.stoss(.7);o.spiel('bremsen',.6,1+Math.random()*.1);setTimeout(()=>o.spiel(d.k==='laster'||d.k==='car'?'hupelaster':'hupelang',.5,1,(d.x-(J?.x||0))/6),420);navigator.vibrate?.([25,30,60]);sag('auffahren',1)}
 else if(n==='stoss'){F.stoss(1.1,d.seite);F.funkenflug(J.x+d.seite*.95,d.seite);o.spiel('stoss',.95,.92+Math.random()*.15,d.seite*.5);o.spiel('schrammen',.5,1,d.seite*.6);if(d.a.art==='zivil')setTimeout(()=>o.spiel('hupe',.5,1,d.seite*.5),300);navigator.vibrate?.([50,30,90]);sag('stoss',1)}
 else if(n==='schubs'){F.stoss(.55);o.spiel('stoss',.6,1.2);navigator.vibrate?.(35);sag('schubs',1)}
 else if(n==='schneidet'){if(d.S-J.s<60)o.spiel('vorbei',.55,.8,(d.x-J.x)/5);sag('schneidet',1)}
 else if(n==='draengt'){sag('draengt',1);o.spiel('hupe',.35,.82,d*.7);zeichen(d>0?'links':'rechts',.9)}
 else if(n==='radarnah'){if(!sag('tafel'))sag('leer')}
 else if(n==='radar'){blitz=1;o.spiel('kamera',.8,1,.35);setTimeout(()=>{G.setz();sag('radar',2)},240)}
 else if(n==='film'){filmszene()}
 else if(n==='tunnel'){sag('tunnel',1)}else if(n==='tunnelende'){sag('hell',1)}
 else if(n==='sperre'){F.sperre(d);setTimeout(()=>sag('sperre',1),1500)}else if(n==='durch'){o.spiel('vorbei',.8,.7);sag('durch',1)}
 else if(n==='tafel'){if(Math.random()<.8)sag('tafel')}
 else if(n==='michelle'){setTimeout(()=>{klang.spiel('vorbei',.8,1.25,-.7)},1750);setTimeout(()=>sag('michelle',1),2600)}
 else if(n==='ausfahrtnah'){zeichen('rechts',2.2,'Raus')}
 else if(n==='verpasst'){G.setz();sag('verpasst',2)}
 else if(n==='raus'){G.setz();sag('raus',2);o.spiel('bremsen',.35,.85)}
 else if(n==='abschnitt'){if(d&&stand==='fahrt'&&lauf<d+1)merk(d+1);if(d===2)o.dumpf(1400);else o.dumpf(18000)}
 else if(n==='erwischt'){o.spiel('schwere',.9);o.spiel('bremsen',.7,.9);setTimeout(()=>{G.setz();sag('erwischt',2)},1700);setTimeout(()=>{$('gross').textContent='Erwischt';K.add('gefasst')},1000)}
 else if(n==='erwischtEnde')nochmal();
 else if(n==='ende'){merk(6);ende?.()}}
let blitz=0,zz=0;const zeichen=(k,d,w='')=>{const e=$('zeichen');tat(w);e.className=k+' an';clearTimeout(zz);zz=setTimeout(()=>e.classList.remove('an'),d*1000)};
async function nochmal(){await blende(true,420);K.remove('gefasst');F.leeren();J.wieder();G.setz();await warte(160);await blende(false,420)}
function fahren(i){return new Promise(fertig=>{ende=fertig;J=new Jagd(D.fz,(Date.now()%9973)+1,melde);F.leeren();if(i)J.abschnitt(i);stand='fahrt';K.add('faehrt','cockpit');if(!F.ga&&teil.gaggi)F.gaggi(teil.gaggi);merk(Math.max(lauf,i+1));zeigEbene('bild');G.setz();blende(false,300);if(!i)zeichen('beide',7,'Tippen');else klang.musik(true)})}
// Radar -> Standbild -> Film oder Namenstafel -> Verfolgung
async function filmszene(){stand='halt';$('zeichen').className='';K.remove('faehrt');klang.stille(.05);klang.spiel('schwere',.8);merk(2);await warte(RM?500:750);klang.musik(true,[1,.2,0],.55);
 if(film){film.muted=!tonAn();film.currentTime=0;zeigEbene('film');K.add('imfilm');stand='film';let b=false;await new Promise(r=>{const f=()=>{if(!b){b=true;r()}};film.onended=film.onerror=f;film.play().catch(()=>{film.muted=true;film.play().catch(f)});$('film').onclick=()=>{if(film.currentTime>1.5)f()}});film.pause();K.remove('name','imfilm')}
 else{await blende(true,90);K.add('name');await warte(2100);K.remove('name');await warte(180)}
 $('schwarz').style.transitionDuration='0ms';$('schwarz').classList.add('an');F.leeren();J.abschnitt(1);zeigEbene('bild');stand='fahrt';K.add('faehrt');G.setz();setTimeout(()=>{G.setz();sag('nachfilm',2)},1500);blende(false,220)}
// ---- Steuerung: Tippen links/rechts, Wischen, Pfeiltasten
const spur=d=>{if(stand==='fahrt'&&J.wechsel(d)){navigator.vibrate?.(8);klang.dauer('reifen',.55,1.25);spurZ=.35}};
let z=null;addEventListener('pointerdown',e=>{if(e.target.closest('button,#halle'))return;klang.wecken();if(stand==='park'){P.haelt=true;K.add('haelt');z={id:e.pointerId,p:1}}else if(stand==='auto')zuenden();else if(stand==='fahrt'){const q=z={id:e.pointerId,x:e.clientX,t:performance.now(),weg:0};q.uhr=setTimeout(()=>{if(z===q&&!q.weg&&Math.abs((q.nx??q.x)-q.x)<9){q.weg=1;spur(q.x<innerWidth/2?-1:1)}},75)}});
addEventListener('pointermove',e=>{if(!z||z.id!==e.pointerId||z.p)return;z.nx=e.clientX;const d=e.clientX-z.x;if(!z.weg&&Math.abs(d)>16){z.weg=2;clearTimeout(z.uhr);spur(Math.sign(d));z.x=e.clientX}else if(z.weg===2&&Math.abs(d)>70){spur(Math.sign(d));z.x=e.clientX}});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(!z||z.id!==e.pointerId)return;if(z.p)haltAus();else if(!z.weg&&k==='pointerup'){clearTimeout(z.uhr);spur(z.x<innerWidth/2?-1:1)}z=null});
const haltAus=()=>{if(P)P.haelt=false;K.remove('haelt')};addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(stand==='halle')return;const k=e.key;if(k==='Escape')return heim();if(k==='ArrowLeft'||k==='a')e.repeat||spur(-1);else if(k==='ArrowRight'||k==='d')e.repeat||spur(1);else if((k===' '||k==='ArrowUp'||k==='w'||k==='Enter')&&!e.target.closest?.('button')){e.preventDefault();klang.wecken();if(stand==='park'){P.haelt=true;K.add('haelt')}else if(stand==='auto'&&!e.repeat)zuenden()}});addEventListener('keyup',e=>{if([' ','ArrowUp','w','Enter'].includes(e.key))haltAus()});
// ---- Bild für Bild
let lz=0,sum=0,nb=0,gz=0,upm=2200,leerZ=4;
function bildFahrt(dt){let t=dt;while(t>1e-4){const d=Math.min(t,1/45);if(!J.stand)J.schritt(d);t-=d}F.lage(J,dt);blitz=Math.max(0,blitz-dt*(RM?1.5:2.6));
 if(!still)F.male(px.w,px.h,dt,sicht,{weiss:blitz**2*(RM?.35:.85),grau:0});const s=J.s,im=s>KURS.tunnel[0]&&s<KURS.tunnel[1],v=J.v;
 // Gang und Drehzahl nur für den Ton
 const g=v<14?0:v<25?1:v<38?2:v<50?3:4,zi=1500+(v-[0,14,25,38,50][g])/[14,11,13,12,12][g]*3000+(J.not>0?-900:0)+(J.art==='erwischt'?-600:0);upm+=(kl(zi,900,6200)-upm)*(1-Math.exp(-dt*7));spurZ-=dt;const o=klang;if(o.ac){const la=J.not>0||J.art!=='fahrt'?.15:kl(.6+(J.v<50?.35:0));o.motor(upm,la,.50);o.dauer('wind',kl(v/60)**1.6*.42,.8+v/140);o.dauer('reifen',kl(v/60)*.26+(spurZ>0?.22:0),.7+v/90);o.dauer('tunnel',im?.34:0);o.tunnel(im?1:0);
  // Sirene: der nächste Verfolger bestimmt Lage und Lautstärke
  let n=null,dn=1e9;for(const a of J.autos)if(a.art==='dea'||a.art==='steht'){const q=Math.abs(a.S-s);if(q<dn)dn=q,n=a}const sl=n?kl(1-(dn-6)/85)**1.5*.17+.02:0;o.dauer('sirene',J.art==='erwischt'&&J.ta>1.6?0:sl,n?1-kl((n.v-v)/340,-.05,.05):1,n?kl((n.x-J.x)/7,-.8,.8):0,.25);if(J.jagt){const e=J.i;o.musik(true,[1,e===3?.35:.85,e===4||J.vor<.35?.9:e===1&&s<KURS.ab[1]+350?0:.45],J.art==='erwischt'?.12:.42)}
  for(const w of F.mittel){const d=w.S-s;if(w.dA>0&&d<=0&&!im)o.spiel('vorbei',.32,.95+Math.random()*.2,-.7);w.dA=d}}
 // Vorsprung: der blaue Punkt kommt näher
 $('vor').style.setProperty('--v',J.vor.toFixed(3));K.toggle('jagt',J.jagt&&J.art==='fahrt');K.toggle('knapp',J.jagt&&J.vor<.3);
 if(J.art==='fahrt'){leerZ-=dt;const a=J.voraus;if(a&&J.luecke<16&&a.art==='zivil'&&SPR.has(a.k)&&!a.gesagt&&J.not<-1){a.gesagt=1;sag(a.k,0)}else if(leerZ<0){leerZ=J.jagt?5.5:4.2;sag(J.jagt?'jagd':'leer')}for(const b of KURS.bruecken)if(s>b+6&&s-v*dt<=b+6&&b<1000)sag('bruecke')}
 if(J.art==='raus')$('schwarz').style.opacity=kl((s-ausfahrt(J.k)-215)/50);
}
const SPR=new Set(['laster','mobil','car','liefer']);
function takt(dt){zeit+=dt;if(stand==='park'){P.schritt(dt);if(stand==='park')parkTat();P.male();klang.dauer('see',.42)}else if(stand==='auto'){A.schritt(dt);if(!still)A.male(px.w,px.h,sicht);if(A.geht){upm=1000+3600*Math.exp(-(((A.an-.55)/.35)**2))+A.an*350;klang.motor(upm,.6,kl(A.an*2)*.5)}}else if(stand==='fahrt')bildFahrt(dt);else if(stand==='film'){const z=film.currentTime;K.toggle('name',z>NAME[0]&&z<NAME[1])}else if(stand==='halt'){gz+=dt;if(!still)F.male(px.w,px.h,0,{...sicht,fov:sicht.fov},{weiss:0,grau:kl(gz*3)*.85})}else gz=0}
function schleife(q){requestAnimationFrame(schleife);const d=q-lz;lz=q;if(document.hidden||hand)return;takt(Math.min(.05,d/1000));
 if(stand==='fahrt'&&d<250){sum+=d;nb++;if(nb>=40){const m=sum/nb;sum=nb=0;if(m>27&&skala>.45){skala=Math.max(.45,skala*(m>40?.76:.88));groesse()}else if(m<17.6&&skala<1&&!wuchs){skala=Math.min(1,skala*1.08);wuchs=8;groesse()}else if(wuchs)wuchs--}}}
let wuchs=0,still=false;
// ---- Halle
async function halle(){stand='halle';K.remove('faehrt','jagt','knapp','cockpit');$('schwarz').style.opacity='';$('schwarz').classList.add('an');klang.stille(.4);klang.musik(false);klang.tunnel(0);zeigEbene('halle');$('zeichen').classList.remove('an');$('wort').classList.remove('an');const z0=fahrten();let kauf=[];
 try{const M=await import('./halle.js'),H=new M.Halle($('halle'),{basis:'',ton:tonAn});$('lade').classList.add('an');await H.laden(()=>{});$('lade').classList.remove('an');try{r?.dispose();r?.forceContextLoss()}catch{}r=F=A=D=J=null;teil.weg=null;klang.aus();const e=new Promise(f=>H.onEnde=q=>f(q||{}));H.start();blende(false,600);const q=await e;kauf=[].concat(q.kauf??[]).filter(Number.isInteger);await blende(true,300);H.weg?.()}catch(e){console.warn('Halle',e);$('lade').classList.remove('an')}
 const j=jl('zuli')||{};ls('zuli',JSON.stringify({v:1,k:[...new Set([...(Array.isArray(j.k)?j.k:[]),...kauf])],z:Math.max(+j.z||0,z0+1)}));merk(0);G.neu();stand='fertig';try{wach?.release()}catch{}if(!Q.has('bleib'))heim();window.ZULI_ENDE=1}
// ---- Ablauf
let bereit=null;async function start(wo){if(stand!=='vor')return;stand='los';klang.wecken();try{navigator.wakeLock?.request('screen').then(w=>wach=w,()=>{})}catch{}
 // Film im selben Fingertipp freischalten, damit er später mit Ton startet
 if(film){film.muted=true;film.play().then(()=>{if(stand!=='film'){film.pause();film.currentTime=0}},()=>{})}
 K.add('los');if(wo===6)return halle();await blende(true,350);
 if(wo<1){blende(false,600);await parkplatz();klang.spiel('tuerauf',.7);setTimeout(()=>klang.spiel('tuerzu',.8),620);await blende(true,260);stand='zwischen';G.setz();wort('Ich sitz hinten. Hinten ist besser.',1.9);klang.murmel('Ich sitz hinten',172);await Promise.all([warte(1700),fahrtDa()]);await imAuto();await fahren(0)}else{await fahrtDa();await fahren(wo-1)}
 return halle()}
const fahrtDa=async()=>{$('lade').classList.add('an');try{await bereit}catch(e){kaputt(e);await new Promise(()=>{})}$('lade').classList.remove('an')};
function kaputt(e){console.error(e);K.remove('los');$('schwarz').classList.remove('an');$('lade').classList.remove('an');stand='kaputt';const l=$('los');l.disabled=false;l.textContent='Nochmals laden';l.onclick=()=>location.reload();const d=$('direkt');if(e?.message==='WebGL'||!r){d.hidden=false;d.textContent='Direkt hinein';stand='vor';d.onclick=()=>start(6)}}
document.addEventListener('visibilitychange',()=>{if(stand==='halle')return;if(document.hidden){haltAus();film?.pause();klang.ac?.suspend()}else{if(stand==='film')film.play().catch(()=>{});klang.ac?.resume()}});addEventListener('resize',groesse);
addEventListener('pagehide',()=>{klang.ac?.suspend()});
groesse();requestAnimationFrame(schleife);
bereit=ladeFahrt();bereit.catch(()=>{});
if(EXTRA.film)fetch(FILM+V).then(async q=>{if(!q.ok||!/video|octet/.test(q.headers.get('content-type')||'video'))return;const b=await q.blob(),v=$('film');v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));await new Promise((f,x)=>{v.onloadeddata=f;v.onerror=x;v.load();setTimeout(f,5000)});film=v}).catch(()=>{});
Promise.all([ladePark(),klang.laden(u=>hol(u+V,p=>{an.k=p;zeig()}))]).then(()=>Promise.race([bereit.catch(()=>{}),warte(9000)])).then(()=>{K.add('bereit');const l=$('los');l.disabled=false;l.textContent=lauf?'Weiter':'Mitkommen';l.onclick=()=>start(lauf);const d=$('direkt');if(fahrten()>0&&lauf<6){d.hidden=false;d.onclick=()=>start(6)}window.ZULI_BEREIT=1}).catch(kaputt);
// ---- Für Proben: von Hand schalten statt in Echtzeit (setze: Abschnitt oder Name, schritt: Sekunden rechnen, bild: ein Bild zeichnen)
window.ZULISEITE={get stand(){return stand},get J(){return J},get F(){return F},get P(){return P},get A(){return A},get lauf(){return lauf},get px(){return{...px,skala}},klang,start,sag,hand(j=true){hand=j},bereit:()=>bereit,
 async setze(s,o={}){hand=true;await bereit;K.add('bereit','los');$('schwarz').style.transitionDuration='0ms';$('schwarz').classList.remove('an');if(s==='park'){parkplatz();P.e=o.e??0;P.naechst=99}else if(s==='auto'){imAuto();await warte(520)}else if(s==='halle')return halle();else{const i=[...KURS.ab].findLastIndex(a=>s>=a);fahren(0);if(i)J.abschnitt(i);let n=0;while(J.s<s&&n++<9e3&&!J.stand){if(o.spur!==undefined&&J.ziel!==o.spur)J.wechsel(Math.sign(o.spur-J.ziel));J.schritt(1/50);if(s-J.s<70)F.lage(J,1/50)}}this.bild()},
 schritt(dt){hand=true;let t=dt;while(t>0){still=t>1/30;takt(Math.min(t,1/30));t-=1/30}still=false},bild(){takt(1/60)}};
