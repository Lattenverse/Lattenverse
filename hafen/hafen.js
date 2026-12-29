// Hafen von Luzern: Landungsbrücken, Bootsplätze, Bojenfeld, Schiffstation. Dazu die eigene Jacht zum Selberfahren.
// Schiffe sind kleine Körper aus Grundrissen (l längs, q quer, z hoch) und lassen sich darum in jede Richtung drehen.
// Stand in S.jacht {h gekaufte Boote, t gewähltes Boot, tag, heute verdient}. Fahren ist gratis, Boote kosten Blüten.
window.HAFEN=(()=>{
'use strict';
const $=k=>document.getElementById(k),FL=.55;
// ===== Körper =====
const lage=(x,y,w,s=1)=>{const a=cos(w),b=sin(w),f=(l,q,z=0)=>[x+(l*a-q*b)*s,y+(l*b+q*a)*FL*s-z*s];f.a=a;f.b=b;f.s=s;return f};
function prisma(P,u,z0,z1,seite,top,{u0=u,b=1.300}={}){const n=u.length;for(let i=0;i<n;i++){const j=(i+1)%n,[l,q]=u[i],[m,r]=u[j];let nl=r-q,nq=l-m;if(nl*(l+m)+nq*(q+r)<0){nl=-nl;nq=-nq}const ny=nl*P.b+nq*P.a,nx=nl*P.a-nq*P.b,g=Math.hypot(nl,nq)||1;if(ny<=.001)continue;fl(nx/g<-.25?HELL(seite,.12):nx/g>.35?DUNK(seite,.2):seite,[P(l,q,z1),P(m,r,z1),P(...u0[j],z0),P(...u0[i],z0)],b)}fl(top,u.map(p=>P(...p,z1)),b)}
const rumpf=(L,B)=>[[L*.5,0],[L*.36,B*.27],[L*.12,B*.46],[-L*.3,B*.5],[-L*.5,B*.42],[-L*.5,-B*.42],[-L*.3,-B*.5],[L*.12,-B*.46],[L*.36,-B*.27]],kiste=(a,b,q)=>[[b,q*.55],[b-(b-a)*.2,q],[a,q],[a,-q],[b-(b-a)*.2,-q],[b,-q*.55]],mal=(u,k,m=k)=>u.map(([l,q])=>[l*k,q*m]);
const band=(P,u,z,w,k)=>{const n=u.length;for(let i=0;i<n;i++){const j=(i+1)%n,[l,q]=u[i],[m,r]=u[j];let nl=r-q,nq=l-m;if(nl*(l+m)+nq*(q+r)<0){nl=-nl;nq=-nq}if(nl*P.b+nq*P.a<=.02)continue;ln(k,w*P.s,...P(l,q,z),...P(m,r,z))}};
const flagge=(P,l,q,z,T)=>{const [x,y]=P(l,q,z),s=P.s;ln(INK,2.400*s,x,y,x,y-13*s);ln('#e8eefa',1.200*s,x,y,x,y-13*s);const w=sin(T*5)*1.500*s;pa(`M${x},${y-13*s} q${-5*s},${-2*s+w} ${-10*s},${w} l0,${7*s} q${-5*s},${2*s-w} ${10*s},${-w}Z`,'#e0142c',INK,1);rr(x-6.200*s,y-11.500*s+w*.5,1.500*s,5*s,0,'#fff');rr(x-8*s,y-9.800*s+w*.5,5*s,1.500*s,0,'#fff')};
// ===== Boote =====
const TYP=[{n:'Motorboot',L:34,B:15,v:105,d:3.4,ab:1,p:()=>0,sitz:[-5,0,8]},{n:'Jacht',L:52,B:19,v:128,d:2.9,ab:3,p:()=>max(400,Math.round(std()*3)),sitz:[-2,0,26]},{n:'Superjacht',L:74,B:24,v:146,d:2.4,ab:6,p:()=>max(2500,Math.round(std()*12)),sitz:[2,0,38]},{n:'Goldjacht',L:84,B:26,v:172,d:2.5,ab:10,p:()=>max(12000,Math.round(std()*40)),sitz:[2,0,40]}];
const std=()=>KR.std(S,LH);
function schiff(P,typ,T=0,wer=null){const {L,B}=TYP[typ],u=rumpf(L,B),gold=typ===3,W1=gold?'#ffd24a':'#f8faff',st=gold?'#8a1230':['#e0243a','#1f5ab8','#14213f'][typ];
 fl('#0a305a55',mal(u,1.080,1.200).map(p=>P(...p,-1)),0);
 prisma(P,u,0,typ?8:6,W1,gold?'#ffe9a8':'#e2c08a',{u0:mal(u,.86,.7)});band(P,mal(u,.96,.9),typ?4.500:3,typ?2.600:2.200,st);
 if(typ===0){prisma(P,kiste(-3,9,5),6,9,'#dfe6f4','#c8d2e4');fl('#8adcffb0',[P(9,-3.500,9),P(9,3.500,9),P(6,4.600,14),P(6,-4.600,14)],1.200);prisma(P,[[-13,5],[-9,5],[-9,-5],[-13,-5]],6,9,'#e0243a','#ff5a66');prisma(P,[[-19,2.600],[-16,2.600],[-16,-2.600],[-19,-2.600]],2,11,'#2a3048','#4a5270');if(wer)wer(P(-3,0,7),.4);return}
 const heck=()=>{prisma(P,[[-L*.44,B*.24],[-L*.34,B*.24],[-L*.34,-B*.24],[-L*.44,-B*.24]],8,11,gold?'#e0143c':'#ff9a3a',gold?'#ff5a6a':'#ffc07a',{b:1})};
 heck();const k1=kiste(-L*.26,L*.24,B*.36);prisma(P,k1,8,17,W1,gold?'#fff0b8':'#f0f4fc');band(P,k1,12.800,4.400,'#14243f');band(P,k1,12.800,1.300,T&&Math.floor(T*2)%2&&typ>1?'#ff8ae0':'#7ad4ff');
 if(typ===1){const k2=kiste(-L*.2,L*.08,B*.28);prisma(P,k2,17,20,'#dfe6f4','#c8a06a');fl('#8adcffb0',[P(L*.08,-B*.15,20),P(L*.08,B*.15,20),P(L*.04,B*.2,25),P(L*.04,-B*.2,25)],1.100);if(wer)wer(P(-L*.02,0,19),.4);flagge(P,-L*.49,0,8,T);return}
 const k2=kiste(-L*.2,L*.15,B*.3);prisma(P,k2,17,26,W1,gold?'#fff0b8':'#f0f4fc');band(P,k2,21.800,4.400,'#14243f');band(P,k2,21.800,1.300,'#7ad4ff');const k3=kiste(-L*.14,L*.06,B*.24);prisma(P,k3,26,29,gold?'#e8b43a':'#dfe6f4','#c8a06a');
 // Bug mit Whirlpool
 {const [x,y]=P(L*.33,0,8.500);el(x,y,5*P.s,3*P.s,INK);el(x,y,3.900*P.s,2.200*P.s,'#5ae0ff');for(let i=0;i<3;i++)el(x+sin(T*3+i*2)*2*P.s,y+cos(T*4+i)*P.s,.8*P.s,.6*P.s,'#fff')}
 {const [x,y]=P(-L*.11,0,29);ln(INK,3.400*P.s,x,y,x,y-10*P.s);ln('#e8eefa',1.800*P.s,x,y,x,y-10*P.s);const r=abs(cos(T*3))*6*P.s+1;rr(x-r,y-12*P.s,r*2,2.600*P.s,1,INK);rr(x-r+.6,y-11.500*P.s,r*2-1.200,1.500*P.s,.6,gold?'#e0143c':'#fff')}
 if(wer)wer(P(L*.0,0,29),.42);flagge(P,-L*.49,0,8,T)}
function segler(P,k,T,auf=1){const u=rumpf(34,12);fl('#0a305a55',mal(u,1.100,1.250).map(p=>P(...p,-1)),0);prisma(P,u,0,6,'#fbfcff','#d8a968',{u0:mal(u,.82,.6)});band(P,u,3.200,1.800,k);prisma(P,kiste(-7,7,3.200),6,9,'#fff','#e8eefa',{b:1});const [x,y]=P(3,0,8),s=P.s;ln(INK,3*s,x,y,x,y-52*s);ln('#c89a5a',1.500*s,x,y,x,y-52*s);const [a,b]=P(-15,0,13);if(auf){fl('#fffdf0',[[x-1*s,y-50*s],[x-1*s,y-7*s],[a,b]],1.300);ln(k,2.400*s,mix(x,a,.3),mix(y-50*s,b,.3)+6*s,x-1*s,y-28*s);const [d,e]=P(16,0,7);fl(k,[[x+1*s,y-46*s],[x+1*s,y-9*s],[d,e]],1.300)}else{ln(INK,5.500*s,x,y-7*s,a,b);ln(k,3.400*s,x,y-7*s,a,b)}}
function plane(P,k){const u=rumpf(30,13);fl('#0a305a55',mal(u,1.080,1.250).map(p=>P(...p,-1)),0);prisma(P,u,0,6,'#f4f6fc','#dfe6f4',{u0:mal(u,.84,.7)});prisma(P,mal(u,.9,.82),6,9,k,HELL(k,.18),{u0:u})}
// ===== Anlage im Wasser =====
const RO=Math.atan2(-.5/FL,1),LO=Math.atan2(-.5/FL,-1),KF_=['#1f5ab8','#e0243a','#1a8a6a','#e8a02a','#7a4af0','#14213f'];
// Stege: von, nach (Pixel auf der Karte)
const STEGE=[[[470,936],[596,873]],[[1180,985],[964,877]],[[1350,948],[1134,840]]],ZUGANG=[[790,952],[906,1012]],ZUGANG2=[[1532,956],[1590,1030]],GR=1.450,BAUTEN=[[738,926,109,54],[1475,392,150,84],[1502,930,98,50]],NORD=[[[375,443],[409,513],[481,536]],[[796,452],[830,522],[902,545]]];
const steg=(a,b,w=20)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);pfad(versatz([a,b],7),'#0a405a80',w+6);pfad(versatz([a,b],3),'#4a3022',w+3);pfad([a,b],'#c8925a',w);pfad([a,b],'#e4b57c',w-2,[5,1.800]);const n=Math.round(l/34),q=[-d[1]/l*w*.62,d[0]/l*w*.62*.7];for(let i=0;i<=n;i++)for(const s of [-1,1]){const x=mix(a[0],b[0],i/n)+q[0]*s,y=mix(a[1],b[1],i/n)+q[1]*s;rr(x-3,y-10,6,14,1.200,INK);rr(x-1.800,y-9,3.600,12,.8,'#7a4a28');el(x,y-9.500,2.600,1.400,'#fff')}};
const PLAETZE_=[];for(const [n,[a,b]] of STEGE.slice(1).entries())for(let i=0;i<6;i++)for(const s of [-1,1]){const u=.12+i*.155,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);if(s>0&&n===0&&i<1||s<0&&n===1&&i<1)continue;PLAETZE_.push({x:x+(s<0?31:-31),y:y+(s<0?-17:17),s,k:(n*5+i*3+(s>0?1:0))%7,f:KF_[(i*2+n+(s>0?3:0))%6]})}
const EIGEN_={x:880,y:842},BOJEN=[[560,560],[640,590],[720,556],[1010,560],[1090,600],[1180,540],[1260,590],[1000,640]];
function anlage(){const T=t;put(pic('hafenbau',1240,360,min(2.2,max(1.35,K)),()=>{c.translate(-1040,-880);
  for(const [a,b] of STEGE)steg(a,b);steg(...ZUGANG,24);steg(...ZUGANG2,22);
  // Finger zwischen den Bootsplätzen
  for(const [a,b] of STEGE.slice(1))for(let i=0;i<6;i++){const u=.19+i*.155,x=mix(a[0],b[0],u),y=mix(a[1],b[1],u);if(u<1)pfad([[x+22,y-12],[x-22,y+12]],'#4a3022',7),pfad([[x+22,y-13],[x-22,y+11]],'#e4b57c',4.500)}
  // Landungsbrücke mit Wartehalle und Tor
  {const [x,y]=[566,888];for(const [a,b] of [[-26,10],[26,-16],[-6,20],[46,-6]]){rr(x+a-2,y+b-30,4,32,1,INK);rr(x+a-1,y+b-29,2,30,.6,'#fff')}fl('#0e4a7a',[[x-32,y-20],[x+26,y-50],[x+54,y-37],[x-5,y-7]],1.800);fl('#1f6ab8',[[x-32,y-23],[x+26,y-53],[x+54,y-40],[x-5,y-10]],1.800);for(let i=1;i<6;i++)ln('#ffffff50',1.500,mix(x-32,x+26,i/6),mix(y-23,y-53,i/6),mix(x-5,x+54,i/6),mix(y-10,y-40,i/6));rr(x+16,y-28,16,16,2,INK);rr(x+17.500,y-26.500,13,13,1.500,'#fff');txt('1',x+24,y-19.500,11,'#0e4a7a')}
  for(const [i,[a,b]] of STEGE.slice(1).entries()){rr(a[0]-9,a[1]-44,18,18,2,INK);rr(a[0]-7.500,a[1]-42.500,15,15,1.500,'#0e4a7a');txt(String(i+2),a[0],a[1]-34.500,11,'#fff');ln(INK,4,a[0],a[1]-26,a[0],a[1]-4);ln('#c8d2e4',1.800,a[0],a[1]-26,a[0],a[1]-4)}
 }),1040,880);
 // Hafenlichter: rot an der einen, grün an der anderen Seite der Einfahrt
 for(const [i,[x,y]] of [[918,786],[1040,768]].entries()){const k=i?'#3af08a':'#ff3a4a',an=RM||(T+i*.7)%2<1.200;el(x,y+3,13,5,'#0a305a55');pa(`M${x-8},${y} L${x-3},${y-30} L${x+3},${y-30} L${x+8},${y}Z`,i?'#1a8a4a':'#d0182c',INK,1.800);rr(x-5.500,y-14,11,4,0,'#fff');el(x,y-33,4.500,4.500,INK);el(x,y-33,3.200,3.200,an?k:'#3a4256');if(an)glow(x,y-33,26,k,.7)}
 for(const [i,[x,y]] of BOJEN.entries()){const b=y+sin(T*1.100+i*2)*1.600;el(x-26,b+4,4,3,INK);el(x-26,b+3,3,2.400,'#ffb02a');at(x,b,1,()=>{c.rotate(sin(T*.7+i)*.03);segler(lage(0,0,(i%2?RO:LO)+sin(T*.13+i)*.35,1.120),KF_[i%6],T,0)})}
 const voll_=S?S.geb.segel.lv:1,l=PLAETZE_.filter((_,i)=>i%7<2+voll_).map(p=>[p.y,()=>{const b=p.y+sin(T*1.300+p.x)*1.100,P=lage(p.x,b,p.s<0?RO:RO+Math.PI,1.180);p.k===3||p.k===6?segler(P,p.f,T,0):p.k===5?schiff(P,0,T):plane(P,p.f)}]);
 // Das eigene Boot liegt vor der Einfahrt, solange niemand fährt
 if(S&&!J){const e=S.jacht?.t||0;l.push([EIGEN_.y,()=>schiff(lage(EIGEN_.x,EIGEN_.y+sin(T*1.200)*1.200,RO+Math.PI+.25,GR),e,T)])}
 l.sort((a,b)=>a[0]-b[0]);for(const [,f] of l)f()}
