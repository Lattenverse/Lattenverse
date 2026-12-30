// Item-Shop zum Betreten: Regale mit Puppen, anprobieren an der eigenen Figur, bezahlen. Läuft in der Stadt-Engine von index.html.
// Grundriss in denselben Einheiten wie die Stadt: P3(u, v). Hinten in der Ecke die Kasse, in der Mitte die drei Angebote des Tages, vorne der Ausgang.
// Preise stehen in PREIS (index.html), gekaufte Sachen in S.kl. Jede Stufe macht alles 1 % günstiger, Angebote sind 30 % billiger.
window.LADEN=(()=>{
'use strict';
const A=6.2,WH=178,GS=.8,PUPPE=9;HAUT[PUPPE]='#dfe4ee';
const NAME={hut:{3:'Krone',4:'Lorbeerkranz',7:'Strohhut',9:'Latte-Becher'},extra:{1:'Goldkette',3:'Umhang',8:'Hantel'},top:{3:'Kimono',8:'Daunenjacke'},brille:{2:'Sonnenbrille',3:'Jadebrille'}},name=(k,v)=>NAME[k]?.[v]||ITEM[k]?.[v]||'';
const alle=(...l)=>l.flatMap(k=>Object.keys(PREIS[k]).map(v=>[k,+v]));
// Abteilungen: Mitte, Standplatz davor, Puppen
const ABT=[
 {id:'hut',n:'Hüte',l:alle('hut'),m:[-5.2,-1.5],s:[-3.5,-1.5],p:[[-5.2,-2.5],[-5.2,-1.5],[-5.2,-.5]]},
 {id:'haar',n:'Frisuren',l:alle('haar'),m:[-5.2,2],s:[-3.5,2],p:[[-5.2,1],[-5.2,2],[-5.2,3]]},
 {id:'mode',n:'Kleider',l:[...alle('top','ruecken','hals'),['extra',1],['extra',3]],m:[-1.5,-5.2],s:[-1.5,-3.5],p:[[-2.5,-5.2],[-1.5,-5.2],[-.5,-5.2]]},
 {id:'hand',n:'Accessoires',l:[...alle('hand'),['extra',8]],m:[2,-5.2],s:[2,-3.5],p:[[1,-5.2],[2,-5.2],[3,-5.2]]},
 {id:'fahrt',n:'Fahrzeuge',l:alle('fahrt'),m:[5,-4.3],s:[4.5,-2.6],p:[[4.6,-5.1],[5.3,-3.7]]},
 {id:'kopf',n:'Gesicht',l:alle('brille','augen','nase','mund','deko'),m:[.9,5],s:[.9,3.3],p:[[.1,5],[1.7,5]]},
 {id:'heute',n:'Heute −30 %',l:[],m:[0,0],s:[1.75,1.75],p:[]},
 {id:'kabine',n:'Umkleide',m:[-5.4,5],s:[-3.7,4.6]},
 {id:'kasse',m:[-4.4,-4.4],s:[-3,-3]}
];
const ALLES=ABT.flatMap(a=>a.id==='heute'?[]:a.l||[]);
const tag=()=>{const d=new Date(jetzt());return d.getFullYear()*372+d.getMonth()*31+d.getDate()};
let angT=0,ang=[];function angebote(){const h=tag();if(h!==angT){angT=h;ang=[];for(let i=0;ang.length<3&&i<60;i++){const q=ALLES[Math.floor(hash(h*1.37+i*7.1)*ALLES.length)];if(q&&PREIS[q[0]][q[1]]>=80&&!ang.some(a=>a[0]===q[0]))ang.push(q)}}return ang}
const istAng=(k,v)=>angebote().some(q=>q[0]===k&&q[1]===v),stufe=()=>S?.geb?.laden?.lv||1;
const preis=(k,v)=>{const p=PREIS[k]?.[v];return p?max(1,Math.round(p*(1-.01*(stufe()-1))*(istAng(k,v)?.7:1))):0};
// ===== Zustand =====
let R=null;const kam={x:0,y:0,z:1};
const PUPP=i=>voll([PUPPE,13,0,0,0,0,0,0,[1,3,10,6][i%4],0,1,1,0,0]),puppe=(k,v,i)=>setze(PUPP(i),k,v);
// Figur samt Gefährt, Ursprung am Boden
function figur(d,w,geht,m='da'){const f=d[IX.fahrt],fr=geht?(w*1.7)%1:null,g=n=>kerl(d,n<0?null:n/FRN,{m});if(f>3)return faehrt(f,d,geht?w:w*.25,w,g,m);if(f===2)return at(0,0,.86,()=>velo(d,geht?w:0));if(f===3)return trotti(d);if(f===1){rollbrett(46,'#e8a02a');c.translate(0,-8);return kerl(d,.12)}kerl(d,fr,{m})}
const stand=(k,v,i)=>k==='fahrt'?put(pic('lf'+v+'_'+i,170,190,min(2,K*1.200),()=>{c.translate(0,70);figur(puppe(k,v,i),.4,0)}),0,-70):put(kerlPic(puppe(k,v,i),-1),0,-44);
const schild=(n,x,y,f='#14213f',s=11)=>{const b=n.length*s*.62+18;rr(x-b/2-1.600,y-s-1.600,b+3.200,s*2+3.200,s+1.600,'#fff');rr(x-b/2,y-s,b,s*2,s,f);txt(n,x,y+.8,s,'#fff')};
const blase=(s,x,y)=>{const b=s.length*6.100+20;rr(x-b/2-1.600,y-34.600,b+3.200,27.200,12,INK);pa(`M${x-6},${y-10} L${x},${y} L${x+6},${y-10}Z`,'#fff',INK,1.600);rr(x-b/2,y-33,b,24,11,'#fff');txt(s,x,y-20.500,11,'#14213f')},becherP=l=>pic('lbecher',96,128,min(1.800,K*1.150),()=>{c.translate(0,44);becherLauf(null)});
const FARBEN=()=>{const L=stufe();return L>14?{b:['#3a2a10','#5a4218'],w:'#2a1c08',w2:'#3a2810',k:'#ffd24a',p:'#8a6414'}:L>9?{b:['#e8ddf8','#d4c4f0'],w:'#4a2a8a',w2:'#5a36a4',k:'#ff6ad8',p:'#fff'}:L>4?{b:['#d8e4ee','#c4d4e2'],w:'#1f5a6a',w2:'#2a6e80',k:'#ffd24a',p:'#fff'}:{b:['#eccf9e','#e2c08a'],w:'#fbeedd',w2:'#f4e0c4',k:'#c4162c',p:'#fff'}};
// ===== Raum =====
function raum(){const F=FARBEN(),b=A*64,hell=stufe()<5;
 fl('#0d1428',[P3(-A,A,-16),P3(A,A,-16),P3(A,A,0),P3(-A,A,0)],0);fl('#080d1c',[P3(A,A,-16),P3(A,-A,-16),P3(A,-A,0),P3(A,A,0)],0);
 fl(F.b[0],[P3(-A,-A),P3(A,-A),P3(A,A),P3(-A,A)],2.500);const n=12,s=2*A/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((i+j)%2)fl(F.b[1],[P3(-A+i*s,-A+j*s),P3(-A+i*s+s,-A+j*s),P3(-A+i*s+s,-A+j*s+s),P3(-A+i*s,-A+j*s+s)],0);
 // Teppich vom Eingang zur Kasse
 for(const [w,k,o] of [[1,F.k,1.600],[.8,HELL(F.k,.14),0]])fl(k,[P3(-3.300-w,-3.3+w),P3(-3.3+w,-3.3-w),P3(A,A-w*2),P3(A,A),P3(A-w*2,A)],o);
 const wand=(q)=>{fl('#0d1428',[[-2,0],[b+2,0],[b+2,WH+3],[-2,WH+3]],0);rr(0,2,b,WH-2,0,F.w);for(let i=0;i<20;i+=2)rr(i*b/20,2,b/20,WH-2,0,F.w2);rr(0,WH-9,b,9,0,hell?'#8a5a34':'#0d1428');rr(0,2,b,7,0,F.k);q()},brett=(x,y,l)=>{rr(x,y,l,5,1,INK);rr(x+1,y+1,l-2,3,.8,hell?'#a8703a':'#e8eefa')};
 const paket=(x,y,i)=>{const k=['#e0243a','#1f7ad0','#ffd24a','#3ab86a','#ff8ad0','#7a4ae0'][i%6];rr(x,y-13,19,13,1.500,INK);rr(x+1.300,y-11.700,16.400,10.400,1,k);rr(x+1.3,y-11.700,16.4,3.500,1,HELL(k,.3))},huetchen=(x,y,k)=>{pa(`M${x-7},${y} C${x-7},${y-12} ${x+7},${y-12} ${x+7},${y}Z`,k,INK,1.500);ln(INK,3.600,x+4,y-.6,x+13,y-.6);ln(k,1.600,x+5,y-.8,x+12,y-.8)};
 wandR(-A,A,WH,()=>wand(()=>{// Kabinen, Hutregal, Spiegelwand der Frisuren
  for(let i=0;i<2;i++){const x=9+i*42;rr(x,60,38,WH-66,3,INK);rr(x+2,62,34,WH-70,2,'#1a1020');for(let j=0;j<5;j++)rr(x+2+j*(i?6.800:4.200),64,i?6.800:4.200,WH-73,1,j%2?'#c4162c':'#e8344a');rr(x-1,58,40,5,2,GOLDV)}
  for(let i=0;i<2;i++){const x=108+i*47;rr(x,58,38,62,18,INK);rr(x+2,60,34,58,16,lin(x,60,x+34,118,'#c8ecff','#8ac0e0'));ln('#ffffffc0',3,x+9,82,x+20,70);for(let j=0;j<5;j++)el(x+3+j*8,55,2.200,2.200,'#fff2b0')}
  for(const y of [78,112])brett(212,y,124);for(let i=0;i<5;i++)huetchen(224+i*24,78,['#e0243a','#1f7ad0','#ffb02a','#3ab86a','#7a4ae0'][i]);for(let i=0;i<6;i++)paket(216+i*20,112,i)}));
 wandL(-A,-A,WH,()=>wand(()=>{
  // Kleiderstange, Lochwand, Rampe für Fahrzeuge
  rr(92,62,120,5,2,INK);rr(93,63,118,3,1,'#c8d2e4');for(let i=0;i<9;i++){const x=98+i*12.500,k=['#e0243a','#fff','#1f7ad0','#ffd24a','#2a2a36','#3ab86a','#ff8ad0','#ff8a2a','#7a4ae0'][i];ln(INK,1.500,x+4,66,x+4,71);pa(`M${x-2},76 L${x+2},71 L${x+7},71 L${x+11},76 L${x+8},80 L${x+8},102 L${x+1},102 L${x+1},80Z`,k,INK,1.300)}
  rr(222,54,92,62,3,INK);rr(224,56,88,58,2,hell?'#c89a5a':'#8a94ac');for(let i=0;i<10;i++)for(let j=0;j<6;j++)el(230+i*8.500,63+j*9,1,1,'#00000050');ln(INK,5,236,106,250,68);ln('#dfe6f4',2.600,236,106,250,68);ln(INK,5,262,104,262,72);ln('#ffd24a',2.600,262,104,262,72);el(262,70,5,5,'#e0243a');rr(276,74,15,26,3,INK);rr(277.500,75.500,12,23,2,'#f4f6fc');rr(296,82,10,20,2,'#e0143c');
  rr(326,50,62,74,4,INK);rr(328,52,58,70,3,'#1a2440');for(let i=0;i<6;i++)rr(330+i*10,54,5,66,0,i%2?'#ffd24a30':'#ffffff18');el(357,86,20,20,INK);el(357,86,17,17,'#ff8a2a');el(357,86,12,12,'#1a2440');for(let i=0;i<8;i++)ln('#dfe6f4',1.200,357,86,357+cos(i*TAU/8)*12,86+sin(i*TAU/8)*12)}));
 // Schriftzug über der Ecke
 wandL(-A,-A,WH,()=>{txt('ITEM SHOP',150,30,26,hell?'#c4162c':'#fff')});wandR(-A,A,WH,()=>{txt('LATTENVERSE',190,30,19,hell?'#c4162c':'#fff')});
 // Mattes Messing am Läufer und Leisten mit warmem Licht.
 for(const d of [-1,1]){
   rr(d*57-1,-107,2,267,1,'#ffc664');
   for(let y=-95;y<150;y+=14)el(57*d,y,1.6,1,'#fff1bd');
 }
 for(const [u,v] of [[-3.5,-.5],[-3.5,3],[-.5,-3.5],[3,-3.5],[0,0]]){
   const [x,y]=P3(u,v);
   glow(x,y,90,'#fff2c8',.2);
   fl('#ffffff2a',[[x-55,y],[x-17,y-111],[x+17,y-111],[x+55,y]],0);
   el(x,y,55,20,'#fff4c230');
 }
 for(const wand_ of [wandL,wandR])wand_(-A,wand_===wandL?-A:A,WH,()=>{
   rr(2,9,b-4,3,0,'#825031');rr(2,10,b-4,1.3,0,'#ffcc70');
   for(let i=0;i<8;i++){
     const x=(i+.5)*b/8;
     rr(x-8,8,16,6,2,'#43304b');rr(x-6,12,12,2.5,1,'#ffedb0');
     fl(lin(x,14,x,77,'#fff0b63d','#fff0b600'),[[x-6,14],[x+6,14],[x+29,77],[x-29,77]],0);
   }
 });
 // Podeste
 const pod=(a,b,x,y)=>{
   fl('#25112347',[P3(a+.2,b+.2),P3(x+.29,b+.2),P3(x+.29,y+.29),P3(a+.2,y+.29)],0);
   quader(a-.12,b-.12,x+.12,y+.12,0,4,INK,{r:INK,t:INK});quader(a,b,x,y,3,13,F.p,{r:DUNK(F.p,.16),t:HELL(F.p,.3)});
   ln('#efb856',2,...P3(a,y,6),...P3(x,y,6),...P3(x,b,6));
   ln('#fffbe4',1.8,...P3(a,y,12),...P3(x,y,12),...P3(x,b,12));
 };pod(-6,-3.100,-4.5,.1);pod(-6,.4,-4.5,3.6);pod(-3.1,-6,.1,-4.5);pod(.4,-6,3.6,-4.5);pod(4,-6,6,-3);pod(-.7,4.3,2.5,5.7);
 const [x,y]=P3(5.500,5.5);at(x,y,1,()=>{fl('#2a2036',[[-44,0],[0,-22],[44,0],[0,22]],1.500);fl('#3a3048',[[-37,0],[0,-18.500],[37,0],[0,18.500]],0);txt('EXIT',0,0,11,'#ffd24a')});
}
const kasse=()=>{quader(-1,-1,.5,.5,0,30,'#c4162c',{r:'#8a0e20',t:'#fff6e4'});wandL(-1,.5,30,()=>{rr(3,6,42,3,1,'#ffd24a')});wandR(.5,.5,30,()=>{rr(3,6,42,3,1,'#ffd24a')});const [x,y]=P3(.1,-.35,30);at(x,y,1,()=>{rr(-12,-17,24,17,3,INK);rr(-10.500,-15.500,21,14,2,'#3a4a6a');rr(-8.500,-14,17,6,1,'#7af0a0');for(let i=0;i<6;i++)rr(-8.500+(i%3)*6,-6.500+Math.floor(i/3)*3,4.500,2,.5,'#fff')});const [q,w]=P3(-.5,.15,30);at(q,w,1,()=>{rr(-6,-15,12,15,1.500,INK);rr(-4.700,-13.700,9.400,12.400,1,'#ffd24a');ln(INK,1.500,-3,-15,-3,-19,3,-19,3,-15)})};
const sofa2=()=>{quader(-.5,-1.100,.5,1.1,0,13,'#1f7ad0',{r:'#14558f',t:'#4aa0f0'});quader(-.5,-1.1,-.2,1.1,13,32,'#1f7ad0',{r:'#14558f',t:'#5ab0ff'})},palme2=()=>{quader(-.36,-.36,.36,.36,0,17,'#fff',{r:'#c8d2e4',t:'#5a3a1a'});for(let i=0;i<9;i++){const q=-3.300+i*.42;pa(`M0,-16 Q${cos(q)*17},${-34+sin(q)*22} ${cos(q)*28},${-34+sin(q)*13} Q${cos(q)*15},${-27+sin(q)*13} 0,-13Z`,i%2?'#2a8a4a':'#4ac06a',INK,1.300)}};
// ===== Bild =====
const zuK=(x,y)=>[(x-W/2)/kam.z+kam.x,(y-HH/2)/kam.z+kam.y],zuB=(x,y)=>[(x-kam.x)*kam.z+W/2,(y-kam.y)*kam.z+HH/2];
function weg(a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1,s=clamp(-(a[0]*dx+a[1]*dy)/l,0,1),x=a[0]+dx*s,y=a[1]+dy*s,d=Math.hypot(x,y);if(d<2.050&&s>.02&&s<.98){const q=d<.05?[-dy/Math.sqrt(l),dx/Math.sqrt(l)]:[x/d,y/d];return[[q[0]*2.750,q[1]*2.750],b]}return[b]}
const geh=(o,dt,v)=>{const z=o.w?.[0];if(!z)return false;const dx=z[0]-o.u,dy=z[1]-o.v,d=Math.hypot(dx,dy),s=v*dt;o.d=(dx-dy)>=0?1:-1;if(d<=s){o.u=z[0];o.v=z[1];o.w.shift();return !!o.w.length}o.u+=dx/d*s;o.v+=dy/d*s;return true};
function bild(dt){if(!R)return;const hoch_=HH>W,blatt=R.auf&&$('regal').offsetHeight||0,I=R.ich;
 const z=R.z0*(hoch_?clamp(W/385,.85,1.600):clamp(HH/430,.8,1.700)),[fx,fy]=P3(I.u,I.v,34),frei=blatt&&hoch_?HH-blatt:HH,links=blatt&&!hoch_?W-$('regal').offsetWidth:W,rx=max(0,A*TW*2*.98-links/z/2),lx=clamp(fx,-rx,rx),oy=clamp(fy,-WH-A*TH2*2+frei/z/2-70/z,A*TH2*2+40-frei/z/2),ly=A*TH2*4+WH+110<frei/z?-WH/2+8:oy,tx=lx+(W-links)/2/z,ty=ly+(HH-frei)/2/z,g=RM?1:1-Math.exp(-dt*5);kam.x=mix(kam.x,tx,g);kam.y=mix(kam.y,ty,g);kam.z=mix(kam.z,z,g);
 const lief=I.w.length>0;geh(I,dt,3.700);if(lief&&!I.w.length)angekommen();if(!R)return;if(lief)R.f+=dt;R.froh=max(0,R.froh-dt);
 for(const k of R.kund){if(k.w.length)geh(k,dt,1.300);else if((k.r-=dt)<0){const a=ABT[Math.floor(Math.random()*7)],u=a.s[0]+(Math.random()-.5)*1.300,v=a.s[1]+(Math.random()-.5)*1.300;if(R.kund.every(q=>q===k||Math.hypot((q.w.at(-1)?.[0]??q.u)-u,(q.w.at(-1)?.[1]??q.v)-v)>1.100)&&Math.hypot(I.u-u,I.v-v)>1.100){k.w=weg([k.u,k.v],[u,v]);k.r=3+Math.random()*6}else k.r=.4}}
 c.setTransform(K,0,0,K,0,0);c.fillStyle=lin(0,0,0,HH,'#1a1430','#0a0a18');c.fillRect(0,0,W,HH);c.save();c.translate(W/2,HH/2);c.scale(kam.z,kam.z);c.translate(-kam.x,-kam.y);
 put(pic('laden'+FARBEN().w,870,640,min(2.200,max(1.300,K*kam.z)),()=>{c.translate(0,70);raum()}),0,-70);

 const O=[],mal=(u,v,fn)=>O.push([u+v,P3(u,v),fn]);
 for(const a of ABT){a.p?.forEach(([u,v],i)=>{const q=a.l[(i*3+tag())%a.l.length],w=a.id==='fahrt'?a.l[(i*5+tag())%a.l.length]:q;mal(u,v,()=>at(0,-13,a.id==='fahrt'?.62:GS,()=>stand(w[0],w[1],i+a.n.length)))})}
 mal(-4.4,-4.4,kasse);mal(-5.5,-5.5,()=>at(0,-16,GS,()=>put(kerlPic(R.verk,-1,R.redeT>0||R.froh>0?'froh':'da'),0,-44)));
 mal(0,-1.600,()=>{const y=P3(0,0)[1]-P3(0,-1.6)[1],x=-P3(0,-1.6)[0];at(x,y,1,()=>{
   el(2,5,70,33,'#41142852');rund(0,0,0,1.5,12,'#c4162c',{t:'#ffd24a'});
   el(0,-12,54,27,lin(0,-38,0,14,'#fae0ab','#fffae7','#edb85f'));
   for(let j=0;j<14;j++){
     const a=Math.PI*(j+.5)/14;
     el(cos(a)*64,sin(a)*31-4,2.1,2.1,RM||sin(t*3+j)<.38?'#ffde84':'#fffdf0')
   }
 })});
 angebote().forEach((q,i)=>{const w=(RM?0:t*.25)+i*TAU/3,u=cos(w)*.92,v=sin(w)*.92;mal(u,v,()=>at(0,-12,q[0]==='fahrt'?.66:GS,()=>stand(q[0],q[1],i)))});
 mal(4.9,1.500,sofa2);mal(5.6,-1,palme2);mal(-1.8,5.600,palme2);
 for(const k of R.kund)mal(k.u,k.v,()=>{el(2,1,15,5,'#24122442');at(0,k.w.length&&!RM?-abs(sin(t*5+k.n))*1.6:0,GS,()=>{if(k.d<0)c.scale(-1,1);put(kerlPic(k.c,k.w.length?Math.floor(t*1.700*FRN+k.n)%FRN:-1),0,-44)})});
 const LV=window.LIVE?.im('laden')||[];for(const k of LV){if(k.neu){k.w=weg([k.u,k.v],k.neu);k.neu=0}geh({get u(){return k.u},set u(x){k.u=x},get v(){return k.v},set v(x){k.v=x},w:k.w,set d(x){k.rl=x},get d(){return k.rl}},dt,3.700);mal(k.u,k.v,()=>{el(0,0,15,6,'#00000038');const d=k.d.slice();d[IX.fahrt]=0;at(0,0,GS*1.060,()=>{if(k.rl<0&&k.w.length)c.scale(-1,1);put(k.becher?becherP(k.w.length):kerlPic(d,k.w.length?Math.floor(t*1.700*FRN+k.n)%FRN:-1),0,-44)});schild(k.name,0,14,'#1f7a40',9)})}
 mal(I.u,I.v,()=>{el(0,0,15,6,'#00000038');at(0,R.froh>0?-abs(sin(R.froh*9))*7:0,GS*1.060,()=>{if(I.d<0&&I.w.length)c.scale(-1,1);figur(R.T,I.w.length?R.f:t,I.w.length,R.froh>0?'froh':'da')})});
 O.sort((a,b)=>a[0]-b[0]);for(const [,[x,y],fn] of O)at(x,y,1,fn);
 for(const a of ABT){if(!a.n)continue;const [x,y]=P3(...a.m);schild(a.n,x,y-(a.id==='heute'?104:a.id==='kabine'?148:a.id==='fahrt'?122:104),a.id==='heute'?'#c4162c':'#14213f')}
 if(R.redeT>0){R.redeT-=dt;const [x,y]=P3(-5.5,-5.5);blase(R.rede,x,y-77)}
 for(const k of [...LV,I])if(k.red>0&&k.satz){k.red-=dt;const [x,y]=P3(k.u,k.v);blase(k.satz,x,y-74)}
 for(let i=R.konf.length-1;i>=0;i--){const p=R.konf[i];p.f+=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f>1.500){R.konf.splice(i,1);continue}at(p.x,p.y,1,()=>{c.rotate(p.f*p.q);rr(-3,-2,6,4,1,p.k)})}
 c.restore()}
// ===== Regal: Auswahl der Abteilung =====
const gleich=(a,b)=>a.every((x,i)=>x===b[i]),summe=()=>summeK(R.T);
function kopf(){$('ladGeld').innerHTML=mitBl(fmt(S.blu)+' '+bl)}
function auf(a){R.auf=a;const e=$('regal');e.classList.add('on');e.querySelector('b').textContent=a.n;kacheln();e.querySelector('.rk').scrollTop=0}
function zu(){if(!R)return;R.auf=null;$('regal').classList.remove('on')}
function kacheln(){const e=$('regal').querySelector('.rk'),sc=e.scrollTop,l=R.auf.id==='heute'?angebote():R.auf.l;e.replaceChildren(...l.map(([k,v])=>{const b=document.createElement('button'),q=document.createElement('canvas'),o=c,an=R.T[IX[k]]===v,p=teuer(k,v),n=document.createElement('span'),m=document.createElement('em');b.className=an?'an':'';b.setAttribute('aria-pressed',an);q.width=q.height=116;c=q.getContext('2d');kachel(k,v,R.T);c=o;n.textContent=name(k,v);if(p)m.innerHTML=mitBl((istAng(k,v)?'<s>'+fmt(PREIS[k][v])+'</s> ':'')+fmt(p)+' '+bl);else m.textContent='Deins';if(!p)m.className='mein';b.append(q,n,m);if(p&&istAng(k,v)){const i=document.createElement('i');i.textContent='−30 %';b.append(i)}b.onclick=()=>{audio();SND.ui();const z=S_ich()[IX[k]];R.T=setze(R.T,k,an?(z===v?0:z):v);if(!an&&p&&Math.random()<.35)sag(['Steht dir!','Oha.','Passt.','Mutig.'][Math.floor(Math.random()*4)]);kacheln()};return b}));e.scrollTop=sc;const p=summe(),g=$('regal').querySelector('.rb'),f=p-S.blu;g.hidden=gleich(R.T,S_ich());g.disabled=f>0;g.innerHTML=mitBl(p?f>0?'Es fehlen '+fmt(f)+' '+bl:'Kaufen · '+fmt(p)+' '+bl:'Anziehen')}
const S_ich=()=>ichD(),sag=s=>{R.rede=s;R.redeT=2.600;STIMME.sprich(s,'kasse')};
function kaufen(){const p=summe();if(!R||p>S.blu||gleich(R.T,S_ich()))return;audio();S.blu-=p;S.kl=S.kl||[];TEIL.forEach(([k],i)=>{if(teuer(k,R.T[i]))S.kl.push(k+R.T[i])});S.ich=[...R.T];S.neuF=1;save();profil();spielerLaufen();if(p){SND.geschenk();R.froh=1.400;sag(['Danke schön!','Umtausch? Nein.','Bis morgen!'][Math.floor(Math.random()*3)]);const [x,y]=P3(R.ich.u,R.ich.v,60);if(!RM)for(let i=0;i<44;i++)R.konf.push({x,y,vx:(Math.random()-.5)*260,vy:-60-Math.random()*190,f:0,q:(Math.random()-.5)*14,k:['#ffd24a','#ff5a6a','#3ab0ff','#5af08a','#fff'][i%5]})}else SND.ui();kopf();kacheln()}
function angekommen(){const a=R.ziel;R.ziel=null;if(!a)return;if(a==='raus')return raus();if(a.id==='kasse'){SND.ui();return sag(['Heute drei Sachen −30 %.','Alles echt. Fast alles.','Anprobieren kostet nichts.'][Math.floor(Math.random()*3)])}if(a.id==='kabine')return umkleide();auf(a)}
// Umkleide: der volle Editor, danach zurück in den Laden
function umkleide(){const P=[R.ich.u,R.ich.v];leer();gestalten(()=>rein(P))}
function tipp(x,y){const [X,Y]=zuK(x,y);let b=null,m=1;for(const k of window.LIVE?.im('laden')||[]){const [p,q]=P3(k.u,k.v);if(Math.abs(X-p)<20&&Y>q-66&&Y<q+20)return LIVE.oeffnen(k.key)}for(const a of ABT){const [p,q]=P3(...a.m),gr=a.id==='kasse'?[52,60,-30]:a.id==='heute'?[72,78,-45]:a.id==='kabine'?[60,95,-65]:[74,84,-52],d=Math.hypot((X-p)/gr[0],(Y-q-gr[2])/gr[1]);if(d<m){m=d;b=a}}const [p,q]=P3(5.6,5.6);if(!b&&Math.hypot(X-p,(Y-q)*1.500)<50)return nach('raus',[5.8,5.8]);if(b)return nach(b,b.s);const u=(X/TW+Y/TH2)/2,v=(Y/TH2-X/TW)/2;if(abs(u)>A+1||abs(v)>A+1)return;let U=clamp(u,-3.700,5.7),V=clamp(v,-3.700,5.7);const d=Math.hypot(U,V);if(d<2.200){U*=2.300/(d||1);V*=2.300/(d||1)}nach(null,[U,V])}
function nach(a,s){zu();const I=R.ich;R.ziel=a;I.w=weg([I.u,I.v],s);if(Math.hypot(I.u-s[0],I.v-s[1])<.15){I.w=[];angekommen()}}
// ===== Rein und raus =====
function rein(P){if(mode==='dialog')stadt();audio();if(S.ich==null){S.kl=S.kl||[];const v=ichD();TEIL.forEach(([k],i)=>{if(PREIS[k]?.[v[i]]&&!S.kl.includes(k+v[i]))S.kl.push(k+v[i])})}
 const v=PUPP(0).slice();v[0]=1;v[1]=9;v[2]=5;v[IX.top]=2;v[IX.topf]=0;R={T:[...ichD()],ich:{u:P?.[0]??5.8,v:P?.[1]??5.8,w:P?[]:[[4,4]],d:-1},f:0,froh:0,z0:1,auf:null,ziel:null,verk:v,rede:'',redeT:0,konf:[],kund:[3,17,29,41].slice(0,2+(stufe()>4)+(stufe()>9)).map((n,i)=>{const d=npcD(n+tag()%50).slice(),a=ABT[[0,3,5,2][i]];d[IX.fahrt]=0;return{c:d,n:i*3,u:a.s[0],v:a.s[1],w:[],r:1+i*1.700,d:1}})};
 const [x,y]=P3(R.ich.u,R.ich.v);Object.assign(kam,{x:x*.4,y:y-60,z:.9});mode='laden';document.body.classList.add('imLaden');kopf();if(!P){SND.hallo();setTimeout(()=>{if(R)sag('Grüezi!')},700)}}
function leer(){zu();R=null;document.body.classList.remove('imLaden')}
function raus(){leer();for(const k in cache)if(/^(laden|lf\d)/.test(k)){cache[k].width=0;delete cache[k]}stadt()}
const knopf=()=>'<button id="insLaden">Reingehen</button>';
document.head.insertAdjacentHTML('beforeend',`<style>#insLaden{display:block;width:100%;min-height:52px;margin-top:8px;border-radius:14px;border:1px solid #4a0a18;color:#fff;background:linear-gradient(130deg,#e8344a,#8a0e2a);font:850 16px/1.3 var(--ui);box-shadow:0 3px #4a0a18}
body.imLaden #hud,body.imLaden #zoom,body.imLaden #nav,body.imLaden #alles,body.imLaden #meld,body.imLaden header{display:none!important}
#ladX,#ladGeld,#regal{display:none;position:fixed;z-index:5;font-family:var(--ui)}body.imLaden #ladX,body.imLaden #ladGeld{display:block}
#ladX{top:calc(env(safe-area-inset-top,0px) + 8px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px;border-radius:14px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;font:900 19px system-ui;box-shadow:0 3px 0 #14213f}
#ladGeld{top:calc(env(safe-area-inset-top,0px) + 10px);right:max(10px,env(safe-area-inset-right,0px));padding:9px 14px;border-radius:99px;background:#14213f;border:2px solid #fff;color:#fff;font-weight:850;font-size:15px;line-height:1.2}
#regal{left:0;right:0;bottom:0;max-height:52vh;background:#fffaf0;color:#14213f;border-radius:22px 22px 0 0;border-top:2.500px solid #14213f;padding:12px 12px calc(12px + env(safe-area-inset-bottom,0px));box-sizing:border-box;flex-direction:column;gap:10px}body.imLaden #regal.on{display:flex}
#regal .rh{display:flex;align-items:center;justify-content:space-between}#regal .rh b{font-size:19px;font-weight:900}#regal .rz{width:44px;height:44px;margin:-6px -4px -6px 0;border:0;border-radius:99px;background:#ece4d4;color:#14213f;font:900 17px system-ui}
#regal .rk{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:8px;overflow-y:auto;min-height:0;flex:1;overscroll-behavior:contain;padding:2px}
#regal .rk button{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:4px 4px 7px;border-radius:14px;border:2px solid #d8ccb4;background:#fff;color:#14213f;font:700 12px/1.2 var(--ui);min-width:0}#regal .rk button.an{border-color:#c4162c;background:#fff0ec}
#regal .rk canvas{width:64px;height:64px}#regal .rk span{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#regal .rk em{font-style:normal;font-weight:850;font-size:13px;color:#1a6a3a;white-space:nowrap}#regal .rk em.mein{color:#6a6458}#regal .rk s{color:#8a8070;font-weight:600}#regal .rk em :is(svg,img){width:14px;height:14px;vertical-align:-2px}
#regal .rk i{position:absolute;top:-2px;right:-2px;padding:3px 7px;border-radius:10px;background:#c4162c;color:#fff;font:850 11px var(--ui)}
#regal .rb{min-height:50px;border-radius:14px;border:0;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 17px var(--ui)}#regal .rb[hidden]{display:none}#regal .rb:disabled{background:#e2d8c6;box-shadow:none;color:#6a6458}#regal .rb :is(svg,img){width:18px;height:18px;vertical-align:-3px}
@media(orientation:landscape){#regal{left:auto;top:0;width:min(390px,46vw);max-height:none;border-radius:22px 0 0 22px;border-top:0;border-left:2.500px solid #14213f;padding-right:max(12px,env(safe-area-inset-right,0px))}body.imLaden:has(#regal.on) #ladGeld{right:calc(min(390px,46vw) + 10px)}}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="ladX" aria-label="Laden verlassen">✕</button><div id="ladGeld"></div><section id="regal" aria-label="Regal"><div class="rh"><b></b><button class="rz" aria-label="Schliessen">✕</button></div><div class="rk"></div><button class="rb"></button></section>');
$('ladX').onclick=()=>{audio();SND.ui();raus()};$('regal').querySelector('.rz').onclick=()=>{SND.ui();zu()};$('regal').querySelector('.rb').onclick=kaufen;
cv.addEventListener('pointerdown',e=>{if(mode!=='laden'||!R)return;audio();if(R.auf)zu();tipp(...ort(e))});
addEventListener('keydown',e=>{if(mode==='laden'&&R&&e.key==='Escape')R.auf?zu():raus()});
// ===== Gebäude, Stufen 1 bis 6 =====
function haus(L){const g=1.9,h=62+(L>=3?24:0),B=L>=6?'#ffd24a':'#c4162c',a=[-1.6,-1.6,1.15,1.15],w=(a[2]-a[0])*32;quader(-g,-g,g,g,0,4,'#6a6478',{t:'#d8d2e2'});for(let i=1;i<7;i++){const q=-g+i*g/3.5;ln('#a8a0b855',1,...P3(q,-g,4),...P3(q,g,4));ln('#a8a0b855',1,...P3(-g,q,4),...P3(g,q,4))}
 quader(...a,4,h,'#fff4e6',{r:'#e8d2c0',t:L>=6?'#ffe48a':'#8a94ac'});
 const fenster=(q)=>{rr(4,h-37,w-8,31,2,INK);rr(5.500,h-35.500,w-11,28,1.500,lin(0,h-36,0,h-8,'#fff2c0','#ffd890'));c.save();c.beginPath();c.rect(5.500,h-35.500,w-11,28);c.clip();q();c.restore();ln('#ffffffa0',3,12,h-12,24,h-34)};
 wandL(a[0],a[3],h,()=>{fenster(()=>{for(let i=0;i<3;i++){const l=ABT[i*2].l,q=l[(i*4+3)%l.length];at(18+i*26,h-9,.4,()=>put(kerlPic(puppe(q[0],q[1],i),-1),0,-44))}});if(L>=3){for(let i=0;i<3;i++){rr(8+i*26,9,20,17,1.500,INK);rr(9.500+i*26,10.500,17,14,1,'#8adcff')}}});
 wandR(a[2],a[3],h,()=>{fenster(()=>{for(let i=0;i<2;i++)at(20+i*40,h-9,.4,()=>put(kerlPic(puppe('hut',[3,17][i],i),-1),0,-44))});rr(w/2-10,h-34,20,30,1.500,INK);rr(w/2-8.500,h-32.500,17,27,1,'#8adcff');ln(INK,1.500,w/2,h-33,w/2,h-5);if(L>=3){for(let i=0;i<3;i++){rr(8+i*26,9,20,17,1.500,INK);rr(9.500+i*26,10.500,17,14,1,'#ffe9a0')}}});
 // Markise
 for(let i=0;i<9;i++){const p=a[0]+i*(a[2]-a[0])/9,q=p+(a[2]-a[0])/9,k=i%2?'#fff':B;fl(k,[P3(p,a[3],56),P3(q,a[3],56),P3(q,a[3]+.36,48),P3(p,a[3]+.36,48)],1);fl(DUNK(k,.14),[P3(a[2],a[0]+a[2]-p,56),P3(a[2],a[0]+a[2]-q,56),P3(a[2]+.36,a[0]+a[2]-q,48),P3(a[2]+.36,a[0]+a[2]-p,48)],1)}
 // Schild und grosse Kappe auf dem Dach
 wandL(a[0]+.15,a[3]+.05,h+17,()=>{rr(0,0,w-10,16,3,INK);rr(1.500,1.500,w-13,13,2,L>=4?'#1a1030':B);txt('ITEM SHOP',(w-10)/2,8.300,passt('ITEM SHOP',w-22,11),L>=4?'#ff8ae0':'#fff')});if(L>=4){const [x,y]=P3(-.2,1.2,h+9);glow(x,y,42,'#ff5ad0',.4)}
 at(...P3(-.25,-.3,h),1.250+L*.05,()=>{el(0,1,21,8,'#00000030');pa('M6,-5 C20,-9 32,-2 33,4 C24,7 12,5 4,2Z',DUNK(B,.2),INK,2);pa('M-19,0 C-21,-26 19,-26 18,0 C8,6 -10,6 -19,0Z',lin(-18,-20,18,0,HELL(B,.25),B),INK,2);pa('M-1,-19.500 C5,-14 8,-6 7,3',null,DUNK(B,.3),1.300);el(-1,-20,2.600,2,INK);txt('S',-6,-7,11,L>=6?'#8a4a08':'#fff')});
 if(L>=2){const [x,y]=P3(1.55,-.9,4);at(x,y,.62,()=>stand('fahrt',L>=5?7:1,1))}if(L>=5)for(const u of [-1.700,1.7]){const [x,y]=P3(u,1.75,4);ln(INK,3.600,x,y,x,y-44);ln('#fff',1.700,x,y,x,y-44);pa(`M${x+1},${y-44} L${x+13},${y-41} L${x+13},${y-18} L${x+1},${y-21}Z`,B,INK,1.200)}}
// Ab Stufe 7: Turm aus Einkaufstaschen
function turm(H,g,q,A_,B_,L){const n=3+Math.round(q*3),h=(H-30)/n;for(let i=0;i<n;i++){const w=g*(29-i*2.600),x=(i%2?1:-1)*g*1.800,y=-9-i*h,k=[A_,'#ffffff',B_,'#ffd24a'][i%4],d=w*.48,l=[[x-w,y-d*.5],[x,y],[x,y-h],[x-w,y-h-d*.5]],r=[[x,y],[x+w,y-d*.5],[x+w,y-h-d*.5],[x,y-h]];
  fl(k,l,2);fl(DUNK(k,.2),r,2);fl(DUNK(k,.4),[[x-w,y-h-d*.5],[x,y-h-d],[x+w,y-h-d*.5],[x,y-h]],2);for(let a=0;a<5;a++)for(let b=0;b<max(2,Math.floor(h/13));b++)for(const s of [-1,1]){const X=x+s*w*(.14+a*.17),Y=y-h*.12-b*11-abs(X-x)/w*d*.5;if(Y<y-h+10||hash(i*31+a*7+b*3+s)<.28)continue;fl(b%2?'#ffe9a0':'#8adcff',[[X-2.300,Y+s*-1.1-3],[X+2.300,Y+s*1.1*-1+(s<0?1.1:-1.1)-2],[X+2.300,Y+(s<0?1.1:-1.1)+2.500],[X-2.300,Y+2]],0)}
  if(i===n-1)for(const s of [0,1]){const Y=y-h-d*(s?.25:.75);pa(`M${x-w*.4},${Y} C${x-w*.4},${Y-24} ${x+w*.4},${Y-24} ${x+w*.4},${Y}`,null,INK,5);pa(`M${x-w*.4},${Y} C${x-w*.4},${Y-24} ${x+w*.4},${Y-24} ${x+w*.4},${Y}`,null,L>14?'#ffd24a':'#fff',2.400)}}}
return{rein,raus,bild,haus,turm,knopf,preis,angebote,kaufen,ABT,tipp,nach,get R(){return R}}})();
