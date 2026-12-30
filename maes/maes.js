// Lozärner Määs: Gebäude auf der Karte und der Platz zum Herumlaufen. Läuft in der Stadt-Engine von index.html.
// Grundriss in denselben Einheiten wie die Stadt: P3(u, v). Hinten das Riesenrad, rechts und links Buden, in der Mitte die Putschiautos, vorne der Ausgang.
// Die Automaten sind eigene Seiten (muenz, kran, western, box, putsch) mit dem Unterbau aus casino/tisch.js. Alles kostet nur THC-Blüten.
window.RUMMEL=(()=>{
'use strict';
const A=9.4,GS=.8,HALLE=[1.700,7.900],BUNT=['#e0243a','#ffd24a','#1f9ad0','#3ab86a','#ff8a2a','#a04ae0'];
// Id, Name, Mitte, Standplatz davor, Trefferfläche [Breite, Höhe, Versatz], Preis
const ORTE=[
 {id:'rad',n:'Riesenrad',m:[-6.300,-6.300],s:[-3.300,-3.300],t:[200,260,-190],p:20},
 {id:'muenz',n:'Münzschieber',m:[-1.200,-8],s:[-1,-5.900],t:[62,96,-60],sp:1},
 {id:'kran',n:'Greifautomat',m:[2.400,-8],s:[2.600,-5.900],t:[56,96,-60],sp:1},
 {id:'magen',n:'Magenbrot',m:[6.600,-7.600],s:[6.600,-5.300],t:[76,92,-52],p:15},
 {id:'western',n:'Western',m:[-8,-1.200],s:[-5.900,-1],t:[78,96,-56],sp:1},
 {id:'box',n:'Boxautomat',m:[-8,3],s:[-5.900,3.200],t:[48,96,-58],sp:1},
 {id:'watte',n:'Zuckerwatte',m:[-7.600,7],s:[-5.300,7],t:[74,92,-52],p:15},
 {id:'putsch',n:'Putschiauto',m:[4.800,4.800],s:[.7,4.800],t:[200,110,-10],sp:1}
];
const PLATZ_AM={muenz:[-1,-6],kran:[2.600,-6],western:[-6,-1],box:[-6,3.200],putsch:[.9,5.500]};
let R=null;const kam={x:0,y:0,z:1};
const birne=(x,y,r,k,an=1)=>{if(an)glow(x,y,r*4,k,.75);el(x,y,r+1.100,r+1.100,INK);el(x,y,r,r,an?'#fffbe0':DUNK(k,.3))};
// ===== Riesenrad, Nabe im Ursprung =====
function riesenrad(r,w,o={}){const n=o.n||12,k=o.k||'#d8344a',d=max(1.200,r/40);
 for(const s of [-1,1]){ln(INK,d*4,0,0,s*r*.52,r+r*.16);ln(o.st||'#f0ead8',d*2.200,0,0,s*r*.52,r+r*.16)}ln(INK,d*3,-r*.27,r*.62,r*.27,r*.62);ln(o.st||'#f0ead8',d*1.400,-r*.27,r*.62,r*.27,r*.62);
 for(const [q,b] of [[1,2.200],[.84,1.300],[.4,1.200]]){c.beginPath();c.arc(0,0,r*q,0,TAU);c.strokeStyle=INK;c.lineWidth=d*(b+1.600);c.stroke();c.strokeStyle=k;c.lineWidth=d*b;c.stroke()}
 for(let i=0;i<n;i++){const q=w+i*TAU/n,x=cos(q)*r,y=sin(q)*r;ln(INK,d*2.200,0,0,x,y);ln(HELL(k,.35),d,0,0,x,y);if(o.licht!==0&&r>40)for(let j=1;j<6;j++){const a=((j+i+Math.floor(t*4))%3)===0;el(cos(q)*r*j/6,sin(q)*r*j/6,d*(a?1.200:.8),d*(a?1.200:.8),a?'#fffbe0':'#ffd24a99')}}
 for(let i=0;i<n*2;i++){const q=w+(i+.5)*TAU/n/2;el(cos(q)*r,sin(q)*r,d*1.100,d*1.100,i%2?'#fffbe0':'#ffd24a')}
 for(let i=0;i<n;i++){const q=w+i*TAU/n;at(cos(q)*r,sin(q)*r,r/100,()=>gondel(BUNT[i%6]))}
 el(0,0,r*.1+1.500,r*.1+1.500,INK);el(0,0,r*.1,r*.1,'#ffd24a');at(0,r*.045,r/520,()=>becherLauf(null))}
const gondel=k=>{ln(INK,3.600,0,0,0,9);pa('M-13,12 Q0,1 13,12Z',HELL(k,.3),INK,1.800);ln(INK,2.600,-10,12,-10,22);ln(INK,2.600,10,12,10,22);pa('M-13,21 L13,21 Q12,34 0,35 Q-12,34 -13,21Z',k,INK,2);ln('#ffffff90',1.500,-9,25,9,25)};
// ===== Buden: Rückwand hinten, Front zum Platz. seite 0 schaut nach links vorn, 1 nach rechts vorn =====
function bude(b,h,k,name,innen,seite,o={}){const g=o.g||1.100,q=b/2,wl=seite?wandR:wandL;
 // Körper
 if(seite){quader(-g,-q,g,q,0,h,o.w||'#6a2a1a',{r:o.w2||'#3a1810',t:'#4a2016'})}else quader(-q,-g,q,g,0,h,o.w||'#6a2a1a',{l:o.w2||'#3a1810',r:o.w||'#6a2a1a',t:'#4a2016'});
 const F=(u,v,z,fn)=>seite?wandR(g,q,z,fn):wandL(-q,g,z,fn);void wl;const B=b*32;
 F(0,0,h,()=>{rr(3,16,B-6,h-34,3,INK);rr(5,18,B-10,h-38,2,lin(0,18,0,h-22,'#ffe9b0','#ffb85a'));c.save();c.beginPath();c.rect(5,18,B-10,h-38);c.clip();innen(B,h);c.restore();rr(-2,h-22,B+4,7,1.500,INK);rr(-.5,h-20.500,B+1,4,1,'#f0ead8');for(let i=0;i<Math.round(B/10);i++)rr(i*10+1,h-15,8.500,13,0,i%2?'#ffffffd0':k)});
 // Gestreiftes Dach mit Bogenkante
 const n=Math.round(b*2.600),z=h+14,D=(i,v,zz)=>{const p=-q+i*b/n;return seite?P3(v,-p,zz):P3(p,v,zz)};for(let i=0;i<n;i++){const f=i%2?'#fff':k;fl(f,[D(i,-g*.1,z+16),D(i+1,-g*.1,z+16),D(i+1,g+.45,h-8),D(i,g+.45,h-8)],1.100);const [x0,y0]=D(i,g+.45,h-8),[x1,y1]=D(i+1,g+.45,h-8);pa(`M${x0},${y0} L${x1},${y1} Q${(x0+x1)/2+1},${(y0+y1)/2+12} ${x0},${y0}Z`,i%2?'#f0e8dc':DUNK(k,.12),INK,1.100)}
 {const [x,y]=seite?P3(g*.2,q,z+34):P3(-q,g*.2,z+34);void x;void y}
 const S_=(fn)=>seite?wandR(g*.1,q,z+37,fn):wandL(-q,g*.1,z+37,fn);S_(()=>{const w=B*.86,x=B*.07;rr(x-2,-2,w+4,25,7,INK);rr(x,0,w,21,6,lin(0,0,0,21,'#3a0a2a','#14061e'));rr(x+2,2,w-4,17,4,null);txt(name,B/2,10.500,passt(name,w-14,15),'#ffe27a');for(let i=0;i<=Math.round(w/9);i++){const X=x+i*w/Math.round(w/9);for(const Y of [-1,22])el(X,Y,1.700,1.700,(i+(Y>0))%2?'#fffbe0':'#ff9ad0')}})}
const regalB=(B,h,fn)=>{for(let r=0;r<3;r++){const y=36+r*((h-62)/3);rr(4,y+1,B-8,3,0,'#8a4a22');for(let x=14;x<B-8;x+=15)fn(x,y,r)}};
const herz=(x,y,s,k='#7a3a18')=>at(x,y,s,()=>{pa('M0,9 C-15,-1 -11,-13 -4,-12 Q0,-11 0,-7 Q0,-11 4,-12 C11,-13 15,-1 0,9Z',k,INK,1.700);pa('M0,6 C-10,-1 -8,-9.500 -4,-9 Q0,-8 0,-4 Q0,-8 4,-9 C8,-9.500 10,-1 0,6Z',null,'#fff',1.200)});
const AUTOMAT={
 muenz(){const o=(B,h)=>{};void o;quader(-1.200,-.9,1.200,.9,0,86,'#7a4420',{r:'#4a2410',t:'#96582c'});wandL(-1.200,.9,86,()=>{const B=76.800;rr(4,6,B-8,74,4,INK);rr(6,8,B-12,70,3,'#0f3a34');txt('MÜNZEN',B/2,16,passt('MÜNZEN',B-22,12),'#ffe9b0');rr(9,24,B-18,46,2,lin(0,24,0,70,'#5a4430','#d8caa6'));for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=14+i*7+(r%2)*3,y=37+r*8;el(x,y+1.300,4.300,2.700,INK);el(x,y,3.700,2.300,['#ffd24a','#eaa21a','#c8702e','#ffd24a'][(i+r)%4])}for(let i=0;i<6;i++)for(let j=0;j<3+i%3;j++){el(15+i*9.500,33-j*2,4,1.700,INK);el(15+i*9.500,32.500-j*2,3.500,1.300,'#ffd24a')}po2('#ffffff30',[[12,24],[24,24],[14,70],[9,70]])});for(let i=0;i<7;i++){const [x,y]=P3(-1.200+i*.4,.95,88);birne(x,y,2,'#ffa83a',(i+Math.floor(t*0))%2)}},
 kran(){quader(-1,-.9,1,.9,0,24,'#ff5aa8',{r:'#b02a7a',t:'#ff9ad0'});quader(-.94,-.84,.94,.84,24,78,'#bff0ff',{l:'#a8e8ff70',r:'#7ac8e870',t:'#d8f8ff40'});for(const [u,v,k,s] of [[-.5,.2,'#ffd24a',1],[.1,.5,'#ff5a6a',1.100],[.5,-.1,'#5ae0a0',1],[-.1,-.3,'#7aa8ff',1],[.6,.5,'#c88af0',.9],[-.6,.6,'#ff9a3a',.9]]){const [x,y]=P3(u,v,28);at(x,y,s*.62,()=>{el(0,-7,11,10,INK);el(0,-7,9.400,8.400,k);for(const d of [-1,1]){el(d*6,-15,4.600,4.600,INK);el(d*6,-15,3.200,3.200,k)}el(-3,-9,1.400,1.800,INK);el(3,-9,1.400,1.800,INK)})}{const [x,y]=P3(0,0,76);ln(INK,3.500,x,y,x,y+13);ln('#dfe6f4',1.500,x,y,x,y+13);for(const d of [-1,1])pa(`M${x},${y+13} q${d*9},4 ${d*5},12`,null,INK,4);for(const d of [-1,1])pa(`M${x},${y+13} q${d*9},4 ${d*5},12`,null,'#ffd24a',2)}for(const [u,v] of [[-.94,.84],[.94,.84],[.94,-.84]])ln(INK,3,...P3(u,v,24),...P3(u,v,78));quader(-1,-.9,1,.9,78,96,'#ff5aa8',{r:'#b02a7a',t:'#ffb0dc'});wandL(-1,.9,96,()=>txt('GREIFER',32,9.500,passt('GREIFER',54,11),'#fff'));wandL(-1,.9,24,()=>{rr(8,6,18,14,2,INK);rr(10,8,14,10,1.500,'#3a0a2a');el(44,11,4.500,4.500,INK);el(44,11,3.200,3.200,'#ffd24a')})},
 box(){quader(-.8,-.8,.8,.8,0,10,'#2a2c44',{r:'#16182a',t:'#c4162c'});quader(-.8,-.8,-.1,.8,10,104,'#c4162c',{r:'#e8344a',t:'#ff6a7a'});wandR(-.1,.8,104,()=>{rr(6,6,39,26,2,INK);rr(8,8,35,22,1,'#1a0508');txt('999',25.500,19.500,15,'#ff5a4a');for(let i=0;i<9;i++)rr(20,38+i*6,12,4,1,i<2?'#ff5a4a':i<5?'#ffd24a':'#3ab86a')});const [x,y]=P3(.35,0,72);ln(INK,4.500,x-16,y-12,x+2,y-10);ln('#8a94ac',2,x-16,y-12,x+2,y-10);ln(INK,3,x+2,y-10,x+2,y+2);pa(`M${x+2},${y} c12,0 13,14 12,24 c-1,10 -7,14 -12,14 c-5,0 -11,-4 -12,-14 c-1,-10 0,-24 12,-24Z`,lin(x-10,0,x+14,0,'#ff6a5a','#c4162c','#6a0a14'),INK,2);rr(x-9,y+15,22,5,2,'#fff6d8')}
};
const po2=(k,p)=>fl(k,p,0);
const BUDEN={
 magen:()=>bude(3.600,74,'#c4162c','MAGENBROT',(B,h)=>{regalB(B,h,(x,y,r)=>r===1?herz(x,y-9,.62):r?(rr(x-6,y-10,12,10,1.500,INK),rr(x-4.700,y-8.700,9.400,8,1,['#ffd24a','#fff','#ff8ab0'][Math.round(x)%3]),el(x,y-5,2.500,1.800,'#7a3a18')):herz(x,y-8,.5,'#a8552a'))},0),
 watte:()=>bude(3.600,74,'#ff5aa8','ZUCKERWATTE',(B,h)=>{regalB(B,h,(x,y,r)=>r===2?0:(ln(INK,2.500,x,y,x,y-6),el(x,y-10,7,7,INK),el(x,y-10,5.800,5.800,['#ffb0d8','#b0e0ff','#fff0a0'][(Math.round(x/15)+r)%3]),el(x-2,y-12,2.500,2,'#ffffffa0')))},1),
 western:()=>bude(4.400,80,'#a8602a','WESTERN',(B,h)=>{c.fillStyle=lin(0,18,0,h-20,'#ff9a5a','#ffd98a',[.7,'#c8783a'],'#8a4a22');c.fillRect(0,0,B,h);el(B*.7,34,9,9,'#fff2c0');po2('#7a3a1a',[[0,50],[18,38],[30,38],[42,52],[70,46],[96,40],[110,40],[122,54],[B,48],[B,h],[0,h]]);for(const x of [26,64,104]){ln(INK,2.500,x,52,x,h-22);el(x,46,8,8,INK);el(x,46,6.700,6.700,'#fff');el(x,46,4.200,4.200,'#e0243a');el(x,46,1.800,1.800,'#fff')}for(const x of [45,84])pa(`M${x-4},${h-23} L${x-3},${h-37} L${x+3},${h-37} L${x+4},${h-23}Z`,'#d8001c',INK,1.300)},1,{w:'#7a4420',w2:'#4a2410'})
};
// Putschihalle: glänzender Boden, Bande, Pfosten mit Lichterkette
function hallenboden(){const [a,b]=HALLE,m=(a+b)/2,q=(b-a)/2;quader(-q-.25,-q-.25,q+.25,q+.25,-2,7,'#1f2a5a',{r:'#141c40',t:'#e0243a'});fl('#2c3a5e',[P3(-q,-q,3),P3(q,-q,3),P3(q,q,3),P3(-q,q,3)],1.500);const n=8,s=2*q/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)if((i+j)%2)fl('#3a4c78',[P3(-q+i*s,-q+j*s,3),P3(-q+i*s+s,-q+j*s,3),P3(-q+i*s+s,-q+j*s+s,3),P3(-q+i*s,-q+j*s+s,3)],0);glow(0,0,190,'#5ae0ff',.22);for(let i=0;i<10;i++){const [x,y]=P3((hash(i)-.5)*2*q,(hash(i+20)-.5)*2*q,3);ln('#ffffff28',1.500,x-14,y+7,x+14,y-7)}void m}
const pfosten=()=>{ln(INK,6,0,0,0,-86);ln('#f0ead8',3,0,0,0,-86);el(0,-88,5,5,INK);el(0,-88,3.500,3.500,'#ffd24a')};
function auto(k,d,m,dx){el(2,3,23,10,'#00000040');rund(0,0,0,.5,7,'#1a1a2a',{t:'#2a2c44'});rund(0,0,5,.43,11,k,{t:HELL(k,.3)});ln('#ffffffa0',2,-13,-9,-4,-5);at(0,-9,.62,()=>{c.save();c.beginPath();c.rect(-40,-90,80,70);c.clip();if(dx<0)c.scale(-1,1);put(kerlPic(d,-1,m),0,-44);c.restore()});pa('M-14,-11 Q0,-3 14,-11 L13,-4 Q0,4 -13,-4Z',DUNK(k,.1),INK,1.500);ln(INK,3,-13,-14,-15,-62);ln('#c8d2e4',1.300,-13,-14,-15,-62)}
// ===== Platz =====
function platz(){fl('#0a1428',[P3(-A,A,-16),P3(A,A,-16),P3(A,A,0),P3(-A,A,0)],0);fl('#060c1a',[P3(A,A,-16),P3(A,-A,-16),P3(A,-A,0),P3(A,A,0)],0);fl('#5a4a5e',[P3(-A,-A),P3(A,-A),P3(A,A),P3(-A,A)],2.500);
 const n=16,s=2*A/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const h=hash(i*17+j*3);if((i+j)%2)fl('#64546a',[P3(-A+i*s,-A+j*s),P3(-A+i*s+s,-A+j*s),P3(-A+i*s+s,-A+j*s+s),P3(-A+i*s,-A+j*s+s)],0);if(h<.3){const [x,y]=P3(-A+(i+.5)*s,-A+(j+.5)*s);el(x+h*30,y,3+h*8,1.500+h*4,'#00000022')}}
 for(let i=0;i<46;i++){const [x,y]=P3((hash(i+3)-.5)*17,(hash(i+80)-.5)*17);at(x,y,1,()=>{c.rotate(hash(i)*3);rr(-2,-1,4,2,.5,BUNT[i%6]+'90')})}
 for(const [u,v,k] of [[-4,-4,'#ff9ad0'],[1,-6,'#ffd24a'],[6.500,-5.500,'#ffd98a'],[-6,1,'#ffb85a'],[-5.500,7,'#ff9ad0'],[.5,.5,'#7ae0ff']]){const [x,y]=P3(u,v);c.save();c.translate(x,y);c.scale(1,.5);glow(0,0,190,k,.3);c.restore()}
 // Podest des Riesenrads und Hecke am Rand
 quader(-9,-9,-4.200,-4.200,0,9,'#c4162c',{r:'#8a0e20',t:'#e8dcc8'});for(let i=0;i<8;i++)ln('#00000018',1.500,...P3(-9+i*.6,-9,9),...P3(-9+i*.6,-4.200,9));
 const [x,y]=P3(8.700,8.700);at(x,y,1,()=>{fl('#2a2036',[[-44,0],[0,-22],[44,0],[0,22]],1.500);fl('#3a3048',[[-37,0],[0,-18.500],[37,0],[0,18.500]],0);txt('EXIT',0,0,11,'#ffd24a')})}