// ===== Schiffstation (Stufen 1 bis 6) =====
function haus(L){const g=1.7,h=40+L*3,a=[-1.45,-1.25,.75,.35],B=2.200*32,T=1.600*32;
 for(const [u,v] of [[-1.6,1.6],[-.5,1.65],[.6,1.65],[1.6,1.6],[1.65,.5],[1.65,-.6],[1.6,-1.6]]){const [x,y]=P3(u,v,0);el(x,y+5,8,3,'#ffffff66');rr(x-4,y-6,8,13,1.500,INK);rr(x-2.600,y-6,5.200,11.500,1,'#6a4424')}
 el(0,16,112,50,'#0a3a5a40');quader(-g,-g,g,g,3,9,'#8f877a',{t:'#d8cfbc'});for(let i=1;i<9;i++){const v=mix(-g,g,i/9);ln('#a79d8980',1,...P3(-g,v,9),...P3(g,v,9));ln('#a79d8980',1,...P3(v,-g,9),...P3(v,g,9))}
 quader(...a,9,h,'#fff4dc',{r:'#d8c39a'});
 // Bogenfenster, Schalter und blau-weisse Markise
 const bogen=(x,y,w,H,k)=>{rr(x-1.300,y-1.300,w+2.600,H+2.600,[w/2+1,w/2+1,1,1],INK);rr(x,y,w,H,[w/2,w/2,0,0],k);ln('#fff4dc',1.300,x+w/2,y,x+w/2,y+H);ln('#fff4dc',1.300,x,y+H*.5,x+w,y+H*.5)};
 wandL(a[0],a[3],h,()=>{rr(0,0,B,4,0,'#e8d2a2');rr(1.500,5,B-3,10,1.500,INK);rr(2.800,6.300,B-5.600,7.400,1,'#0e4a7a');txt('SCHIFFSTATION',B/2,10.300,passt('SCHIFFSTATION',B-12,8),'#fff');const y=h-29;for(const x of [5,54])bogen(x,y+2,11,18,'#9fe0ff');rr(22,y,27,20,1,INK);rr(23.500,y+1.500,24,17,.6,'#ffe9a0');at(29,y+18,.18,()=>kerl(npcD(23),null));rr(38,y+4,8,10,.6,'#fff');for(let i=0;i<4;i++)rr(39,y+5.500+i*2,6,.9,0,'#0e4a7a');for(let i=0;i<7;i++)pa(`M${20+i*4.500},${y-3} l4.500,0 l0,5 q-2.250,3 -4.500,0Z`,i%2?'#fff':'#2f7ac8',INK,.9)});
 wandR(a[2],a[3],h,()=>{rr(0,0,T,4,0,'#c8ae7c');const y=h-29;for(const x of [5,20,35])bogen(x,y+1,10,19,L>=3?'#ffe9a0':'#9fd0ea')});
 // Walmdach aus Kupfer
 {const o=.16,z=h+17+L,k=L>=6?'#e8b43a':'#4a9a8a',A=P3(a[0]-o,a[3]+o,h),B_=P3(a[2]+o,a[3]+o,h),C=P3(a[2]+o,a[1]-o,h),D=P3(a[0]-o,a[1]-o,h),E=P3(a[0]+.6,(a[1]+a[3])/2,z),F=P3(a[2]-.6,(a[1]+a[3])/2,z);fl(DUNK(k,.3),[D,C,F,E],1.800);fl(HELL(k,.12),[A,B_,F,E],1.800);fl(DUNK(k,.14),[B_,C,F],1.800);for(let i=1;i<8;i++)ln(DUNK(k,.12)+'90',1.200,...[mix(A[0],B_[0],i/8),mix(A[1],B_[1],i/8)],mix(E[0],F[0],i/8),mix(E[1],F[1],i/8))
 // Uhrturm
 if(L>=2){const u0=-.62,v0=-.62,u1=-.08,v1=-.08,y0=h+8,y1=h+34+L*2;quader(u0,v0,u1,v1,y0,y1,'#fff4dc',{r:'#d8c39a'});const uhr=(b)=>{el(b/2,9,6.800,6.800,INK);el(b/2,9,5.600,5.600,'#fff');const d=new Date(),q=d.getMinutes()/60*TAU,s=(d.getHours()%12+d.getMinutes()/60)/12*TAU;ln(INK,1.500,b/2,9,b/2+sin(s)*2.900,9-cos(s)*2.900);ln(INK,1,b/2,9,b/2+sin(q)*4.400,9-cos(q)*4.400)};wandL(u0,v1,y1,()=>uhr(17.300));wandR(u1,v1,y1,()=>uhr(17.300));const p=[P3(u0-.08,v1+.08,y1),P3(u1+.08,v1+.08,y1),P3(u1+.08,v0-.08,y1)],s=P3((u0+u1)/2,(v0+v1)/2,y1+22);fl(HELL(k,.12),[p[0],p[1],s],1.700);fl(DUNK(k,.16),[p[1],p[2],s],1.700);el(...s,2.600,2.600,GOLDV)}}
 // Flaggenmast
 {const [x,y]=P3(1.35,-.95,9);ln(INK,4.600,x,y,x,y-66);ln('#f4f6fc',2.300,x,y,x,y-66);el(x,y-67,2.700,2.700,GOLDV);rr(x+1.500,y-64,21,21,1,INK);rr(x+2.700,y-62.800,18.600,18.600,.6,'#e0142c');rr(x+10,y-59.500,4,12,0,'#fff');rr(x+6,y-55.500,12,4,0,'#fff')}
 // Poller, Taue, Kisten, Bänke
 for(const [u,v] of [[-1.55,1.5],[0,1.5],[1.5,1.5],[1.5,0]]){const [x,y]=P3(u,v,9);rr(x-3.500,y-8,7,9,2,INK);rr(x-2.200,y-7,4.400,7,1.200,'#4a5270');el(x,y-7.500,4,2.200,INK);el(x,y-8,2.800,1.400,'#8a94ac')}
 {const [x,y]=P3(-.9,.95,9);rr(x-13,y-9,26,3,1,INK);rr(x-12,y-8.300,24,1.800,.6,'#e28541');for(const d of [-9,9])ln(INK,2,x+d,y-7,x+d,y)}
 {const [x,y]=P3(1.02,.98,9);for(const [d,e] of [[0,0],[13,2]]){ik('#b0702e',x+d-6,y+e-11,12,11,1.500,1.500);ln('#7a4418',1,x+d-5,y+e-10,x+d+5,y+e-1);ln('#7a4418',1,x+d+5,y+e-10,x+d-5,y+e-1)}}
 // Bootskran
 if(L>=4){const [x,y]=P3(-1.4,1.2,9);ln(INK,7,x,y,x,y-60);ln('#ffb01c',4,x,y,x,y-60);ln(INK,6,x+9,y-56,x-36,y-68);ln('#ffb01c',3.200,x+9,y-56,x-36,y-68);ln(INK,1.400,x-32,y-67,x-32,y-34);ln(INK,1.300,x-32,y-34,x-44,y-20);ln(INK,1.300,x-32,y-34,x-20,y-22);schiff(lage(x-32,y-15,RO,.62),0,0)}
 // Schiffe am Haus
 const bo=(x,y,typ,w,s)=>schiff(lage(x,y,w,s),typ,0);{const [x,y]=P3(-.7,2.25,0);plane(lage(x,y,LO+Math.PI,1),'#e0243a')}if(L>=2){const [x,y]=P3(.55,2.3,0);segler(lage(x,y,LO+Math.PI,.92),'#1f5ab8',0,1)}if(L>=3){const [x,y]=P3(2.35,.6,0);bo(x,y,1,RO,.82)}if(L>=5){const [x,y]=P3(2.35,-.95,0);bo(x,y,0,RO,1)}
}
// ===== Segelhafen: Klubhaus mit Segeldach auf eigener Plattform =====
function klub(L){const g=1.5,h=26+L*2,a=[-1.150,-1.050,.55,.25];
 for(const [u,v] of [[-1.4,1.4],[0,1.45],[1.4,1.4],[1.45,0],[1.4,-1.4]]){const [x,y]=P3(u,v,0);rr(x-4,y-6,8,13,1.500,INK);rr(x-2.600,y-6,5.200,11.500,1,'#6a4424')}
 el(0,14,98,44,'#0a3a5a40');quader(-g,-g,g,g,3,9,'#a8713c',{t:'#e0b47c'});for(let i=1;i<13;i++){const v=mix(-g,g,i/13);ln('#8a5a2c55',1.100,...P3(-g,v,9),...P3(g,v,9))}
 quader(...a,9,h,'#f8fbff',{r:'#c8d4e4'});wandL(a[0],a[3],h,()=>{const B=(a[2]-a[0])*32;rr(1.500,3,B-3,10,1.500,INK);rr(2.800,4.300,B-5.600,7.400,1,'#1f5ab8');txt('SEGELKLUB',B/2,8.300,passt('SEGELKLUB',B-12,8),'#fff');for(let i=0;i<3;i++){rr(4+i*17,h-9-15,13,14,1,INK);rr(5.400+i*17,h-9-13.600,10.200,11.500,.6,i===1?'#ffe9a0':'#8adcff')}});wandR(a[2],a[3],h,()=>{for(let i=0;i<2;i++){rr(5+i*18,h-25,13,14,1,INK);rr(6.400+i*18,h-23.600,10.200,11.200,.6,'#8adcff')}});
 // Dach aus drei Segeln
 const k=L>=6?['#ffd24a','#fff2c0','#e8a01e']:['#fff','#dfeaf6','#fff'];for(let i=0;i<3;i++){const u=a[0]+.25+i*.56,A=P3(u-.38,a[3]+.22,h),B=P3(u+.42,a[3]+.22,h),C=P3(u+.02,a[1]-.05,h+26+(i===1?12:4)+L*2),D=P3(u+.42,a[1]+.1,h+2);pa(`M${A} Q${(A[0]+C[0])/2-3},${(A[1]+C[1])/2-14} ${C} Q${(B[0]+C[0])/2+7},${(B[1]+C[1])/2-3} ${B}Z`,k[i%3],INK,1.800);pa(`M${B} Q${(B[0]+C[0])/2+7},${(B[1]+C[1])/2-3} ${C} L${D}Z`,DUNK(k[i%3],.18),INK,1.500)}
 // Signalmast mit Flaggen
 {const [x,y]=P3(1.150,-1.0,9),H=66+L*3;ln(INK,4.600,x,y,x,y-H);ln('#fff',2.300,x,y,x,y-H);ln(INK,3.600,x-17,y-H*.7,x+17,y-H*.7);ln('#fff',1.700,x-17,y-H*.7,x+17,y-H*.7);const F=['#e0243a','#ffd24a','#1f5ab8','#3ab86a','#fff'];for(let i=0;i<3+min(L,5);i++){const u=i/(3+min(L,5)),X=x-1-u*16,Y=y-H+4+u*H*.27;fl(F[i%5],[[X,Y],[X-7,Y+2.500],[X-1,Y+7]],1)}for(let i=0;i<4;i++){const u=i/4,X=x+1+u*16,Y=y-H+4+u*H*.27;fl(F[(i+2)%5],[[X,Y],[X+7,Y+2.500],[X+1,Y+7]],1)}el(x,y-H-1,2.500,2.500,GOLDV)}
 // Boote auf dem Trockenen, Bojen, Terrasse
 {const [x,y]=P3(-.2,.95,9);ln(INK,3,x-14,y-1,x-9,y-8);ln(INK,3,x+12,y-8,x+7,y-13);plane(lage(x,y-6,RO,.78),'#e8a02a')}if(L>=2){const [x,y]=P3(1.02,.2,9);schirm_(x,y,'#1f5ab8')}if(L>=3){const [x,y]=P3(1.05,.75,9);schirm_(x,y,'#e0243a')}
 {const [x,y]=P3(-1.2,.8,9);for(const [d,e,q] of [[0,0,'#ff8a2a'],[9,4,'#ffd24a'],[2,8,'#e0243a']]){el(x+d,y+e,5.500,4.600,INK);el(x+d,y+e-.5,4.200,3.400,q)}}
 if(L>=2){const [x,y]=P3(-.7,2.05,0);segler(lage(x,y,LO+Math.PI,1),'#e0243a',0,1)}if(L>=4){const [x,y]=P3(2.05,.5,0);segler(lage(x,y,RO,1),'#1f5ab8',0,1)}if(L>=5){const [x,y]=P3(.7,2.15,0);segler(lage(x,y,LO+Math.PI,1),'#ffb02a',0,1)}}
