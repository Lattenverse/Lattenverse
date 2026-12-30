// Münzschieber ohne Grafik, auch in Node prüfbar. Feld 9.2 breit, 7 tief, z läuft nach vorn, Münzen mit Radius 0.43.
// Hinten schiebt eine Lade vor und zurück. Neue Münzen landen auf der Lade (e 1), die Rückwand streift sie beim Zurückfahren nach vorn ab (e 0).
// Vorn über die Kante: gewonnen. Seitlich in der vorderen Hälfte: Rinne, ein Teil davon wandert in den Jackpot. Jede Münze trägt ihren eigenen Wert.
// Extras (a): 1 Becher mit Wert, 2 Rüttler, 3 Wände gegen die Rinne, 4 Münzregen, 5 Jackpot. Sie wirken, wenn sie vorn herunterfallen.
// Alles, was Extras und Jackpot auszahlen, ist vorher in die Rinne gefallen: 20 % davon gehen in den Jackpot (pot), 50 % in die Kasse der Extras (ka),
// der Rest bleibt beim Haus. So kommt mit keiner Spielweise auf Dauer mehr zurück, als hineingeworfen wurde.
// 6 ist ein Münzturm: Er steht hinten auf der Lade und kippt an der Kante in lauter einzelne Münzen um.
const SCHIEB=(()=>{
'use strict';
const B=4.6,D=7,VOR=2.75,ZUR=1.35,RINNE=4.7,TAKT=3.2,R=.43,RE=.66,RT=.52,TURM=5,WANDZEIT=20,ANTEIL=.2,EXTRAS=.5,PAUSE=50;
const rand=()=>Math.random(),kl=(v,a,b)=>v<a?a:v>b?b:v;
const lade=t=>ZUR+(VOR-ZUR)*(.5-.5*Math.cos(t/TAKT*Math.PI*2));
const neu=(r=rand)=>{const l=[];for(let z=0;z<6;z++)for(let i=0;i<11;i++){if(z===5&&(i<2||i>8)||r()<.05)continue;l.push({x:(i-5)*.835+(z%2?.2:-.2)+(r()-.5)*.1,z:3.3+z*.72+(r()-.5)*.08,e:0,v:r()<.25?20:10,r:R})}for(const [x,z] of [[-3.7,.7],[-1.3,.6],[1.2,.62],[3.6,.72],[-2.5,1.5],[2.5,1.5]])l.push({x,z,e:1,v:5,r:RT,a:6});for(let i=0;i<5;i++)l.push({x:-3.6+i*1.8,z:.9+r()*.8,e:1,v:10,r:R});return{m:l,t:0,n:0,su:0,ex:0,pot:0,ka:0,w:0}};
const EXTRA=10,WERT=1.7;
function wirf(F,x,v,r=rand){const q={x:kl(x+(r()-.5)*.3,-B+R,B-R),z:.55+r()*.35,e:1,v,r:R,f:.42};F.m.push(q);F.n++;F.su+=v;let b=null;
  if(F.n>=EXTRA){const mittel=F.su/F.n,da=k=>F.m.some(q=>q.a===k);F.ex++;let a=F.ex%12===0&&F.pot>=mittel*4&&!da(5)?5:(()=>{const u=r();return u<.3?1:u<.46?2:u<.58?3:u<.68?4:6})();if(a>1&&a<6&&da(a))a=6;
    // Extras mit Wert nur, solange die Kasse reicht
    let w=a===1?Math.max(1,Math.round(mittel*WERT)):a===4?Math.max(1,Math.round(mittel)):a===6?Math.max(1,Math.round(mittel*.34)):0;const st=a===4?3:a===6?TURM:1;if(w){w=Math.min(w,Math.floor((F.ka||0)/st));if(w<1||w<mittel*(a===6?.12:.4)){w=0;a=F.ex%2&&!da(2)?2:!da(3)&&!((F.wp||0)>0)?3:0}else F.ka-=w*st}if(a===3){if((F.wp||0)>0)a=da(2)?0:2;else F.wp=PAUSE}if(a===2){if((F.rp||0)>0)a=0;else F.rp=8}if(!a){F.n=0;F.su=0;return null}
    b={x:(r()-.5)*6,z:.75,e:1,v:w,r:a===6?RT:RE,a,f:.9};F.m.push(b);F.n=0;F.su=0}return b}
// Extras auslösen, gibt den Betrag aus dem Jackpot zurück
function wirkt(F,q,r=rand){if(q.a===2){for(const m of F.m)if(!m.e&&!(m.f>0)){m.z+=.2+r()*.14;m.x+=(r()-.5)*.1}}else if(q.a===3)F.w=WANDZEIT;else if(q.a===4){for(let i=0;i<3;i++)F.m.push({x:(r()-.5)*7,z:.6+r()*.3,e:1,v:q.v,r:R,f:.4+i*.16})}else if(q.a===5){const p=Math.floor(F.pot);F.pot=0;return p}return 0}
function schritt(F,dt,r=rand){const alt=lade(F.t);F.t=(F.t+dt)%TAKT;F.w=Math.max(0,F.w-dt);F.wp=Math.max(0,(F.wp||0)-dt);F.rp=Math.max(0,(F.rp||0)-dt);const zp=lade(F.t),dz=zp-alt,aus=[],zu=F.w>0;
  for(const q of F.m){if(q.f>0){q.f-=dt;continue}if(q.e)q.z+=dz;else if(q.z<zp+q.r)q.z=zp+q.r}
  const L=F.m.filter(q=>!(q.f>0)).sort((a,b)=>a.z-b.z),n=L.length;
  for(let it=0;it<5;it++){for(let i=0;i<n;i++){const a=L[i];for(let j=i+1;j<n;j++){const b=L[j],dy=b.z-a.z;if(dy>1.45)break;if(a.e!==b.e)continue;const m=(a.r+b.r)*.95,dx=b.x-a.x;if(dx>m||dx<-m||dy>m||dy<-m)continue;const d=Math.sqrt(dx*dx+dy*dy);if(d>=m)continue;const k=d>1e-4?(m-d)/d*.5:.25,ux=d>1e-4?dx*k:(r()-.5)*.1,uy=d>1e-4?dy*k:.05;a.x-=ux;a.z-=uy;b.x+=ux;b.z+=uy}}
    for(const q of L){if(q.e){if(q.z<q.r)q.z=q.r;q.x=kl(q.x,-B+q.r,B-q.r)}else{if(q.z<zp+q.r)q.z=zp+q.r;if(q.z<RINNE||zu)q.x=kl(q.x,-B+q.r,B-q.r)}}}
  for(const q of L){if(q.e){if(q.z>zp+.1){if(q.a===6){q.weg=1;continue}q.e=0;q.z=Math.max(q.z,zp+q.r*.9);q.p=.18}}else if(q.z>D)aus.push({q,g:1});else if(Math.abs(q.x)>B+.1){aus.push({q,g:0});F.pot+=q.v*ANTEIL;F.ka=(F.ka||0)+q.v*EXTRAS}}
  for(const q of F.m.filter(q=>q.weg)){F.kipp=(F.kipp||0)+1;for(let i=0;i<TURM;i++)F.m.push({x:kl(q.x+(i-2)*.34+(r()-.5)*.2,-B+R,B-R),z:zp+R+.15+Math.abs(2-i)*.05+r()*.5,e:0,v:q.v,r:R,p:.18+i*.04})}
  F.m=F.m.filter(q=>!q.weg);
  if(aus.length){const w=new Set(aus.map(a=>a.q));F.m=F.m.filter(q=>!w.has(q))}
  return aus}
return{B,D,VOR,ZUR,RINNE,TAKT,R,RE,RT,TURM,WANDZEIT,lade,neu,wirf,wirkt,schritt}})();
if(typeof module!=='undefined')module.exports=SCHIEB;
