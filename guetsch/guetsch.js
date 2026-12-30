// Château Gütsch: Schlosshotel auf dem Hügel über der Reuss, mit Standseilbahn. Wer im Casino oder im Fauna zu viel hatte, schläft hier aus.
window.GUETSCH=(()=>{
'use strict';
const W1='#fbf5ea',W2='#cfc4b8',DA=L=>L>14?['#ffe27a','#e8a01e','#8a5208']:L>5?['#6a7a9a','#3f4c6c','#232c44']:['#76808e','#4a5462','#2a323e'],SCH=()=>winter();
// Runder Turm mit spitzem Dach
function spitz(u,v,z,r,h,hd,D,o={}){rund(u,v,z,r,h,o.k||W1);const [x,y]=P3(u,v,z),R=r*TW*1.250;for(let i=0;i<Math.floor(h/19);i++)for(const [a,b] of [[-.42,.3],[.36,.36]]){const X=x+a*R,Y=y-12-i*19+b*R*.5;rr(X-2.900,Y-9.500,5.800,11,2.900,INK);rr(X-1.900,Y-8.500,3.800,9,1.900,hash(i*7+u*9+a)<.6?'#ffd98a':'#8fbed2')}
 const y1=y-h,q=R*1.160;el(x,y1+1.500,q+1.400,q*.5+1.400,INK);pa(`M${x-q},${y1} Q${x-q*.38},${y1-hd*.5} ${x},${y1-hd} Q${x+q*.38},${y1-hd*.5} ${x+q},${y1} A${q},${q*.5} 0 0 1 ${x-q},${y1}Z`,lin(x-q,0,x+q,0,D[0],D[1],D[2]),INK,1.900);if(SCH())pa(`M${x-q*.55},${y1-hd*.28} Q${x-q*.22},${y1-hd*.62} ${x},${y1-hd} Q${x+q*.1},${y1-hd*.72} ${x+q*.2},${y1-hd*.46} Q${x-q*.1},${y1-hd*.36} ${x-q*.55},${y1-hd*.28}Z`,'#f4f9ff');ln(INK,3.200,x,y1-hd+2,x,y1-hd-11);ln(GOLDV,1.500,x,y1-hd+2,x,y1-hd-11);el(x,y1-hd-1,2.800,2.800,GOLDV);if(o.fahne){pa(`M${x+1},${y1-hd-11} l15,3.500 l-4,3.500 l4,3.500 l-15,1Z`,'#e0142c',INK,1.200)}}
const wandF=(b,h,n,r0=8)=>{for(let r=0;r<Math.floor((h-20)/21);r++)for(let i=0;i<n;i++){const x=(i+.5)*b/n,y=r0+r*21;rr(x-4.600,y,9.200,14,[4.600,4.600,0,0],INK);rr(x-3.400,y+1.200,6.800,11.800,[3.400,3.400,0,0],hash(i*5+r*11+n)<.62?'#ffd98a':'#8fbed2');ln(W1,1,x,y+2,x,y+13);rr(x-6,y+13.500,12,2,.5,'#e0d4c0')}rr(0,h-3,b,3,0,'#c8b8a0')};
function schloss(L,z0){const D=DA(L),h=52+L*4,a=[-1,-.72,.92,.62],B=(a[2]-a[0])*32,C=(a[3]-a[1])*32,z=z0+h;
 spitz(-.95,-.75,z0,.3,h+34+L*3,46,D,{fahne:1});if(L>=3)spitz(.95,-.78,z0,.24,h+16,36,D);
 quader(...a,z0,z,W1,{r:W2,t:'#8a8078'});wandL(a[0],a[3],z,()=>wandF(B,h,5));wandR(a[2],a[3],z,()=>wandF(C,h,3));
 // Steiles Schieferdach mit Gauben
 const e=.1,t=z+27+L,A=P3(a[0]-e,a[3]+e,z),B_=P3(a[2]+e,a[3]+e,z),C_=P3(a[2]+e,a[1]-e,z),E=P3(a[0]+.34,(a[1]+a[3])/2,t),F=P3(a[2]-.34,(a[1]+a[3])/2,t),I=P3(a[0]-e,a[1]-e,z);fl(D[2],[I,C_,F,E],1.500);fl(lin(0,E[1],0,B_[1],D[0],D[1]),[A,B_,F,E],1.900);fl(D[2],[B_,C_,F],1.900);if(SCH())fl('#f4f9ff',[E,F,[F[0]-3,F[1]+8],[(E[0]+F[0])/2+6,(E[1]+F[1])/2+13],[E[0]+4,E[1]+7]],0);
 for(let i=0;i<3;i++){const [x,y]=P3(mix(a[0]+.34,a[2]-.42,i/2),a[3]-.1,z+7);at(x,y,1,()=>{rr(-5,-9,10,11,.5,INK);rr(-3.700,-7.700,7.400,9,.5,'#ffd98a');pa('M-7,-9 L0,-18 L7,-9Z',D[1],INK,1.300)})}ln('#ffe6a0',1.800,...E,...F);
 // Portal mit Vordach
 wandL(a[0],a[3],z0+24,()=>{const m=B/2;rr(m-9,4,18,20,[9,9,0,0],INK);rr(m-7.300,5.700,14.600,18.300,[7.300,7.300,0,0],'#7a2a18');ln('#ffd24a',1.200,m,7,m,23);rr(m-14,-2,28,6,1.500,INK);rr(m-13,-1,26,4,1,'#c4162c')});
 spitz(a[0]+.02,a[3]-.02,z0,.23,h+12,34,D);spitz(a[2]-.02,a[3]-.02,z0,.23,h+12,34,D);if(L>=5)spitz(a[2]-.02,a[1]+.05,z0,.19,h+4,28,D)}
function haus(L){const g=1.900,w=SCH(),z0=30;quader(-g,-g,g,g,0,4,w?'#c8d4de':'#7a9a58',{t:w?'#e8f0f6':'#9cc070'});
 // Hügel mit Felsen und Tannen
 const T=(x,y,s)=>at(x,y,s,()=>{rr(-1.500,-4,3,5,0,'#6a4326');for(let i=0;i<3;i++)fl(['#1e564f','#25725b','#2c8966'][i],[[-11+i*2.500,-3-i*8],[0,-19-i*8],[11-i*2.500,-3-i*8]],1,'#16473f');if(w)fl('#edf7fc',[[-5,-24],[0,-35],[5,-24],[0,-26]],0)});
 stumpf(0,2,103,80,z0-2,w?['#b8c8d4','#eef4f8','#a8bac8']:['#6a9a4a','#9cc870','#4a7a38'],w?'#f2f7fb':'#a8d078');for(let i=0;i<16;i++){const q=.15+i*Math.PI/16*.9,x=cos(q)*(86+hash(i)*12),y=8+sin(q)*42-hash(i+5)*16;pa(`M${x-6},${y+3} l3,-7 l6,-1 l4,8Z`,i%2?'#8a8f98':'#a2a8b2',INK,1.100)}
 for(const [x,y,s] of [[-82,-4,.9],[-70,-14,1.050],[78,-8,1],[66,-20,.9],[-60,20,.8]])T(x,y,s);
 schloss(L,z0);
 if(L>=2)for(const [u,v] of L>=4?[[-.75,1.120],[.05,1.250],[.8,1.120]]:[[-.55,1.150]]){const [x,y]=P3(u,v,z0);el(x,y,10,4.500,'#00000022');ln(INK,2.600,x,y,x,y-15);for(let i=0;i<6;i++){const a=Math.PI*i/6,b=Math.PI*(i+1)/6;pa(`M${x},${y-20} L${x-cos(a)*11},${y-13+sin(a)*3.500} L${x-cos(b)*11},${y-13+sin(b)*3.500}Z`,i%2?'#fff':'#1f5ab8',INK,.8)}}
 // Trassee der Standseilbahn
 for(const d of [-3,3]){ln(INK,3,26+d,38,78+d,12-0);ln('#c8d2e4',1.400,26+d,38,78+d,12)}for(let i=0;i<7;i++){const u=i/6;ln('#6a4326',1.800,mix(26,78,u)-4,mix(38,12,u)-1,mix(26,78,u)+4,mix(38,12,u)+1)}
 at(-40,41,1,()=>{ln(INK,3,-24,2,-24,-12);ln(INK,3,24,2,24,-12);c.transform(1,.5,0,1,0,0);rr(-31,-23,62,14,3,INK);rr(-29.500,-21.500,59,11,2,'#1a2a4a');txt('CHÂTEAU GÜTSCH',0,-15.800,passt('CHÂTEAU GÜTSCH',53,8.500),GOLDV)})}
function turm(H,g,q,A,B,L){// Ab Stufe 7: das Schloss wächst in den Himmel
 const D=L>14?['#ffe27a','#e8a01e','#8a5208']:['#8ac8ff','#3a7ae0','#1a3a9a'],n=3+Math.round(q*3);const T=(u,v,r,h,hd,f)=>spitz(u*g,v*g,20,r*g,h,hd,D,{fahne:f});T(-.55,-.55,.17,H*.62,H*.2);T(.55,-.55,.17,H*.54,H*.18);T(0,-.12,.27,H*.74,H*.25,1);{const [x,y]=P3(0,-.12*g,20);for(let i=1;i<n;i++)ringL(x,y-H*.74*i/n,g*.27*40+2,i%2?A:B,2.400)}T(-.5,.42,.16,H*.4,H*.16);T(.5,.42,.16,H*.34,H*.15);if(q>.4){T(-.05,.6,.13,H*.26,H*.13)}
 const [x,y]=P3(0,.8*g,6);rr(x-16,y-22,32,22,[16,16,0,0],INK);rr(x-13.500,y-19.500,27,19.500,[13.500,13.500,0,0],'#ffe9a0')}
// Die Kabine pendelt, nachts leuchten die Fenster
function leben(L,Z){if(L>6)return;Z(0,0,()=>{const u=RM?.3:.5-.5*cos(t*.35),x=mix(30,76,u),y=mix(36,13,u);at(x,y,1,()=>{rr(-9,-17,18,15,3,INK);rr(-7.500,-15.500,15,12,2,'#c4162c');for(const d of [-5,0,5])rr(d-1.900,-13.500,3.800,5.500,.8,'#ffe9a0')});if(nacht()>.25)glow(0,-70,86,'#ffd98a',.3*nacht())})}
// ===== Ausschlafen =====
const preis=()=>max(40,Math.round(KR.std(S,LH)*.02)),dran=()=>{const z=RAUSCH.lies();return z.pg>.4||z.high>0||z.kater>0};
const knopf=()=>dran()?'<button id="insBett">'+'Ausschlafen · '+fmt(preis())+' '+bl+'</button>':'';
function schlafen(){const p=preis();if(S.blu<p)return nichtGenug();S.blu-=p;try{const a=JSON.parse(sessionStorage.abend||'null');if(a)sessionStorage.abend=JSON.stringify({...a,pg:0,kb:0,kk:0,zig:0,t:Date.now()})}catch{}save();hud();[0,4,7,12,16].forEach((n,i)=>tone(HZ_(n+7),.5,i*.12,'sine',.12));dialog('<h2>Ausgeschlafen</h2><div class="vor"><img alt="" src="'+bildVon('guetsch',S.geb.guetsch.lv)+'"></div>',[['WEITER',stadt,'big']])}
document.head.insertAdjacentHTML('beforeend','<style>#insBett{display:block;width:100%;min-height:52px;margin:8px 0;border-radius:14px;border:1px solid #14213f;color:#fff;background:linear-gradient(130deg,#4a6ac8,#1a2a5a);font:850 16px/1.3 var(--ui);box-shadow:0 3px #0c1630}#insBett :is(svg,img){width:17px;height:17px;vertical-align:-3px}</style>');
return{haus,turm,leben,knopf,schlafen,preis,dran}})();
