// Nachtklub «Fauna»: Gebäude auf der Karte und der Klub zum Reingehen. Läuft in der Stadt-Engine von index.html (Vorlage: laden/laden.js).
// Hinten legt ein Murmeltier auf, links ist die Bar, in der Mitte die Tanzfläche. Die Beats entstehen aus tone() und noise(), keine Tondateien.
// Tanzen: im Takt tippen. Dreimal am Tag gibt es dafür Blüten (S.fa = {d Tag, n Runden}), danach tanzt man nur zum Spass.
window.FAUNA=(()=>{
'use strict';
const A=6.2,WH=170,GS=.8,FL=[-2.700,3.300],NEON=['#ff4ad8','#3af0c8','#ffd24a','#7a5aff','#5aff7a','#ff6a3a'],BPM=122,SB=60/BPM;
const ORTE=[
 {id:'dj',n:'DJ Antoinne sein Sohn',m:[-4.700,-4.700],s:[-2.900,-2.900],t:[70,70,-50]},
 {id:'bar',n:'Bar',m:[-5.200,2],s:[-3.600,2],t:[84,80,-34]},
 {id:'tanz',n:'Tanzfläche',m:[.3,.3],s:[.3,.3],t:[150,74,-10]}
];
const TITEL=['Nachtaktiv','Wasserloch','Dschungelfieber'];
let R=null,takt0=0,step=0;const kam={x:0,y:0,z:1};
const zeit=()=>ac?.state==='running'&&R?ac.currentTime-takt0-(ac.outputLatency||0):t,schlag=()=>zeit()/SB,puls=(p=1)=>{const u=((schlag()*p)%1+1)%1;return RM?0:(1-u)**2.500};
const stufe=()=>S?.geb?.fauna?.lv||1,std=()=>KR.std(S,LH);
const neon=(d,k,w=3)=>{c.save();c.lineCap=c.lineJoin='round';pa(d,null,k+'30',w*4.500);pa(d,null,k+'70',w*2.200);pa(d,null,k,w);pa(d,null,'#ffffffc0',w*.35);c.restore()};
const blattN=(x,y,s,q,k)=>at(x,y,s,()=>{c.rotate(q);neon('M0,0 C-13,-16 -11,-38 0,-52 C11,-38 13,-16 0,0Z M0,-4 L0,-44 M0,-14 L-7,-22 M0,-14 L7,-22 M0,-26 L-6,-34 M0,-26 L6,-34',k,2)});
// ===== Beats =====
const hzN=n=>440*2**((n-69)/12);
function beat(){if(!ac||!sfx||ac.state!=='running'||!LIED.an()||!R){step=0;return}const n=ac.currentTime;if(!step||takt0+step*SB/4<n-.3){takt0=n+.06;step=0}
 while(takt0+step*SB/4<n+.28){const i=step%16,b=Math.floor(step/16),a=max(0,takt0+step*SB/4-n),k=R.track,L=.85;
  if(i%4===0){tone(k===2?120:150,.17,a,'sine',.62*L,42,mg);noise(.02,a,.12*L,3000,1200,1,'bandpass',mg)}
  if(i%4===2)noise(k===1?.09:.045,a,.13*L,8000,9000,1,'highpass',mg);if(k!==0&&i%2)noise(.02,a,.05*L,7000,0,1,'highpass',mg);
  if(k===1&&i%8===4)noise(.13,a,.24*L,1700,1300,.8,'bandpass',mg);
  if(k===0){const m=[33,33,45,33,36,33,45,40][(step>>1)%8];if(i%4)tone(hzN(m),.11,a,'sawtooth',.2*L,0,mg,360+(b%4)*170);if(i===6||i===11)for(const q of [57,60,64])tone(hzN(q),.1,a,'square',.05*L,0,mg,1300)}
  if(k===1){const h=[[57,60,64,67],[53,57,60,64],[48,55,60,64],[55,59,62,67]][b%4];if(i===0||i===3||i===6||i===10||i===13)for(const q of h)tone(hzN(q),.18,a,'triangle',.095*L,0,mg,2200);if(i%4===2)tone(hzN(h[0]-24),.2,a,'sine',.34*L,0,mg)}
  if(k===2){const T={0:190,3:250,6:190,8:320,10:250,11:320,14:190}[i];if(T)tone(T*1.500,.13,a,'sine',.27*L,T,mg);if(i%8===2||i===13)tone(hzN(33),.18,a,'triangle',.3*L,0,mg);const f=[76,0,79,0,81,79,0,76,0,72,74,0,76,0,0,0][i];if(f&&b%4>1)tone(hzN(f),.16,a,'sine',.11*L,0,mg)}
  step++}}
// ===== Figuren und Möbel =====
const NPC=i=>{const d=npcD(i*17+9).slice();d[IX.fahrt]=0;if(i%4===1)d[IX.hut]=15;if(i%5===2)d[IX.hut]=10;return d};
function murmel(b){el(0,1,26,8,'#00000050');c.translate(0,-b*4);const F=(x,y,a,q,k)=>{el(x,y,a+1.800,q+1.800,INK);el(x,y,a,q,k)};pa('M-22,0 C-30,-18 -24,-42 0,-44 C24,-42 30,-18 22,0Z','#a8703a',INK,2.400);el(0,-15,13,14,'#e8c89a');for(const s of [-1,1])F(s*15,-66,6,6,'#a8703a');F(0,-52,22,18.500,'#b87e44');el(0,-46,12.500,8.500,'#f0d8b0');rr(-17,-60,34,9,4,INK);rr(-15,-58.500,13,6,2.500,'#ff4ad8');rr(2,-58.500,13,6,2.500,'#3af0c8');F(0,-49.500,4,2.800,INK);rr(-4.500,-44,9,7,1.200,INK);rr(-3.500,-43.500,7,5.800,.8,'#fff');ln(INK,1,0,-43.500,0,-38);pa('M-21,-55 C-22,-80 22,-80 21,-55',null,INK,6);pa('M-21,-55 C-22,-80 22,-80 21,-55',null,'#ffd24a',3);for(const s of [-1,1]){rr(s*21-5,-61,10,15,4,INK);rr(s*21-3.500,-59.500,7,12,3,'#ffd24a')}for(const s of [-1,1]){const q=RM?0:sin(schlag()*Math.PI+s)*7;ln(INK,8,s*20,-30,s*27,-20+q);ln('#a8703a',5,s*20,-30,s*27,-20+q)}}

const box_=(u,v)=>{quader(u-.5,v-.5,u+.5,v+.5,0,78,'#15101f',{r:'#0b0812',t:'#241c33'});for(const w of [wandL,wandR])w(w===wandL?u-.5:u+.5,v+.5,78,()=>{for(const [y,r] of [[18,8],[48,12]]){el(16,y,r+1.500,r+1.500,'#000');el(16,y,r,r,'#3a3450');el(16,y,r*.45,r*.45,'#7a5aff')}})};
const bar=()=>{quader(-.55,-2.500,.55,2.500,0,34,'#3a1a5a',{r:'#ff4ad8',t:'#5a2a8a'});wandR(.55,2.500,34,()=>{rr(0,0,160,34,0,'#2a1044');for(let i=0;i<20;i++)rr(i*8,2,4,30,0,i%2?'#ff4ad860':'#3af0c840');rr(0,0,160,3,0,'#ffd24a')});for(let i=0;i<4;i++){const [x,y]=P3(-.05,-1.800+i*1.150,34);rr(x-3.500,y-11,7,11,1.500,INK);rr(x-2.300,y-10,4.600,9,1,['#ff4ad8','#ffd24a','#3af0c8','#ff6a3a'][i])}};
const sofa=()=>{quader(-1.600,-.5,1.600,.6,0,15,'#5a1a6a',{r:'#3a0f4a',t:'#8a2aa0'});quader(-1.600,-.6,1.600,-.2,15,38,'#6a2080',{r:'#3a0f4a',t:'#a03ac0'})},palmeN=k=>{quader(-.3,-.3,.3,.3,0,14,'#2a1c4a',{r:'#150e28',t:'#3a2a18'});for(let i=0;i<9;i++){const q=-3.300+i*.42;pa(`M0,-13 Q${cos(q)*20},${-40+sin(q)*24} ${cos(q)*33},${-36+sin(q)*14} Q${cos(q)*17},${-30+sin(q)*14} 0,-10Z`,i%2?'#1a7a5a':'#28a878',INK,1.300)}void k};
// ===== Raum =====
function raum(){const b=A*64;fl('#05030c',[P3(-A,A,-16),P3(A,A,-16),P3(A,A,0),P3(-A,A,0)],0);fl('#030208',[P3(A,A,-16),P3(A,-A,-16),P3(A,-A,0),P3(A,A,0)],0);fl('#1a1030',[P3(-A,-A),P3(A,-A),P3(A,A),P3(-A,A)],2);
 for(let i=0;i<60;i++){const [x,y]=P3((hash(i)-.5)*12,(hash(i+70)-.5)*12);el(x,y,3+hash(i+3)*13,1.500+hash(i+4)*5,i%2?'#ffffff08':'#00000030')}
 const wand=(L_,q)=>{fl('#05030c',[[-2,0],[b+2,0],[b+2,WH+3],[-2,WH+3]],0);rr(0,2,b,WH-2,0,lin(0,0,0,WH,'#1a0c38','#2c1450',[.7,'#1a0c34'],'#0e0720'));c.save();c.beginPath();c.rect(0,2,b,WH-2);c.clip();for(let i=0;i<26;i++){const x=hash(i+L_*40)*b,y=20+hash(i+L_*9+5)*(WH-60),r=14+hash(i)*22;pa(`M${x},${y} C${x-r},${y-r*.6} ${x-r*.8},${y-r*2} ${x},${y-r*2.400} C${x+r*.8},${y-r*2} ${x+r},${y-r*.6} ${x},${y}Z`,i%3?'#24104a':'#2e1660')}c.restore();q();rr(0,WH-7,b,7,0,'#0a0518');rr(0,2,b,4,0,'#ff4ad8');rr(0,6,b,1.500,0,'#fff')};
 wandR(-A,A,WH,()=>wand(1,()=>{// Rückwand der Bar: Flaschen im Licht, daneben ein Tiger aus Neon
  for(const y of [66,96]){rr(80,y,150,4,1,'#ffd24a');for(let i=0;i<17;i++){const h=13+hash(i+y)*9;rr(84+i*8.600,y-h,6,h,1.500,INK);rr(85+i*8.600,y-h+1,4,h-1,1,NEON[(i+y)%6]);rr(86+i*8.600,y-h-4,2,5,.5,'#fff8')}}glow(155,80,110,'#ff4ad8',.28);
  at(318,82,1.150,()=>{neon('M-26,-18 L-22,-34 L-8,-27 Q0,-30 8,-27 L22,-34 L26,-18 Q30,2 18,16 Q8,26 0,26 Q-8,26 -18,16 Q-30,2 -26,-18Z','#ff8a3a',3);neon('M-14,-6 L-6,-3 M14,-6 L6,-3 M-5,8 L5,8 L0,13Z M0,13 L0,18 M-26,-2 L-15,2 M26,-2 L15,2 M-23,8 L-13,9 M23,8 L13,9 M-5,-28 L-3,-16 M5,-28 L3,-16','#ffd24a',2)})}));
 wandL(-A,-A,WH,()=>wand(0,()=>{at(100,72,1,()=>{const s='FAUNA',z=44;for(const [k,w] of [['#ff4ad830',26],['#ff4ad870',13],['#ff4ad8',5]])txt(s,0,0,z,'#0000','center',w,k);txt(s,0,0,z,'#fff2ff')});glow(100,72,130,'#ff4ad8',.35);
  // Flamingo
  at(268,86,1.300,()=>neon('M-4,34 L-4,8 M6,34 L6,10 M-14,6 Q-18,-10 0,-12 Q16,-12 18,0 Q14,12 0,11 Q-10,11 -14,6Z M-10,-6 Q-26,-14 -20,-28 Q-14,-38 -6,-33 Q-3,-30 -6,-26 L-12,-22','#ff7ab8',2.800));blattN(338,122,.9,-.5,'#3af0c8');blattN(354,126,1.050,.1,'#5aff7a');blattN(370,122,.9,.6,'#3af0c8')}));
 for(const [u,v,k] of [[-5.600,-1.800,'#3af0c8'],[2.500,-5.600,'#ff4ad8'],[5.500,-5.200,'#7a5aff']]){const [x,y]=P3(u,v);glow(x,y-10,110,k,.3)}
 const [x,y]=P3(5.500,5.500);at(x,y,1,()=>{fl('#0a0518',[[-44,0],[0,-22],[44,0],[0,22]],1.500);fl('#241840',[[-37,0],[0,-18.500],[37,0],[0,18.500]],0);txt('EXIT',0,0,11,'#3af0c8')})}
// ===== Bild =====
const zuK=(x,y)=>[(x-W/2)/kam.z+kam.x,(y-HH/2)/kam.z+kam.y];
const geh=(o,dt,v)=>{const z=o.w[0];if(!z)return false;const dx=z[0]-o.u,dy=z[1]-o.v,d=Math.hypot(dx,dy),s=v*dt;o.rl=dx-dy>=0?1:-1;if(d<=s){o.u=z[0];o.v=z[1];o.w.shift();return !!o.w.length}o.u+=dx/d*s;o.v+=dy/d*s;return true};
const schild=(n,x,y,f='#14213f',s=11)=>{c.font=s+'px '+FONT;const b=c.measureText(n).width+18;rr(x-b/2-1.600,y-s-1.600,b+3.200,s*2+3.200,s+1.600,'#fff');rr(x-b/2,y-s,b,s*2,s,f);txt(n,x,y+.8,s,'#fff')};
const blase=(s,x,y)=>{c.font='11px '+FONT;const b=c.measureText(s).width+20;rr(x-b/2-1.600,y-34.600,b+3.200,27.200,12,INK);pa(`M${x-6},${y-10} L${x},${y} L${x+6},${y-10}Z`,'#fff',INK,1.600);rr(x-b/2,y-33,b,24,11,'#fff');txt(s,x,y-20.500,11,'#14213f')};
const becherP=()=>pic('lbecher',96,128,min(1.800,K*1.150),()=>{c.translate(0,44);becherLauf(null)}),aufF=(u,v)=>u>FL[0]&&u<FL[1]&&v>FL[0]&&v<FL[1];
// Tanzt oder läuft
function wer(d,o,fl_,dance,q,m='froh'){const T=schlag()+q,b=RM?0:abs(sin(T*Math.PI));el(0,0,15,6,'#00000050');at(0,dance?-b*6:0,GS*1.040,()=>{c.save();if(dance?Math.floor(T/2)%2:o.w?.length&&o.rl<0)c.scale(-1,1);if(dance)c.rotate(RM?0:sin(T*Math.PI)*.09);put(fl_?becherP():kerlPic(d,o.w?.length?Math.floor(t*1.800*FRN+q*3)%FRN:-1,dance?m:'da'),0,-44);c.restore();if(dance&&Math.floor(T/4+q)%2){const s=Math.floor(T)%2?1:-1;ln(INK,7,s*12,-34,s*20,-56-b*5);ln(HAUT[d[0]],4.200,s*12,-34,s*20,-56-b*5)}})}
function bild(dt){if(!R)return;beat();const I=R.ich,hoch_=HH>W,z=hoch_?clamp(W/385,.85,1.600):clamp(HH/430,.8,1.700),[fx,fy]=P3(I.u,I.v,34),rx=max(0,A*TW*2*.98-W/z/2),oy=clamp(fy,-WH-A*TH2*2+HH/z/2-70/z,A*TH2*2+60-HH/z/2),tx=clamp(fx,-rx,rx),ty=A*TH2*4+WH+110<HH/z?-WH/2+8:oy,g=RM?1:1-Math.exp(-dt*5),P=puls();kam.x=mix(kam.x,tx,g);kam.y=mix(kam.y,ty,g);kam.z=mix(kam.z,z*(1+(RM?0:P*.006)),g);
 const lief=I.w.length>0;geh(I,dt,3.900);if(lief&&!I.w.length)angekommen();if(!R)return;
 c.setTransform(K,0,0,K,0,0);c.fillStyle=lin(0,0,0,HH,'#0a0518','#05030c');c.fillRect(0,0,W,HH);c.save();c.translate(W/2,HH/2);c.scale(kam.z,kam.z);c.translate(-kam.x,-kam.y);
 put(pic('fauna_raum',870,640,min(2.200,max(1.300,K*kam.z)),()=>{c.translate(0,70);raum()}),0,-70);
 // Tanzfläche: leuchtende Platten im Takt
 const n=6,s=(FL[1]-FL[0])/n,B=Math.floor(schlag()),bd=[FL[0]-.12,FL[1]+.12];fl('#05030c',[P3(bd[0],bd[0]),P3(bd[1],bd[0]),P3(bd[1],bd[1]),P3(bd[0],bd[1])],0);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const k=NEON[Math.floor(hash(i*7+j*13+(RM?0:B)*3.700)*5.990)],a=(i+j+B)%2?.24:.5+P*.45,u=FL[0]+i*s,v=FL[0]+j*s;c.globalAlpha=a;fl(k,[P3(u+.04,v+.04),P3(u+s-.04,v+.04),P3(u+s-.04,v+s-.04),P3(u+.04,v+s-.04)],0);c.globalAlpha=1}
 {const [x,y]=P3(.3,.3);c.save();c.translate(x,y);c.scale(1,.5);glow(0,0,230,NEON[B%6<0?0:B%6],.22+P*.2);c.restore()}
 const O=[],mal=(u,v,fn,q=0)=>O.push([u+v+q,P3(u,v),fn]);
 mal(-5.600,-2.300,()=>put(pic('fauna_box',90,130,2,()=>{c.translate(0,38);box_(0,0)}),0,-38));mal(-2.300,-5.600,()=>put(pic('fauna_box',90,130,2,()=>{c.translate(0,38);box_(0,0)}),0,-38));
 mal(-5.100,-5.100,()=>at(0,-8,1,()=>murmel(P)));mal(-4.300,-4.300,()=>{const [x0,y0]=P3(0,0);void x0;void y0;put(pic('fauna_pult',150,110,2,()=>{c.translate(0,20);quader(-1.100,-.55,1.100,.55,0,32,'#1a1030',{r:'#0e081e',t:'#2a1c4a'})}),0,-20);});
 mal(-4.150,-4.150,()=>{at(0,-31,1,()=>{for(const d of [-1,1]){const x=d*24;el(x,0,14,7,INK);el(x,-1,12.500,6,'#2a2440');el(x,-1,4,2,NEON[(B+d+6)%6]);const q=t*4*d;ln('#ffffff70',1,x,-1,x+cos(q)*11,-1+sin(q)*5)}rr(-7,-5,14,9,2,INK);for(let i=0;i<4;i++)rr(-5+i*3,-3-P*2*((i+B)%2),2,6,.5,NEON[i])})});
 mal(-5.200,2,()=>put(pic('fauna_bar',240,190,min(2.200,K*1.600),()=>{c.translate(0,30);bar()}),0,-30));mal(-5.750,1.200,()=>at(0,-14,GS,()=>put(kerlPic(R.keeper,-1,R.redeT>0?'froh':'da'),0,-44)),-.4);
 mal(3.800,-5.300,sofa);mal(5.600,-3,palmeN);mal(-5.700,5.500,palmeN);mal(5.700,1.500,palmeN);
 for(const [i,u] of [2.900,4.500].entries())mal(u,-5.150,()=>at(0,-12,GS,()=>{c.save();c.beginPath();c.rect(-40,-110,80,96);c.clip();put(kerlPic(NPC(20+i),-1,'froh'),0,-44);c.restore()}),.3);
 for(const [i,k] of R.volk.entries())mal(k.u,k.v,()=>wer(k.c,k,0,k.t,k.q));
 const LV=window.LIVE?.im('fauna')||[];for(const k of LV){if(k.neu){k.w=[k.neu];k.neu=0}geh(k,dt,3.900);const d=k.d.slice();d[IX.fahrt]=0;mal(k.u,k.v,()=>{wer(d,k,k.becher,!k.w.length&&aufF(k.u,k.v),0);schild(k.name,0,14,'#1f7a40',9)})}
 const md=ichD().slice();md[IX.fahrt]=0;mal(I.u,I.v,()=>{if(R.tanz)ringe();wer(md,I,!S.ich&&S.figur==='becher',!I.w.length&&aufF(I.u,I.v),0)});
 O.sort((a,b)=>a[0]-b[0]);for(const [,[x,y],fn] of O)at(x,y,1,fn);
 // Discokugel und Scheinwerfer
 const [kx,ky]=P3(.3,.3,322);c.save();c.globalCompositeOperation='lighter';if(!RM)for(let i=0;i<8;i++){const q=t*.5+i*TAU/8,X=kx+cos(q)*230,Y=ky+322+sin(q)*105;c.fillStyle=lin(kx,ky,X,Y,NEON[i%6]+'50',NEON[i%6]+'00');c.beginPath();c.moveTo(kx,ky);c.lineTo(X-16,Y);c.lineTo(X+16,Y);c.fill()}c.restore();ln('#3a2a5a',2.500,kx,ky-52,kx,ky-16);el(kx,ky,17.500,17.500,INK);el(kx,ky,16,16,rad(kx-5,ky-6,22,'#fff','#b8c4e0','#4a5480'));for(let i=0;i<5;i++)for(let j=0;j<6;j++){const y=ky-11+i*5.500,w=Math.sqrt(max(0,240-(y-ky)**2)),x=kx+(((j/6+t*.06)%1)*2-1)*w;if(hash(i*7+j+Math.floor(t*5))<.4)rr(x-1.700,y-1.700,3.400,3.400,.5,'#ffffffd0')}glow(kx,ky,44,'#ffffff',.35);
 for(const o of ORTE){if(o.id==='tanz'||o.id==='dj'&&R.redeT>0&&R.redeP?.[0]===-5.100)continue;const [x,y]=P3(...o.m);schild(o.n,x,y-(o.id==='dj'?124:84),R.ziel===o?'#c4162c':'#14213f')}
 if(R.redeT>0){R.redeT-=dt;const [x,y]=P3(...R.redeP);blase(R.rede,x,y-74)}for(const k of [...LV,I])if(k.red>0&&k.satz){k.red-=dt;const [x,y]=P3(k.u,k.v);blase(k.satz,x,y-74)}
 for(let i=R.konf.length-1;i>=0;i--){const p=R.konf[i];p.f+=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f>1.500){R.konf.splice(i,1);continue}at(p.x,p.y,1,()=>{c.rotate(p.f*p.q);rr(-3,-2,6,4,1,p.k)})}
 c.restore();if(R.tanz)tanzBild(dt)}