// Dahinter: See, Pilatus und die Stadt am andern Ufer, immer Abend
function hinten(b,h){c.fillStyle=lin(0,-h/2,0,h/2,'#0a0a30','#2c1a5e',[.34,'#8a2f7a'],[.46,'#f07a4a'],[.47,'#1a3a6a'],[.75,'#0c1c40'],'#070f26');c.fillRect(-b/2,-h/2,b,h);const y=h*-.035;
 for(let i=0;i<150;i++)el((hash(i)-.5)*b,-h/2+hash(i+40)*h*.33,.7+hash(i+9)*1.300,.7+hash(i+9)*1.300,'#ffffff'+(i%3?'80':'d0'));el(b*.2,-h*.36,24,24,'#fff2d0');el(b*.2+9,-h*.36-5,21,21,'#1c1450');
 const K_=(k,p)=>{c.beginPath();c.moveTo(-b/2,y);p.forEach(([u,v])=>c.lineTo(u*b,y-v));c.lineTo(b/2,y);c.closePath();c.fillStyle=k;c.fill()};K_('#5a2a6e',[[-.5,40],[-.42,80],[-.36,64],[-.28,120],[-.24,104],[-.17,190],[-.13,168],[-.1,206],[-.05,150],[.02,96],[.1,70],[.2,100],[.27,74],[.36,110],[.44,60],[.5,70]]);K_('#3a1c56',[[-.5,24],[-.38,40],[-.3,30],[-.2,52],[-.05,34],[.1,44],[.22,30],[.34,48],[.5,26]]);
 // Lichterzeile mit Wasserturm und Hofkirche
 for(let i=0;i<54;i++){const x=(i/54-.5)*b+hash(i)*9,H=9+hash(i+5)*17,w=11+hash(i+8)*9;rr(x,y-H,w,H,0,'#1c1238');pa(`M${x-1},${y-H} L${x+w/2},${y-H-7} L${x+w+1},${y-H}Z`,'#2a1a48');for(let j=0;j<3;j++)if(hash(i*7+j)<.6)rr(x+2+j*4,y-H*.6,2,3,0,'#ffd98a')}
 for(const s of [-1,1]){pa(`M${b*.3+s*8-5},${y} v-34 l5,-22 l5,22 v34Z`,'#1c1238')}rr(-b*.31,y-26,22,28,1,'#2a1a48');pa(`M${-b*.31-4},${y-26} l15,-24 l15,24Z`,'#1c1238');rr(-b*.44,y-6,b*.13,5,0,'#1c1238');rr(-b*.31+22,y-6,b*.09,5,0,'#1c1238');
 for(let i=0;i<70;i++){const X=(hash(i+12)-.5)*b,Y=y+5+hash(i+70)**1.500*h*.32;ln(i%4?'#ffd98a40':'#ff9ad055',1.600,X,Y,X+10+hash(i)*26,Y)}}