const schirm_=(x,y,k)=>{ln(INK,3.200,x,y,x,y-20);ln('#fff',1.500,x,y,x,y-20);c.beginPath();c.ellipse(x,y-18,13,8,0,Math.PI,TAU);c.closePath();c.fillStyle=k;c.fill();c.strokeStyle=INK;c.lineWidth=1.500;c.stroke();el(x-8,y,3,1.800,INK);el(x+8,y,3,1.800,INK)};
// Ab Stufe 7: ein Turm aus gesetzten Segeln
function segelturm(H,g,q,A,B,L){const n=3+Math.round(q*2),h=H-34;ln(INK,9,0,-10,0,-h-22);ln('#e8eefa',5,0,-10,0,-h-22);for(let i=0;i<n;i++){const y0=-14-i*h/n*.86,H_=h/n*1.250,w=g*(27-i*3),k=i%2?A:'#ffffff';pa(`M-3,${y0-H_} Q${-w*1.250},${y0-H_*.35} ${-w},${y0} Q${-w*.4},${y0-7} -3,${y0-3}Z`,lin(-w,0,0,0,DUNK(k==='#ffffff'?'#c8dcf0':k,.12),k),INK,2);pa(`M3,${y0-H_*.93} Q${w*.95},${y0-H_*.4} ${w*.86},${y0+4} Q${w*.35},${y0-4} 3,${y0-2}Z`,lin(0,0,w,0,k,DUNK(k==='#ffffff'?'#a8c4e0':k,.22)),INK,2);for(let j=1;j<4;j++){ln('#1a3a6a50',1.200,-3,y0-H_*(1-j*.24),-w*(.55+j*.13),y0-H_*(.72-j*.21))}for(let j=0;j<4;j++){const X=-w*.62+j*w*.17,Y=y0-9-j*3;rr(X,Y-7,w*.1,7,1,'#ffe9a0')}}pa(`M0,${-h-22} l22,6 l-22,7Z`,L>=15?'#ffd24a':'#ff5a6a',INK,1.600)}
// Ab Stufe 7: ein Hochhaus wie ein Raddampfer, Deck über Deck
function turm(H,g,q,A,B,L){const n=4+Math.round(q*4),d=(H-66)/n,w0=g*.6;for(let i=0;i<n;i++){const w=w0*mix(1,.62,i/n),z=20+i*d;quader(-w,-w*.8,w,w*.8,z,z+d*.72,'#f8faff',{r:'#c4d0e4',t:'#e8eef8'});for(const s of [0,1])(s?wandR:wandL)(s?w:-w,w*.8,z+d*.72,()=>{const b=(s?w*1.600:w*2)*32,m=Math.max(3,Math.floor(b/9));for(let j=0;j<m;j++){const x=2+j*(b-4)/m;rr(x,d*.18,(b-4)/m-2,d*.32,1,INK);rr(x+.7,d*.18+.7,(b-4)/m-3.400,d*.32-1.400,.6,hash(i*7+j+s*3)>.3?'#ffe9a0':'#8adcff')}rr(0,d*.6,b,d*.09,0,i%2?'#e0243a':'#1f5ab8')});quader(-w-.08,-w*.8-.08,w+.08,w*.8+.08,z+d*.72,z+d*.84,'#e8b43a',{r:'#a8741a',t:'#ffe08a'});if(i%2===0)ln(A,1.800,...P3(-w-.08,w*.8+.08,z+d*.84),...P3(w+.08,w*.8+.08,z+d*.84),...P3(w+.08,-w*.8-.08,z+d*.84))}
 const Y=-20-n*d;for(const s of [-1,1]){const x=s*g*7;zyl(x,Y+4+s*3,6+q*2,24+q*8,['#ffe27a','#e8a02a','#7a4a08'],INK);rr(x-7-q*2,Y-22-q*8+s*3,14+q*4,7,1,INK)}
 // Schaufelrad an der Seite
 {const [x,y]=P3(w0,-w0*.1,20+d*1.100),r=17+q*6;el(x+6,y,r*.6+2,r+2,INK);el(x+6,y,r*.6,r,'#c4102a');for(let i=0;i<8;i++){const a=i*TAU/8;ln('#ffe08a',2.400,x+6,y,x+6+cos(a)*r*.54,y+sin(a)*r*.92)}el(x+6,y,r*.2,r*.32,GOLDV)}}
