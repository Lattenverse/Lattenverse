// Musik für das ganze Lattenverse: ein Lied in einer Schleife (lied.mp3), auf allen Seiten dieselbe Stelle, wie ein Radio.
// Jede Seite ruft regelmässig LIED.takt(Audiokontext, Ausgang, {an, laut, tempo, dumpf}) auf. tempo 1 ist normal, dumpf ist eine Tiefpass-Frequenz.
// Der ganze Song ist lang, darum wird er mit 32 kHz entpackt: rund 22 MB statt 33. Ab Sekunde OHNE läuft bis zum Schluss nur der Beat.
// In der Datei liegen je 0.15 s der Schleife zusätzlich vor und nach ihr, damit der Übergang bei jedem Dekoder nahtlos bleibt.
window.LIED=(()=>{
'use strict';
const URL_=new URL('lied.mp3',document.currentScript.src).href,L=171.78948,V=.15,OHNE=151.579;let puffer=null,laedt=null,pause=0,q=null,g=null,f=null,kon=null,aus=null,tempo=1;
const lade=ac=>laedt??=fetch(URL_).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{const dek=(k,d)=>new Promise((ja,nein)=>{const p=k.decodeAudioData(d,ja,nein);p?.catch?.(nein)});let klein=null;try{klein=new OfflineAudioContext(1,1,32000)}catch{}return klein?dek(klein,b.slice(0)).catch(()=>dek(ac,b)):dek(ac,b)}).then(b=>puffer=b).catch(()=>{laedt=null;pause=Date.now()+15e3;return null});
function halt(){if(!q)return;const a=q,b=g,n=kon.currentTime;q=null;b.gain.cancelScheduledValues(n);b.gain.setTargetAtTime(0,n,.08);try{a.stop(n+.5)}catch{}setTimeout(()=>{try{b.disconnect()}catch{}},700)}
function start(ac,ziel,pos,s,dumpf){halt();kon=ac;aus=ziel;q=ac.createBufferSource();g=ac.createGain();f=ac.createBiquadFilter();q.buffer=puffer;q.loop=true;q.loopStart=V;q.loopEnd=V+L;f.type='lowpass';f.frequency.value=dumpf||2e4;g.gain.value=0;q.connect(f);f.connect(g);g.connect(ziel||ac.destination);q.playbackRate.value=tempo=s;q.start(0,V+pos)}
// Neu ansetzen, zum Beispiel damit ein Takt auf einen Einsatz fällt (95 Schläge pro Minute, Takt 2.526 s)
function ab(pos,laut=.8){if(!q)return;const a=kon;start(a,aus,pos,1,0);g.gain.setTargetAtTime(laut,a.currentTime,.02)}
function takt(ac,ziel,{an=true,laut=.8,tempo:s=1,dumpf=0}={}){
 if(!ac||!an||ac.state!=='running'||document.hidden)return halt();
 if(!puffer){if(Date.now()>pause)lade(ac);return}
 const n=ac.currentTime;
 if(!q||kon!==ac)start(ac,ziel,Date.now()/1e3%L,s,dumpf);
 g.gain.setTargetAtTime(laut,n,.25);f.frequency.setTargetAtTime(dumpf||2e4,n,.2);if(Math.abs(s-tempo)>.004){tempo=s;q.playbackRate.setTargetAtTime(s,n,.12)}}
return{takt,ab,halt,lade,L,V,OHNE,get laeuft(){return !!q},get tempo(){return tempo}}})();