// ===== Wege: um die Putschihalle herum =====
const E0=HALLE[0]-.75,E1=HALLE[1]+.7,ECK=[[E0,E0],[E1,E0],[E1,E1],[E0,E1]];
const frei=(a,b)=>{const x0=HALLE[0]-.45,x1=HALLE[1]+.45;let u=0,w=1;for(const i of [0,1]){const d=b[i]-a[i];if(abs(d)<1e-6){if(a[i]<=x0||a[i]>=x1)return true;continue}let p=(x0-a[i])/d,q=(x1-a[i])/d;if(p>q)[p,q]=[q,p];u=max(u,p);w=min(w,q)}return u>=w-1e-3};
function weg(a,b){if(frei(a,b))return[b];const D=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]);let best=null,l=1e9;for(let i=0;i<4;i++){const p=ECK[i];if(!frei(a,p))continue;if(frei(p,b)){const d=D(a,p)+D(p,b);if(d<l){l=d;best=[p,b]}}for(const j of [(i+1)%4,(i+3)%4]){const q=ECK[j];if(frei(p,q)&&frei(q,b)){const d=D(a,p)+D(p,q)+D(q,b);if(d<l){l=d;best=[p,q,b]}}}}return best||[b]}
const geh=(o,dt,v)=>{const z=o.w[0];if(!z)return false;const dx=z[0]-o.u,dy=z[1]-o.v,d=Math.hypot(dx,dy),s=v*dt;o.rl=dx-dy>=0?1:-1;if(d<=s){o.u=z[0];o.v=z[1];o.w.shift();return !!o.w.length}o.u+=dx/d*s;o.v+=dy/d*s;return true};
const zuK=(x,y)=>[(x-W/2)/kam.z+kam.x,(y-HH/2)/kam.z+kam.y];
const schild=(n,x,y,f='#14213f',s=11)=>{c.font=s+'px '+FONT;const b=c.measureText(n).width+18;rr(x-b/2-1.600,y-s-1.600,b+3.200,s*2+3.200,s+1.600,'#fff');rr(x-b/2,y-s,b,s*2,s,f);txt(n,x,y+.8,s,'#fff')};
const blase=(s,x,y)=>{c.font='11px '+FONT;const b=c.measureText(s).width+20;rr(x-b/2-1.600,y-34.600,b+3.200,27.200,12,INK);pa(`M${x-6},${y-10} L${x},${y} L${x+6},${y-10}Z`,'#fff',INK,1.600);rr(x-b/2,y-33,b,24,11,'#fff');txt(s,x,y-20.500,11,'#14213f')};
const hand=(k,d)=>{if(!k)return;ln(INK,3,d*13,-22,d*15,-40);if(k==='watte'){for(const [x,y,r] of [[15,-52,11],[9,-47,7],[21,-47,7]]){el(d*x,y,r+1.400,r+1.400,INK)}for(const [x,y,r] of [[15,-52,11],[9,-47,7],[21,-47,7]])el(d*x,y,r,r,'#ffb0d8');el(d*12,-56,4,3,'#ffffffb0')}else herz(d*15,-44,1,'#7a3a18')};
const becherP=()=>pic('lbecher',96,128,min(1.800,K*1.150),()=>{c.translate(0,44);becherLauf(null)});
const S_=(k,b,h,oy,fn)=>()=>put(pic('maes_'+k,b,h,min(2.200,max(1.300,K*kam.z)),()=>{c.translate(0,oy);fn()}),0,-oy);
// ===== Bild =====
function bild(dt){if(!R)return;if(R.rad)return fahrt(dt);const I=R.ich,hoch_=HH>W,z=hoch_?clamp(W/390,.86,1.500):clamp(HH/430,.72,1.500),[fx,fy]=P3(I.u,I.v,44),rx=max(0,A*TW*2-W/z/2+30),oben=I.u+I.v<-3?-60:0,tx=clamp(fx,-rx,rx),ty=clamp(fy+oben,-A*TH2*2-250+HH/z/2,A*TH2*2+70-HH/z/2),g=RM?1:1-Math.exp(-dt*5);kam.x=mix(kam.x,tx,g);kam.y=mix(kam.y,ty,g);kam.z=mix(kam.z,z,g);
 const lief=I.w.length>0;geh(I,dt,4.200);if(lief&&!I.w.length)angekommen();if(!R)return;R.froh=max(0,R.froh-dt);
 for(const k of R.volk){if(k.w.length)geh(k,dt,1.500);else if((k.r-=dt)<0){const o=ORTE[Math.floor(Math.random()*ORTE.length)],u=clamp(o.s[0]+(Math.random()-.5)*2.400,-6,8.600),v=clamp(o.s[1]+(Math.random()-.5)*2.400,-6,8.600);if(u>HALLE[0]-.6&&v>HALLE[0]-.6&&u<HALLE[1]+.6&&v<HALLE[1]+.6){k.r=.2;continue}k.w=weg([k.u,k.v],[u,v]);k.r=2+Math.random()*7}}
 // Putschiautos fahren und prallen ab
 const [h0,h1]=HALLE;for(const a of R.autos){a.w+=(a.dw=clamp((a.dw||0)+(Math.random()-.5)*dt*8,-1.500,1.500))*dt;a.u+=cos(a.w)*a.g*dt;a.v+=sin(a.w)*a.g*dt;a.st=max(0,a.st-dt);for(const [i,e] of [['u',0],['v',1]]){if(a[i]<h0+.65||a[i]>h1-.65){a[i]=clamp(a[i],h0+.65,h1-.65);a.w=(e?-a.w:Math.PI-a.w)+(Math.random()-.5)*.5;a.st=.16}}}
 for(let i=0;i<R.autos.length;i++)for(let j=0;j<i;j++){const a=R.autos[i],b=R.autos[j],dx=a.u-b.u,dy=a.v-b.v,d=Math.hypot(dx,dy);if(d<1.150&&d>.01){const m=(1.150-d)/2;a.u+=dx/d*m;a.v+=dy/d*m;b.u-=dx/d*m;b.v-=dy/d*m;a.w=Math.atan2(dy,dx);b.w=a.w+Math.PI;if(a.st<=0)R.funk.push({u:(a.u+b.u)/2,v:(a.v+b.v)/2,f:0});a.st=b.st=.3}}
 c.setTransform(K,0,0,K,0,0);{const b=max(W*1.500,1000),h=max(HH*1.250,900),y=HH*.5-(kam.y+A*TH2*.9)*kam.z*.35-HH*.1;c.fillStyle='#0a0a30';c.fillRect(0,0,W,HH);put(pic('maes_hinten',b,h,min(1.300,K),()=>hinten(b,h)),W/2-kam.x*kam.z*.22,clamp(y,HH-h/2,h/2))}
 c.save();c.translate(W/2,HH/2);c.scale(kam.z,kam.z);c.translate(-kam.x,-kam.y);
 put(pic('maes_platz',1260,700,min(1.900,max(1,K*kam.z)),()=>{c.translate(0,10);platz()}),0,-10);
 const O=[],mal=(u,v,fn,q=0)=>O.push([u+v+q,P3(u,v),fn]),L=RM?0:t;
 mal(-6.600,-6.600,()=>at(0,-215,1,()=>{riesenrad(176,L*.16,{n:12});for(let i=0;i<24;i++){const q=i*TAU/24+L*.16;if((i+Math.floor(L*5))%4===0)glow(cos(q)*176,sin(q)*176,24,BUNT[i%6],.7)}}));
 mal(-4.300,-4.300,()=>{at(0,-8,1,()=>{rr(-50,-50,100,26,7,INK);rr(-48,-48,96,22,6,'#c4162c');txt('RIESENRAD',0,-36.500,passt('RIESENRAD',84,14),'#ffe27a');for(const d of [-1,1]){ln(INK,4,d*38,-24,d*38,2);ln('#f0ead8',2,d*38,-24,d*38,2)}})});
 mal(-1.200,-8,S_('muenz',170,190,60,AUTOMAT.muenz));mal(2.400,-8,S_('kran',160,200,66,AUTOMAT.kran));mal(-8,3,S_('box',150,220,70,AUTOMAT.box));
 mal(6.600,-7.600,S_('magen',240,260,70,BUDEN.magen));mal(-7.600,7,S_('watte',240,260,70,BUDEN.watte));mal(-8,-1.200,S_('western',270,280,74,BUDEN.western));
 const m=(h0+h1)/2;mal(m,m,S_('halle',460,260,0,hallenboden),-9.500);for(const [u,v] of [[h0-.1,h0-.1],[h1+.1,h0-.1],[h0-.1,h1+.1],[h1+.1,h1+.1]])mal(u,v,pfosten);
 for(const a of R.autos)mal(a.u,a.v,()=>at(a.st>0?(Math.random()-.5)*3:0,-3,1,()=>auto(a.k,a.d,a.st>0?'froh':'da',cos(a.w)-sin(a.w))));
 for(const k of R.volk)mal(k.u,k.v,()=>{el(0,0,15,6,'#00000038');at(0,0,GS,()=>{c.save();if(k.rl<0&&k.w.length)c.scale(-1,1);put(kerlPic(k.c,k.w.length?Math.floor(t*1.700*FRN+k.n)%FRN:-1),0,-44);c.restore();hand(k.h,1)})});
 const LV=window.LIVE?.im('maes')||[];for(const k of LV){if(k.neu){k.w=weg([k.u,k.v],k.neu);k.neu=0}geh(k,dt,4.200);mal(k.u,k.v,()=>{el(0,0,15,6,'#00000038');const d=k.d.slice();d[IX.fahrt]=0;at(0,0,GS*1.060,()=>{if(k.rl<0&&k.w.length)c.scale(-1,1);put(k.becher?becherP():kerlPic(d,k.w.length?Math.floor(t*1.700*FRN+k.n)%FRN:-1),0,-44)});schild(k.name,0,14,'#1f7a40',9)})}
 mal(I.u,I.v,()=>{el(0,0,15,6,'#00000038');at(0,R.froh>0?-abs(sin(R.froh*9))*7:0,GS*1.060,()=>{c.save();if(I.rl<0&&I.w.length)c.scale(-1,1);const d=ichD().slice();d[IX.fahrt]=0;put(!S.ich&&S.figur==='becher'?becherP():kerlPic(d,I.w.length?Math.floor(t*1.900*FRN)%FRN:-1,R.froh>0?'froh':'da'),0,-44);c.restore();hand(R.hand,1)})});
 O.sort((a,b)=>a[0]-b[0]);for(const [,[x,y],fn] of O)at(x,y,1,fn);
 // Lichterketten über der Halle und dem Platz
 const kette=(a,b,z,d,n)=>{const [x0,y0]=P3(...a,z),[x1,y1]=P3(...b,z);pa(`M${x0},${y0} Q${(x0+x1)/2},${(y0+y1)/2+d*2} ${x1},${y1}`,null,'#120a30',1.500);for(let i=1;i<n;i++){const u=i/n,X=mix(x0,x1,u),Y=mix(y0,y1,u)+4*d*u*(1-u),k=BUNT[i%6];if((i+Math.floor(L*2))%3)glow(X,Y+3,13,k,.7);el(X,Y+3,2.500,3,k)}};
 const q0=h0-.1,q1=h1+.1;kette([q0,q0],[q1,q0],88,14,14);kette([q0,q0],[q0,q1],88,14,14);kette([q1,q0],[q1,q1],88,14,14);kette([q0,q1],[q1,q1],88,14,14);
 for(let i=R.funk.length-1;i>=0;i--){const f=R.funk[i];f.f+=dt;if(f.f>.35){R.funk.splice(i,1);continue}const [x,y]=P3(f.u,f.v,16);glow(x,y,34*(1-f.f/.35),'#ffe27a',1);for(let j=0;j<6;j++){const q=j+f.u*9;ln('#fff6c8',1.500,x+cos(q)*f.f*40,y+sin(q)*f.f*26,x+cos(q)*(f.f*40+7),y+sin(q)*(f.f*26+5))}}
 for(const o of ORTE){const [x,y]=P3(...(o.id==='rad'?[-4.300,-4.300]:o.m));if(o.id!=='rad')schild(o.n,x,y-(o.id==='putsch'?0:{muenz:112,kran:122,box:128,magen:158,watte:158,western:170}[o.id]),R.ziel===o?'#c4162c':'#14213f')}
 for(const k of [...LV,I])if(k.red>0&&k.satz){k.red-=dt;const [x,y]=P3(k.u,k.v);blase(k.satz,x,y-74)}
 for(let i=R.konf.length-1;i>=0;i--){const p=R.konf[i];p.f+=dt;p.vy+=260*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f>1.500){R.konf.splice(i,1);continue}at(p.x,p.y,1,()=>{c.rotate(p.f*p.q);rr(-3,-2,6,4,1,p.k)})}
 c.restore()}