// ===== Fahren =====
let J=null;const HALT=[[626,838,'Landungsbrücke 1'],[500,562,'Nationalquai'],[922,572,'Lido-Steg'],[1090,810,'Bootsplätze'],[330,560,'Schwanenplatz']];
const nahS=(x,y,[a,b],[d,e])=>{const l=(d-a)**2+(e-b)**2,u=clamp(((x-a)*(d-a)+(y-b)*(e-b))/l,0,1);return[Math.hypot(x-mix(a,d,u),(y-mix(b,e,u))*1.500),mix(a,d,u),mix(b,e,u)]};
const damp=()=>{const a=t*.042;return[712-376*cos(a),664+100*sin(a)-46*cos(a)]};
// Wo gibt es kein Durchkommen? Gibt die Richtung weg vom Hindernis
function sperre(x,y,r){const oben=hoehe(rathausquai,x)+20+r*.6,unten=hoehe(bahnhofquai,x)-12-r*.35;if(y<oben)return[0,1,oben-y];if(y>unten)return[0,-1,y-unten];if(x>1640)return[-1,0,x-1640];for(let i=0;i<3;i++){const A_=kapellweg[i],B_=kapellweg[i+1],[d,a,b]=nahS(x,y,A_,B_);if(d<34+r){const g=Math.hypot(x-a,y-b)||1;return[Math.max(.5,(x-a)/g),(y-b)/g,34+r-d]}if(y>=A_[1]&&y<B_[1]&&x<mix(A_[0],B_[0],(y-A_[1])/(B_[1]-A_[1])))return[1,.3,10]}if(y>818&&x<-150)return[1,0,8];{const [d,a,b]=nahS(x,y,[139,684],[140,684]);if(d<70+r)return[(x-a)/d||1,(y-b)/d,70+r-d]}
 for(const l of [...STEGE,ZUGANG,ZUGANG2,...NORD.flatMap(n=>[[n[0],n[1]],[n[1],n[2]]])]){const [d,a,b]=nahS(x,y,l[0],l[1]);if(d<13+r*.8)return[(x-a)/(d||1),(y-b)/(d||1),13+r*.8-d]}
 for(const [a,b,p,q] of BAUTEN){const u=(x-a)/p,v=(y-b)/q,m=abs(u)+abs(v),k=1.050+r/100;if(m<k)return[Math.sign(u)*.7||1,Math.sign(v)*.7||-1,(k-m)*50]}
 const [a,b]=damp(),d=Math.hypot((x-a)*.7,(y-b)*1.600);if(d<56+r*.4)return[(x-a)/(abs(x-a)+1),(y-b)/(abs(y-b)+1),6,1];return null}
