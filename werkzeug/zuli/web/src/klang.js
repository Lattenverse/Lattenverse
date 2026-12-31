// Ton der Fahrt: Klangbogen (klang.m4a) und Musik in drei Spuren (musik.m4a), beides von ton_fahrt.py gerechnet
import {BOGEN,MUSIK} from './bogen.js';
const ls=k=>{try{return localStorage.getItem(k)}catch{return null}},kl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const tonAn=()=>ls('lattesound')!=='off',musikAn=()=>ls('latte-musik')!=='0';
export class Klang{
 constructor(){this.ac=null;this.roh={};this.buf={};this.lauf={};this.mus=null}
 async laden(hol){const a=await Promise.all(['klang.m4a','musik.m4a'].map(hol));[this.roh.klang,this.roh.musik]=await Promise.all(a.map(b=>b.arrayBuffer()))}
 // Im ersten Fingertipp aufrufen
 async wecken(){try{if(!this.ac){const A=this.ac=new(window.AudioContext||window.webkitAudioContext)();this.haupt=A.createGain();this.haupt.gain.value=tonAn()?1:0;const k=A.createDynamicsCompressor();k.threshold.value=-10;k.ratio.value=5;k.attack.value=.004;k.release.value=.18;this.haupt.connect(k).connect(A.destination);this.raus=A.createGain();this.raus.connect(this.haupt);
   // Hall für den Tunnel
   const n=A.sampleRate*1.7|0,h=A.createBuffer(2,n,A.sampleRate);for(let c=0;c<2;c++){const d=h.getChannelData(c);let v=0;for(let i=0;i<n;i++){v+=((Math.random()*2-1)-v)*.38;d[i]=v*Math.exp(-i/n*5.2)*(i<A.sampleRate*.012?0:1)}}this.hall=A.createConvolver();this.hall.buffer=h;this.hg=A.createGain();this.hg.gain.value=0;this.raus.connect(this.hg).connect(this.hall).connect(this.haupt);
   this.musG=A.createGain();this.musG.gain.value=0;this.musF=A.createBiquadFilter();this.musF.type='lowpass';this.musF.frequency.value=18000;this.musF.connect(this.musG).connect(this.haupt)}
  this.ac.resume();for(const k of['klang','musik'])if(this.roh[k]&&!this.buf[k]){const r=this.roh[k];this.roh[k]=null;this.buf[k]=await this.ac.decodeAudioData(r)}}catch(e){console.warn(e)}}
 schalten(){if(this.haupt)this.haupt.gain.setTargetAtTime(tonAn()?1:0,this.ac.currentTime,.03)}
 /** Einzelner Klang: Name, Lautstärke, Tempo, Lage links/rechts */
 spiel(k,g=1,r=1,p=0,ab=0){const A=this.ac,b=this.buf.klang,q=BOGEN[k];if(!A||!b||!q)return null;const s=A.createBufferSource(),v=A.createGain(),o=A.createStereoPanner?.();s.buffer=b;s.playbackRate.value=r;v.gain.value=g;s.connect(v);if(o){o.pan.value=kl(p,-1,1);v.connect(o).connect(this.raus)}else v.connect(this.raus);s.start(A.currentTime+ab,q[0],q[1]);return{s,v}}
 /** Dauerklang: einmal gestartet, danach nur noch Lautstärke, Tempo, Lage */
 dauer(k,g,r=1,p=0,t=.08){const A=this.ac,b=this.buf.klang;if(!A||!b)return;let L=this.lauf[k];if(!L){if(g<=.001)return;const q=BOGEN[k],s=A.createBufferSource(),v=A.createGain(),o=A.createStereoPanner?.();s.buffer=b;s.loop=true;s.loopStart=q[0];s.loopEnd=q[0]+q[1];v.gain.value=0;s.connect(v);o?v.connect(o).connect(this.raus):v.connect(this.raus);s.start(0,q[0]+Math.random()*q[1]*.8);L=this.lauf[k]={s,v,o}}const n=A.currentTime;L.v.gain.setTargetAtTime(g,n,t);L.s.playbackRate.setTargetAtTime(r,n,.05);if(L.o)L.o.pan.setTargetAtTime(kl(p,-1,1),n,.08)}
 stille(t=.15){for(const k in this.lauf)this.dauer(k,0,1,0,t)}
 aus(){for(const k in this.lauf){try{this.lauf[k].s.stop(this.ac.currentTime+.6)}catch{}}this.lauf={}}
 /** Motor aus drei Lagen über die Drehzahl gemischt; last 0..1 */
 motor(upm,last,g=1){const L=[['motor0',1250],['motor1',3000],['motor2',5400]],x=Math.log2(upm);for(let i=0;i<3;i++){const m=Math.log2(L[i][1]),l=i?Math.log2(L[i-1][1]):m-9,r=i<2?Math.log2(L[i+1][1]):m+9;const a=x<m?kl((x-l)/(m-l)):kl((r-x)/(r-m));this.dauer(L[i][0],Math.sin(a*Math.PI/2)*g*(.55+.45*last)*(i===2?.8:1),kl(upm/L[i][1],.55,1.7))}}
 tunnel(a){if(this.hg)this.hg.gain.setTargetAtTime(a*.55,this.ac.currentTime,.25)}
 // ---- Musik: drei Spuren laufen gleichzeitig, eingeblendet wird nach Lage
 musik(an,stufe=[1,0,0],laut=.5){const A=this.ac;if(!A||!this.buf.musik)return;if(an&&!this.mus){this.mus=['puls','akkorde','spannung'].map(k=>{const s=A.createBufferSource(),g=A.createGain(),q=MUSIK[k];s.buffer=this.buf.musik;s.loop=true;s.loopStart=q[0];s.loopEnd=q[0]+q[1];g.gain.value=0;s.connect(g).connect(this.musF);return{s,g,q}});const t=A.currentTime+.05;this.mus.forEach(m=>m.s.start(t,m.q[0]))}
  if(!this.mus)return;const n=A.currentTime;this.musG.gain.setTargetAtTime(an&&musikAn()?laut:0,n,an?.12:.5);if(an)this.mus.forEach((m,i)=>m.g.gain.setTargetAtTime(stufe[i]||0,n,.35));else{const M=this.mus;this.mus=null;M.forEach(m=>{try{m.s.stop(n+2.5)}catch{}})}}
 dumpf(f){if(this.musF)this.musF.frequency.setTargetAtTime(f,this.ac.currentTime,.2)}
 /** Leises Murmeln je Silbe, wie die Stimmen in der Stadt (latte-stimmen schaltet es ab) */
 murmel(text,f=172,g=.10){const A=this.ac;if(!A||!tonAn()||ls('latte-stimmen')==='0')return;let z=A.currentTime+.03;const V={a:[720,1180],e:[480,1750],i:[340,2050],o:[470,860],u:[340,720]},E={'ä':'e','ö':'o','ü':'u','y':'i'},m=[...text.toLowerCase().matchAll(/[aeiouyäöü]+|[.,:;!?]+|\s+/g)].slice(0,26);let k=0;for(const[q]of m){if(/^\s/.test(q)){z+=.03;continue}if(!/[a-zäöü]/.test(q[0])){z+=.10;continue}if(k++>10)break;const[a,b]=V[E[q[0]]||q[0]]||V.a,l=.115,h=f*2**([0,2,-1,1,-2,0,3,-1,0,-3,-2][k%11]*.6/12),o=A.createOscillator(),p=A.createBiquadFilter(),r=A.createBiquadFilter(),w=A.createBiquadFilter(),v=A.createGain();o.type='triangle';o.frequency.setValueAtTime(h,z);o.frequency.linearRampToValueAtTime(h*.95,z+l);p.type=r.type='peaking';p.frequency.value=a;p.gain.value=9;p.Q.value=1.6;r.frequency.value=b;r.gain.value=7;r.Q.value=2;w.type='lowpass';w.frequency.value=1700;v.gain.setValueAtTime(0,z);v.gain.linearRampToValueAtTime(g,z+.02);v.gain.setValueAtTime(g,z+l*.55);v.gain.linearRampToValueAtTime(0,z+l);o.connect(p).connect(r).connect(w).connect(v).connect(this.haupt);o.start(z);o.stop(z+l+.02);z+=l*.95}}
}