// ===== Karte unten: Spielen, Einsteigen, Kaufen =====
const best=o=>{try{const a=JSON.parse(localStorage.casino||'{}');return +a?.[o.id]?.best||0}catch{return 0}};
function karte(o){R.auf=o;const e=$('maesK'),b=o.sp?best(o):0;e.querySelector('b').textContent=o.n;e.querySelector('span').textContent=b?'Dein Rekord: '+fmt(b):'';const k=e.querySelector('.mk');k.innerHTML=mitBl(o.sp?'Spielen':(o.id==='rad'?'Einsteigen · ':'Kaufen · ')+o.p+' '+bl);k.disabled=!o.sp&&S.blu<o.p;k.onclick=()=>{audio();SND.geschenk();if(o.sp){k.disabled=true;setTimeout(()=>location.href=o.id+'/',160);return}S.blu-=o.p;save();geld();zu();if(o.id==='rad')return einsteigen();R.hand=o.id==='watte'?'watte':'herz';R.froh=1.300;konfetti()};e.classList.add('on')}
function zu(){if(R)R.auf=null;$('maesK').classList.remove('on')}
const geld=()=>{$('maesG').innerHTML=mitBl(fmt(S.blu)+' '+bl)};
function konfetti(){if(RM)return;const [x,y]=P3(R.ich.u,R.ich.v,60);for(let i=0;i<30;i++)R.konf.push({x,y,vx:(Math.random()-.5)*220,vy:-60-Math.random()*150,f:0,q:(Math.random()-.5)*14,k:BUNT[i%6]})}
function angekommen(){const a=R.ziel;R.ziel=null;if(!a)return;if(a==='raus')return raus();SND.ui();karte(a)}
function nach(a,s){zu();const I=R.ich;R.ziel=a;I.w=weg([I.u,I.v],s);if(Math.hypot(I.u-s[0],I.v-s[1])<.15){I.w=[];angekommen()}}
function tipp(x,y){const [X,Y]=zuK(x,y);for(const k of window.LIVE?.im('maes')||[]){const [p,q]=P3(k.u,k.v);if(abs(X-p)<20&&Y>q-66&&Y<q+20)return LIVE.oeffnen(k.key)}
 {const [p,q]=P3(8.700,8.700);if(Math.hypot(X-p,(Y-q)*1.500)<48)return nach('raus',[8.900,8.900])}
 let b=null,m=1;for(const o of ORTE){const [p,q]=P3(...o.m),d=Math.hypot((X-p)/o.t[0]*(o.id==='rad'||o.id==='putsch'?1:1.050),(Y-q-o.t[2])/o.t[1]*(o.id==='putsch'?1:1.250));if(o.id==='rad'&&Y>P3(-4,-4)[1])continue;if(d<m){m=d;b=o}}if(b)return nach(b,b.s);
 const u=(X/TW+Y/TH2)/2,v=(Y/TH2-X/TW)/2;if(abs(u)>A+.6||abs(v)>A+.6)return;nach(null,[clamp(u,-6,8.900),clamp(v,-6,8.900)])}