const frei=()=>{for(let i=0;i<80;i++){const x=150+Math.random()*1420,y=mix(hoehe(rathausquai,x)+50,hoehe(bahnhofquai,x)-60,Math.random());if(!sperre(x,y,24)&&!(x<330&&y>620))return[x,y]}return[800,680]};
const kistenNeu=()=>{const [x,y]=frei(),r=Math.random();return{x,y,k:r<.62?'blu':r<.92?'lat':'gem',t:Math.random()*9}};
const lohn=n=>{const h=S.jacht,d=new Date().toDateString();if(h.tag!==d){h.tag=d;h.heute=0}if(h.heute>std()*2+60)n=max(1,Math.round(n*.2));h.heute+=n;S.blu+=n;J.sum+=n;return n};
function gastNeu(){const l=HALT.map((_,i)=>i).filter(i=>Math.hypot(HALT[i][0]-J.x,HALT[i][1]-J.y)>150),a=l[Math.floor(Math.random()*l.length)],z=HALT.map((_,i)=>i).filter(i=>i!==a);J.gast={von:a,nach:z[Math.floor(Math.random()*z.length)],d:npcD(Math.floor(Math.random()*400)),an:0,t:0}}
function los(typ){if(mode==='dialog')stadt();audio();S.jacht={h:[0],...S.jacht,t:typ};save();J={x:EIGEN_.x-20,y:EIGEN_.y-40,w:LO,v:0,typ,t:0,sum:0,kisten:Array.from({length:7},kistenNeu),spur:[],stick:null,tasten:{},wort:null,hupe:0,krach:0};gastNeu();mode='jacht';document.body.classList.add('aufSee');ziel=null;sw.x=sw.y=0;SND.hallo();horn(1)}
const horn=(k=1)=>{for(const f of [156,196,233])tone(f*(J?.typ>1?.75:1.100),.7*k,0,'sawtooth',.07,0,sg,900)};
function anlegen(){const n=J.sum,e=J;J=null;mode='stadt';document.body.classList.remove('aufSee');save();hud();anflug({x:738,y:870,z:1.05});void e;stadt();if(n)melde('Hafenrundfahrt: +'+fmt(n)+' Blüten')}
function physik(dt){const j=J,Y={...TYP[j.typ],v:TYP[j.typ].v*(1+.02*((S.geb.segel?.lv||1)-1))};j.t+=dt;j.hupe=max(0,j.hupe-dt);j.krach=max(0,j.krach-dt);
 // Steuer: Finger ziehen oder Pfeiltasten
 let gas=0,zielW=j.w;const st=j.stick,k=j.tasten;if(st){const dx=st.x-st.x0,dy=st.y-st.y0,l=Math.hypot(dx,dy);if(l>9){zielW=Math.atan2(dy/FL*.75,dx);gas=min(1,l/62)}}else{const dx=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0),dy=(k.ArrowDown||k.s?1:0)-(k.ArrowUp||k.w?1:0);if(dx||dy){zielW=Math.atan2(dy/FL*.55,dx);gas=1}}
 let d=((zielW-j.w+Math.PI*3)%TAU)-Math.PI;const wende=Y.d*(.35+.65*min(1,abs(j.v)/60));j.dreh=clamp(d*3,-1,1);if(gas)j.w+=clamp(d*4,-wende,wende)*dt;const soll=Y.v*gas*(1-min(.55,abs(d)*.25));j.v+=(soll-j.v)*min(1,dt*(soll>j.v?1.300:.75));
 const vx=cos(j.w)*j.v,vy=sin(j.w)*j.v*FL;j.x+=vx*dt;j.y+=vy*dt;const r=Y.B*.8*GR*.8,s=sperre(j.x,j.y,r)||sperre(j.x+cos(j.w)*Y.L*GR*.42,j.y+sin(j.w)*Y.L*GR*.42*FL,4);
 if(s){j.x+=s[0]*min(s[2],14)*.6;j.y+=s[1]*min(s[2],14)*.6;if(j.v>34&&!j.krach){j.krach=.9;shake=.25;noise(.25,0,.5,300,90,.8);if(s[3]){horn(1.600);j.wort={s:'TUUUT!',t:0}}else j.wort={s:'RUMMS!',t:0};for(let i=0;i<14;i++)parts.push({x:j.x,y:j.y-6,vx:(Math.random()-.5)*150,vy:-50-Math.random()*90,s:2+Math.random()*4,f:0,d:.7,k:['#fff','#bfeaff'][i%2],g:220,w:1})}j.v*=.35}
 if(j.v>8){j.sp=(j.sp||0)+dt;if(j.sp>.05){j.sp=0;j.spur.push({x:j.x-cos(j.w)*Y.L*GR*.42,y:j.y-sin(j.w)*Y.L*GR*.42*FL,w:j.w,v:j.v/Y.v,t:0})}}for(const q of j.spur)q.t+=dt;j.spur=j.spur.filter(q=>q.t<2.200);
 // Treibgut
 for(const q of j.kisten){q.t+=dt;if(Math.hypot(q.x-j.x,(q.y-j.y)*1.500)<Y.L*GR*.42+14){let n;if(q.k==='blu'){n=lohn(max(2,Math.round(std()*.012)));gewinn(n,q.x,q.y-14);SND.ernte(Math.floor(Math.random()*5))}else if(q.k==='lat'){S.lat+=2;gewinn(2,q.x,q.y-14,'fabrik');SND.geschenk()}else{S.gem+=1;gewinn(1,q.x,q.y-14,'juwel');SND.fertig()}LH.ziel(S,'see',1);save();Object.assign(q,kistenNeu(),{t:0})}}
 // Fahrgäste
 const g=j.gast;g.t+=dt;{const [a,b]=HALT[g.an?g.nach:g.von],nah=Math.hypot(a-j.x,(b-j.y)*1.500);if(nah<62&&j.v<42){if(!g.an){g.an=1;g.t=0;SND.hallo();j.wort={s:'EINSTEIGEN!',t:0}}else{const n=lohn(max(8,Math.round(std()*(.05+.03*max(0,1-g.t/45)))));gewinn(n,a,b-30);SND.fertig();j.wort={s:'DANKE!',t:0};S.stat.see=(S.stat.see||0)+1;save();gastNeu()}}}
 cam.z=min(1.5,HH>W?1.250:1.150);const u=min(1,dt*4);cam.x+=(j.x+vx*.45-cam.x)*u;cam.y+=(j.y+vy*.45-20-cam.y)*u;klemm()}
