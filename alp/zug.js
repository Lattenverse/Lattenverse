// Alpabzug: Grafik, Steuerung und Ton zu trieb.js
const Zug=(()=>{
'use strict';
const cv=document.getElementById('trieb'),bg=document.createElement('canvas'),nachtB=document.createElement('canvas');
const {sin,cos,min,max,PI,abs,floor,hypot}=Math,TAU=PI*2,rand=i=>(sin(i*41.35+2.28)*29474%1+1)%1;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,INK='#20303b',GOLD='#ffd45c';
let S=null,c=cv.getContext('2d'),s=1,B=400,H=760,D=2,t=0,alt=0,lauf=false,teile=[],worte=[],halt=0,wackel=0,fertig=null,stallL=1,anfang=0,pause=false,hinweis='';
// ----- Ton -----
let ac=null;const an=()=>{try{return localStorage.lattesound!=='off'}catch{return true}};
function audio(){try{ac??=new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch{}}
function ton(f,d,at=0,ty='triangle',v=.16,zu=0){if(!ac||!an())return;const q=ac.currentTime+at,o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,q);if(zu)o.frequency.exponentialRampToValueAtTime(zu,q+d);g.gain.setValueAtTime(.0001,q);g.gain.exponentialRampToValueAtTime(v,q+.01);g.gain.exponentialRampToValueAtTime(.0001,q+d);o.connect(g);g.connect(ac.destination);o.start(q);o.stop(q+d+.05)}
function rausch(d,v,f,zu,at=0){if(!ac||!an())return;const q=ac.currentTime+at,n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const x=ac.createBufferSource(),w=ac.createBiquadFilter(),g=ac.createGain();w.type='bandpass';w.frequency.setValueAtTime(f,q);w.frequency.exponentialRampToValueAtTime(zu||f,q+d);g.gain.setValueAtTime(v,q);g.gain.exponentialRampToValueAtTime(.0001,q+d);x.buffer=b;x.connect(w);w.connect(g);g.connect(ac.destination);x.start(q)}
const glocke=n=>{const f=523*2**([0,2,4,7,9,12,14,16][min(7,n)]/12);ton(f,.5,0,'triangle',.2);ton(f*2.76,.32,0,'sine',.07);ton(f*1.5,.3,.05,'triangle',.08)};
const TON={bell(){for(const a of [0,.13]){ton(330,.09,a,'sawtooth',.16,150);rausch(.08,.3,900,400,a)}},drin(n){glocke(n-1)},wolf(){ton(300,1.1,0,'sawtooth',.07,520);ton(520,.7,.9,'sawtooth',.05,260)},verjagt(){ton(420,.18,0,'square',.07,180);glocke(3)},stoss(){rausch(.2,.6,240,90);ton(120,.2,0,'square',.16,60)},stier(){ton(95,.5,0,'sawtooth',.18,70)},blitz(){rausch(1.5,.9,900,70,.12)},packt(){ton(260,.5,0,'sawtooth',.13,140)},geholt(){ton(220,.6,0,'triangle',.18,90)},muh(){ton(150,.55,0,'sawtooth',.06,105)},gut(){[0,4,7,12,16].forEach((n,i)=>ton(392*2**(n/12),.4,i*.09,'triangle',.17))},aus(){[7,3,0,-5].forEach((n,i)=>ton(262*2**(n/12),.4,i*.16,'triangle',.16))}};
// ----- Figuren -----
function hund(M,ph,o={}){const {kreis,rect,form,lin,pfad}=M,a=o.lauf?sin(ph*.32):0;kreis(0,1,17,4,'#142d3044');
 pfad(`M-13 -15Q-23 -19 -21 ${-28+sin(t*16)*2}Q-15 -30 -14 -24`,'#23232c',INK,1.6);
 for(const [x,k] of [[-10,a],[-6,-a],[7,-a],[11,a]]){lin(INK,6,x,-10,x+k*6,0);lin('#b5642e',3.4,x,-10,x+k*6,-1);kreis(x+k*6+1,0,3.2,2,'#fff',INK,1)}
 rect(-15,-19,29,13,'#25252f',6,INK,1.6);rect(4,-15,9,10,'#fff',4);rect(4,-20,4,12,'#e0243a',2,INK,1);kreis(6,-7,2.6,2.6,GOLD,INK,1);
 pfad('M6 -20Q4 -33 14 -33Q23 -33 23 -26L29 -23Q30 -17 23 -16Q12 -14 6 -20Z','#25252f',INK,1.7);pfad('M15 -32L20 -22L29 -22Q29 -17 23 -16.500L14 -18Q17 -24 15 -32Z','#fff');pfad('M9 -19Q13 -23 16 -18L20 -16.500L12 -16Z','#b5642e');
 kreis(18,-26,1.900,2.200,INK);kreis(18.500,-26.800,.7,.8,'#fff');kreis(28,-22,2.300,1.900,INK);pfad('M8 -33Q2 -34 4 -23Q9 -22 11 -30Z','#17171f',INK,1.400);
 if(o.maul){pfad('M21 -17L29 -18L25 -11Z','#d23a4a',INK,1.300)}else pfad('M22 -17Q25 -15 27 -17.500',null,INK,1.200);
 if(o.sterne)for(let i=0;i<3;i++){const q=t*5+i*TAU/3;M.blume(14+cos(q)*13,-38+sin(q)*4,3,'#ffe27a')}}
function wolf(M,ph,o){const {kreis,rect,lin,pfad,form}=M,a=sin(ph*.3);kreis(0,1,19,4,'#142d3055');pfad('M-15 -16Q-29 -17 -30 -6Q-22 -9 -14 -10Z','#6b7488',INK,1.6);for(const [x,k] of [[-11,a],[-6,-a],[8,-a],[12,a]]){lin(INK,6,x,-10,x+k*7,0);lin('#7c869c',3.4,x,-10,x+k*7,-1)}pfad('M-17 -9Q-19 -21 -6 -20L8 -23Q17 -20 15 -9Q0 -4 -17 -9Z','#8791a8',INK,1.7);
 pfad('M6 -20L8 -35L14 -29L20 -35L21 -26L33 -20Q31 -14 22 -14Q10 -12 6 -20Z','#8791a8',INK,1.7);pfad('M14 -17L33 -20Q31 -14 22 -14Z','#e8ecf4');form(null,[0,0]);kreis(19,-24,2.100,1.500,'#ffcf2a',INK,.9);kreis(19.500,-24,.8,1.200,INK);kreis(32,-20,2,1.700,INK);if(!o.flucht)for(let i=0;i<3;i++)form('#fff',[21+i*3.300,-16,23+i*3.300,-16,22+i*3.300,-13.200],INK,.5)}
function geiss(M,ph){const {kreis,rect,lin,pfad}=M,a=sin(ph*.34);kreis(0,1,15,3.500,'#142d3044');for(const [x,k] of [[-9,a],[-5,-a],[6,-a],[9,a]]){lin(INK,5,x,-9,x+k*5,0);lin('#efe6d6',2.800,x,-9,x+k*5,-1.500)}rect(-13,-19,25,12,'#fffaf0',5,INK,1.600);pfad('M-13 -17L-18 -21L-12 -20Z','#fffaf0',INK,1.300);
 pfad('M8 -31Q3 -40 -3 -39Q5 -35 6 -29Z','#b99a6a',INK,1.300);pfad('M12 -31Q9 -41 3 -42Q9 -36 9 -30Z','#c9aa78',INK,1.300);pfad('M6 -20Q4 -31 12 -31Q19 -30 23 -22Q22 -17 15 -17Z','#fffaf0',INK,1.600);kreis(13,-25,1.500,1.800,INK);pfad('M16 -17L15 -10L20 -17Z','#e2d6c0',INK,1.200);rect(3,-20,3.500,8,'#2f7ac8',1.500,INK,1);kreis(5,-10,2.200,2.200,GOLD,INK,.9)}
function stier(M,q){const {kreis,rect,lin,pfad}=M,a=sin(q.ph*.3),w=q.wut>0;kreis(0,2,30,6,'#142d3055');lin(INK,2.400,-22,-24,-31,-14);for(const [x,k] of [[-17,a],[-9,-a],[11,-a],[17,a]]){lin(INK,8,x,-12,x+k*7,1);lin('#5a2f22',5,x,-12,x+k*7,0)}pfad('M-25 -10Q-28 -31 -8 -30L10 -34Q26 -31 24 -11Q0 -4 -25 -10Z',w&&!q.los?'#8a2f22':'#6b3a28',INK,2);
 pfad('M15 -31Q10 -45 3 -44Q11 -39 11 -29Z','#f2e6cc',INK,1.500);pfad('M27 -31Q36 -44 41 -40Q34 -37 31 -28Z','#f2e6cc',INK,1.500);rect(11,-32,21,22,'#4a261b',8,INK,1.800);rect(13,-18,18,9,'#d9a08a',4,INK,1.200);kreis(17,-14,1.300,1.500,INK);kreis(26,-14,1.300,1.500,INK);pfad('M18 -10Q22 -4 26 -10',null,GOLD,2);for(const x of [16,27]){kreis(x,-24,2,2.200,w?'#ffdf3a':'#fff',INK,.8);kreis(x,-23.800,1,1.200,w?'#e0143c':INK)}lin(INK,2,13,-28.500,18,-26.500);lin(INK,2,30,-28.500,25,-26.500);
 if(w&&!q.los)for(let i=0;i<4;i++){const u=(t*2+i/4)%1;c.globalAlpha=1-u;kreis(34+u*18,-15+(i%2?-1:1)*u*7,2+u*5,2+u*4,'#fff');c.globalAlpha=1}}
// ----- Hintergrund -----
function masse(){const w=innerWidth,h=innerHeight;D=min(2,devicePixelRatio||1);s=max(.55,min(w/400,h/560));B=w/s;H=h/s;for(const q of [cv,bg]){q.width=Math.round(w*D);q.height=Math.round(h*D)}nachtB.width=Math.ceil(w/3);nachtB.height=Math.ceil(h/3)}
function zaun(M,[a,b,d,e]){const {lin,rect}=M,l=hypot(d-a,e-b),n=max(1,Math.round(l/26));for(const z of [6,13]){lin(INK,5,a,b-z,d,e-z);lin('#a86c38',2.800,a,b-z,d,e-z)}for(let i=0;i<=n;i++){const x=a+(d-a)*i/n,y=b+(e-b)*i/n;rect(x-2.600,y-18,5.200,20,'#8a5228',1,INK,1.200);rect(x-2.600,y-18,5.200,3,'#ffdeb1',1)}}
function hinter(){AlpBild.mit(bg.getContext('2d'),M=>{const {ort,kreis,rect,form,lin,verl,blume,tanne,heimat}=M,x=bg.getContext('2d'),T=S.tor;x.setTransform(D*s,0,0,D*s,0,0);
 rect(0,0,B,H,verl(T.y,H-T.y,'#c9e06a','#8cc650','#5da04a'));rect(0,0,B,T.y-10,verl(0,T.y,'#58b0ee','#aee2fb','#fff0c0'));
 for(let i=0;i<5;i++){const X=B*(i+.3)/4.6,h=44+rand(i)*34;form('#8fa9c6',[X-70,T.y-8,X-18,T.y-8-h*.72,X,T.y-8-h,X+22,T.y-8-h*.66,X+78,T.y-8]);form('#fffcf1',[X-18,T.y-8-h*.72,X,T.y-8-h,X+22,T.y-8-h*.66,X+9,T.y-8-h*.7,X,T.y-8-h*.58,X-8,T.y-8-h*.74])}
 for(let i=0;i<B/11;i++)tanne(i*11+rand(i)*6,T.y+4+rand(i+9)*5,.5+rand(i+3)*.4,true);
 for(let i=0;i<B*H/420;i++){const X=rand(i)*B,Y=T.y+14+rand(i+9)*(H-T.y),k=['#f8f78670','#567f4036','#255d4424','#ebf5a450'][i%4];kreis(X,Y,1+rand(i+22)*3,.6+rand(i+49),k);if(i%6===0)lin('#4b8a3a88',1.200,X-2,Y-4,X,Y,X+3,Y-3);if(i%26===0)blume(X,Y,1.600+rand(i+5)*1.500,i%3?'#fff9d6':'#ffe338')}
 for(const [f,w] of [['#98724140',40],['#ecdca0',34],['#e2c98c',22]]){x.beginPath();x.moveTo(T.x,T.y+6);x.bezierCurveTo(T.x+10,T.y+(H-T.y)*.2,T.x-B*.2,T.y+(H-T.y)*.32,T.x-B*.03,T.y+(H-T.y)*.52);x.bezierCurveTo(T.x+B*.13,T.y+(H-T.y)*.72,T.x-B*.06,T.y+(H-T.y)*.86,T.x,H+30);x.strokeStyle=f;x.lineWidth=w;x.lineCap='round';x.stroke()}
 for(const m of S.sumpf){kreis(m.x,m.y,m.a+4,m.b+3,'#5b7a35');kreis(m.x,m.y,m.a,m.b,'#8a6238');kreis(m.x-3,m.y-2,m.a*.86,m.b*.78,'#a2774a');for(let i=0;i<9;i++)kreis(m.x+(rand(i)-.5)*m.a*1.500,m.y+(rand(i+7)-.5)*m.b*1.200,4+rand(i)*5,1.600+rand(i)*2,'#c09566')}
 const b=S.bach;if(b){for(const [f,h] of [['#5f8f45',b.h+16],['#fff1ba',b.h+9],['#2f9fc4',b.h],['#58c8e0',b.h-9]])rect(-5,b.y-h/2,B+10,h,f);for(let i=0;i<40;i++)rect(rand(i)*B,b.y-b.h/2+4+rand(i+4)*(b.h-9),12+rand(i+8)*22,1.600,'#d8fbffa0',1);
  rect(b.x-b.b-3,b.y-b.h/2-9,b.b*2+6,b.h+18,'#7a4a24',3,INK,1.800);for(let i=0;i<8;i++)rect(b.x-b.b,b.y-b.h/2-7+i*(b.h+14)/8,b.b*2,(b.h+14)/8-1.500,i%2?'#d29a58':'#c58a4a',1);for(const d of [-1,1]){rect(b.x+d*(b.b+2)-3,b.y-b.h/2-16,6,b.h+26,'#9a6030',2,INK,1.400)}}
 for(const m of S.blumen)for(let i=0;i<13;i++){const q=i*2.400,r=4+i*1.250;blume(m.x+cos(q)*r,m.y+sin(q)*r*.6,2.600+rand(i)*1.500,['#ff7480','#fffcec','#c79bff','#ffbd1c'][i%4])}
 for(let i=0;i<H/34;i++)for(const d of [0,1])tanne(d?B-2-rand(i)*9:2+rand(i+5)*9,T.y+34+i*34,.62+rand(i+d*9)*.34);
 // Stall mit offenem Tor
 ort(T.x+11,T.y+12,1.420,()=>heimat(0,stallL));rect(T.x-19,T.y-20,37,33,'#2a1710',[14,14,0,0],INK,2.400);kreis(T.x,T.y+12,16,4,'#6a4a2a');x.fillStyle='#ffcf6a66';x.beginPath();x.moveTo(T.x-15,T.y+12);x.lineTo(T.x+15,T.y+12);x.lineTo(T.x+30,T.y+42);x.lineTo(T.x-30,T.y+42);x.fill();
 for(const w of S.waende)zaun(M,w)})}
// ----- Bild -----
const teil=(x,y,n,k,v=70)=>{for(let i=0;i<n;i++){const a=Math.random()*TAU,q=v*(.4+Math.random());teile.push({x,y,vx:cos(a)*q,vy:sin(a)*q-30,f:0,d:.5+Math.random()*.5,s:2+Math.random()*3,k:k[i%k.length]})}},wort=(w,x,y,k='#fff',z=20)=>worte.push({w,x,y,k,z,f:0});
function text(w,x,y,z,k,rand='#142f40'){c.font='1000 '+z+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.strokeStyle=rand;c.lineWidth=z*.24;c.strokeText(w,x,y);c.fillStyle=k;c.fillText(w,x,y)}
function malen(){c.setTransform(1,0,0,1,0,0);c.drawImage(bg,0,0);c.setTransform(D*s,0,0,D*s,0,0);if(wackel>0&&!still)c.translate((Math.random()-.5)*wackel*22,(Math.random()-.5)*wackel*22);
 AlpBild.mit(c,M=>{const {ort,kreis,rect,form,lin,pfad,kuh,tanne}=M,l=[],dreh=(q,z,f)=>ort(q.x,q.y,z,()=>{if(q.r<0)c.scale(-1,1);f()});
  if(S.bach)for(let i=0;i<14;i++){const x=((rand(i)*B+t*(16+rand(i+3)*18))%(B+40))-20;if(abs(x-S.bach.x)>S.bach.b+14)rect(x,S.bach.y-S.bach.h/2+5+rand(i+6)*(S.bach.h-11),10,1.700,'#ffffffc0',1)}
  for(const q of S.steine)l.push([q.y+q.r*.5,()=>{if(q.art)tanne(q.x,q.y+q.r*.6,q.r/10.500);else{kreis(q.x+3,q.y+q.r*.45,q.r*1.150,q.r*.42,'#142d3044');form('#8d9aa8',[q.x-q.r,q.y+q.r*.4,q.x-q.r*.8,q.y-q.r*.5,q.x-q.r*.1,q.y-q.r,q.x+q.r*.7,q.y-q.r*.65,q.x+q.r,q.y+q.r*.35,q.x+q.r*.2,q.y+q.r*.6],INK,1.800);form('#c3ced8',[q.x-q.r*.8,q.y-q.r*.5,q.x-q.r*.1,q.y-q.r,q.x+q.r*.7,q.y-q.r*.65,q.x,q.y-q.r*.35])}}]);
  for(const q of S.herde)l.push([q.y,()=>{const v=hypot(q.vx,q.vy),h=v>12?-abs(sin(q.ph*.24))*3:0;dreh({...q,y:q.y+h},[.84,.56,.96][q.art],()=>q.art===2?geiss(M,q.ph):kuh(q.i%3,t*(q.angst>0?3:1)+q.i));if(q.angst>1&&!still)text('!',q.x,q.y-34,13,'#ffdf4c')}]);
  const d=S.hund,dv=hypot(d.vx,d.vy);l.push([d.y+2,()=>dreh(d,1.140,()=>hund(M,d.weg,{lauf:dv>20,maul:S.bell>0||dv>150,sterne:d.betaeubt>0}))]);
  for(const q of S.woelfe){l.push([q.y,()=>{dreh(q,1.200,()=>wolf(M,q.ph,q));if(q.beute)dreh({...q.beute,r:q.r},[.84,.56,.96][q.beute.art],()=>kuh(q.beute.i%3,t*4))}])}
  for(const q of S.stiere)l.push([q.y,()=>dreh(q,1.050,()=>stier(M,q))]);
  // Ziel des Fingers
  if(S.ziel&&dv>30){c.globalAlpha=.5;c.setLineDash([4,5]);kreis(S.ziel.x,S.ziel.y,11,6,null,'#fff',2);c.setLineDash([]);c.globalAlpha=1}
  if(S.t-S.bellT<.5){const u=(S.t-S.bellT)/.5;for(const e of [0,.25]){const q=u-e;if(q>0){c.globalAlpha=1-u;kreis(d.x,d.y-8,q*195,q*120,null,'#fff',5*(1-u)+1);c.globalAlpha=1}}}
  for(const e of l.sort((a,b)=>a[0]-b[0]))e[1]();
  // Kuh in der Falle eines Wolfs am Rand anzeigen
  for(const q of S.woelfe)if(q.x<14||q.x>B-14)text('!',q.x<14?16:B-16,q.y-14,24,'#ff5a4a')});
 for(const p of teile){c.globalAlpha=1-p.f/p.d;c.fillStyle=p.k;c.beginPath();c.arc(p.x,p.y,p.s,0,TAU);c.fill()}c.globalAlpha=1;
 // Abendlicht wächst mit der Zeit
 const u=1-S.rest/S.zeit;c.fillStyle='rgba(255,120,40,'+(u*u*.26)+')';c.fillRect(0,0,B,H);
 if(S.w.nacht){const x=nachtB.getContext('2d'),f=nachtB.width/B,licht=(X,Y,r,a=1)=>{const g=x.createRadialGradient(X*f,Y*f,0,X*f,Y*f,r*f);g.addColorStop(0,'rgba(0,0,0,'+a+')');g.addColorStop(.55,'rgba(0,0,0,'+a*.8+')');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,nachtB.width,nachtB.height)};x.globalCompositeOperation='source-over';x.clearRect(0,0,nachtB.width,nachtB.height);x.fillStyle=S.blitz>.3?'rgba(20,30,80,.2)':'rgba(8,14,46,.9)';x.fillRect(0,0,nachtB.width,nachtB.height);x.globalCompositeOperation='destination-out';licht(S.hund.x,S.hund.y-10,128);licht(S.tor.x,S.tor.y+16,96);c.drawImage(nachtB,0,0,B,H);for(const q of [...S.herde,...S.woelfe]){if(hypot(q.x-S.hund.x,q.y-S.hund.y)<95)continue;c.fillStyle=S.woelfe.includes(q)?'#ff5a3a':'#ffffffd0';for(const e of [-2.400,2.400]){c.beginPath();c.arc(q.x+q.r*12+e,q.y-17,1.300,0,TAU);c.fill()}}}
 if(S.w.blitz){c.strokeStyle='#dff2ff70';c.lineWidth=1.200;for(let i=0;i<46;i++){const x=(rand(i)*B*1.200+t*-90)%(B*1.200),y=(rand(i+50)*H+t*(520+rand(i)*200))%H;c.beginPath();c.moveTo((x+B*1.200)%(B*1.200),y);c.lineTo((x+B*1.200)%(B*1.200)-5,y+17);c.stroke()}c.fillStyle='rgba(30,50,90,.14)';c.fillRect(0,0,B,H);if(S.blitz>.32){c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,0,B,H)}}
 for(const w of worte){const v=w.f/.9;c.globalAlpha=v>.6?(1-v)/.4:1;text(w.w,w.x,w.y-v*34,w.z*(v<.14?v/.14:1),w.k)}c.globalAlpha=1;
 // Leiste: Sonne wandert, rechts die Tiere im Stall
 const o=leiste,x0=62,x1=B-92,X=x0+(x1-x0)*u,knapp=S.rest<9&&!S.ende;c.lineCap='round';for(const [k,w] of [['#142f40',13],['#fff5d4',9]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();c.moveTo(x0,o);c.lineTo(x1,o);c.stroke()}c.strokeStyle=knapp&&t%.5<.25?'#ff4a3a':'#ffb63a';c.lineWidth=6;c.beginPath();c.moveTo(X,o);c.lineTo(x1,o);c.stroke();c.fillStyle='#142f40';c.beginPath();c.arc(X,o,13,0,TAU);c.fill();for(let i=0;i<8;i++){const a=i*TAU/8+t*.4;c.strokeStyle='#ffd45c';c.lineWidth=2.600;c.beginPath();c.moveTo(X+cos(a)*10,o+sin(a)*10);c.lineTo(X+cos(a)*14.500,o+sin(a)*14.500);c.stroke()}c.fillStyle=knapp?'#ff8a4a':'#ffdf6d';c.beginPath();c.arc(X,o,8.500,0,TAU);c.fill();
 AlpBild.mit(c,M=>M.ort(B-60,o+13,.52,()=>M.kuh(0,0)));text(S.drin+'/'+S.w.zahl,B-26,o,17,'#fff9e8');
 // Bellen bereit?
 const bu=min(1,(S.t-S.bellT)/1.700);if(bu<1){c.strokeStyle='#ffffffb0';c.lineWidth=3;c.beginPath();c.arc(S.hund.x,S.hund.y+7,9,-PI/2,-PI/2+TAU*bu);c.stroke()}
 if(anfang>0){text('Level '+S.n,B/2,H*.42,46,'#ffe27a');if(hinweis)text(hinweis,B/2,H*.42+42,20,'#fff9e8')}
 else if(S.n<3&&S.t<6&&hinweis){text(hinweis,B/2,H*.42,20,'#fff9e8')}}
let leiste=34;
function ereignis(e){const {k,x,y,n}=e;TON[k]?.(n);if(k==='drin'){teil(x,y,9,['#ffe586','#ffb930','#fff']);wort(n>1?'×'+n:'+1',x,y-24,n>4?'#ff8ad0':n>2?'#ffdf4c':'#fff',18+n*3);if(n>4)wackel=.1}if(k==='bell')wort('Wuff!',x,y-42,'#fff',17);if(k==='wolf'){wort('Wolf!',B/2,H*.3,'#ff6a5a',34)}if(k==='verjagt'){teil(x,y-8,10,['#dfe6f2','#fff']);wort('+150',x,y-34,'#aef6c0',20)}if(k==='stoss'){wackel=.35;teil(x,y-8,16,['#ffe27a','#fff','#c9a06a'])}if(k==='blitz')wackel=.25;if(k==='packt')wort('Hilfe!',x,y-34,'#ffb0a0',20)}
function bild(n){if(!lauf)return;requestAnimationFrame(bild);const dt=min(.04,(n-alt)/1000||0);alt=n;if(pause||document.hidden)return;t+=dt;wackel=max(0,wackel-dt);
 if(anfang>0)anfang-=dt;else if(!S.ende){let r=dt;while(r>0){Trieb.schritt(S,min(r,1/60));r-=1/60}for(const e of S.ereignis.splice(0))ereignis(e);if(!still&&Math.random()<dt*.16&&S.herde.length)TON.muh();if(S.ende){halt=1.150;S.ende==='geschafft'?TON.gut():TON.aus();if(S.ende==='geschafft'){for(let i=0;i<5;i++)teil(B*(i+.5)/5,H*.4,14,['#ffd24a','#ff5a7a','#5af08a','#5ac8ff'],150)}wort(S.ende==='geschafft'?'Alle im Stall!':'Sonne weg!',B/2,H*.42,'#ffe27a',38)}}
 else if((halt-=dt)<=0){const f=fertig,e=S;schluss();f(e);return}
 for(const p of teile){p.f+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=150*dt}teile=teile.filter(p=>p.f<p.d);for(const w of worte)w.f+=dt*(S.ende?.6:1);worte=worte.filter(w=>w.f<.9);malen()}
// ----- Steuerung: Finger ziehen = Hund läuft hin, kurz tippen = bellen -----
const finger=new Map;const ort=e=>{const d=e.pointerType==='touch'?34:0;return{x:e.clientX/s,y:e.clientY/s-d}};
cv.onpointerdown=e=>{audio();try{cv.setPointerCapture(e.pointerId)}catch{}finger.set(e.pointerId,{x:e.clientX,y:e.clientY,t:performance.now()});if(finger.size>1)Trieb.bellen(S);else if(S&&!S.ende)S.ziel=ort(e)};
cv.onpointermove=e=>{const f=finger.get(e.pointerId);if(f&&S&&[...finger.keys()][0]===e.pointerId)S.ziel=ort(e)};
const los=e=>{const f=finger.get(e.pointerId);finger.delete(e.pointerId);if(!f||!S)return;if(e.type==='pointerup'&&performance.now()-f.t<230&&hypot(e.clientX-f.x,e.clientY-f.y)<14)Trieb.bellen(S);if(!finger.size)S.ziel={x:S.hund.x,y:S.hund.y}};cv.onpointerup=los;cv.onpointercancel=los;cv.oncontextmenu=e=>e.preventDefault();cv.addEventListener('touchstart',e=>e.cancelable&&e.preventDefault(),{passive:false});
addEventListener('keydown',e=>{if(lauf&&e.code==='Space'){e.preventDefault();Trieb.bellen(S)}});
addEventListener('resize',()=>{if(!lauf)return;const b=B,h=H;masse();S.B=B;S.H=H;for(const q of [...S.herde,...S.steine,...S.woelfe,S.hund,S.tor,...S.blumen,...S.sumpf])q.x*=B/b;for(const w of S.waende){w[0]*=B/b;w[2]*=B/b}if(S.bach)S.bach.x*=B/b;hinter()});
function start(n,o,f){masse();const oben=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sicher'))||0;leiste=30+oben/s;S=Trieb.neu(n,B,H,{tempo:o.tempo,oben:140+oben/s});stallL=o.stall;fertig=f;teile=[];worte=[];anfang=1.100;halt=0;t=0;hinweis=n===1?'Zieh den Hund':n===2?'Tippen: bellen':'';finger.clear();hinter();cv.hidden=false;document.body.classList.add('spielt');lauf=true;pause=false;alt=performance.now();audio();requestAnimationFrame(bild)}
function schluss(){lauf=false;cv.hidden=true;document.body.classList.remove('spielt')}
return{start,schluss,get S(){return S},pause:v=>{pause=v;alt=performance.now()},laeuft:()=>lauf}
})();