// ===== Fahrt mit dem Riesenrad: eine Runde, die Stadt sinkt weg =====
const DAUER=38;
function einsteigen(){R.rad={f:0,rak:[],b:-1};R.ich.w=[];document.body.classList.add('imRad');[0,4,7,12].forEach((n,i)=>tone(HZ_(n+5),.5,i*.16,'triangle',.12))}
function aussteigen(){R.rad=null;document.body.classList.remove('imRad');for(const k in cache)if(/^mr_/.test(k)){cache[k].width=0;delete cache[k]}R.froh=1.200}
const schicht=(k,b,h,fn)=>pic('mr_'+k,b,h,min(1.600,K),()=>{c.translate(0,h/2);fn(b,h)});
const haeuserL=(b,n,h0,h1,f,s)=>{for(let i=0;i<n;i++){const x=(i/n-.5)*b+hash(i+s)*8,w=b/n*(.82+hash(i+s*3)*.3),h=mix(h0,h1,hash(i*3+s)),k=f[Math.floor(hash(i*5+s)*f.length)];rr(x-1.200,-h-1.200,w+2.400,h+2,0,'#0c0a24');rr(x,-h,w,h,0,k);pa(`M${x-3},${-h} L${x+w*.5},${-h-w*.55} L${x+w+3},${-h}Z`,['#7a2a2a','#8a3a2a','#5a2436'][i%3],'#0c0a24',1.300);for(let a=0;a<3;a++)for(let r=0;r<Math.floor(h/13);r++)if(hash(i*31+a*7+r*3+s)<.62)rr(x+w*(.16+a*.27),-h+6+r*13,w*.15,6.500,.5,hash(i+a+r*2)<.8?'#ffd98a':'#fff6d8')}};
const SCHICHT={
 berg:[1700,330,b=>{const K_=(k,p)=>{c.beginPath();c.moveTo(-b/2,0);p.forEach(([u,v])=>c.lineTo(u*b,-v));c.lineTo(b/2,0);c.closePath();c.fillStyle=k;c.fill()};K_('#6a3a86',[[-.5,70],[-.44,120],[-.4,96],[-.33,170],[-.29,150],[-.22,262],[-.19,236],[-.155,292],[-.12,240],[-.09,258],[-.03,150],[.04,96],[.12,130],[.2,92],[.27,150],[.33,118],[.42,176],[.5,110]]);for(const [u,v,w] of [[-.155,292,22],[-.22,262,16],[-.09,258,14]])pa(`M${u*b-w*1.500},${-v+w*1.800} L${u*b},${-v} L${u*b+w*1.500},${-v+w*1.800} l${-w*.7},-7 l${-w*.7},8 l${-w*.8},-7Z`,'#ffd8e8');K_('#46246a',[[-.5,40],[-.36,64],[-.24,48],[-.1,80],[.04,50],[.2,74],[.35,46],[.5,66]]);for(let i=0;i<26;i++)el((hash(i)-.5)*b,-8-hash(i+9)*40,1.300,1.300,'#ffe9a0')}],
 stadt:[1700,190,b=>{haeuserL(b,62,34,74,['#5a4a7a','#6a4a6a','#4a4a7a','#705070'],3);for(let i=0;i<7;i++){const x=(-.3+i*.075)*b;rr(x-8,-104-(i%3)*10,16,104,0,'#3a2c5a');pa(`M${x-11},${-104-(i%3)*10} L${x},${-134-(i%3)*10} L${x+11},${-104-(i%3)*10}Z`,'#8a3a3a','#0c0a24',1.300);rr(x-2,-92-(i%3)*10,4,7,1,'#ffd98a')}for(const s of [-1,1]){const x=b*.24+s*17;rr(x-9,-96,18,96,0,'#4a3a6a');pa(`M${x-11},-96 L${x},-172 L${x+11},-96Z`,'#3a5a6a','#0c0a24',1.300)}}],
 bruecke:[1700,150,b=>{const x0=-b*.34,x1=b*.12;for(let i=0;i<24;i++)rr(mix(x0,x1,i/23)-2,-18,4,20,0,'#2a1a28');rr(x0,-34,x1-x0,17,0,'#6a4028');for(let i=0;i<56;i++){const x=mix(x0,x1,(i+.5)/56);el(x,-21,2.600,2.600,['#ff5a7a','#ffd24a','#fff'][i%3]);if(i%4===0)glow(x,-28,14,'#ffb85a',.7)}pa(`M${x0-6},-33 L${x0+14},-52 L${x1-14},-52 L${x1+6},-33Z`,'#9a4a34','#0c0a24',1.600);const x=-b*.13;rr(x-25,-72,50,76,2,'#0c0a24');rr(x-23,-70,46,74,1,lin(x-23,0,x+23,0,'#a8988a','#d8c8b0','#7a6a6a'));for(const [p,q] of [[-10,-50],[8,-50],[0,-30]])rr(x+p-2.500,q,5,9,1,'#ffd98a');pa(`M${x-31},-70 L${x},-136 L${x+31},-70Z`,'#a84a34','#0c0a24',2)}],
 kkl:[1700,190,b=>{haeuserL(b*.5,13,46,92,['#6a5a8a','#7a5a7a','#5a5a8a'],19);const x=b*.27;rr(x-116,-58,232,58,0,'#2c1c4a');for(let i=0;i<13;i++)rr(x-108+i*17,-48,12,34,1,i%4===2?'#c4162c':'#ffd98a');pa(`M${x-168},-64 L${x+178},-82 L${x+168},-68 L${x-150},-54Z`,'#aab4d8','#0c0a24',2);const y=-b*.33;rr(y-90,-66,180,66,0,'#3a4a7a');for(let i=0;i<11;i++)rr(y-84+i*16,-58,12,50,1,'#8ad0ff');pa(`M${y-98},-66 Q${y},-112 ${y+98},-66Z`,'#5a7ab0','#0c0a24',2);txt('LUZERN',y,-74,12,'#fff')}],
 buden:[1700,170,b=>{for(let i=0;i<15;i++){const x=(i/15-.5)*b+20,w=92,h=52+hash(i)*16,k=BUNT[i%6];rr(x-1.500,-h-1.500,w+3,h+3,0,'#0c0a24');rr(x,-h,w,h,0,'#5a2418');rr(x+7,-h+15,w-14,h*.48,2,lin(0,-h,0,-h*.3,'#fff2b0','#ffb85a'));glow(x+w/2,-h*.6,70,'#ffcf7a',.5);for(let j=0;j<8;j++){const X=x-7+j*(w+14)/8,q=(w+14)/8;pa(`M${X},${-h+13} L${X+q},${-h+13} L${x+w/2+(j-3)*8},${-h-24} L${x+w/2+(j-4)*8},${-h-24}Z`,j%2?'#fff':k,'#0c0a24',1);el(X+q/2,-h+13,q/2,5,j%2?'#fff':k)}}}]
};
function fahrt(dt){const Q=R.rad;Q.f+=dt;const u=clamp(Q.f/DAUER,0,1),w=u*TAU,h=(1-cos(w))/2,sx=sin(w),I=R.ich,m=min(W,HH*1.100),s=clamp(m/420,.75,1.700);if(I.red>0)I.red-=dt;
 c.setTransform(K,0,0,K,0,0);const hor=HH*mix(.46,.5,h);c.fillStyle=lin(0,0,0,hor,'#080822','#1e1450',[.6,'#7a2a78'],[.85,'#e8644a'],'#ffb05a');c.fillRect(0,0,W,hor+2);for(let i=0;i<90;i++){const f=RM?1:.6+.4*sin(t*2+i);el(((hash(i)*1.200-.1)*W-sx*8+W)%W,hash(i+40)*hor*.7,.6+hash(i+9)*1.100,.6+hash(i+9)*1.100,'rgba(255,255,255,'+(.8*f)+')')}
 {const x=W*.78-sx*10,y=HH*.13;glow(x,y,90,'#fff2d0',.35);el(x,y,21*s,21*s,'#fff2d0');el(x+8*s,y-5*s,18*s,18*s,'#1a1248')}
 const hoehe_=26+h*430,ebene=(k,d,q=1)=>{const [b,hh,fn]=SCHICHT[k],z=s*q*max(1,W/900),B=b*z,y=hor+hoehe_*s/d,x=W/2-sx*190*s/d;put(schicht(k,b,hh,fn),x,y-hh*z/2,z);return y};
 ebene('berg',60,.86);const yS=ebene('stadt',9,.62);
 // See
 c.fillStyle=lin(0,yS-1,0,HH,'#f0805a','#6a3a7a',[.25,'#1f3a72'],'#0a1a3e');c.fillRect(0,yS-1,W,HH-yS+1);for(let i=0;i<70;i++){const q=hash(i+30)**1.800,y=yS+3+q*(HH-yS),x=((hash(i)*1.300-.15)*W-sx*40*(.2+q)+(RM?0:sin(t*.8+i)*4));ln(i%3?'#ffd98a50':'#ff9ad050',1+q*2,x,y,x+12+q*46,y)}
 for(let i=0;i<2;i++){const y=yS+(HH-yS)*(.12+i*.1),x=((t*(i?5:-4)+i*W*.6)%(W+200)+W+200)%(W+200)-100;at(x,y,.5*s*(1+i*.5),()=>{pa('M-26,-4 L26,-4 L20,6 L-20,6Z','#fff','#0c0a24',1.500);rr(-14,-14,26,10,2,'#c4162c');for(let j=0;j<4;j++)rr(-11+j*6,-11,4,4,.5,'#ffe9a0');glow(0,-6,40,'#ffd98a',.4)})}
 ebene('bruecke',4.600,.72);
 {const y=hor+hoehe_*s/2.700-3;c.fillStyle=lin(0,y,0,HH,'#6a4a6a','#4a3450',[.4,'#38263f'],'#1c1222');c.fillRect(0,y,W,HH-y);for(let i=0;i<44;i++){const q=hash(i+3)**1.500,Y=y+6+q*(HH-y),X=((hash(i+90)*1.400-.2)*W-sx*(60+q*150)*s);if(i%4===0)glow(X,Y,(20+q*60)*s,'#ffcf7a',.22);el(X,Y,(1.500+q*3)*s,(2.500+q*5)*s,['#1c1222','#e0243a','#ffd24a','#1f9ad0','#fff'][i%5]);el(X,Y-(3.500+q*7)*s,(1.200+q*2.200)*s,(1.200+q*2.200)*s,'#e8b890')}}
 ebene('kkl',2.700,.9);ebene('buden',1.350,1.150);
 // Feuerwerk oben
 if(h>.72&&!RM&&Q.rak.length<5&&Math.random()<dt*1.500)Q.rak.push({x:W*(.12+Math.random()*.76),y:HH*(.1+Math.random()*.24),f:-.7,k:BUNT[Math.floor(Math.random()*6)]});for(let i=Q.rak.length-1;i>=0;i--){const r=Q.rak[i],a=r.f;r.f+=dt;if(a<0){ln(r.k,2,r.x,mix(hor,r.y,1+a/.7),r.x,mix(hor,r.y,1+a/.7)+12);if(r.f>=0){noise(.5,.12,.1,500,120,.7);noise(.7,.3,.05,4000,7000,1,'highpass')}continue}if(r.f>1.500){Q.rak.splice(i,1);continue}const q=1-(1-min(1,r.f/.9))**3,al=1-r.f/1.500;c.globalAlpha=al;glow(r.x,r.y,100*s*q+10,r.k,.6);for(let j=0;j<26;j++){const a=j*TAU/26,R_=(j%2?72:46)*s*q;el(r.x+cos(a)*R_,r.y+sin(a)*R_+r.f*r.f*14,2.200,2.200,j%3?r.k:'#fff')}c.globalAlpha=1}
 // Das Rad um die eigene Gondel: Nabe je nach Stellung unten, oben oder seitlich
 const gx=W/2,gy=min(HH*.6,HH-204*s),rr_=max(W,HH)*.92,nx=gx-sx*rr_,ny=gy+(1-2*h)*-rr_;c.save();for(const [q,b,k] of [[rr_,13*s,INK],[rr_,8*s,'#d8344a'],[rr_*.9,8*s,INK],[rr_*.9,4.500*s,'#d8344a']]){c.beginPath();c.arc(nx,ny,q,0,TAU);c.strokeStyle=k;c.lineWidth=b;c.stroke()}const w0=Math.atan2(gy-ny,gx-nx),n=18;for(let i=-3;i<=3;i++){const a=w0+i*TAU/n,x=nx+cos(a)*rr_,y=ny+sin(a)*rr_;ln(INK,8*s,nx,ny,x,y);ln('#ff9aa8',4*s,nx,ny,x,y);for(let j=0;j<6;j++){const b=a+(j+.5)*TAU/n/6,X=nx+cos(b)*rr_,Y=ny+sin(b)*rr_;if(X<-20||X>W+20||Y<-20||Y>HH+20)continue;const an=(i*6+j+Math.floor(t*4)+90)%3===0;if(an)glow(X,Y,22*s,'#ffd24a',.8);el(X,Y,3.500*s,3.500*s,an?'#fffbe0':'#d8901a')}if(i)at(x,y,2*s,()=>gondel(BUNT[(i+9)%6]))}c.restore();
 // Eigene Gondel mit allen, die gerade mitfahren
 const LV=(window.LIVE?.im('rad')||[]).slice(0,3),leute_=[...LV.map(q=>({d:q.d,b:q.becher,n:q.name,q})),{d:ichD(),b:!S.ich&&S.figur==='becher',ich:1,q:I}],B=max(74,leute_.length*42+14),sw=RM?0:sin(t*1.100)*.02+cos(w)*0;at(gx,gy,s*1.350,()=>{c.rotate(sw);ln(INK,7,0,-6,0,18);ln('#ffd24a',3.500,0,-6,0,18);el(0,-4,8,8,INK);el(0,-4,5.500,5.500,'#ffd24a');pa(`M${-B/2-8},26 Q0,-4 ${B/2+8},26 L${B/2+2},32 L${-B/2-2},32Z`,'#e0243a',INK,3);for(let i=0;i<7;i++){const x=(i/6-.5)*(B+4);birne(x,30,2.400,'#ffd24a',(i+Math.floor(t*3))%2)}for(const d of [-1,1]){ln(INK,6,d*(B/2-1),30,d*(B/2-1),108);ln('#ffe27a',3,d*(B/2-1),30,d*(B/2-1),108)}
  rr(-B/2+4,84,B-8,20,3,'#5a1420');leute_.forEach((l,i)=>at((i-(leute_.length-1)/2)*42,126,1,()=>{const d=l.d.slice();d[IX.fahrt]=0;put(l.b?becherP():kerlPic(d,-1,h>.8||l.ich&&I.red>0?'froh':'da'),0,-44)}));
  pa(`M${-B/2-7},96 L${B/2+7},96 Q${B/2+4},136 0,140 Q${-B/2-4},136 ${-B/2-7},96Z`,lin(0,96,0,140,'#ff4a5a','#a01428'),INK,3);ln('#ffffff70',3,-B/2+2,103,B/2-2,103);herz(0,119,1.200,'#ffd24a');
  leute_.forEach((l,i)=>{const x=(i-(leute_.length-1)/2)*42;if(l.n)schild(l.n,x,92,'#1f7a40',7.500);if(l.q.red>0&&l.q.satz){if(!l.ich)l.q.red-=dt;at(x,44,.8,()=>blase(l.q.satz,0,0))}})});
 if(u>=1)aussteigen()}