const kapitaen=(x,y)=>at(x,y,.56,()=>{c.save();c.beginPath();c.rect(-60,-120,120,100);c.clip();put(kerlPic(ichD(),J&&cos(J.w)<0?-1:1,J?.v>70?'froh':'da'),0,-44);c.restore()});
function aufWasser(){const j=J;if(!j)return;const Y=TYP[j.typ];
 // Schaum an beiden Kanten der Heckwelle
 if(!RM)for(let i=1;i<j.spur.length;i+=2){
   const q=j.spur[i],p=j.spur[i-1],u=q.t/2.2;
   if(q.v<.15)continue;
   const b=Y.B*.35+u*27*q.v;
   c.globalAlpha=(1-u)*q.v*.72;
   for(const d of [-1,1])ln('#c7fbff',1.7,q.x-sin(q.w)*b*d,q.y+cos(q.w)*b*FL*d,p.x-sin(p.w)*(b+2)*d,p.y+cos(p.w)*(b+2)*FL*d);
 }
 c.globalAlpha=1;
 for(const q of j.spur){const u=q.t/2.200,b=(4+u*22)*(.5+q.v*.7),n=[-sin(q.w),cos(q.w)*FL];c.globalAlpha=(1-u)*.55*q.v;for(const s of [-1,1])el(q.x+n[0]*b*s,q.y+n[1]*b*s,5+u*7,2.200+u*2.500,'#fff');if(u<.4){c.globalAlpha=(1-u*2.500)*.8;el(q.x,q.y,6+u*10,3+u*5,'#eaffff')}}c.globalAlpha=1;
 for(const q of j.kisten){const y=q.y+sin(t*2+q.x)*2;el(q.x,q.y+5,14,5,'#0a305a66');for(let i=0;i<2;i++){const u=(t*.6+i/2+q.x)%1;c.globalAlpha=(1-u)*.6;c.beginPath();c.ellipse(q.x,q.y+4,12+u*16,5+u*7,0,0,TAU);c.strokeStyle='#fff';c.lineWidth=1.500;c.stroke()}c.globalAlpha=1;at(q.x,y,1,()=>{if(q.k==='lat')at(0,5,.42,becherArt);else if(q.k==='gem')at(0,-4,.9,()=>ware('juwel'));else{ik('#c8894a',-11,-13,22,17,2,1.800);ln('#8a5420',1.500,-10,-5,10,-5);at(0,-6,.52,bluete)}})}
 // Haltestellen
 const g=j.gast;for(const [i,[x,y]] of HALT.entries()){const akt=i===(g.an?g.nach:g.von);if(!akt)continue;const u=(t*1.200)%1;c.globalAlpha=(1-u);c.beginPath();c.ellipse(x,y,20+u*34,(20+u*34)*FL,0,0,TAU);c.strokeStyle=g.an?'#5af08a':'#ffd24a';c.lineWidth=4;c.stroke();c.globalAlpha=1;if(!g.an){el(x,y+3,19,8,'#0a305a66');el(x,y,18,8,INK);el(x,y-1.500,16,6.500,'#ff8a2a');el(x,y-2.500,9,3.200,'#0a4a6a');at(x,y,KS,()=>{put(kerlPic(g.d,x>j.x?-1:1,'froh'),0,-44+sin(t*5)*1.500)})}const Y1=y-(g.an?34:62)+sin(t*4)*4;pa(`M${x-11},${Y1-12} L${x+11},${Y1-12} L${x},${Y1+3}Z`,g.an?'#5af08a':'#ffd24a',INK,2.500)}
 const P=lage(j.x,j.y+sin(t*2.300)*1.200*(1-min(1,j.v/60)),j.w,GR);if(j.v>40){const [x,y]=P(Y.L*.42,0,0);for(const s of [-1,1]){c.globalAlpha=.8*min(1,j.v/110);el(x-sin(j.w)*7*s,y+cos(j.w)*FL*7*s+2,8,3.600,'#fff')}c.globalAlpha=1}
 // Gebrochene Reflexe am Rumpf und Gischt am Bug
 const nachtlicht=nacht();
 for(let i=0;i<7;i++){
   const [x,y]=P((hash(i+31)-.5)*Y.L,.3*Y.B,0),u=(t*1.7+i*.35)%1;
   rr(x-4+sin(i+t*2)*2,y+5+u*8,5+hash(i)*8,1.6,.7,nachtlicht>.4?'#ffda8590':'#bcfff57d');
   if(j.v>26&&!RM)for(const d of [-1,1]){
     const [a,b]=P(Y.L*(.46-u*.27),d*Y.B*(.21+u*.57),sin(u*Math.PI)*5);
     el(a,b,1.5*(1-u)+.6,1.5*(1-u)+.6,'#efffff')
   }
 }
 schiff(P,j.typ,t,([x,y])=>{if(g.an)at(x-cos(j.w)*14,y-sin(j.w)*8+1,.5,()=>{c.save();c.beginPath();c.rect(-60,-120,120,100);c.clip();put(kerlPic(g.d,cos(j.w)<0?-1:1,'froh'),0,-44);c.restore()});kapitaen(x+cos(j.w)*4,y+6)});if(nachtlicht>.3){
   for(const d of [-1,1]){
     const [x,y]=P(0,d*Y.B*.47,7),k=d<0?'#ef3344':'#4ceca0';
     glow(x,y,10,k,.58);el(x,y,1.7,1.7,k);
   }
   const a=j.w;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=nacht()*.55;const [x,y]=P(Y.L*.4,0,9);c.translate(x,y);c.scale(1,FL);c.fillStyle=rad(0,0,190,'#fff6c8','#fff6c855','#fff6c800');c.beginPath();c.moveTo(0,0);c.arc(0,0,190,a-.26,a+.26);c.fill();c.restore()}}
