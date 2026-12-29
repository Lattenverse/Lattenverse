// Keller: Regeln des illegalen Anbaus, ohne Grafik (in Node testbar).
// S.ka: p Töpfe [{s Sorte, a gesät, z fertig, g gegossen}|null], h Visier 0..100, t Stand davon, l Lampe, f Filter, n Anzahl Töpfe,
//       haft Zelle bis, akte Verhaftungen, ernte Gesamtertrag, k letzte Kontrolle
const KR=(()=>{
const MIN_=6e4,STD_=36e5;
// d Dauer, k Kosten und e Ertrag in Stunden der ganzen Stadt, sa/er Visier beim Säen und Ernten, r Geruch pro Stunde
const SORTE=[{n:'Schnellspross',d:10*MIN_,k:.008,e:.034,sa:1,er:2.500,r:1},{n:'Purple Latte',d:60*MIN_,k:.025,e:.105,sa:2,er:4,r:2.200},{n:'Pilatus Haze',d:480*MIN_,k:.07,e:.36,sa:3,er:6,r:.9}];
const AUS={l:{n:'Lampe',max:5,p:[300,1500,7000,25000,80000]},f:{n:'Filter',max:5,p:[400,2000,8000,30000,90000]},n:{n:'Topf',max:8,p:[0,0,250,900,3000,9000,25000,60000]}};
const REIF=3,ABBAU=14,TOMATEN=25;
const neu=j=>({p:[null,null],h:0,t:j,l:0,f:0,n:2,haft:0,akte:0,ernte:0,k:0});
const std=(S,LH)=>LH.ORD.reduce((a,k)=>a+(k==='fabrik'||k==='juwel'?0:LH.proStd(S,k)),0);
const filter=K=>1-.1*K.f,lampe=K=>1+.1*K.l;
const saat=(S,LH,s)=>Math.max(5,Math.round(std(S,LH)*SORTE[s].k)),ertrag=(S,LH,K,s)=>Math.max(8,Math.round(std(S,LH)*SORTE[s].e*lampe(K)));
const reif=(p,j)=>!!p&&j>=p.z,wuchs=(p,j)=>p?Math.max(0,Math.min(1,(j-p.a)/(p.z-p.a))):0;
// Visier läuft auch, wenn niemand da ist, dann aber höchstens bis 90: verhaftet wird nur, wer zuhause ist
function zeit(K,j,da){const dt=Math.max(0,j-K.t);if(!dt)return K;let g=0;for(const p of K.p)if(p){const s=SORTE[p.s],w=Math.max(0,Math.min(j,p.z)-Math.max(K.t,p.a)),r=Math.max(0,j-Math.max(K.t,p.z));g+=(w*s.r+Math.min(r,6*STD_)*s.r*REIF)/STD_}
 const h=K.h+g*filter(K)-ABBAU*dt/STD_;K.h=Math.max(0,Math.min(da?100:Math.max(90,Math.min(K.h,100)),h));K.t=j;return K}
const plus=(K,n)=>{K.h=Math.max(0,Math.min(100,K.h+n*(n>0?filter(K):1)))};
const preis=(K,k)=>{const n=K[k];return n>=AUS[k].max?0:AUS[k].p[n]};
// Wahrscheinlichkeit einer Razzia pro Sekunde
const razzia=K=>!K.p.some(Boolean)||K.h<70?0:K.h>=99?1/6:((K.h-68)/32)**2/70;
const klopfer=(p,j)=>{const w=wuchs(p,j);return w>=1?4:w>.5?3:2};
const haft=n=>Math.min(150,45+n*14)*1e3,busse=(S,LH,n)=>Math.min(S.blu,Math.round(std(S,LH)*(.15+.06*n))),kaution=(S,LH)=>Math.max(50,Math.round(std(S,LH)*.5)),anwalt=(S,LH)=>Math.max(20,Math.round(std(S,LH)*.15)),tomaten=(S,LH)=>Math.max(20,Math.round(std(S,LH)*.06)),donuts=(S,LH)=>Math.max(15,Math.round(std(S,LH)*.04));
return{SORTE,AUS,REIF,ABBAU,TOMATEN,neu,std,filter,lampe,saat,ertrag,reif,wuchs,zeit,plus,preis,razzia,klopfer,haft,busse,kaution,anwalt,tomaten,donuts}})();
if(typeof module!=='undefined')module.exports=KR;