// ===== Rein und raus =====
function rein(von){if(mode==='dialog'||mode==='stadt')stadt();audio();const p=von&&PLATZ_AM[von]||[8.300,8.300],o=von&&ORTE.find(q=>q.id===von);R={ich:{u:p[0],v:p[1],w:o?[]:[[E1,.4]].slice(1).concat([[8.700,7.900]]),rl:-1},froh:0,hand:'',auf:null,ziel:null,rad:null,konf:[],funk:[],volk:Array.from({length:7+(stufe()>4?2:0)+(stufe()>9?2:0)},(_,i)=>{const d=npcD(i*13+5).slice(),q=ORTE[i%ORTE.length];d[IX.fahrt]=0;return{c:d,n:i*3,u:q.s[0]+(hash(i)-.5)*1.500,v:q.s[1]+(hash(i+5)-.5)*1.500,w:[],r:hash(i)*5,rl:1,h:['','watte','','herz'][i%4]}}),
  autos:[VOR.samshel,VOR.benno,npcD(8),VOR.sevderus||npcD(3),npcD(21)].map((d,i)=>{d=(d||npcD(i*9+2)).slice();d[IX.fahrt]=0;return{d,k:BUNT[(i*2+i%2)%6],u:3+(i%3)*1.800,v:3+Math.floor(i/3)*2.200,w:i*1.700,g:1.700+hash(i)*.8,st:0}})};
 const [x,y]=P3(R.ich.u,R.ich.v);Object.assign(kam,{x:x*.5,y:y-50,z:.85});mode='maes';document.body.classList.add('imMaes');document.documentElement.classList.remove('insCasino');geld();if(!von)SND.hallo();if(o)karte(o)}
