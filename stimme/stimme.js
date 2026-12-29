// Sprechgeräusche: jeder Buchstabe ist ein kurzer Laut aus animalese.wav (A bis Z, je 0.15 s), schneller oder langsamer abgespielt.
// Quelle und Lizenz der Laute stehen in stimme/LICENSE.md. Jede Figur hat ihre eigene Tonhöhe, Mitspieler eine aus ihrem Namen.
window.STIMME=(()=>{
'use strict';
const LANG=.15,TAKT=.07,HOEHE={sozi:1.12,hai:.86,latte:1.18,jade:1.42,gaggi:1.32,anwalt:1,crew:1.62,samshel:1.62,benno:1.45,sevderus:.78,pilot:.96,becher:1.95,michelle:1.78,npc:1.4,dealer:.92,rap:.9,kasse:1.72,meister:1.05,taube:2.2};
const TITEL={'Sozialarbeiter':'sozi','Immobilienhai':'hai','Michelle Fuchs':'michelle','Die Rap-Crew':'rap'};
const ziffer='OEZDVFSSAN',laut=z=>{const q=z.toUpperCase().replace('Ä','A').replace('Ö','O').replace('Ü','U').replace(/[ÉÈÊ]/,'E').replace(/[ÀÂ]/,'A').replace('Ç','C').replace(/\d/,d=>ziffer[d]),i=q.charCodeAt(0)-65;return i>=0&&i<26?i:-1};
let puffer=null,laedt=null,spielt=[],bis=0;
const laden=()=>laedt??=fetch('stimme/animalese.wav').then(r=>r.arrayBuffer()).then(b=>new Promise((j,n)=>ac.decodeAudioData(b,j,n))).then(b=>puffer=b).catch(()=>{laedt=null});
const ton=(i,wann,h,v)=>{const s=ac.createBufferSource(),g=ac.createGain(),d=min(LANG/h,TAKT*1.350);s.buffer=puffer;s.playbackRate.value=h;g.gain.setValueAtTime(0,wann);g.gain.linearRampToValueAtTime(v,wann+.004);g.gain.setValueAtTime(v,wann+d-.014);g.gain.linearRampToValueAtTime(0,wann+d);s.connect(g);g.connect(sg);s.start(wann,i*LANG,d*h);s.stop(wann+d+.01);spielt.push(s);s.onended=()=>{spielt=spielt.filter(q=>q!==s)}};
const hoehe=q=>typeof q==='number'?q:HOEHE[q]??(q?1.050+hash([...String(q)].reduce((a,z)=>(a*31+z.charCodeAt(0))%9973,7))*.85:1.4);
const still=()=>{for(const s of spielt)try{s.stop()}catch{}spielt=[];bis=0};
// neben: nur sprechen, wenn gerade niemand sonst redet
async function sprich(text,q,{v=1,neben=false}={}){if(!ac||!sfx||v<.04)return;if(neben&&ac.currentTime<bis)return;await laden();if(!puffer||!sfx||document.hidden)return;if(neben&&ac.currentTime<bis)return;still();
 let s=String(text).replace(/[«»„“”"]/g,'').trim();const h=hoehe(q),frage=/\?$/.test(s);
 // Lange Sätze wie im Vorbild kürzen: von jedem Wort nur Anfang und Ende
 if(s.length>46)s=s.split(/\s+/).map(w=>w.length>3?w[0]+w[Math.floor(w.length/2)]+w.at(-1)+(/[.,:?!]/.test(w.at(-1))?w.at(-2):''):w).join(' ').slice(0,64);
 let z=ac.currentTime+.03;const n=s.length;for(let k=0;k<n;k++){const i=laut(s[k]);if(i<0){z+=/[.:!?…]/.test(s[k])?TAKT*1.800:TAKT*.55;continue}const u=k/max(1,n-1);ton(i,z,h*(1+(hash(k*3+n)-.5)*.13)*(frage&&u>.7?1+(u-.7)*.75:1-u*.05),.55*v);z+=TAKT/(.75+h*.2)}bis=z}
// Ein einzelner Buchstabe, für Text, der Zeichen für Zeichen erscheint
function tippe(zeichen,q,k=0){if(!ac||!sfx)return;if(!puffer){laden();return}const i=laut(zeichen);if(i>=0){ton(i,ac.currentTime+.005,hoehe(q)*(1+(hash(k)-.5)*.13),.5);bis=ac.currentTime+TAKT}}
// Wer in einem Fenster redet: erster Absatz in Anführungszeichen, die Stimme richtet sich nach dem Titel
function fenster(b){const p=[...b.querySelectorAll('.haik p,.rapk p,p')].find(p=>/^\s*«/.test(p.textContent));if(!p)return;const n=b.querySelector('h2')?.textContent.trim()||'';sprich(p.textContent,TITEL[n]||(/crew/i.test(n)?'rap':/^(Note \d|Raus)/.test(n)?'meister':n||'npc'))}
return{sprich,tippe,fenster,still,laden,HOEHE}})();