function bild(dt){if(!J)return;physik(dt);draw();const j=J,g=j.gast;c.setTransform(K,0,0,K,0,0);
 // Pfeil am Rand zeigt zum Fahrgast oder zum Ziel
 const [a,b]=HALT[g.an?g.nach:g.von],[X,Y]=zuS(a,b),[x,y]=zuS(j.x,j.y);if(X<30||X>W-30||Y<80||Y>HH-60){const w=Math.atan2(Y-y,X-x),r=min(W,HH)*.36;c.save();c.translate(clamp(x+cos(w)*r,40,W-40),clamp(y+sin(w)*r,96,HH-96));c.rotate(w);pa('M-13,-13 L17,0 L-13,13 L-5,0Z',g.an?'#5af08a':'#ffd24a',INK,3.500);c.restore()}
 if(j.stick){const s=j.stick,dx=s.x-s.x0,dy=s.y-s.y0,l=Math.hypot(dx,dy)||1,m=min(l,46);c.globalAlpha=.55;c.beginPath();c.arc(s.x0,s.y0,50,0,TAU);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();el(s.x0+dx/l*m,s.y0+dy/l*m,22,22,'#fff');c.globalAlpha=1}
 else if(j.t<4&&!j.gefahren){const u=(t*.8)%1,x0=W/2-40,y0=HH*.78;c.globalAlpha=.8*(1-u*.5);c.beginPath();c.arc(x0,y0,44,0,TAU);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();el(x0+u*70,y0-u*24,17,17,'#fff');c.globalAlpha=1}
 if(j.wort&&(j.wort.t+=dt)<1.100){const u=j.wort.t;c.globalAlpha=min(1,(1.100-u)*4);txt(j.wort.s,W/2,HH*.26,passt(j.wort.s,W-60,46)*(u<.1?.6+u*4:1),'#ffe27a','center',8);c.globalAlpha=1}
 const kn=$('seeK');if(kn&&kn.dataset.v!=(S.blu|0)){kn.dataset.v=S.blu|0;kn.innerHTML=mitBl(fmt(S.blu)+' '+bl)}}
