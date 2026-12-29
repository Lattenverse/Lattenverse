// Regeln von «Latte or No Latte» ohne Grafik, auch in Node prüfbar. Alles in THC-Blüten, nie echtes Geld.
const SHOW=(()=>{
  'use strict';
  // Inhalt der 20 Becher als Vielfaches des Einsatzes. Summe 19.4, im Schnitt also 0.97: Wer nie annimmt, bekommt auf lange Sicht 97 % zurück.
  const M=[0,.02,.04,.06,.1,.14,.18,.22,.26,.32,.4,.5,.6,.76,1,1.3,1.5,2,3,7];
  const N=M.length;
  // So viele Becher gehen je Runde auf, danach ruft der Hai an. Am Schluss bleiben der eigene und ein letzter Becher.
  const RUNDEN=[5,4,3,2,1,1,1,1];
  // Angebot als Anteil am Durchschnitt der Becher, die noch zu sind. Nie über 98 %, darum ist Annehmen nie besser als der Schnitt.
  const ANTEIL=[.5,.62,.72,.8,.87,.92,.95,.97],DECKEL=.98;
  const EINSAETZE=[50,100,250,500,1000,2500,5000,10000,25000,50000];
  const hoechst=stufe=>EINSAETZE[Math.min(EINSAETZE.length-1,2+Math.round((stufe-1)/2))];
  const wert=(i,E)=>Math.round(M[i]*E);
  const mischen=(rnd=Math.random)=>{const l=M.map((_,i)=>i);for(let i=l.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
  const neu=(E,rnd)=>({v:1,E,a:mischen(rnd),eigen:-1,auf:[],r:0,an:0,feil:0,boese:0});
  const zu=s=>s.a.map((_,b)=>b).filter(b=>!s.auf.includes(b));
  const schnitt=s=>{const z=zu(s);return z.reduce((a,b)=>a+wert(s.a[b],s.E),0)/z.length};
  // Noch zu öffnen in dieser Runde
  const offenIn=s=>RUNDEN.slice(0,s.r+1).reduce((a,b)=>a+b,0)-s.auf.length;
  // Beträge, die sich gut lesen lassen: höchstens drei Ziffern vor den Nullen
  const rund=n=>{n=Math.floor(n);const p=10**Math.max(0,String(n).length-3);return Math.floor(n/p)*p};
  const angebot=(s,rnd=Math.random)=>{const f=Math.min(DECKEL,(ANTEIL[s.r]+(rnd()-.5)*.08)*(s.boese?.93:1));return Math.max(1,rund(schnitt(s)*f))};
  // Einmal je Sendung darf man mehr verlangen: Entweder legt der Hai drauf oder er legt auf
  const feilschen=(s,rnd=Math.random)=>{if(rnd()<.5){const n=rund(Math.min(schnitt(s)*DECKEL,s.an*1.14));return{ja:n>s.an,n:Math.max(s.an,n)}}return{ja:false,n:0}};
  return{M,N,RUNDEN,ANTEIL,EINSAETZE,hoechst,wert,mischen,neu,zu,schnitt,offenIn,angebot,feilschen};
})();
if(typeof module!=='undefined')module.exports=SHOW;
