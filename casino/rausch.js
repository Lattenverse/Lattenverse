// Rausch: was Drinks, Pulverschnee und Zigarren mit dem Bild machen. Gilt im Saal, an den Spieltischen und danach noch in der Stadt.
// Der Zustand steht in sessionStorage.abend (siehe abend.js): pg Pegel, t Zeitpunkt dazu, kb/kk/zig Endzeiten von Rausch, Kater und Zigarre.
const RAUSCH=(()=>{
'use strict';
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches,leer={pg:0,high:0,kater:0,zig:0};
const lies=()=>{try{const a=JSON.parse(sessionStorage.abend||'null');if(!a)return leer;const n=Date.now();return{pg:Math.max(0,(a.pg||0)-(n-(a.t||n))/55e3),high:Math.max(0,((a.kb||0)-n)/1e3),kater:a.kb>n?0:Math.max(0,((a.kk||0)-n)/1e3),zig:Math.max(0,((a.zig||0)-n)/1e3)}}catch{return leer}};
// Farben und Unschärfe über CSS: kostet kaum Leistung und wirkt auf das ganze Bild
let alt='';function css(e,z,t,dreh=1){const p=z.pg,f=[];
 if(z.high)f.push('contrast(1.22)','saturate('+(1.75+.25*Math.sin(t*9)).toFixed(2)+')','brightness('+(1.06+.05*Math.sin(t*9)).toFixed(3)+')');
 else if(z.kater)f.push('grayscale(.62)','brightness(.84)');
 if(p>=1)f.push('saturate('+(1.120+p*.11).toFixed(2)+')');if(p>=2)f.push('hue-rotate('+(ruhig?0:Math.sin(t*.9)*p*5).toFixed(1)+'deg)');if(p>=2.500)f.push('blur('+Math.max(0,(p-2.200)*.4*(.65+.35*Math.sin(t*1.300))).toFixed(2)+'px)');
 if(z.zig)f.push('hue-rotate('+(ruhig?18:18+12*Math.sin(t*.7)).toFixed(1)+'deg)','saturate(1.3)');
 const s=f.join(' ');if(s!==alt||e.dataset.r!=='1'){e.style.filter=s;alt=s;e.dataset.r='1'}
 if(dreh){const q=ruhig?0:Math.min(5,p);const w=Math.sin(t*.95)*q*.5,m=e.clientWidth&&e.clientHeight?Math.max(e.clientHeight/e.clientWidth,e.clientWidth/e.clientHeight):2;e.style.transform=q>=1?'rotate('+w.toFixed(3)+'deg) scale('+(1.010+q*.006+Math.abs(w)*.01745*m+Math.max(0,Math.sin(t*1.400))*q*.004).toFixed(4)+') translate('+(Math.sin(t*.7)*q*1.300).toFixed(2)+'px,'+(Math.cos(t*.8)*q*.9).toFixed(2)+'px)':z.high&&!ruhig?'scale('+(1.004+Math.max(0,Math.sin(t*9))**4*.016).toFixed(4)+')':''}}
const weg=e=>{if(e.dataset.r){e.style.filter=e.style.transform='';delete e.dataset.r;alt=''}};
// Läuft auf Seiten ohne eigene Anbindung (Spieltische) von selbst mit
function selbst(e){let t0=performance.now();const r=n=>{const z=lies();if(z.pg>=1||z.high||z.kater||z.zig)css(e,z,(n-t0)/1e3);else weg(e);requestAnimationFrame(r)};requestAnimationFrame(r)}
return{lies,css,weg,selbst}})();