const stufe=()=>S?.geb?.maes?.lv||1;
function raus(){zu();R=null;document.body.classList.remove('imMaes','imRad');for(const k in cache)if(/^m(aes|r)_/.test(k)){cache[k].width=0;delete cache[k]}stadt()}
{const q=new URLSearchParams(location.search);if(q.get('ort')==='maes'){const n=setInterval(()=>{if(!window.READY)return;if(!S||!NETZ?.clean(lsG('latte-name'))){clearInterval(n);document.documentElement.classList.remove('insCasino');return}if(document.body.classList.contains('start'))return;clearInterval(n);history.replaceState(null,'',location.pathname);rein(q.get('tisch')||'putsch_')},60)}}
const knopf=()=>'<button id="insMaes">Über die Määs laufen</button>';
document.head.insertAdjacentHTML('beforeend',`<style>#insMaes{display:block;width:100%;min-height:52px;margin:8px 0;border-radius:14px;border:1px solid #4a0a3a;color:#fff;background:linear-gradient(130deg,#ff4a8a,#7a1ab0);font:850 16px/1.3 var(--ui);box-shadow:0 3px #3a0a4a}
body.imMaes #hud,body.imMaes #zoom,body.imMaes #nav,body.imMaes #alles,body.imMaes #meld,body.imMaes header{display:none!important}
#maesX,#maesG,#maesK{display:none;position:fixed;z-index:5;font-family:var(--ui)}body.imMaes #maesX,body.imMaes #maesG{display:block}
#maesX{top:calc(env(safe-area-inset-top,0px) + 8px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px;border-radius:14px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;font:900 19px system-ui;box-shadow:0 3px 0 #14213f}
#maesG{top:calc(env(safe-area-inset-top,0px) + 10px);right:max(10px,env(safe-area-inset-right,0px));padding:9px 14px;border-radius:99px;background:#14213f;border:2px solid #fff;color:#fff;font-weight:850;font-size:15px;line-height:1.2}
#maesK{left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:min(400px,calc(100vw - 24px));box-sizing:border-box;align-items:center;gap:12px;padding:12px 12px 12px 18px;border-radius:20px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;box-shadow:0 4px 0 #14213f}body.imMaes:not(.imRad) #maesK.on{display:flex}#maesK div{flex:1;min-width:0}#maesK b{display:block;font-size:19px;font-weight:900;line-height:1.2}#maesK span{font:600 13px/1.3 var(--ui);color:#4a5a72}
#maesK .mk{min-height:50px;padding:0 20px;border:0;border-radius:14px;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 16px var(--ui);white-space:nowrap}#maesK .mk:disabled{background:#e2d8c6;box-shadow:none;color:#6a6458}#maesK .mk :is(svg,img){width:17px;height:17px;vertical-align:-3px}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="maesX" aria-label="Määs verlassen">✕</button><div id="maesG"></div><section id="maesK" aria-live="polite"><div><b></b><span></span></div><button class="mk"></button></section>');
$('maesX').onclick=()=>{audio();SND.ui();R?.rad?aussteigen():raus()};
cv.addEventListener('pointerdown',e=>{if(mode!=='maes'||!R||R.rad)return;audio();if(R.auf)zu();tipp(...ort(e))});
addEventListener('keydown',e=>{if(mode==='maes'&&R&&e.key==='Escape')R.rad?aussteigen():R.auf?zu():raus()});
// ===== Gebäude auf der Karte, Stufen 1 bis 6. Das Rad dreht sich in leben(), auf Vorschaubildern steht es still =====
const RADR=L=>L>6?64+(L-7)*3.500:44+L*5,RADP=[-1.050,-1.050];
const radStil=L=>L>6?{n:14,k:L>14?'#ffd24a':'#ff4ac8',st:'#5a6cc8'}:L>5?{n:12,k:'#ffb02a'}:{n:L<3?8:12,k:'#d8344a'};
function budeK(u,v,b,h,k,seite){const g=.42,n=5;if(seite)quader(u-g,v-b/2,u+g,v+b/2,4,h,'#6a2a1a',{r:'#ffd98a',t:'#4a2016'});else quader(u-b/2,v-g,u+b/2,v+g,4,h,'#ffd98a',{r:'#5a2016',t:'#4a2016'});for(let i=0;i<n;i++){const a=-b/2+i*b/n,e=a+b/n,D=(p,w,z)=>seite?P3(u+w,v-p,z):P3(u+p,v+w,z);fl(i%2?'#fff':k,[D(a,-g*.2,h+13),D(e,-g*.2,h+13),D(e,g+.26,h-5),D(a,g+.26,h-5)],1);if(!seite)continue}
 const S1=seite?wandR:wandL;S1(seite?u+g:u-b/2,seite?v+b/2:v+g,h,()=>{rr(0,h-16,b*32,12,0,k);rr(2,h-17,b*32-4,2.500,0,'#fff')})}
function haus(L,still){const g=2.200;quader(-g,-g,g,g,0,4,'#4a3a52',{t:'#7a6a80'});for(let i=0;i<34;i++){const [x,y]=P3((hash(i)-.5)*4.200,(hash(i+50)-.5)*4.200,4);rr(x,y,2.600,1.500,.4,BUNT[i%6])}
 if(still)at(...P3(...RADP,RADR(L)*1.160+5),1,()=>riesenrad(RADR(L),.2,radStil(L)));
 budeK(1.500,-1.500,1,30,'#1f9ad0',0);budeK(-1.500,1.450,1,30,'#ff8a2a',1);
 if(L>=2)budeK(.3,-1.550,.9,28,'#3ab86a',0);if(L>=2){// Rössliriiti
  rund(-1,.35,4,.5,4,'#c4162c',{t:'#ffe9b0'});const [x,y]=P3(-1,.35,8);for(let i=0;i<5;i++){const q=i*TAU/5+.4,X=x+cos(q)*14,Y=y+sin(q)*6;ln(INK,2.500,X,Y,X,Y-19);el(X,Y-7,4,2.800,INK);el(X,Y-7,3,2,['#fff','#ffd24a','#ff9ad0'][i%3])}for(let i=0;i<10;i++){const a=Math.PI*i/10,b=Math.PI*(i+1)/10;pa(`M${x},${y-37} L${x+cos(a)*21},${y-19+sin(a)*8} L${x+cos(b)*21},${y-19+sin(b)*8}Z`,i%2?'#fff':'#e0243a',INK,.9)}el(x,y-38,2.600,2.600,'#ffd24a')}
 // Putschihalle
 quader(.15,.15,1.950,1.950,4,9,'#1f2a5a',{r:'#141c40',t:'#e0243a'});fl('#34456e',[P3(.3,.3,9),P3(1.800,.3,9),P3(1.800,1.800,9),P3(.3,1.800,9)],1.200);for(const [u,v,k] of [[.7,.8,'#ffd24a'],[1.400,.7,'#ff5a6a'],[1.100,1.450,'#5ae0a0']]){const [x,y]=P3(u,v,10);el(x,y+1,8.500,4.600,INK);el(x,y-1.500,7,3.800,k);el(x,y-6,3,3.300,INK);el(x,y-6,2,2.400,'#f4cda8')}
 if(L>=3)for(const [u,v] of [[.2,1.900],[1.900,1.900],[1.900,.2]]){const [x,y]=P3(u,v,4);ln(INK,3.500,x,y,x,y-40);ln('#f0ead8',1.600,x,y,x,y-40)}
 if(L>=3)for(const [a,b] of [[[.2,1.900],[1.900,1.900]],[[1.900,1.900],[1.900,.2]]]){const [x0,y0]=P3(...a,42),[x1,y1]=P3(...b,42);pa(`M${x0},${y0} Q${(x0+x1)/2},${(y0+y1)/2+16} ${x1},${y1}`,null,INK,1.200);for(let i=1;i<7;i++){const u=i/7;el(mix(x0,x1,u),mix(y0,y1,u)+32*u*(1-u),2,2.200,BUNT[i%6])}}
 if(L>=4){const [x,y]=P3(1.950,-.750,4);rr(x-6,y-78,12,78,2,INK);rr(x-4,y-76,8,74,1,'#ffd24a');for(let i=0;i<8;i++)rr(x-4,y-72+i*9,8,3,0,'#c4162c');rr(x-9,y-52,18,9,2,INK);rr(x-7.500,y-50.500,15,6,1.500,'#1f9ad0');el(x,y-81,5,5,INK);el(x,y-81,3.500,3.500,'#ff5a5a')}
 if(L>=5){const [x0,y0]=P3(-.7,2.150,4),[x1,y1]=P3(.7,2.150,4);for(const [x,y] of [[x0,y0],[x1,y1]]){ln(INK,5,x,y,x,y-44);ln('#e0243a',2.500,x,y,x,y-44)}wandL(-.75,2.150,52,()=>{rr(-2,0,52,15,4,INK);rr(0,2,48,11,3,L>=6?'#8a5a08':'#c4162c');txt('MÄÄS',24,7.800,10,'#ffe27a')})}}
function turm(H,g,q,A_,B_,L){// Ab Stufe 7: ein Freifallturm aus Licht, davor dreht das Rad
 if(window.STILLBILD)at(...P3(...RADP,RADR(L)*1.160+15),1,()=>riesenrad(RADR(L),.2,radStil(L)));
 const x=g*17,y=-6,h=H-20;for(let i=0;i<9;i++){const a=i/9,w=mix(17,9,a)*(g/2.200),Y=y-h*a,h1=h/9+1;stumpf(x,Y,w,w*.93,h1,i%2?['#c86aff','#7a2ad0','#3a0f7a']:['#ff9ae0','#e0349a','#7a0f5a'],i===8?'#ffe9a0':null);ringL(x,Y-h1*.5,w,i%2?A_:B_,2.200)}
 el(x,y-h-7,9,9,INK);el(x,y-h-7,6.500,6.500,L>14?'#ffd24a':'#fff');for(const [z,k] of [[.35,'#ffd24a'],[.68,'#5ae0ff']]){el(x,y-h*z,g*13,g*6.500,INK);el(x,y-h*z-3,g*12,g*5.800,k);for(let i=0;i<7;i++)el(x-g*9+i*g*3,y-h*z-3+abs(i-3)*-.6+3,1.800,1.800,'#fff')}
 for(let i=0;i<5;i++){const X=-g*26+i*g*9,Y=g*4+i*g*3.200;pa(`M${X-g*5},${Y} L${X+g*5},${Y+g*2.500} L${X+g*5},${Y-10} L${X-g*5},${Y-12-g*2.500}Z`,'#2a1a5a',INK,1.300);pa(`M${X-g*6},${Y-13-g*2.500} L${X+g*6},${Y-10} L${X},${Y-28-g*1.500}Z`,BUNT[i%6],INK,1.300)}}
function leben(L,Z){const [u,v]=RADP,r=RADR(L);Z(u,v,()=>at(0,-r*1.160-5-(L>6?10:0),1,()=>{const w=RM?.2:t*.18;riesenrad(r,w,radStil(L));if(nacht()>.2)for(let i=0;i<12;i++)if((i+Math.floor(t*3))%3===0)glow(cos(w+i*TAU/12)*r,sin(w+i*TAU/12)*r,18,BUNT[i%6],.8*nacht())}));
 if(L<7&&nacht()>.2)for(const [a,b,k] of [[1.500,-1,'#ffd98a'],[-1,1.500,'#ffd98a'],[1.050,1.050,'#7ae0ff'],[-1,.4,'#ffb0d8']])Z(a,b,()=>glow(0,-16,44,k,.5*nacht()))}
return{rein,raus,bild,haus,turm,leben,knopf,nach,tipp,ORTE,PLATZ_AM,weg,einsteigen,riesenrad,get R(){return R}}})();