// ===== Tanzen: Ring trifft Kreis, dann tippen =====
const ZIELE_=[4,6,8,10,12,13,14,16,17,18,20,21,22,23,24,26,27,28,28.500,29,30,31,31.500,32];
function tanzen(){zu();const s=schlag();R.tanz={b0:Math.ceil(s)+1,n:ZIELE_.map(q=>({q,a:0})),p:0,k:0,w:'',wf:9,wk:'#fff'};document.body.classList.add('imTanz')}
const ringe=()=>{const T=R.tanz,s=schlag()-T.b0;for(const z of T.n){if(z.a)continue;const d=z.q-s;if(d<-.4||d>2.200)continue;const r=34+max(0,d)*46;c.globalAlpha=clamp((2.200-d)*2,0,1);c.beginPath();c.ellipse(0,-14,r,r*.5,0,0,TAU);c.strokeStyle=NEON[Math.floor(z.q)%6];c.lineWidth=5;c.stroke();c.globalAlpha=1}c.beginPath();c.ellipse(0,-14,34,17,0,0,TAU);c.strokeStyle='#fff';c.lineWidth=3.500;c.stroke()};
function tippTakt(){const T=R.tanz,s=schlag()-T.b0,l=T.n.filter(z=>!z.a&&abs(z.q-s)<.42).sort((a,b)=>abs(a.q-s)-abs(b.q-s))[0];if(!l)return;const d=abs(l.q-s);l.a=1;const g=d<.17?1:d<.3?.6:.25;T.p+=g;T.k=g>.5?T.k+1:0;T.w=g===1?'PERFEKT':g>.5?'GUT':'KNAPP';T.wk=g===1?'#5aff9a':g>.5?'#ffd24a':'#ff9a8a';T.wf=0;tone(g===1?1040:g>.5?780:360,.08,0,'triangle',.14,g===1?1560:900);if(g===1&&T.k%6===0)konfetti(10)}
function tanzBild(dt){const T=R.tanz,s=schlag()-T.b0;T.wf+=dt;for(const z of T.n)if(!z.a&&z.q-s<-.42){z.a=2;T.k=0;T.w='VERPASST';T.wk='#ff8a7a';T.wf=0}const y=HH*.17;if(T.wf<.6){c.globalAlpha=1-T.wf/.6;txt(T.w,W/2,y-T.wf*16,min(44,W*.1),T.wk,'center',8);c.globalAlpha=1}if(T.k>2)txt('× '+T.k,W/2,y+36,24,'#fff','center',5);const b=min(320,W-60),u=clamp(s/33,0,1);rr(W/2-b/2-2,HH-46,b+4,14,7,INK);rr(W/2-b/2,HH-44,max(8,b*u),10,5,'#ff4ad8');if(s>33.200)tanzEnde()}
function tanzEnde(){const T=R.tanz,q=T.p/T.n.length,d=new Date().toDateString();R.tanz=null;document.body.classList.remove('imTanz');if(S.fa?.d!==d)S.fa={d,n:0};let w=0;if(S.fa.n<3&&q>.2){S.fa.n++;w=Math.round(24*LH.fak(S)*(1+.05*(stufe()-1))*q);S.blu+=w}LH.ziel(S,'spiel',1);save();geld();q>.75?SND.fertig():q>.4?SND.geschenk():SND.nein();if(q>.5)konfetti(40);R.ich.satz=q>.9?'Tier!':q>.7?'Läuft!':q>.4?'Geht so.':'Au, mein Fuss.';R.ich.red=3.500;karte(ORTE[2],(q>.9?'Tier der Nacht':q>.7?'Stark getanzt':q>.4?'Solide':'Zwei linke Pfoten')+(w?' · +'+fmt(w)+' '+bl:''))}
function konfetti(n){if(RM)return;const [x,y]=P3(R.ich.u,R.ich.v,60);for(let i=0;i<n;i++)R.konf.push({x,y,vx:(Math.random()-.5)*240,vy:-60-Math.random()*170,f:0,q:(Math.random()-.5)*14,k:NEON[i%6]})}
// ===== Karte unten =====
const drink=()=>max(20,Math.round(std()*.01)),pegel=()=>RAUSCH.lies().pg,sag=(s,p)=>{R.rede=s;R.redeT=2.600;R.redeP=p;STIMME.sprich(s,'fauna')};
function karte(o,info){R.auf=o;const e=$('fauK'),k=e.querySelector('.mk');e.querySelector('b').textContent=o.id==='dj'?TITEL[R.track]:o.n;const heute=S.fa?.d===new Date().toDateString()?S.fa.n:0;e.querySelector('span').innerHTML=mitBl(info||(o.id==='dj'?'DJ Antoinne sein Sohn':o.id==='bar'?'Latte Martini':heute<3?'Heute noch '+(3-heute)+' × mit Blüten':'Nur noch zum Spass'));k.innerHTML=mitBl(o.id==='dj'?'Nächster':o.id==='bar'?'Trinken · '+fmt(drink())+' '+bl:'Tanzen');k.disabled=o.id==='bar'&&S.blu<drink();k.onclick=()=>{audio();SND.ui();if(o.id==='dj'){R.track=(R.track+1)%3;step=0;sag(['Ich bin dem Antoinne sein Sohn!','Hände hoch!','Alle Pfoten!'][R.track],[-5.100,-5.100]);return karte(o)}if(o.id==='bar'){if(pegel()>3.500){SND.nein();return sag('Für dich nur noch Sirup.',[-5.750,1.200])}const p=drink();S.blu-=p;try{const a=JSON.parse(sessionStorage.abend||'{}');sessionStorage.abend=JSON.stringify({d:new Date().toDateString(),sack:0,kb:0,kk:0,nase:0,zig:0,zettel:[],raz:0,...a,pg:pegel()+1,t:Date.now()})}catch{}save();geld();sag(['Zum Wohl!','Geschüttelt.','Mit Milchschaum.'][Math.floor(Math.random()*3)],[-5.750,1.200]);return karte(o)}tanzen()};e.classList.add('on')}
function zu(){if(R)R.auf=null;$('fauK').classList.remove('on')}const geld=()=>{$('fauG').innerHTML=mitBl(fmt(S.blu)+' '+bl)};
function angekommen(){const a=R.ziel;R.ziel=null;if(!a)return;if(a==='raus')return raus();SND.ui();karte(a)}
function nach(a,s){zu();const I=R.ich;R.ziel=a;I.w=[s];if(Math.hypot(I.u-s[0],I.v-s[1])<.15){I.w=[];angekommen()}}
function tipp(x,y){if(R.tanz)return tippTakt();const [X,Y]=zuK(x,y);for(const k of window.LIVE?.im('fauna')||[]){const [p,q]=P3(k.u,k.v);if(abs(X-p)<20&&Y>q-66&&Y<q+20)return LIVE.oeffnen(k.key)}{const [p,q]=P3(5.500,5.500);if(Math.hypot(X-p,(Y-q)*1.500)<50)return nach('raus',[5.700,5.700])}
 for(const o of ORTE.slice(0,2)){const [p,q]=P3(...o.m);if(Math.hypot((X-p)/o.t[0],(Y-q-o.t[2])/o.t[1])<1)return nach(o,o.s)}const u=(X/TW+Y/TH2)/2,v=(Y/TH2-X/TW)/2;if(abs(u)>A+.8||abs(v)>A+.8)return;const p=[clamp(u,-3.800,5.600),clamp(v,-3.800,5.600)];nach(aufF(...p)?ORTE[2]:null,p)}
