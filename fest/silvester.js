// Silvester: Uhr, Countdown und Karte. Punkt Mitternacht (1. Januar, Schweizer Zeit) läuft für alle gleichzeitig das Kino aus fest/feuer.js, gut eine Minute.
// Wer nicht dabei war, bekommt es beim ersten Öffnen bis und mit 3. Januar einmal für sich allein (eigen), S.sv merkt sich das Jahr.
// Kann das Gerät kein WebGL2, zeichnet diese Datei ein einfacheres Feuerwerk über die Karte: Jede Rakete ergibt sich aus ihrer Nummer (hash), kein Zustand, nichts übers Netz.
// Ansehen ausserhalb der Nacht: ?probe=silvester.
window.SILV=(()=>{
'use strict';
const ENDE=66,TAKT=.4,FLOSS=[[330,782],[606,742],[872,716]],PROBE=new URLSearchParams(location.search).get('probe')==='silvester';
const FARB=[['#ff4a5a','#ffd24a'],['#5ac8ff','#ffffff'],['#ffd24a','#ff7a2a'],['#6aff8a','#ffe27a'],['#d86aff','#5af0ff'],['#ff6ac8','#ffffff'],['#3a8aff','#ff5a8a'],['#ffffff','#ffd24a'],['#5affd0','#b88aff'],['#ff8a2a','#ff3a5a']],GOLD=['#ffc24a','#ffe9a8'],CH=['#ff2a3a','#ffffff'];
const AKT=[['kugel','doppel','ring','kugel'],['weide','weide','palme','knister'],['doppel','knister','kugel','form'],['palme','ring','weide','kugel'],['ch','ch','ring','form'],['knister','weide','knister','doppel'],['form','kugel','palme','ring']];
// Zuschauer am Quai und auf dem Platz, mit Wunderkerzen
const VOLK=[[-8,864],[52,882],[118,897],[172,924],[214,908],[262,936],[318,944],[352,974],[398,962],[420,1004],[150,960],[-300,828]];
let eigen=0,frage=0,kino=null,seh=0,SEE=new URLSearchParams(location.search).get('ort')==='see',start=0,letzt=null,Q=1,lahm=0,ziel=0,chip=null,zeigt='';
// ===== Uhr: Sekunden seit Mitternacht in der Schweiz (Winterzeit, UTC+1) =====
function T(){if(eigen)return(performance.now()-eigen)/1000;if(PROBE)return start?(performance.now()-start)/1000:-1e9;const d=new Date(Date.now()+36e5),s=d.getUTCHours()*3600+d.getUTCMinutes()*60+d.getUTCSeconds()+d.getUTCMilliseconds()/1000,m=d.getUTCMonth(),g=d.getUTCDate();return m===11&&g===31?s-86400:m===0&&g<4?s+(g-1)*86400:-1e9}
const jahr=()=>{const d=new Date(Date.now()+36e5);return String(d.getUTCFullYear()+(d.getUTCMonth()===11?1:0))};
const an=()=>{const z=T();return z>-64800&&z<3*86400},laeuft=()=>{const z=T();return z>=0&&z<ENDE+8};
// ===== Figuren am Himmel: Punkte aus einer kleinen Zeichnung =====
const FORM={
 jahr:g=>{g.font='41px '+FONT;g.fillText(jahr(),80,52)},latte:g=>{g.font='33px '+FONT;g.fillText('LATTE',80,52)},
 herz:g=>g.stroke(new Path2D('M80,86 C30,52 42,16 64,18 C74,19 79,28 80,34 C81,28 86,19 96,18 C118,16 130,52 80,86Z')),
 becher:g=>g.stroke(new Path2D('M58,30 L66,88 L94,88 L102,30Z M54,30 L58,18 L102,18 L106,30Z M61,50 L99,50 M63,66 L97,66')),
 blatt:g=>g.stroke(new Path2D('M80,92 L80,64 M80,64 C70,44 72,20 80,8 C88,20 90,44 80,64 M80,64 C62,54 50,38 48,22 C62,30 76,46 80,64 M80,64 C98,54 110,38 112,22 C98,30 84,46 80,64 M80,64 C62,64 48,60 38,50 C52,46 68,52 80,64 M80,64 C98,64 112,60 122,50 C108,46 92,52 80,64')),
 krone:g=>g.stroke(new Path2D('M48,78 L42,32 L62,54 L80,22 L98,54 L118,32 L112,78Z')),kreuz:g=>g.fillRect(70,20,20,64)||g.fillRect(48,42,64,20)
},punkte={};
function form(n){if(punkte[n])return punkte[n];const b=document.createElement('canvas');b.width=160;b.height=104;const g=b.getContext('2d',{willReadFrequently:true});g.fillStyle=g.strokeStyle='#fff';g.lineWidth=4;g.textAlign='center';g.textBaseline='middle';FORM[n](g);const d=g.getImageData(0,0,160,104).data,l=[],w=n==='jahr'?2.800:n==='latte'?3:3.600,hy=n==='jahr'?1.650:n==='latte'?1.250:1;for(let y=0;y<104;y+=w/Math.sqrt(hy))for(let x=0;x<160;x+=w*(hy>1.5?.92:1)){const X=Math.round(x),Y=Math.round(y);if(d[(Y*160+X)*4+3]>120)l.push([(X-80)/64+(hash(X*7+Y)-.5)*.024,((Y-52)/64+(hash(X+Y*9)-.5)*.024)*hy])}return punkte[n]=l}
// ===== Spielplan =====
const dichte=z=>{if(z<0||z>=ENDE)return 0;if(z<min(80,ENDE-50))return 2.700;if(z>=ENDE-min(60,ENDE*.45))return 3.600;const m=Math.floor(z/60),s=z%60;return s>42?2.300:s<5?.25:s>18&&s<25?1.700:.95+.5*hash(m+3)};
const lager=new Map(),kerzen=[];
function salve(i){if(lager.has(i))return lager.get(i);const z=i*TAKT,l=[],m=Math.floor(z/60),A=AKT[m%AKT.length];let n=Math.floor(dichte(z)+hash(i*7+1));
 if(i===-3||i>=0&&(z<ENDE-90&&m%10===0&&m&&Math.floor(z%60/TAKT)===2||Math.floor((z-ENDE+14)/TAKT)===0))l.push({t:z,auf:1.250,x:606,y:742,X:530,Y:330,R:226,art:'form',f:'jahr',k:GOLD,leb:5,q:i,laut:1});
 for(let j=0;j<n;j++){const h=k=>hash(i*13+j*37+k*101),nah=h(1)<.74&&z>3.400,F=FLOSS[Math.floor(h(2)*2.990)],a=z>ENDE-min(60,ENDE*.3)&&h(9)<.4?'weide':A[Math.floor(h(3)*3.990)],o={t:z+h(4)*TAKT,q:i*9+j,art:a,laut:nah?1:.45};
  if(nah){o.x=F[0];o.y=F[1];o.X=F[0]+(h(5)-.5)*330;o.Y=F[1]-250-h(6)*300;o.R=110+h(7)*105;o.auf=1+h(8)*.5}else{o.x=-1250+h(5)*2700;o.y=260+h(6)*1300;o.X=o.x+(h(7)-.5)*70;o.Y=o.y-130-h(8)*140;o.R=54+h(9)*46;o.auf=.7+h(3)*.3;if(o.art==='form')o.art='kugel'}
  o.k=FARB[Math.floor(h(10)*9.990)];o.leb=2.400;if(a==='weide'){o.k=GOLD;o.leb=4.600;o.R*=1.120}if(a==='palme'){o.k=h(11)<.6?GOLD:FARB[3];o.leb=2.800}if(a==='knister'){o.leb=3.100}if(a==='ch'){o.k=CH;if(nah&&h(11)<.3){o.art='form';o.f='kreuz'}else o.art=h(11)<.6?'ring':'kugel'}if(o.art==='form'){o.f||=['becher','herz','blatt','krone','latte'][Math.floor(h(12)*4.990)];o.leb=3.300;o.R*=1.150}l.push(o)}
 lager.set(i,l);if(lager.size>90)lager.delete(lager.keys().next().value);return l}
// Fächer aus Kometen von den Flössen, Fontänen und der Wasserfall an der Kapellbrücke
const faecher=z=>z<80?z%6:z>ENDE-60?z%4:z%60>41&&z%60<52?(z%60-41)%5:9,fontaene=z=>z<80&&z>2||z>ENDE-60&&z<ENDE||z%60>40&&z%60<58,fall=z=>z<0||z>=ENDE?0:z>16&&z<70?min(1,(z-16)/3,(70-z)/3):z>ENDE-56?min(1,(z-ENDE+56)/3):Math.floor(z/60)%4===2&&z%60>6&&z%60<38?min(1,(z%60-6)/3,(38-z%60)/3):0;
const DACH=[[[-172,772],[-104,694],[72,612]],[[186,548],[264,478]]];
// ===== Zeichnen =====
const bogen=(R,b,k=2.600)=>R*(1-Math.exp(-k*b));
function linien(P,b,s,R,fall_,k,w,al,gr=-1,k_=2.600){// P Richtungen, s Schweif in Sekunden
 if(al<=.02)return;const e=bogen(R,b,k_),g=fall_*b*b,v=max(0,b-s),e2=bogen(R,v,k_),g2=fall_*v*v;c.globalAlpha=min(1,al);c.beginPath();for(let i=0;i<P.length;i++){if(gr>=0&&i%3===gr)continue;const [x,y]=P[i];c.moveTo(x*e2,y*e2+g2);c.lineTo(x*e+.4,y*e+g)}c.strokeStyle=k;if(w>2.500&&Q>.6){const A=c.globalAlpha;c.globalAlpha=A*.22;c.lineWidth=w*3.600;c.stroke();c.globalAlpha=A}c.lineWidth=w;c.stroke()}
const kugelP={};const kugel=n=>kugelP[n]??=Array.from({length:n},(_,i)=>{const z=1-2*(i+.5)/n,r=Math.sqrt(1-z*z),a=i*2.39996;return[cos(a)*r,(sin(a)*r*.94+z*.12)]}),ringP={},ring=(n,q)=>ringP[n+'_'+q]??=Array.from({length:n},(_,i)=>{const a=i/n*TAU,w=q*.55,x=cos(a),y=sin(a)*(.32+.12*q);return[x*cos(w)-y*sin(w),x*sin(w)+y*cos(w)]});
function burst(o,b){const u=b/o.leb,al=u<.55?1:1-(u-.55)/.45,[k1,k2]=o.k,k=u<.38?k1:k2,R=o.R,gr=u>.5?Math.floor(b*13)%3:-1,big_=R>90,n=x=>Math.max(8,Math.round(x*Q*(big_?1:.55)));
 if(b<.5&&!RM)glow(0,0,R*(1.100+b),k1,(1-b*2)*.55);
 if(o.art==='kugel'){linien(kugel(n(96)),b,.36,R,26,k,2.800,al,gr);if(u<.7)linien(kugel(n(40)),b,.22,R*.5,18,'#ffffff',2,al*.85)}
 else if(o.art==='doppel'){linien(kugel(n(84)),b,.34,R,26,k1,2.800,al,gr);linien(kugel(n(50)),b,.28,R*.58,22,k2,3,al)}
 else if(o.art==='ring'){linien(ring(n(64),o.q%5),b,.3,R*1.220,20,k,3.400,al,gr);linien(kugel(n(54)),b,.3,R*.62,22,k2,2.600,al)}
 else if(o.art==='weide'){linien(kugel(n(72)),b,.95,R*1.120,25,k1,2.200,al*.8,-1,1.700);linien(kugel(n(72)),b,.16,R*1.120,25,k2,3,al,gr,1.700)}
 else if(o.art==='palme'){const P=kugel(11).map(([x,y])=>[x*1.150,y*.8-.32]);linien(P,b,.6,R*1.100,42,k1,6,al*.6,-1,2.200);linien(P,b,.3,R*1.100,42,k2,3,al,-1,2.200)}
 else if(o.art==='knister'){if(u<.5)linien(kugel(n(84)),b,.34,R,22,k1,2.700,1-u*1.400);if(b>.8){const P=kugel(n(170)),e=bogen(R*1.060,b),f=Math.floor(b*18);c.globalAlpha=min(1,al*1.300);c.fillStyle=k2;c.beginPath();for(let i=0;i<P.length;i++)if(hash(i*3+f*17+o.q)<.3){const s=2.400+hash(i+f)*4;c.rect(P[i][0]*e-s/2,P[i][1]*e+18*b*b-s/2,s,s)}c.fill()}}
 else if(o.art==='form'){const P=form(o.f),e=1-Math.exp(-5*b),s=o.f==='jahr'?6:4.600,dy=7*b*b;c.globalAlpha=al;if(b<.45)linien(P,b,.12,R,4,k2,2,1,-1,5);c.beginPath();for(let i=0;i<P.length;i++){if(gr>=0&&i%3===gr)continue;const q=s*(.75+hash(i+Math.floor(b*9))*.6);c.rect(P[i][0]*R*e-q/2,P[i][1]*R*e+dy-q/2,q,q)}c.fillStyle=k1;c.fill();if(!RM)glow(0,dy,R*1.100,k1,.2*al)}
 c.globalAlpha=1}
function rakete(o,a){const u=a/o.auf,e=1-(1-u)**2,x=mix(o.x,o.X,e),y=mix(o.y,o.Y,e),v=max(0,u-.13),f=1-(1-v)**2;c.globalAlpha=.9;ln('#ffb85a',2.600,mix(o.x,o.X,f),mix(o.y,o.Y,f),x,y);c.globalAlpha=1;el(x,y,2.400,2.400,'#fff6d8');for(let i=0;i<5;i++){const w=max(0,u-.05-i*.035),g=1-(1-w)**2;rr(mix(o.x,o.X,g)+(hash(i+Math.floor(a*20))-.5)*7,mix(o.y,o.Y,g)+i*2,1.800,1.800,0,'#ffd88a')}}
const sicht=(x,y,r)=>{const [X,Y]=zuS(x,y),q=r*cam.z;return X>-q&&X<W+q&&Y>-q&&Y<HH+q};
// Nur ohne WebGL2, sonst übernimmt das Kino
const karte_=()=>kino===false;
function himmel(){const z=T();if(!karte_()||z<-60||z>ENDE+20)return;const d=clamp((z+12)/9,0,1)*clamp((ENDE+16-z)/10,0,1);klang(z);
 if(d>0){c.save();c.globalCompositeOperation='multiply';c.globalAlpha=d*.82;c.fillStyle='#2a2f66';c.fillRect(0,0,W,HH);c.restore()}
 if(z>=-1.300&&z<ENDE+8){const i1=Math.floor(z/TAKT),L=[];for(let i=i1-15;i<=i1;i++)if(i>-4)for(const o of salve(i)){const a=z-o.t;if(a>=0&&a<o.auf+o.leb&&(sicht(o.X,o.Y,o.R*1.700)||sicht(o.x,o.y,120)))L.push([o,a])}
  c.save();c.translate(W/2,HH/2);c.scale(cam.z,cam.z);c.translate(-cam.x,-cam.y);c.globalCompositeOperation='lighter';c.lineCap='round';
  for(const [a,b,i] of kerzen){glow(a,b,24,'#ffd27a',.75);c.beginPath();for(let j=0;j<10;j++){const w=hash(j+i*9+Math.floor(t*14))*TAU,r=4+hash(j*3+i+Math.floor(t*17))*11;c.moveTo(a,b);c.lineTo(a+cos(w)*r,b+sin(w)*r)}c.strokeStyle='#fff0b8';c.lineWidth=1.500;c.stroke()}
  // Licht auf See und Schnee
  for(const [o,a] of L){const b=a-o.auf;if(b<0||b>1.900)continue;c.save();c.translate(o.X,o.y+14);c.scale(1,.42);glow(0,0,o.R*2.300,o.k[0],(1-b/1.900)*(RM?.1:.3)*(o.R>90?1:.8)/Math.sqrt(max(1,L.length/5)));c.restore()}
  const w=fall(z);if(w>0)for(const D of DACH)for(let s=1;s<D.length;s++){const [a,b]=[D[s-1],D[s]],n=Math.round((b[0]-a[0])/7*(.5+Q*.5));for(let i=0;i<n;i++){const q=i/n,x=mix(a[0],b[0],q),y=mix(a[1],b[1],q);c.beginPath();for(let k=0;k<3;k++){const p=(z*1.300+hash(i*3+k*11+s*50))%1,Y=y+p*66,X=x+(hash(i+k*7)-.5)*7;c.globalAlpha=w*(1-p)*.9;c.moveTo(X,Y);c.lineTo(X,Y+15)}c.strokeStyle=i%3?'#ffd27a':'#fff4d0';c.lineWidth=2.200;c.stroke()}c.globalAlpha=1;c.save();c.translate((a[0]+b[0])/2,(a[1]+b[1])/2+58);c.scale(1,.5);glow(0,0,120,'#ffb84a',.3*w);c.restore()}
  if(fontaene(z))for(const [x,y] of FLOSS){c.beginPath();for(let i=0;i<26*Q;i++){const p=(z*1.150+hash(i*5+x))%1,v=(hash(i*9+x)-.5)*60,h=120+hash(i+x)*60,X=x+v*p,Y=y-10-h*(p*2-p*p*1.700);c.moveTo(X,Y);c.lineTo(X-v*.05,Y+9*(1-p*1.500))}c.globalAlpha=.8;c.strokeStyle='#ffd88a';c.lineWidth=2;c.stroke();c.globalAlpha=1;glow(x,y-50,80,'#ffc24a',.35)}
  const fa=faecher(z);if(z<ENDE&&z>1&&fa<1.700)for(const [i,[x,y]] of FLOSS.entries()){const k=FARB[(Math.floor(z/6)+i)%10][0];for(const [s,b,g] of [[.35,5,k],[.12,3,'#ffffff']]){c.beginPath();for(let j=-4;j<=4;j++){const q=j*.17,V=330,f=(u,o=1)=>[x+sin(q)*V*u,y-10-cos(q)*V*u+120*u*u],p=max(0,fa-s);c.moveTo(...f(p));c.lineTo(...f(fa))}c.globalAlpha=1-fa/1.700;c.strokeStyle=g;c.lineWidth=b;c.stroke()}}c.globalAlpha=1;
  for(const [o,a] of L)if(a<o.auf)rakete(o,a);else{c.save();c.translate(o.X,o.Y);burst(o,a-o.auf);c.restore()}
  c.restore()}
 zahl(z)}
function zahl(z){if(z>-10&&z<=0){const n=Math.ceil(-z)||1,u=-z-(n-1),e=RM?1:1+.5*u**3;c.globalAlpha=min(1,u*4);at(W/2,HH*.36,e,()=>txt(String(n),0,0,min(210,W*.5),'#ffe27a','center',22));c.globalAlpha=1}
 else if(z>.2&&z<7){const u=min(1,(z-.2)*4),s='PROSIT NEUJAHR!',q=passt(s,W*.86,64);c.globalAlpha=min(1,(7-z)*1.500);at(W/2,HH*.7,1.500-.5*u,()=>{c.rotate(-.04);txt(s,0,0,q,'#ffe27a','center',q*.24)});c.globalAlpha=1}}
// ===== Klang =====
function glocke(f,at_,v){for(const [m,l,d] of [[.5,.6,3.200],[1,1,2.600],[1.190,.55,2],[1.500,.35,1.600],[2,.5,1.300],[2.740,.22,.8],[4.070,.1,.4]])tone(f*m,d,at_,'sine',v*l)}
function klang(z){const v=letzt;letzt=z;if(v===null||z<v||z-v>1||!ac||!sfx)return;
 if(z<=0&&z>-10.050&&Math.ceil(-z)!==Math.ceil(-v))tone(880,.09,0,'square',.05,0),noise(.03,0,.08,2400);
 if(z>=0&&v<0){glocke(196,.1,.2)}if(z>0&&z<48){const i=Math.floor(z/1.250);if(i!==Math.floor(v/1.250))glocke([196,247,294,220][i%4],0,.1*(1-z/60))}
 let n=0;for(let i=Math.floor(v/TAKT)-5;i<=Math.floor(z/TAKT);i++)if(i>-4)for(const o of salve(i)){if(o.t>v&&o.t<=z&&o.laut===1&&hash(o.q+4)<.3)tone(560+hash(o.q)*300,o.auf*.95,0,'sine',.016,1900+hash(o.q+1)*900);const B=o.t+o.auf;if(B>v&&B<=z&&n<3){n++;const l=o.laut*(.75+hash(o.q)*.35),a=hash(o.q+2)*.05;tone(105+hash(o.q)*40,.5,a,'sine',.46*l,34);noise(.55,a,.34*l,1000,80,.7,'lowpass');if(o.art==='knister'||o.art==='weide')for(let k=0;k<9;k++)noise(.018,a+.55+hash(k+o.q)*1.100,.09*l,3600+hash(k)*2600,0,1.500)}}
 const f=faecher(z),g=faecher(v);if(z<ENDE&&f<g&&f<1.700)noise(.5,0,.16,700,2600,.8)}
// ===== Auf der Karte: Flösse und Zuschauer =====
function inStadt(add){kerzen.length=0;const z=T();if(!an())return;for(const [i,[x,y]] of FLOSS.entries())add(...raster(x,y),(X,Y)=>put(pic('floss',120,80,min(2.200,K*1.300),()=>{c.translate(0,10);el(0,9,50,13,'#0a24443c');stumpf(0,8,44,40,11,['#8a5a34','#6a4022','#a8744a'],1);for(let j=0;j<7;j++){const a=j/6*2-1,h=17+(1-abs(a))*7;rr(a*27-4.600,-8-h,9.200,h+5,1.500,INK);rr(a*27-3.200,-6.600-h,6.400,h+3,1,j%2?'#e0143c':'#ffd24a');el(a*27,-7-h,4.600,2,INK);el(a*27,-7-h,3,1.200,'#2a2440')}}),X,Y+sin(t*1.300+i*2)*1.200));
 if(z>-3600&&z<900)for(const [i,[x,y]] of VOLK.entries())add(...raster(x,y),(X,Y)=>{const q=!RM&&laeuft()?abs(sin(t*4+i*1.700))*3:0;el(X,Y,13,5,'#00000038');at(X,Y-q,KS,()=>{put(kerlPic(npcD(i*23+6),-1,'froh'),0,-44);ln(INK,7,12,-34,21,-52);ln('#ffd8a8',4,12,-34,21,-52);ln('#8a8a9a',1.600,21,-52,25,-70)});kerzen.push([X+25*KS,Y-q-72*KS,i])})}
// ===== Knopf mit Countdown =====
const RAEUME={casino:()=>SAAL,laden:()=>LADEN,maes:()=>RUMMEL,fauna:()=>FAUNA,wohnen:()=>WOHNEN};
function zumSee(){if(RAEUME[mode])RAEUME[mode]().raus();if(mode==='dialog')stadt();if(mode!=='stadt')return;anflug({x:W>HH?600:520,y:W>HH?500:560,z:clamp(min(W/640,HH/(W>HH?760:900)),.45,1.050)})}
const uhr=s=>{s=Math.ceil(s);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+' h '+String(m).padStart(2,'0'):m+':'+String(s%60).padStart(2,'0')};
document.head.insertAdjacentHTML('beforeend','<style>#silv{display:none;position:fixed;z-index:3;left:50%;transform:translateX(-50%);top:calc(var(--top) + 70px);min-height:44px;padding:0 18px;border-radius:99px;border:2px solid #fff5da;background:linear-gradient(120deg,#2a1a6a,#7a1a5a);box-shadow:var(--rim);color:#ffe9a8;font:850 15px/1 var(--ui);font-variant-numeric:tabular-nums;white-space:nowrap}#silv.on{display:block}.zu #silv{display:none}@media(orientation:landscape) and (max-height:520px){#silv{top:calc(var(--top) + 52px)}}</style>');
document.body.insertAdjacentHTML('beforeend','<button id="silv"></button>');chip=document.getElementById('silv');chip.onclick=()=>{audio();SND.ui();zumSee()};
function takt(){// jede Sekunde aus der Stadt-Schleife
 if(PROBE&&!start&&!frage&&mode==='stadt'&&S){frage=1;window.FEUER?.laden().catch(()=>{});dialog('<h2>Feuerwerk</h2>',[['Starten',()=>{audio();stadt();start=performance.now()+11200;takt()},'big']])}
 const z=T(),drin=RAEUME[mode]&&z>-120&&z<ENDE-20,s=S&&(mode==='stadt'&&z>-43200&&!(z>-11&&z<8)||drin)&&z<ENDE&&!eigen&&mode!=='feuer'?(z<0?'Feuerwerk in '+uhr(-z):drin||Math.hypot(cam.x-560,cam.y-530)>420?'Zum Feuerwerk':''):'';if(s!==zeigt){zeigt=s;chip.textContent=s;chip.classList.toggle('on',!!s)}
 if(!S)return;const j=+jahr();
 // Bilder fürs Kino zehn Minuten vorher holen. Klappt das zweimal nicht, bleibt das einfache Feuerwerk
 if(kino===null&&z>-600&&z<3*86400&&(PROBE||z<ENDE||S.sv!==j)){kino=!!window.FEUER?.kann();if(kino)FEUER.laden().catch(()=>FEUER.laden()).catch(()=>{kino=false})}
 const da=kino===false||!!window.FEUER?.bereit;
 // Alle zusammen um Mitternacht. Eine offene Liste schliesst sich dafür
 if(!seh&&da&&z>-11.500&&z<ENDE-26&&(mode==='stadt'||mode==='dialog'&&z<0)){seh=1;if(mode==='dialog')stadt();if(kino)vorhang();else zumSee()}
 // Danach einmal für jeden, der es verpasst hat
 else if(da&&!PROBE&&!eigen&&!frage&&S.sv!==j&&z>ENDE+4&&z<3*86400&&mode==='stadt'&&S.tut>1&&t-titleT>2){if(ac?.state==='running')return allein();else{frage=1;dialog('<h2>Prosit Neujahr!</h2>',[['Feuerwerk',()=>{audio();stadt();allein()},'big']])}}
 if(karte_()&&seh&&z>15&&S.sv!==j){S.sv=j;save()}if(eigen&&z>ENDE+20&&mode!=='feuer'){eigen=0;seh=1;letzt=null;nacht.j=-1}
 if(SEE&&mode==='stadt'&&S){SEE=0;zumSee()}}
// Eigene Vorstellung mit ganzem Countdown, da gehen in der Stadt die Lichter aus
function allein(){eigen=performance.now()+10900;lager.clear();letzt=null;seh=1;if(kino)vorhang();else zumSee()}
function vorhang(){const j=+jahr();mode='feuer';if(!FEUER.start(T,fehler=>{if(fehler)kino=false;else if(!PROBE){S.sv=j;save()}if(eigen&&!fehler){eigen=0;letzt=null}if(mode==='feuer')stadt();if(fehler)zumSee()})){kino=false;stadt();zumSee()}}
// Bei Tag wird es für die Show dunkel
let echt=0;const dunkel=()=>{const z=T();if(!karte_()||!(PROBE&&start||eigen))return;const u=clamp((z+8)/3,0,1)*clamp((ENDE+18-z)/8,0,1);nacht.j=-1;echt=nacht();nacht.n=max(echt,u)};
function mess(dt){dunkel();if(!laeuft())return;lahm=mix(lahm,dt,.04);if(lahm>.034&&Q>.45){Q-=.12;lahm=.02}}
return{himmel,inStadt,takt,mess,T,an,laeuft,zumSee,salve,PROBE,get Q(){return Q},set Q(v){Q=v}}})();
