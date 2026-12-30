// Musik für das ganze Lattenverse. Normal läuft die ruhige Schleife (ruhig.mp3, das Motiv des Songs auf Kalimba und E-Piano),
// auf allen Seiten dieselbe Stelle, wie ein Radio. Der Song mit Rap (lied.mp3) kommt nur, wo er hingehört: takt(..., {rap:true}) oder ab().
// Jede Seite ruft regelmässig LIED.takt(Audiokontext, Ausgang, {an, laut, tempo, dumpf, rap, vor}) auf. vor lädt den Song schon, bevor er gebraucht wird. tempo 1 ist normal, dumpf ist eine Tiefpass-Frequenz.
// Entpackt wird mit 32 kHz, das spart Speicher. In beiden Dateien liegen je 0.15 s der Schleife zusätzlich vor und nach ihr, damit der Übergang nahtlos bleibt.
window.LIED=(()=>{
'use strict';
const hier=document.currentScript.src,V=.15,OHNE=151.579,TAKT=60/95*4;
const ST={ruhig:{u:new URL('ruhig.mp3',hier).href,L:70.24390022675738,k:2},rap:{u:new URL('lied.mp3',hier).href,L:171.78948,k:1}};
// Eigener Schalter für die Musik, gilt auf allen Seiten. Geräusche laufen weiter.
const an_=()=>{try{return localStorage.getItem('latte-musik')!=='0'}catch{return true}};
let s=null,q=null,g=null,f=null,kon=null,aus=null,tempo=1,t0=0,p0=0,frei=0;
// Laden und entpacken, je Stück einmal. Bei einem Fehler erst nach 15 s wieder.
const lade=(ac,n='rap')=>{const S=ST[n];if(S.b)return Promise.resolve(S.b);if(Date.now()<(S.pause||0))return Promise.resolve(null);
 return S.l??=fetch(S.u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const dek=(k,d)=>new Promise((ja,nein)=>{const p=k.decodeAudioData(d,ja,nein);p?.catch?.(nein)});let klein=null;try{klein=new OfflineAudioContext(S.k,1,32000)}catch{}return klein?dek(klein,b.slice(0)).catch(()=>dek(ac,b)):dek(ac,b)}).then(b=>{S.l=null;return S.b=b}).catch(()=>{S.l=null;S.pause=Date.now()+15e3;return null})};
function halt(){if(!q)return;const a=q,b=g,n=kon.currentTime;q=null;s=null;b.gain.cancelScheduledValues(n);b.gain.setTargetAtTime(0,n,.12);try{a.stop(n+.8)}catch{}setTimeout(()=>{try{b.disconnect()}catch{}},1000)}
function start(ac,ziel,n,pos,v,dumpf){halt();s=n;kon=ac;aus=ziel;q=ac.createBufferSource();g=ac.createGain();f=ac.createBiquadFilter();q.buffer=ST[n].b;q.loop=true;q.loopStart=V;q.loopEnd=V+ST[n].L;f.type='lowpass';f.frequency.value=dumpf||2e4;g.gain.value=0;q.connect(f);f.connect(g);g.connect(ziel||ac.destination);q.playbackRate.value=tempo=v;t0=ac.currentTime;p0=pos;q.start(0,V+pos)}
// Stelle im laufenden Stück in Sekunden
const pos=()=>q?(p0+(kon.currentTime-t0)*tempo)%ST[s].L:0;
// Den Song an einer genauen Stelle ansetzen, zum Beispiel damit ein Takt auf einen Einsatz fällt (95 Schläge pro Minute, Takt 2.526 s)
function ab(p,laut=.8,a=kon,z=aus){if(!an_()||!a||!ST.rap.b)return false;start(a,z,'rap',p,1,0);g.gain.setTargetAtTime(laut,a.currentTime,.02);return true}
function takt(ac,ziel,{an=true,laut=.8,tempo:v=1,dumpf=0,rap=false,vor=false}={}){
 if(!ac||!an||!an_()||ac.state!=='running'||document.hidden)return halt();
 let n=rap?'rap':'ruhig';if(!ST[n].b){lade(ac,n);if(!q||kon!==ac||!ST[s]?.b)return;n=s}
 // Der entpackte Song belegt viel Speicher und wird nach zwei Minuten ohne Einsatz wieder freigegeben
 if(vor&&!ST.rap.b)lade(ac);if(n==='rap'||vor)frei=Date.now()+12e4;else if(ST.rap.b&&Date.now()>frei){if(frei)ST.rap.b=null;else frei=Date.now()+12e4}if(!ST.rap.b)frei=0;
 const j=ac.currentTime;if(!q||kon!==ac||s!==n)start(ac,ziel,n,n==='ruhig'?Date.now()/1e3%ST[n].L:8*TAKT,v,dumpf);
 g.gain.setTargetAtTime(laut,j,.25);f.frequency.setTargetAtTime(dumpf||2e4,j,.2);if(Math.abs(v-tempo)>.004){p0=pos();t0=j;tempo=v;q.playbackRate.setValueAtTime(v,j)}}
return{takt,ab,halt,lade,pos,L:ST.rap.L,V,OHNE,TAKT,bereit:()=>!!ST.rap.b&&an_(),an:an_,schalte(j){try{localStorage.setItem('latte-musik',j?'1':'0')}catch{}if(!j)halt()},get laeuft(){return !!q},get stueck(){return s},get tempo(){return tempo}}})();