// ===== Rein und raus =====
function rein(){if(mode==='dialog'||mode==='stadt')stadt();audio();const keeper=VOR.samshel.slice();keeper[IX.fahrt]=0;keeper[IX.hut]=15;R={ich:{u:5.600,v:5.600,w:[[4.200,4.200]],rl:-1},track:Math.floor(Math.random()*3),auf:null,ziel:null,tanz:null,konf:[],keeper,rede:'',redeT:0,redeP:[0,0],volk:Array.from({length:8+(stufe()>4?2:0)+(stufe()>9?2:0)},(_,i)=>i<3?{c:NPC(i+30),u:-3.900,v:.4+i*1.500,w:[],t:0,q:i}:{c:NPC(i),u:FL[0]+.5+hash(i*3+1)*5,v:FL[0]+.5+hash(i*5+2)*5,w:[],t:1,q:Math.floor(hash(i)*4)*.25})};step=0;
 const [x,y]=P3(5,5);Object.assign(kam,{x:x*.4,y:y-60,z:.9});mode='fauna';document.body.classList.add('imFauna');geld();SND.hallo()}
function raus(){zu();R=null;document.body.classList.remove('imFauna','imTanz');for(const k in cache)if(/^fauna_/.test(k)){cache[k].width=0;delete cache[k]}stadt()}
const knopf=()=>'<button id="insFauna">Reingehen</button>';
document.head.insertAdjacentHTML('beforeend',`<style>#insFauna{display:block;width:100%;min-height:52px;margin:8px 0;border-radius:14px;border:1px solid #2a0a4a;color:#fff;background:linear-gradient(130deg,#ff4ad8,#4a1ab0);font:850 16px/1.3 var(--ui);box-shadow:0 3px #2a0a4a}
body.imFauna #hud,body.imFauna #zoom,body.imFauna #nav,body.imFauna #alles,body.imFauna #meld,body.imFauna header{display:none!important}
#fauX,#fauG,#fauK{display:none;position:fixed;z-index:5;font-family:var(--ui)}body.imFauna #fauX,body.imFauna #fauG{display:block}
#fauX{top:calc(env(safe-area-inset-top,0px) + 8px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px;border-radius:14px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;font:900 19px system-ui;box-shadow:0 3px 0 #14213f}
#fauG{top:calc(env(safe-area-inset-top,0px) + 10px);right:max(10px,env(safe-area-inset-right,0px));padding:9px 14px;border-radius:99px;background:#14213f;border:2px solid #fff;color:#fff;font-weight:850;font-size:15px;line-height:1.2}
#fauK{left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(400px,calc(100vw - 24px));box-sizing:border-box;align-items:center;gap:12px;padding:12px 12px 12px 18px;border-radius:20px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;box-shadow:0 4px 0 #14213f}body.imFauna:not(.imTanz) #fauK.on{display:flex}#fauK div{flex:1;min-width:0}#fauK b{display:block;font-size:18px;font-weight:900;line-height:1.2}#fauK span{font:600 13px/1.3 var(--ui);color:#4a5a72}#fauK span :is(svg,img){width:14px;height:14px;vertical-align:-2px}
#fauK .mk{min-height:50px;padding:0 18px;border:0;border-radius:14px;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 16px var(--ui);white-space:nowrap}#fauK .mk:disabled{background:#e2d8c6;box-shadow:none;color:#6a6458}#fauK .mk :is(svg,img){width:17px;height:17px;vertical-align:-3px}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="fauX" aria-label="Klub verlassen">✕</button><div id="fauG"></div><section id="fauK" aria-live="polite"><div><b></b><span></span></div><button class="mk"></button></section>');
$('fauX').onclick=()=>{audio();SND.ui();if(R?.tanz){R.tanz=null;document.body.classList.remove('imTanz');return}raus()};
cv.addEventListener('pointerdown',e=>{if(mode!=='fauna'||!R)return;audio();if(R.auf)zu();tipp(...ort(e))});
addEventListener('keydown',e=>{if(mode!=='fauna'||!R||e.repeat)return;if(e.key===' '&&R.tanz){e.preventDefault();tippTakt()}if(e.key==='Escape')R.auf?zu():raus()});
// ===== Gebäude, Stufen 1 bis 6 =====
const hF=L=>58+(L>=3?22:0)+L*2;
function haus(L){const g=1.900,h=hF(L),a=[-1.550,-1.550,1.200,1.100],B=(a[2]-a[0])*32,C=(a[3]-a[1])*32,k='#241540';quader(-g,-g,g,g,0,4,'#2a2440',{t:'#4a4260'});for(let i=1;i<8;i++){const q=-g+i*g/4;ln('#00000030',1,...P3(q,-g,4),...P3(q,g,4));ln('#00000030',1,...P3(-g,q,4),...P3(g,q,4))}
 quader(...a,4,h,k,{r:'#150c28',t:'#322050'});
 const wand=(b,l)=>{c.save();c.beginPath();c.rect(1,0,b-2,h);c.clip();for(let i=0;i<9;i++){const x=hash(i+l*20)*b,y=14+hash(i+l*7+3)*(h-34),r=8+hash(i)*10;pa(`M${x},${y} C${x-r},${y-r*.6} ${x-r*.8},${y-r*2} ${x},${y-r*2.400} C${x+r*.8},${y-r*2} ${x+r},${y-r*.6} ${x},${y}Z`,'#33205a')}c.restore();rr(0,0,b,3,0,'#ff4ad8');rr(0,h-7,b,3,0,'#3af0c8')};
 wandL(a[0],a[3],h,()=>{wand(B,0);const y=L>=3?20:13;for(const [q,w] of [['#ff4ad850',9],['#ff4ad8',3.400]])txt('FAUNA',B/2,y,16,'#0000','center',w,q);txt('FAUNA',B/2,y,16,'#fff2ff');
  // Tür mit Vordach und Kordel
  rr(B/2-12,h-34,24,30,2,INK);rr(B/2-10.500,h-32.500,21,28,1,lin(0,h-32,0,h-4,'#ff4ad8','#7a5aff'));ln(INK,1.600,B/2,h-33,B/2,h-5);rr(B/2-18,h-39,36,6,1.500,INK);rr(B/2-17,h-38,34,4,1,'#ffd24a');if(L>=3)for(const x of [14,B-14]){rr(x-8,h-46,16,22,1.500,INK);rr(x-6.500,h-44.500,13,19,1,x<B/2?'#3af0c8':'#ffd24a')}});
 wandR(a[2],a[3],h,()=>{wand(C,1);at(C/2,h*.52,L>=3?.95:.75,()=>{neon('M-26,-18 L-22,-34 L-8,-27 Q0,-30 8,-27 L22,-34 L26,-18 Q30,2 18,16 Q8,26 0,26 Q-8,26 -18,16 Q-30,2 -26,-18Z','#ff8a3a',2.400);neon('M-14,-6 L-6,-3 M14,-6 L6,-3 M-5,8 L5,8 L0,13Z M-26,-2 L-15,2 M26,-2 L15,2 M-5,-28 L-3,-16 M5,-28 L3,-16','#ffd24a',1.600)})});
 // Palmen und Terrasse auf dem Dach
 for(const [u,v,s] of [[-1.100,.5,1],[.6,-1,.9],...(L>=2?[[-1,-1,.85]]:[]),...(L>=4?[[.75,.6,.8]]:[])]){const [x,y]=P3(u,v,h);at(x,y,s*.72,()=>{pa('M-3,0 Q-5,-18 1,-34 L5,-33 Q0,-18 3,0Z','#8a5a34',INK,1.600);for(let i=0;i<8;i++){const q=-3.300+i*.48;pa(`M3,-34 Q${3+cos(q)*17},${-46+sin(q)*14} ${3+cos(q)*28},${-34+sin(q)*12} Q${3+cos(q)*14},${-38+sin(q)*11} 3,-32Z`,i%2?'#1a8a5a':'#2ab87a',INK,1.200)}})}
 if(L>=5){const [x,y]=P3(-.2,-.2,h);at(x,y,1,()=>{ln(INK,4,-8,0,-8,-20);ln(INK,4,8,0,8,-20);c.translate(0,-46);c.scale(1.150,1.150);neon('M-4,34 L-4,8 M6,34 L6,10 M-14,6 Q-18,-10 0,-12 Q16,-12 18,0 Q14,12 0,11 Q-10,11 -14,6Z M-10,-6 Q-26,-14 -20,-28 Q-14,-38 -6,-33 Q-3,-30 -6,-26 L-12,-22',L>=6?'#ffd24a':'#ff7ab8',2.800)})}
 {const [x,y]=P3(-.3,1.550,4),[X,Y]=P3(.6,1.550,4);for(const [p,q] of [[x,y],[X,Y]]){ln(INK,4,p,q,p,q-15);ln('#ffd24a',2,p,q,p,q-15);el(p,q-16,2.600,2.600,'#ffd24a')}pa(`M${x},${y-13} Q${(x+X)/2},${(y+Y)/2-4} ${X},${Y-13}`,null,INK,4);pa(`M${x},${y-13} Q${(x+X)/2},${(y+Y)/2-4} ${X},${Y-13}`,null,'#e0143c',2.200)}}
function turm(H,g,q,A_,B_,L){// Ab Stufe 7: eine leuchtende Riesenpalme aus Glas
 const x=0,y=-8,h=H*.72;for(let i=0;i<8;i++){const a=i/8,w=mix(g*13,g*6,a),X=x+sin(a*2.600)*g*7,Y=y-h*a;stumpf(X,Y,w,w*.92,h/8+2,i%2?['#5a3ad8','#2a1470','#140a3a']:['#ff7ae8','#a81a9a','#4a0a5a']);ringL(X,Y-h/16,w,i%2?A_:B_,2)}const X=x+sin(2.600)*g*7,Y=y-h;for(let i=0;i<9;i++){const w=-3.350+i*.43,r=g*(26+q*8);pa(`M${X},${Y} Q${X+cos(w)*r*.6},${Y-r*.42+sin(w)*r*.5} ${X+cos(w)*r},${Y+sin(w)*r*.42} Q${X+cos(w)*r*.5},${Y-r*.16+sin(w)*r*.4} ${X},${Y+7}Z`,i%2?'#1fc88a':'#0f8a6a',INK,1.800);ln(L>14?'#ffd24a':'#aaffdc',1.500,X,Y,X+cos(w)*r*.62,Y-r*.2+sin(w)*r*.45)}for(const d of [-1,0,1]){el(X+d*7,Y+7+abs(d)*-2,5,5,INK);el(X+d*7,Y+7+abs(d)*-2,3.600,3.600,L>14?'#ffd24a':'#ff4ad8')}}
// Türsteher, Schlange und Scheinwerfer
function leben(L,Z){if(L>6)return;const h=hF(L),T=t*BPM/60,P=RM?0:(1-(T%1))**2;Z(.15,1.250,()=>glow(0,-22,46,NEON[Math.floor(T/2)%6],.35+P*.35));if(nacht()>.25&&!RM)Z(0,0,()=>{for(const d of [-1,1]){c.save();c.globalCompositeOperation='lighter';c.translate(d*26,-h-6);c.rotate(d*.3+sin(t*.8+d*2)*.5);c.fillStyle=lin(0,0,0,-180,d<0?'#ff4ad855':'#3af0c855','#ffffff00');c.beginPath();c.moveTo(-3,0);c.lineTo(3,0);c.lineTo(24,-180);c.lineTo(-24,-180);c.fill();c.restore()}});
 const K_=(u,v,d,m,r=1)=>Z(u,v,()=>at(0,-4,KS*.95,()=>{put(kerlPic(d,r,m),0,-44)}));K_(.95,1.450,VOR.anwalt,'da');for(let i=0;i<(L>=3?3:2);i++)K_(-.75-i*.42,1.600,npcD(i*31+4),i%2?'froh':'da')}
return{rein,raus,bild,haus,turm,leben,knopf,nach,tipp,ORTE,tanzen,schlag,tippTakt,get R(){return R}}})();
