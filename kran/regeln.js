// Greifautomat ohne Grafik, auch in Node prüfbar. Der Kasten ist 2 breit (x von -1 bis 1) und 1 tief (z 0 hinten, 1 vorn).
// Je wertvoller der Preis, desto lockerer der Griff: Trifft man genau, kommen im Schnitt 92 % des Einsatzes zurück.
const KRAN=(()=>{
'use strict';
// [Vielfaches, Häufigkeit]
const ART=[[1.500,30],[2,24],[2,18],[3,14],[4,9],[6,6],[12,2.400],[40,.5]],REICH=.2,QUOTE=.92,VOLL=13;
const zieh=(r=Math.random)=>{let s=ART.reduce((a,b)=>a+b[1],0)*r();for(let i=0;i<ART.length;i++)if((s-=ART[i][1])<0)return i;return 0};
// Freier Platz: möglichst weit weg von den anderen, nicht auf dem Schacht vorn links
function platz(l,r=Math.random){let b=null,m=-1;for(let i=0;i<26;i++){const x=-.86+r()*1.720,z=.08+r()*.84;if(x<-.42&&z>.55)continue;const d=l.length?Math.min(...l.map(q=>Math.hypot(q.x-x,(q.z-z)*1.300))):1;if(d>m){m=d;b={x,z}}}return b}
function fuellen(l,r=Math.random){const neu=[];while(l.length<VOLL){const q={...platz(l,r),a:zieh(r)};l.push(q);neu.push(q)}return neu}
const ziel=(l,x,z)=>{let b=null,m=REICH;for(const q of l){const d=Math.hypot(q.x-x,q.z-z);if(d<m){m=d;b=q}}return b?{q:b,g:1-m/REICH}:null};
// Genauigkeit g von 0 bis 1: ab 0.75 zählt sie voll
const chance=(a,g)=>Math.min(.95,QUOTE/ART[a][0]*Math.min(1,.3+g*.95));
return{ART,REICH,QUOTE,VOLL,zieh,platz,fuellen,ziel,chance}})();
if(typeof module!=='undefined')module.exports=KRAN;
