// Murmelstimmen: pro Silbe ein weicher Ton, der sich wie ein «mwa» öffnet und schliesst. Alles wird erzeugt, keine Tondateien.
// Jede Figur hat ihre eigene Grundhöhe in Hertz, Mitspieler eine aus ihrem Namen. Gesprochen wird nur, wenn man mit jemandem zu tun hat.
window.STIMME=(()=>{
'use strict';
const HOEHE={sozi:148,hai:98,latte:138,jade:185,gaggi:172,anwalt:124,crew:210,samshel:210,benno:188,sevderus:92,pilot:120,becher:290,michelle:232,npc:190,dealer:112,rap:116,kasse:300,globus:158,balkon:84,meister:128,taube:330};
const TITEL={'Sozialarbeiter':'sozi','Immobilienhai':'hai','Michelle Fuchs':'michelle'};
// Klangfarbe je Vokal: zwei sanfte Betonungen in Hertz
const VOKAL={a:[720,1180],e:[480,1750],i:[340,2050],o:[470,860],u:[340,720]},LEITER=[0,2,4,2,0,-1,2,5,4,0,-3,2];
const an=()=>{try{return localStorage.getItem('latte-stimmen')!=='0'}catch{return true}},schalte=j=>{try{localStorage.setItem('latte-stimmen',j?'1':'0')}catch{}if(!j)still()};
const vokal=z=>({'ä':'e','ö':'o','ü':'u','y':'i'})[z]||z,hoehe=q=>typeof q==='number'?q:HOEHE[q]??(q?130+hash([...String(q)].reduce((a,z)=>(a*31+z.charCodeAt(0))%9973,7))*130:190);
let spielt=[],bis=0;
const still=()=>{for(const [o,g] of spielt)try{g.gain.cancelScheduledValues(0);g.gain.setTargetAtTime(0,ac.currentTime,.015);o.stop(ac.currentTime+.08)}catch{}spielt=[];bis=0};
function silbe(v,wann,f,l,laut){const o=ac.createOscillator(),p=ac.createBiquadFilter(),q=ac.createBiquadFilter(),w=ac.createBiquadFilter(),g=ac.createGain(),[a,b]=VOKAL[v]||VOKAL.a;
 o.type='triangle';o.frequency.setValueAtTime(f*.965,wann);o.frequency.linearRampToValueAtTime(f,wann+l*.35);o.frequency.linearRampToValueAtTime(f*.975,wann+l);
 p.type=q.type='peaking';p.frequency.value=a;p.Q.value=1.600;p.gain.value=9;q.frequency.value=b;q.Q.value=2;q.gain.value=7;
 w.type='lowpass';w.Q.value=.5;w.frequency.setValueAtTime(420,wann);w.frequency.exponentialRampToValueAtTime(1900,wann+l*.4);w.frequency.exponentialRampToValueAtTime(700,wann+l);
 g.gain.setValueAtTime(0,wann);g.gain.linearRampToValueAtTime(laut,wann+.022);g.gain.setValueAtTime(laut,wann+l*.55);g.gain.linearRampToValueAtTime(0,wann+l);
 o.connect(p);p.connect(q);q.connect(w);w.connect(g);g.connect(sg);o.start(wann);o.stop(wann+l+.02);const e=[o,g];spielt.push(e);o.onended=()=>{spielt=spielt.filter(x=>x!==e)}}
const VOL=.15;
function sprich(text,q,{v=1,neben=false}={}){if(neben||!ac||!sfx||!an()||document.hidden)return;still();
 const s=String(text).toLowerCase().replace(/[«»„“”"]/g,'').trim(),h=hoehe(q),frage=/\?$/.test(s),T=[...s.matchAll(/[aeiouyäöü]+|[.,:;!?…]+|\s+/g)],n=min(11,T.filter(m=>/[a-zäöü]/.test(m[0])).length);
 let z=ac.currentTime+.04,k=0;const start=s.length;for(const m of T){if(k>=n)break;if(/^\s/.test(m[0])){z+=.028;continue}if(/^[.,:;!?…]/.test(m[0])){z+=.11;continue}
  const letzte=k===n-1,st=letzte?(frage?5:-3):LEITER[(k*5+start)%12]*.7,l=letzte?.17:.105+min(2,m[0].length-1)*.022;silbe(vokal(m[0][0]),z,h*2**(st/12),l,VOL*v*(letzte?.9:1));z+=l*.93;k++}bis=z}
// Für Text, der Zeichen für Zeichen erscheint: eine Silbe je Vokal, nie zwei übereinander
function tippe(zeichen,q,k=0){if(!ac||!sfx||!an()||document.hidden)return;const z=String(zeichen).toLowerCase();if(!/[aeiouyäöü]/.test(z)||ac.currentTime<bis)return;silbe(vokal(z),ac.currentTime+.01,hoehe(q)*2**(LEITER[k%12]*.7/12),.115,VOL*.75);bis=ac.currentTime+.115}
// Wer in einem Fenster redet: erster Absatz in Anführungszeichen, die Stimme richtet sich nach dem Titel
function fenster(b){const p=[...b.querySelectorAll('p')].find(p=>/^\s*«/.test(p.textContent));if(!p)return;const n=b.querySelector('h2')?.textContent.trim()||'';sprich(p.textContent,TITEL[n]||(/crew/i.test(n)?'rap':/^(Note \d|Raus)/.test(n)?'meister':n||'npc'))}
return{sprich,tippe,fenster,still,an,schalte,HOEHE}})();