// ===== Auswahl =====
const bildB=i=>portrait('boot'+i,()=>{c.fillStyle=lin(0,0,0,300,'#8ad4ff','#2a8ac0');c.fillRect(0,0,300,300);for(let q=0;q<26;q++)rr(hash(q)*300,150+hash(q+40)*150,18+hash(q+3)*30,3,1.500,'#ffffff50');schiff(lage(150,205,-.42,[5.200,4,3.050,2.750][i]),i,.4)});
function wahl(){const h=S.jacht?.h||[0],L=max(S.geb.hafen.lv,S.geb.segel.lv);dialog(mitBl('<h2>Boote</h2><div class="boote">'+TYP.map((b,i)=>{const hat=h.includes(i),zu=L<b.ab;return'<button data-b="'+i+'"'+(zu&&!hat?' disabled':'')+' class="'+(hat?'mein':'')+'"><img alt="" src="'+bildB(i)+'"><b>'+b.n+'</b><small>'+(hat?'Ablegen':zu?'ab Stufe '+b.ab:fmt(b.p())+' '+bl)+'</small></button>'}).join('')+'</div>'),[['ZURÜCK',stadt]],'breit');
 for(const e of $('box').querySelectorAll('[data-b]'))e.onclick=()=>{audio();const i=+e.dataset.b,b=TYP[i];if(h.includes(i))return los(i);const p=b.p();if(S.blu<p)return nichtGenug();S.blu-=p;S.jacht={...S.jacht,h:[...h,i],t:i};save();hud();SND.fertig();wahl()}}
const knopf=()=>'<button id="insBoot">Boot fahren</button>';
document.head.insertAdjacentHTML('beforeend','<style>body.aufSee #hud,body.aufSee #zoom,body.aufSee #nav,body.aufSee #alles,body.aufSee header{display:none!important}#see{display:none;position:fixed;z-index:5;top:calc(env(safe-area-inset-top,0px) + 10px);left:max(10px,env(safe-area-inset-left,0px));right:max(10px,env(safe-area-inset-right,0px));align-items:center;justify-content:space-between;pointer-events:none}body.aufSee #see{display:flex}#see button,#see span{pointer-events:auto;min-height:46px;border-radius:15px;border:2.500px solid #14213f;box-shadow:0 3px 0 #14213f;padding:0 15px;font:850 16px var(--ui,system-ui);display:flex;align-items:center;gap:5px;background:linear-gradient(#fff,#dfeaf8);color:#14213f}#see span{background:#fffaf0}#see button:active{transform:translateY(2px);box-shadow:0 1px 0 #14213f}#see .bl{width:20px;height:20px}#seeH{margin-left:auto;margin-right:8px}.boote{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin:10px 0}.boote button{display:grid;gap:2px;justify-items:center;padding:0 0 9px;border-radius:16px;overflow:hidden;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;box-shadow:0 3px 0 #14213f;font:800 14px var(--ui,system-ui)}.boote img{width:100%;aspect-ratio:1.55;object-fit:cover}.boote b{font-size:15.500px}.boote small{display:flex;align-items:center;gap:3px;font-size:14px}.boote .mein small{background:#1a8a5a;color:#fff;border-radius:9px;padding:3px 12px}.boote .bl{width:18px;height:18px}.boote button:disabled{filter:grayscale(.9);opacity:.6}@media(max-height:480px){.boote{grid-template-columns:repeat(4,1fr)}}</style>');
document.body.insertAdjacentHTML('beforeend','<div id="see"><button id="seeA">Anlegen</button><button id="seeH">Hupe</button><span id="seeK"></span></div>');
$('seeA').onclick=()=>{if(J){audio();SND.ui();anlegen()}};$('seeH').onclick=()=>{if(J&&!J.hupe){audio();J.hupe=.8;horn(1)}};
cv.addEventListener('pointerdown',e=>{if(mode!=='jacht'||!J||J.stick)return;audio();const [x,y]=ort(e);J.gefahren=1;J.stick={id:e.pointerId,x0:x,y0:y,x,y};try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{const s=J?.stick;if(mode!=='jacht'||!s||s.id!==e.pointerId)return;[s.x,s.y]=ort(e);const d=Math.hypot(s.x-s.x0,s.y-s.y0);if(d>70){const u=(d-70)/d;s.x0+=(s.x-s.x0)*u;s.y0+=(s.y-s.y0)*u}});
for(const k of ['pointerup','pointercancel'])cv.addEventListener(k,e=>{if(J?.stick?.id===e.pointerId)J.stick=null});
addEventListener('keydown',e=>{if(mode!=='jacht'||!J)return;if(e.key==='Escape')return anlegen();if(e.key===' '){e.preventDefault();return $('seeH').onclick()}if(/^Arrow|^[wasd]$/.test(e.key)){e.preventDefault();J.tasten[e.key]=1;J.gefahren=1}});addEventListener('keyup',e=>{if(J)J.tasten[e.key]=0});
return{anlage,aufWasser,haus,turm,klub,segelturm,bild,wahl,los,knopf,anlegen,sperre,schiff,lage,HALT,get J(){return J}}})();
