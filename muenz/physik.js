// Münzschieber ohne Grafik, auch in Node prüfbar. Feld 9.2 breit, 7 tief, z läuft nach vorn, Münzen mit Radius 0.43.
// Hinten schiebt eine Lade vor und zurück. Neue Münzen landen auf der Lade (e 1), die Rückwand streift sie beim Zurückfahren nach vorn ab (e 0).
// Vorn über die Kante: gewonnen. Seitlich in der offenen Hälfte: Rinne. Jede Münze trägt ihren eigenen Wert.
// Früher kam fast alles gleichmässig zurück, das war langweilig. Jetzt fällt deutlich mehr in die Rinne, und daraus werden grosse Preise:
// Die Vitrine (pz) zeigt den nächsten Preis und füllt sich mit dem, was in die Rinne fällt. Ist er bezahlt, fällt er aufs Feld und muss nach vorn.
// Preise: 7 Uhr, 8 Goldbarren, 9 Diamant (PREISE: Vielfaches des üblichen Einsatzes, Häufigkeit).
// Extras (a), jede zwölfte Münze: 2 Rüttler, 3 Wände gegen die Rinne, 4 Münzregen, 5 Jackpot, 6 Münzturm (steht hinten auf der Lade und kippt an der Kante um), 1 gibt es nur noch auf alten Feldern.
// Von der Rinne gehen je Münze POT in den Jackpot, KLEIN in Regen und Türme, GROSS in die Vitrine, der Rest bleibt beim Haus. Alles, was der Automat verschenkt,
// ist also vorher in die Rinne gefallen: So kommt mit keiner Spielweise auf Dauer mehr zurück, als hineingeworfen wurde.
const SCHIEB=(()=>{
'use strict';
const B=4.6,D=7,VOR=2.75,ZUR=1.35,RINNE=2.9,TAKT=3.2,R=.43,RE=.66,RT=.52,TURM=5,WANDZEIT=20,POT=.17,KLEIN=.11,GROSS=.62,PAUSE=50,RP=.62,PREISE=[[7,10,.76],[8,30,.2],[9,100,.04]];
const rand=()=>Math.random(),kl=(v,a,b)=>v<a?a:v>b?b:v;
const lade=t=>ZUR+(VOR-ZUR)*(.5-.5*Math.cos(t/TAKT*Math.PI*2));
const neu=(r=rand)=>{const l=[];for(let z=0;z<6;z++)for(let i=0;i<11;i++){if(z===5&&(i<2||i>8)||r()<.05)continue;l.push({x:(i-5)*.835+(z%2?.2:-.2)+(r()-.5)*.1,z:3.3+z*.72+(r()-.5)*.08,e:0,v:r()<.25?20:10,r:R})}for(const [x,z] of [[-3.7,.7],[-1.3,.6],[1.2,.62],[3.6,.72],[-2.5,1.5],[2.5,1.5]])l.push({x,z,e:1,v:5,r:RT,a:6});for(let i=0;i<5;i++)l.push({x:-3.6+i*1.8,z:.9+r()*.8,e:1,v:10,r:R});l.push({x:-1.4,z:3.9,e:0,v:60,r:RP,a:7});return{m:l,t:0,n:0,su:0,ex:0,pot:0,ka:0,gr:0,w:0}};
const EXTRA=12;
const preis=(F,r=rand)=>{let u=r();const p=PREISE.find(q=>(u-=q[2])<0)||PREISE[0];return{a:p[0],v:Math.max(1,Math.round((F.mi||10)*p[1]))}};
// gibt zurück, was neu auf dem Feld liegt: ein Extra oder ein Preis aus der Vitrine
function wirf(F,x,v,r=rand){const q={x:kl(x+(r()-.5)*.3,-B+R,B-R),z:.55+r()*.35,e:1,v,r:R,f:.42};F.m.push(q);F.n++;F.mi=F.mi?F.mi*.96+v*.04:v;let b=null;
  if(!F.pz)F.pz=preis(F,r);
  if((F.gr||0)>=F.pz.v&&F.m.filter(q=>q.a>6).length<3){F.gr-=F.pz.v;b={x:(r()-.5)*5,z:.75,e:1,v:F.pz.v,r:RP,a:F.pz.a,f:1.1};F.m.push(b);F.pz=preis(F,r);return b}
  if(F.n>=EXTRA){F.n=0;F.ex++;const mi=F.mi,da=k=>F.m.some(q=>q.a===k);let a,w=0;F.pj=F.pj||20+r()*45;
    if(F.pot>=mi*F.pj&&!da(5)){a=5;F.pj=0}else{const u=r();a=u<.3?2:u<.42?3:u<.66?4:6;if(a<5&&da(a))a=6}
    if(a===4||a===6){const st=a===4?3:TURM;w=Math.min(Math.max(1,Math.round(mi*(a===4?1:.4))),Math.floor((F.ka||0)/st));if(w<mi*.2||w<1){a=2;w=0}else F.ka-=w*st}
    if(a===3){if((F.wp||0)>0)a=2;else F.wp=PAUSE}if(a===2){if((F.rp||0)>0||da(2))return null;F.rp=8}
    b={x:(r()-.5)*6,z:.75,e:1,v:w,r:a===6?RT:RE,a,f:.9};F.m.push(b)}return b}
// Extras auslösen, gibt den Betrag aus dem Jackpot zurück
function wirkt(F,q,r=rand){if(q.a===2){for(const m of F.m)if(!m.e&&!(m.f>0)){m.z+=.2+r()*.14;m.x+=(r()-.5)*.1}}else if(q.a===3)F.w=WANDZEIT;else if(q.a===4){for(let i=0;i<3;i++)F.m.push({x:(r()-.5)*7,z:.6+r()*.3,e:1,v:q.v,r:R,f:.4+i*.16})}else if(q.a===5){const p=Math.floor(F.pot);F.pot=0;return p}return 0}
function schritt(F,dt,r=rand){const alt=lade(F.t);F.t=(F.t+dt)%TAKT;F.w=Math.max(0,F.w-dt);F.wp=Math.max(0,(F.wp||0)-dt);F.rp=Math.max(0,(F.rp||0)-dt);const zp=lade(F.t),dz=zp-alt,aus=[],zu=F.w>0;
  for(const q of F.m){if(q.f>0){q.f-=dt;continue}if(q.e)q.z+=dz;else if(q.z<zp+q.r)q.z=zp+q.r}
  const L=F.m.filter(q=>!(q.f>0)).sort((a,b)=>a.z-b.z),n=L.length;
  for(let it=0;it<5;it++){for(let i=0;i<n;i++){const a=L[i];for(let j=i+1;j<n;j++){const b=L[j],dy=b.z-a.z;if(dy>1.45)break;if(a.e!==b.e)continue;const m=(a.r+b.r)*.95,dx=b.x-a.x;if(dx>m||dx<-m||dy>m||dy<-m)continue;const d=Math.sqrt(dx*dx+dy*dy);if(d>=m)continue;const k=d>1e-4?(m-d)/d*.5:.25,ux=d>1e-4?dx*k:(r()-.5)*.1,uy=d>1e-4?dy*k:.05;a.x-=ux;a.z-=uy;b.x+=ux;b.z+=uy}}
    for(const q of L){if(q.e){if(q.z<q.r)q.z=q.r;q.x=kl(q.x,-B+q.r,B-q.r)}else{if(q.z<zp+q.r)q.z=zp+q.r;if(q.z<RINNE||zu)q.x=kl(q.x,-B+q.r,B-q.r)}}}
  for(const q of L){if(q.e){if(q.z>zp+.1){if(q.a===6){q.weg=1;continue}q.e=0;q.z=Math.max(q.z,zp+q.r*.9);q.p=.18}}else if(q.z>D)aus.push({q,g:1});else if(Math.abs(q.x)>B+.1){aus.push({q,g:0});F.pot+=q.v*POT;F.ka=(F.ka||0)+q.v*KLEIN;F.gr=(F.gr||0)+q.v*GROSS}}
  for(const q of F.m.filter(q=>q.weg)){F.kipp=(F.kipp||0)+1;for(let i=0;i<TURM;i++)F.m.push({x:kl(q.x+(i-2)*.34+(r()-.5)*.2,-B+R,B-R),z:zp+R+.15+Math.abs(2-i)*.05+r()*.5,e:0,v:q.v,r:R,p:.18+i*.04})}
  F.m=F.m.filter(q=>!q.weg);
  if(aus.length){const w=new Set(aus.map(a=>a.q));F.m=F.m.filter(q=>!w.has(q))}
  return aus}
return{B,D,VOR,ZUR,RINNE,TAKT,R,RE,RT,RP,TURM,WANDZEIT,PREISE,EXTRA,lade,neu,wirf,wirkt,schritt}})();
if(typeof module!=='undefined')module.exports=SCHIEB;
