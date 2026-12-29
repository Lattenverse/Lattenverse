// Strandbad beim Verkehrshaus: Sandstrand, Garderoben, Bademeister, Rutschbahnen. Rutschen ist ein eigenes kleines Spiel (mode='rutsche').
// Stand in S.lido {tag, heute verdient, best je Bahn}.
window.LIDO=(()=>{
'use strict';
const $=k=>document.getElementById(k),std=()=>KR.std(S,LH);
// ===== Gebäude (Stufen 1 bis 6) =====
// Rutschbahnen als Linien (u, v, z). Hell gestreift, damit man den Verlauf sieht
const bahn=(l,k,w=9)=>{const q=[];for(let i=0;i<l.length-1;i++){const p0=l[max(0,i-1)],p1=l[i],p2=l[i+1],p3=l[min(l.length-1,i+2)];for(let j=0;j<8;j++){const s=j/8;q.push([0,1,2].map(n=>.5*(2*p1[n]+(p2[n]-p0[n])*s+(2*p0[n]-5*p1[n]+4*p2[n]-p3[n])*s*s+(3*p1[n]-p0[n]-3*p2[n]+p3[n])*s*s*s)))}}q.push(l.at(-1));return{p:q.map(r=>P3(...r)),k,w}};
const zeichneBahn=({p,k,w})=>{const a=p.flat();ln(INK,w+3.400,...a);ln(DUNK(k,.22),w,...a);ln(k,w*.72,...a);ln(HELL(k,.5),w*.26,...a);c.setLineDash([2,7]);ln('#ffffffb0',w*.3,...a);c.setLineDash([])};
const TU=[-.55,-.55],BAHNEN=L=>[bahn([[-.55,-.3,46],[-.5,.4,32],[-.6,1.2,14],[-.55,2,4]],'#ffd24a'),...(L>=3?[bahn([[-.3,-.5,54],[.7,-.35,44],[1.15,.3,34],[.55,.75,26],[.1,.55,20],[.35,1.35,11],[.6,2.050,4]],'#3ab0ff',10)]:[]),...(L>=5?[bahn([[-.8,-.6,64],[-1.7,-.25,52],[-1.75,.6,38],[-1.2,.8,30],[-1.25,1.500,16],[-1.35,2.1,4]],L>=6?'#ffb01c':'#ff4a5a',10)]:[])];
const schirm=(u,v,k,z=6)=>{const [x,y]=P3(u,v,z);el(x,y,11,5,'#7a5a2040');ln(INK,3.400,x,y,x,y-22);ln('#fff',1.600,x,y,x,y-22);c.beginPath();c.ellipse(x,y-21,14,11,0,Math.PI,TAU);c.closePath();c.fillStyle=INK;c.fill();for(let i=0;i<6;i++){c.beginPath();c.moveTo(x,y-31);c.quadraticCurveTo(x+(-1+i/3)*12.500,y-30,x+(-1+i/3)*12.500,y-21.500);c.lineTo(x+(-1+(i+1)/3)*12.500,y-21.500);c.quadraticCurveTo(x+(-1+(i+1)/3)*12.500,y-30,x,y-31);c.fillStyle=i%2?'#fff':k;c.fill()}};
const tuch=(u,v,k,z=6)=>{fl(k,[P3(u-.12,v-.26,z),P3(u+.12,v-.26,z),P3(u+.12,v+.26,z),P3(u-.12,v+.26,z)],1.200);for(const d of [-.13,.03,.18])ln('#ffffffc0',1.800,...P3(u-.11,v+d,z),...P3(u+.11,v+d,z))};
// Sandbucht unter dem Gebäude, geht am Ufer in den Strand über
function bucht(){const P=[[-150,-26],[-96,-46],[0,-52],[96,-46],[150,-28],[132,8],[92,34],[34,48],[-26,40],[-72,20],[-122,-6]],weg=(k,m=0)=>{c.beginPath();P.forEach(([x,y],i)=>{const [a,b]=P[(i+1)%P.length],X=x*k,Y=y*k+m,A=a*k,B=b*k+m;i?c.quadraticCurveTo(X,Y,(X+A)/2,(Y+B)/2):c.moveTo((X+A)/2,(Y+B)/2)});const [x,y]=P[0],[a,b]=P[1];c.quadraticCurveTo(x*k,y*k+m,(x+a)/2*k,(y+b)/2*k+m);c.closePath()};for(const [k,f] of [[1.160,'#5ad8e860'],[1.080,'#8aeaf0a0'],[1.030,'#e8fbff'],[1,'#e0c084'],[.95,'#f6e2ac']]){c.save();if(k>.96){c.beginPath();c.rect(-220,k>1?-14:-24,440,140);c.clip()}weg(k,k>1?3:0);c.fillStyle=f;c.fill();c.restore()}for(let i=0;i<90;i++){const a=hash(i)*TAU,r=Math.sqrt(hash(i+40)),x=cos(a)*r*118,y=sin(a)*r*40;el(x,y,1.500,.8,i%3?'#d8ba74':'#fff6d8')}}
function haus(L){const g=1.8;
 bucht();
 // Garderoben
 const n=L>=4?6:4;for(let i=0;i<n;i++){const v=-1.650+i*.42,k=['#ff6a5a','#3ab0ff','#ffd24a','#5ac88a','#ff8ad0','#8a6aff'][i%6];if(v>.6)break;quader(-1.72,v,-1.38,v+.38,5,24,'#fff',{r:DUNK(k,.15)});wandR(-1.38,v+.38,24,()=>{for(let q=0;q<4;q++)rr(q*3.050,0,1.600,19,0,'#fff');rr(3,5,6.300,14,1,INK);rr(4,6,4.300,12.500,.6,'#fff4d0')});giebel(-1.76,v-.02,-1.34,v+.4,24,7,k,{g:'#fff'})}
 // Kiosk
 if(L>=2){quader(.75,-1.700,1.700,-1.050,5,27,'#fff',{r:'#d8e4ee'});wandL(.75,-1.050,27,()=>{for(let i=0;i<8;i++)rr(i*3.800,3,1.900,18,0,'#ff8a2a30');rr(2.500,8,25,10,1,INK);rr(4,9.500,22,7.500,.6,'#5a3a1a');for(let i=0;i<7;i++)pa(`M${1.500+i*4},5 l4,0 l0,4 q-2,3 -4,0Z`,i%2?'#fff':'#ff5a4a',INK,.9)});quader(.68,-1.780,1.780,-.980,27,31,'#ff8a2a',{r:'#c45a0a',t:'#ffb05a'});{const [x,y]=P3(1.225,-1.380,31);rr(x-22,y-20,44,16,3,INK);rr(x-20,y-18,40,12,2,'#0e6a9a');txt('LIDO',x,y-11.500,10.500,'#fff')}}
 schirm(.35,-1.25,'#ff5a4a');tuch(.62,-.95,'#3ab0ff');if(L>=2){schirm(1.45,-.35,'#3ab0ff');tuch(1.250,.02,'#ffd24a')}if(L>=3){tuch(-.95,.7,'#ff8ad0');schirm(-1.25,.35,'#ffd24a')}
 {const [x,y]=P3(.95,-.45,5);ballBunt(x,y-6,6)}
 // Rutschenturm mit Leiter
 const [u,v]=TU,H=L>=5?66:L>=3?56:48;for(const [a,b] of [[-.32,-.32],[.32,-.32],[-.32,.32],[.32,.32]]){const [x,y]=P3(u+a,v+b,5);ln(INK,5.500,x,y,x,y-H+4);ln('#e8eef8',2.800,x,y,x,y-H+4)}for(let z=16;z<H-6;z+=13){ln('#9aa6c0',1.800,...P3(u-.32,v+.32,z),...P3(u+.32,v+.32,z+11));ln('#9aa6c0',1.800,...P3(u+.32,v+.32,z),...P3(u+.32,v-.32,z+11))}
 quader(u-.42,v-.42,u+.42,v+.42,H-4,H,'#e8a02a',{t:'#ffd98a'});{const a=P3(u-.05,v+.44,H),b=P3(u-.3,v+.95,5);void a;void b}for(let i=0;i<=8;i++){const z=mix(5,H,i/8),[x,y]=P3(u+.44,v+mix(.5,.0,i/8),z);rr(x-5,y-1.500,10,3,1,INK);rr(x-4,y-.8,8,1.500,.6,'#fff')}
 for(const b of BAHNEN(L).reverse())zeichneBahn(b);
 {const p=[P3(u-.5,v+.5,H+24),P3(u+.5,v+.5,H+24),P3(u+.5,v-.5,H+24),P3(u-.5,v-.5,H+24)],s=P3(u,v,H+40);for(const [a,b] of [[-.4,.4],[.4,.4],[.4,-.4]]){const [x,y]=P3(u+a,v+b,H);ln(INK,3.600,x,y,x,y-24);ln('#fff',1.700,x,y,x,y-24)}fl('#e8344a',[p[0],p[1],s],1.700);fl('#b01a30',[p[1],p[2],s],1.700);ln(INK,3,...s,s[0],s[1]-13);pa(`M${s[0]+1},${s[1]-13} l13,4 l-13,5Z`,L>=6?'#ffd24a':'#fff',INK,1.300)}
 // Sprungturm
 if(L>=4){const [x,y]=P3(1.35,.75,5);ln(INK,7,x,y,x,y-40);ln('#dfe6f4',4,x,y,x,y-40);for(const [z,l] of [[20,24],[39,30]]){fl('#3a8af0',[[x-4,y-z],[x+4,y-z-3],[x+4-l*.9,y-z+l*.45],[x-4-l*.9,y-z+l*.45+3]],1.500)}}
 // Hochsitz des Bademeisters
 {const [x,y]=P3(.98,.62,5);for(const d of [-1,1]){ln(INK,4.400,x+d*9,y+2,x+d*5,y-25);ln('#fff',2.200,x+d*9,y+2,x+d*5,y-25)}for(const z of [6,13,20])ln('#e0243a',2,x-7,y-z+2,x+7,y-z+2);rr(x-9,y-28,18,5,1.500,INK);rr(x-7.700,y-27,15.400,3,1,'#e0243a');rr(x-8,y-47,3.500,20,1,INK);rr(x-7,y-46,1.600,18,.6,'#e0243a')}
 if(L>=6){const [x,y]=P3(u,v,H+30);glow(x,y,48,'#ffd24a',.4)}
}
const ballBunt=(x,y,r)=>{el(x,y+r*.8,r*1.200,r*.45,'#7a5a2040');el(x,y,r+1.500,r+1.500,INK);for(let i=0;i<6;i++){c.beginPath();c.moveTo(x,y);c.arc(x,y,r,i*TAU/6+.3,(i+1)*TAU/6+.3);c.closePath();c.fillStyle=['#ff4a4a','#fff','#3ab0ff','#fff','#ffd24a','#fff'][i];c.fill()}el(x-r*.3,y-r*.35,r*.25,r*.2,'#ffffffc0')};
// Ab Stufe 7: ein Turm, um den sich die Bahnen winden
function turm(H,g,q,A,B,L){const h=H-40,n=3+Math.round(q*2),K1=['#ffd24a','#3ab0ff','#ff4a7a','#5af08a','#b46aff'],w=[...Array(n).keys()],um=2.2+q*1.6,seg=[];for(const i of w){const r0=g*(15+(i%2)*4),N=Math.round(um*26);for(let j=0;j<N;j++){const f=k=>{const u=k/N,a=u*um*TAU+i*TAU/n,r=r0*(1+u*.75);return[cos(a)*r,-14-h*(1-u)*.94+sin(a)*r*.46,sin(a)]},a=f(j),b=f(j+1);seg.push({a,b,s:a[2],k:K1[i],j})}}
 el(0,-8,g*31,g*15,INK);el(0,-9,g*30,g*14,'#1a9ac8');el(0,-10,g*27,g*12,'#5ae0f0');
 const mal=l=>{for(const s of l)ln(INK,12,s.a[0],s.a[1],s.b[0],s.b[1]);for(const s of l){ln(DUNK(s.k,s.s<0?.4:.15),8.800,s.a[0],s.a[1],s.b[0],s.b[1]);ln(s.s<0?DUNK(s.k,.2):HELL(s.k,.28),4.400,s.a[0],s.a[1]-1,s.b[0],s.b[1]-1)}};mal(seg.filter(s=>s.s<0));
 zyl(0,-12,g*7,h,['#ffffff','#e8f2ff','#8aa0c8'],'#dff6ff');reihen(0,-12,g*7,g*7,h,6+Math.round(q*6),'#8adcff',[4,4],3);mal(seg.filter(s=>s.s>=0));
 {const y=-12-h;zyl(0,y,g*12,9,['#ffe27a','#ffb02a','#a86a08'],'#fff2c0');for(let i=0;i<9;i++){const a=Math.PI*(i/8);ln(INK,3,cos(a)*g*11,y-9+sin(a)*g*5,cos(a)*g*11,y-19+sin(a)*g*5);ln('#fff',1.500,cos(a)*g*11,y-9+sin(a)*g*5,cos(a)*g*11,y-19+sin(a)*g*5)}ringL(0,y-19,g*11,'#fff',2);ln(INK,5,0,y-10,0,y-40);ln('#fff',2.600,0,y-10,0,y-40);for(let i=0;i<8;i++)pa(`M0,${y-46} L${-g*9+i*g*2.250},${y-28} L${-g*9+(i+1)*g*2.250},${y-28}Z`,i%2?'#fff':L>=15?'#ffd24a':'#ff5a4a',INK,1.200)}}
// ===== Leben im Strandbad =====
const MEISTER=voll([2,1,0,0,2,2,3,5,3,3,3,0,0,0]);let pfiff=0,pfiffS='';
const RUFE=['Nicht rennen!','Erst duschen!','Kein Sprung vom Rand!','Fuss vom Gas!','Zwei Stunden nach dem Essen!','Handtuch ist keine Reservation!'];
function leben(L,A){const im=(d,m,r=1)=>kerlPic(d,r,m);
 if(L<=6){
  // Wer rutscht: die Bahn hinunter, dann ein Spritzer
  A(0,0,()=>{if(RM)return;BAHNEN(L).forEach((b,i)=>{const u=(t*.17+i*.37)%1.300;if(u<1){const n=b.p.length-1,j=min(n-1,Math.floor(u*u*n)),[x,y]=b.p[j];at(x,y+2,.42,()=>{c.save();c.beginPath();c.rect(-60,-120,120,106);c.clip();put(im(npcD(i*13+Math.floor((t*.17+i*.37)/1.300)*7%90),'froh'),0,-44);c.restore()})}else{const q=(u-1)/.3,[x,y]=b.p.at(-1);for(let k=0;k<9;k++){const a=k/8*Math.PI,r=q*22;c.globalAlpha=1-q;el(x+cos(a)*r,y-sin(a)*r*1.100+q*q*14,3.200*(1-q)+1,3.200*(1-q)+1,'#fff')}c.globalAlpha=1}})});
  A(.98,.63,()=>{const p=pfiff>t;at(0,-31,KS*.88,()=>{put(im(MEISTER,p?'wut':'da',-1),0,-44);ln('#e0243a',2,-7,-36,0,-26,7,-36);el(0,-25,3,3,INK);el(0,-25,2,2,'#ffd24a')});if(p){const s=pfiffS;c.font='800 11px system-ui,sans-serif';const b=c.measureText(s).width+16;rr(-b/2-2,-108,b+4,23,9,INK);rr(-b/2,-106,b,19,7,'#fff');c.fillStyle='#1a1028';c.textAlign='center';c.textBaseline='middle';c.fillText(s,0,-96)}else if(!RM&&Math.floor(t/17)!==leben.k){leben.k=Math.floor(t/17);if(hash(leben.k)>.45){pfiff=t+3;pfiffS=RUFE[leben.k%RUFE.length]}}});
  for(const [i,[u,v]] of [[1.15,2.95],[2.1,2.250],[2.9,1.5]].slice(0,L>=3?3:2).entries())A(u+sin(t*.3+i)*.12,v,()=>{const y=sin(t*2+i)*1.200;el(0,0,13,5,'#ffffff80');at(0,8+y,KS*.8,()=>{c.save();c.beginPath();c.rect(-60,-120,120,86);c.clip();put(im(npcD(i*17+60),'froh'),0,-44);c.restore()});el(0,1,11,3.500,'#5ad8ec')});
  if(L>=4&&!RM)A(1.35,.75,()=>{const u=(t*.13)%1;if(u>.24)return;const q=u/.24,x=-26-q*26,y=-44-sin(q*Math.PI)*20+q*62;c.save();c.translate(x,y);c.rotate(-q*7);at(0,20,.4,()=>put(im(npcD(88),'froh'),0,-44));c.restore()})}
 if(winter()&&!RM)A(1.9,2,()=>{for(let i=0;i<7;i++){const q=(t*.16+i/7)%1;c.globalAlpha=(1-q)*.32;el((i-3)*26+sin(t+i)*6,-q*46,12+q*12,8+q*9,'#fff')}c.globalAlpha=1})}
// ===== Rutschen =====
const TYP=[{n:'Gelbe Welle',ab:1,k:['#ffd24a','#ffb81c'],l:520,v0:20,v1:34,kurve:.030,rohr:0,f:1},{n:'Blaue Röhre',ab:3,k:['#3ab0ff','#1a86e0'],l:680,v0:24,v1:42,kurve:.036,rohr:1,f:1.6},{n:'Rote Rakete',ab:6,k:['#ff5a4a','#e0243a'],l:840,v0:28,v1:52,kurve:.042,rohr:0,f:2.4},{n:'Goldspirale',ab:10,k:['#ffe27a','#ffb01c'],l:1000,v0:30,v1:60,kurve:.046,rohr:1,f:3.4}];
const RO=5.200;let R=null;
const kurve=z=>{const y=R.T;return y.kurve*(sin(z*.021+R.s)*.75+sin(z*.047+R.s*2.100)*.55)*min(1,z/50)*min(1,max(0,(y.l-z)/30))},neigung=z=>.0045*sin(z*.033+R.s);
function dinge(){const T=R.T,l=[];for(let z=46;z<T.l-26;z+=T.rohr?13:14){const r=Math.random(),lim=T.rohr?2.2:.95,a=(Math.random()*2-1)*lim;if(r<.52){const n=2+Math.floor(Math.random()*3),d=(Math.random()-.5)*.24;for(let i=0;i<n;i++)l.push({z:z+i*3.200,a:clamp(a+d*i,-lim,lim),k:'blu'})}else if(r<.86)l.push({z,a,k:Math.random()<.6?'ente':'kind',d:npcD(Math.floor(Math.random()*300))});else l.push({z,a,k:'turbo'})}return l.sort((a,b)=>b.z-a.z)}
function los(i){if(mode==='dialog')stadt();audio();const T=TYP[i];R={i,T,s:Math.random()*9,z:0,v:0,a:0,da:0,t:-2.6,pkt:0,treffer:0,combo:0,steuer:0,tasten:{},wort:null,ende:0,X:0,wk:0,spr:[]};R.d=dinge();mode='rutsche';document.body.classList.add('rutscht');SND.hallo()}
function heim(){R=null;mode='stadt';document.body.classList.remove('rutscht');stadt()}
const verdient=n=>{const h=S.lido={...S.lido},d=new Date().toDateString();if(h.tag!==d){h.tag=d;h.heute=0}if(h.heute>std()*1.500+60)n=max(1,Math.round(n*.2));h.heute+=n;S.blu+=n;return n};
function ziel_(raus){const T=R.T,r=R,note=raus?0:clamp(Math.round((r.pkt/max(1,r.moegl)*9+2)-r.treffer*.8),1,10),n=raus?0:verdient(max(2,Math.round(std()*.010*T.f*note)));const best=(S.lido?.best||{})[r.i]||0;S.lido={...S.lido,best:{...S.lido?.best,[r.i]:max(best,note)}};S.stat.rutsch=(S.stat.rutsch||0)+1;LH.ziel(S,'rutsch',1);save();hud();const spruch=raus?'«Rausfliegen ist hier verboten!»':note>=9?'«Das war sauber. Trotzdem: nicht rennen.»':note>=6?'«Nicht schlecht. Haare nass?»':note>=3?'«Die Ente möchte sich beschweren.»':'«Du bleibst heute im Nichtschwimmer.»',i=r.i;
 dialog(mitBl('<div class="haik"><img alt="" src="'+portrait('bademeister',()=>at(150,293,3.400,()=>kerl(MEISTER,null,{m:'da'})))+'"><div><h2>'+(raus?'Raus!':'Note '+note)+'</h2><p>'+spruch+'</p></div></div>'+(n?'<div class="num">+'+fmt(n)+' '+bl+'</div>':'')),[['Nochmal',()=>los(i),'big'],['Andere Bahn',wahl],['ZURÜCK',heim]]);document.body.classList.remove('rutscht');R=null;raus||note<6?SND.nein():SND.fertig()}
function schritt(dt){const r=R,T=r.T;r.t+=dt;if(r.wort&&(r.wort.t+=dt)>1)r.wort=null;for(const q of r.spr){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=500*dt}r.spr=r.spr.filter(q=>q.t<.7);if(r.t<0)return;
 if(r.ende){r.ende+=dt;if(r.ende>1.900)ziel_(r.raus);return}
 const soll=mix(T.v0,T.v1,min(1,r.z/T.l*1.200))+(r.turbo>0?16:0);r.turbo=max(0,(r.turbo||0)-dt);r.stopp=max(0,(r.stopp||0)-dt);r.v+=(soll*(r.stopp>0?.55:1)-r.v)*min(1,dt*1.600);r.z+=r.v*dt;
 const st=(r.tasten.ArrowRight||r.tasten.d?1:0)-(r.tasten.ArrowLeft||r.tasten.a?1:0)||r.steuer,k=kurve(r.z);r.da+=(-9.500*sin(r.a)-k*r.v*r.v*.105*cos(r.a)+st*13.500)*dt;r.da*=1-min(1,dt*1.700);r.a+=r.da*dt;
 if(T.rohr){if(r.a>Math.PI)r.a-=TAU;if(r.a<-Math.PI)r.a+=TAU}else if(abs(r.a)>1.420){r.raus=1;r.ende=.01;r.fx=Math.sign(r.a);r.wort={s:'AAAAH!',t:0};SND.platsch();return}
 for(const o of r.d){if(o.weg||o.z>r.z+1.600||o.z<r.z-1.200)continue;let d=abs(o.a-r.a);if(d>Math.PI)d=TAU-d;if(d>.36)continue;o.weg=1;const [x,y]=r.ich||[W/2,HH*.7];
  if(o.k==='blu'){r.pkt++;r.combo++;tone(520*2**(min(14,r.combo)/12),.12,0,'triangle',.13);for(let i=0;i<5;i++)r.spr.push({x,y:y-20,vx:(Math.random()-.5)*220,vy:-120-Math.random()*160,t:0,k:'#8af07a',r:3})}
  else if(o.k==='turbo'){r.turbo=1.600;r.wort={s:'TURBO!',t:0};noise(.5,0,.3,900,3600,.8)}
  else{r.treffer++;r.combo=0;r.stopp=.8;r.da+=(r.a>=o.a?1:-1)*3.500;shake=.2;r.wort={s:o.k==='ente'?'QUAAAK!':'HEY!',t:0};o.k==='ente'?(tone(520,.12,0,'square',.12,300),tone(480,.14,.13,'square',.12,260)):SND.nein();for(let i=0;i<14;i++)r.spr.push({x,y:y-10,vx:(Math.random()-.5)*360,vy:-150-Math.random()*220,t:0,k:i%2?'#fff':'#bfeaff',r:4})}}
 if(r.z>=T.l){r.ende=.01;SND.platsch();r.wort={s:'PLATSCH!',t:0}}}
// Zwei wiederholbare Panoramen pro Jahreszeit. Die Kurve verschiebt nur den Ausschnitt.
function panoramaBahn(dunkel,schnee){
 return pic('lidoBerg'+dunkel+schnee,640,168,1.35,()=>{
  c.translate(-320,-84);
  const fels=dunkel?'#202d56':'#587ca2',licht=dunkel?'#41527a':'#a0c9dc';
  fl(dunkel?'#38446c':'#a7cddd',[[0,73],[61,89],[122,39],[202,94],[305,51],[383,108],[545,26],[603,77],[640,73],[640,168],[0,168]],0);
  for(const [x,y,h] of [[98,101,64],[233,84,80],[382,112,55],[518,103,64]]){
    const P=(a,b)=>[x+h*a,y+h*b];
    fl(fels,[P(-1.45,1),P(-.53,-.19),P(-.32,-.15),P(0,-.83),P(.36,-.22),P(.48,-.36),P(1.58,1)],0);
    fl(licht,[P(-1.45,1),P(-.53,-.19),P(-.32,-.15),P(0,-.83),P(-.08,.14),P(-.46,.46),P(-.35,.03)],0);
    fl(dunkel?'#90aad2':'#fffaf3',[P(-.32,-.15),P(0,-.83),P(.36,-.22),P(.18,-.31),P(.13,-.13),P(0,-.56),P(-.11,schnee?.08:-.28)],0);
  }
  for(let i=0;i<80;i++){
   const x=i*8,y=128+sin(x*TAU/320)*14+hash(i)*5,h=5+hash(i+7)*17;
   rr(x,y,9,168-y,0,dunkel?'#112842':'#285e68');
   fl(dunkel?'#1b364c':'#387271',[[x-7,y+7],[x,y-h],[x+7,y+7]],0);
   if(schnee)fl(dunkel?'#718eb7':'#d2edf7',[[x-4,y-h*.44],[x,y-h],[x+4,y-h*.38]],0);
  }
  for(const [x0,n] of [[12,3],[138,5],[306,2],[415,4],[556,3]]){
   for(let j=0;j<n;j++){
     const x=x0+j*20,y=162,h=11+hash(x)*14,w=7+hash(x+18)*5,kirche=x0===138&&j===2;
     rr(x-w,y-h,w*2,h,0,dunkel?'#42536c':['#f5cc94','#ffc485','#fef6d7'][j%3]);
     rr(x+w*.38,y-h,w*.62,h,0,'#34235438');
     fl(schnee?'#e0f6ff':dunkel?'#201d42':'#a44e3c',[[x-w-2,y-h],[x-w+5,y-h-7],[x+w-6,y-h-7],[x+w+2,y-h]],0);
     if(kirche){
       rr(x-5,y-h-20,10,21,0,dunkel?'#698393':'#ffedbd');
       fl('#176b66',[[x-7,y-h-20],[x,y-h-39],[x+7,y-h-20]],0);
       el(x,y-h-14,3.4,3.4,'#ffe082');
     }
     for(let u=-1;u<=1;u++)for(let k=y-h+3;k<y-3;k+=6)rr(x+4*u-1,k,2,3,.3,dunkel?'#ffe095':'#45637c');
   }
  }
  rr(0,161,640,7,0,dunkel?'#122648':'#d9c7a0');
 });
}
function himmel(hy,kx,n){
 const h=min(hy*.91,W*.46),breite=h*640/168,x=W*.76,y=hy*.29;
 glow(x,y,h*.38,n>.5?'#dbe8ff':'#fff7b4',.42);
 el(x,y,h*.091,h*.091,n>.5?'#fff8e6':'#fff3b5');
 if(n>.3)for(let i=0;i<26;i++)el(hash(i)*W,hash(i*5)*hy*.64,1.1,1.1,'#f1f7ff');
 const schnee=winter(),dx=RM?0:kx*.68;
 for(const [d,alpha] of [[0,1],[1,n]]){
   if(!alpha||!d&&n===1)continue;
   const im=panoramaBahn(d,schnee);c.globalAlpha=alpha;
   for(let u=((dx%breite)+breite)%breite-breite;u<W;u+=breite)c.drawImage(im,u,hy-h,breite+.65,h+.5)
 }
 c.globalAlpha=1;
}
// Nur die beiden Streifenfarben pro Segment berechnen, nicht für jede Tiefenscheibe.
function material(T,m,M){
 return T.k.map(k=>Array.from({length:m},(_,j)=>{
   const h=cos(-M+(j+.5)*2*M/m);
   return h>0?HELL(k,.08+.22*h):DUNK(k,.18-.22*h);
 }));
}
function bild(dt){if(!R)return;schritt(dt);if(!R)return;const r=R,T=r.T,hoch=HH>W,F=hoch?min(W*1.050,HH*.95):HH*.76,hy=HH*(hoch?.36:.23);c.setTransform(K,0,0,K,0,0);if(shake>0&&!RM)c.translate((Math.random()-.5)*shake*30,(Math.random()-.5)*shake*22);
 // Himmel, Berge, See
 const n=nacht();c.fillStyle=lin(0,0,0,hy+40,mixH('#4ab4f0','#0a1236',n),mixH('#d8f4ff','#3a3a7a',n));c.fillRect(-20,-20,W+40,hy+60);const kx=-kurve(r.z+30)*900-r.s*20;himmel(hy,kx,n);
 c.fillStyle=lin(0,hy,0,HH,mixH('#2a9ac8','#0e2a5a',n),mixH('#0e5a90','#081a3a',n));c.fillRect(-20,hy,W+40,HH-hy+20);for(let i=0;i<40;i++){const q=(hash(i)+t*.05*(1+hash(i+3)))%1;rr(hash(i+9)*W,hy+q*q*(HH-hy),8+q*50,1.500+q*2,1,'#ffffff30')}
 // Scheiben der Bahn von hinten nach vorne
 const N=48,D0=5.600,step=1.900,basis=Math.floor(r.z/step)*step-step,KX=sin(r.a)*RO*(hoch?.72:.35),KY=(1-cos(r.a))*RO*(T.rohr?.62:.3),sl=[];let dx=0,x=0,dy=0,y=0;const cam_=4.300;for(let i=0;i<N;i++){const z=basis+i*step,d=z-r.z+D0;if(i){dx+=kurve(z)*step;x+=dx*step;dy+=neigung(z)*step;y+=dy*step}const s=F/max(1.400,d);sl.push({z,d,s,cx:W/2+(x-KX)*s,cy:hy+(cam_+KY+y+d*.045)*s-RO*s})}
 // Kamera lehnt sich mit
 const kipp=clamp(r.a*.2,-.35,.35);c.save();c.translate(W/2,HH*.55);c.rotate(-kipp*.55);c.translate(-W/2,-HH*.55);
 const M=T.rohr?Math.PI:1.420,m=T.rohr?14:9,pt=(q,a)=>[q.cx+sin(a)*RO*q.s,q.cy+cos(a)*RO*q.s],d_=r.d.filter(o=>!o.weg&&o.z>r.z-2.500&&o.z<r.z+N*step-4);let o_=0;const farben=r.farben??=material(T,m,M),dunst=mixH('#bfe6f4','#1a2450',n);
 const objekt=(o,q)=>{const s=q.s,[X,Y]=pt(q,o.a);if(s*.02<.05)return;c.save();c.translate(X,Y);c.rotate(-o.a);const g=s*.029;c.scale(g,g);if(o.k==='blu'){el(0,0,17,5,'#0003');c.translate(0,-18+sin(t*6+o.z)*3);c.scale(1.500,1.500);bluete()}else if(o.k==='turbo'){for(let i=0;i<3;i++)pa(`M${-20},${4-i*13} L0,${-10-i*13} L20,${4-i*13} L20,${-3-i*13} L0,${-17-i*13} L-20,${-3-i*13}Z`,(Math.floor(t*10)+i)%3?'#fff':'#5af08a',INK,2)}else if(o.k==='ente'){el(0,2,24,7,'#0003');pa('M-24,-8 C-28,-24 -8,-26 2,-20 C8,-24 24,-24 25,-12 C24,4 -20,6 -24,-8Z','#ffd83a',INK,3);el(13,-30,13,12,INK);el(13,-30,10.500,9.800,'#ffe45a');pa('M22,-31 L36,-27 L23,-23Z','#ff8a2a',INK,2);el(15,-33,2.600,2.900,INK);el(16,-34,.9,1,'#fff')}else{el(0,0,30,9,'#0003');el(0,-8,30,13,INK);el(0,-9,27,11,'#ff5ad0');for(let i=0;i<4;i++)rr(-24+i*13,-13,6,9,2,'#fff');c.save();c.beginPath();c.rect(-60,-130,120,122);c.clip();c.scale(1.150,1.150);put(kerlPic(o.d,-1,'schock'),0,-38);c.restore()}c.restore()};
 const teil=(i,von,bis)=>{const a=sl[i],b=sl[i-1];for(let j=von;j<bis;j++){const w0=-M+j*2*M/m,w1=-M+(j+1)*2*M/m,p=[...pt(a,w0),...pt(a,w1),...pt(b,w1),...pt(b,w0)],h=cos((w0+w1)/2),streif=Math.floor(a.z/step/2)%2,nebel=i/N,f=farben[streif][j];c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[2],p[3]);c.lineTo(p[4],p[5]);c.lineTo(p[6],p[7]);c.closePath();c.fillStyle=f;c.fill();c.strokeStyle=f;c.lineWidth=.8;c.stroke();if(i<22&&abs(j+.5-m/2)<2.1&&j!==Math.floor(m/2)){
    c.strokeStyle='#ffffff7a';c.lineWidth=clamp(a.s*.026,.55,3);
    c.beginPath();c.moveTo(p[0],p[1]);c.lineTo(p[6],p[7]);c.stroke();
   }
   if(j===Math.floor(m/2)&&h>.6){c.globalAlpha=RM?.42:.43+.13*sin(a.z*1.3-t*5);c.fillStyle='#dff8ff';c.fill();c.globalAlpha=1}if(nebel>.75){c.globalAlpha=(nebel-.75)*2.6;c.fillStyle=dunst;c.fill();c.globalAlpha=1}}
  if(!T.rohr)for(const s of [-1,1]){const A=pt(a,s*M),Q=pt(b,s*M);ln(INK,max(2,a.s*.05),...A,...Q);ln(HELL(T.k[0],.5),max(1,a.s*.028),...A,...Q)}else if(Math.floor(a.z/step)%5===0){c.beginPath();c.arc(a.cx,a.cy,RO*a.s,0,TAU);c.strokeStyle='#ffffffb0';c.lineWidth=max(1.500,a.s*.03);c.stroke()}};
 // Wasser am Ende
 let boden=0;for(let i=N-1;i>0;i--){const a=sl[i];if(a.d<1.500)continue;if(a.z>T.l+2){if(!boden){boden=1}continue}if(boden===1){boden=2;const q=sl[min(N-1,i+1)];el(q.cx,q.cy+RO*q.s,RO*q.s*2.600,RO*q.s*.8,'#5ae0f0');el(q.cx,q.cy+RO*q.s,RO*q.s*1.900,RO*q.s*.5,'#bff6ff')}
  teil(i,0,m);while(o_<d_.length&&d_[o_].z>=a.z-step*.5){objekt(d_[o_],a);o_++}
  // Eigene Figur im Schwimmring
  if(i>0&&sl[i-1].z<=r.z+1e-6&&a.z>r.z-1e-6||i===1){if(r.gez!==t){r.gez=t;const s=F/D0,q={cx:W/2-KX*s,cy:hy+(cam_+KY+D0*.045)*s-RO*s,s};let [X,Y]=pt(q,r.a);r.ich=[X,Y];const fl_=r.ende?(r.raus?{x:r.fx*r.ende*W*.5,y:-sin(min(1,r.ende/1.500)*Math.PI)*HH*.34+r.ende*r.ende*HH*.1}:{x:0,y:-sin(min(1,r.ende/.8)*Math.PI)*HH*.1}):{x:0,y:0};c.save();c.translate(X+fl_.x,Y+fl_.y);c.rotate(-r.a+(r.raus?r.ende*7*r.fx:clamp(r.da*.05,-.3,.3)));const g=s*.0255;c.scale(g,g);if(!r.ende)el(0,3,34,10,'#0004');if(r.v>20&&!r.ende)for(let j=0;j<8;j++){const e=(t*3+j/8)%1;c.globalAlpha=1-e;for(const w of [-1,1])el(w*(26+e*26),4+e*8-sin(e*3)*16,4*(1-e)+1.500,4*(1-e)+1.500,'#fff')}c.globalAlpha=1;el(0,-9,35,16,INK);el(0,-10,32,14,lin(0,-24,0,4,'#ffaca3','#ff4048','#961d34'));for(let j=0;j<5;j++)rr(-30+j*14,-16,7,12,2.500,'#fff');c.save();c.beginPath();c.rect(-90,-190,180,184);c.clip();c.scale(1.300,1.300);const d=ichD(),mimik=r.stopp>0||r.raus?'schock':'froh',links=r.a<0;
 const figur=pic('lidoIch'+d.join('.')+mimik+links,124,172,3,()=>{c.translate(0,44);kerl(d,links?null:1/FRN,{m:mimik})});
 put(figur,0,-38);c.restore();c.beginPath();c.ellipse(0,-10,32,14,0,.15,Math.PI-.15);c.strokeStyle='#ff4a4a';c.lineWidth=9;c.stroke();c.setLineDash([9,13]);c.strokeStyle='#fff';c.stroke();c.setLineDash([]);c.restore()}}}
 c.restore();r.gez=0;r.moegl??=max(1,r.d.filter(o=>o.k==='blu').length*.8);
 if(r.ende&&!r.raus){const u=min(1,r.ende/1.100);for(let i=0;i<26;i++){const a=Math.PI*(i+.5)/26,q=u*(.7+hash(i)*.6);c.globalAlpha=1-u;el(W/2+cos(a)*q*W*.6,HH*.78-sin(a)*q*HH*.6+u*u*HH*.4,10*(1-u)+4,10*(1-u)+4,i%3?'#fff':'#8aeaf4')}c.globalAlpha=1}
 for(const q of r.spr){c.globalAlpha=1-q.t/.7;el(q.x,q.y,q.r,q.r,q.k)}c.globalAlpha=1;
 // Anzeige
 {const b=min(W-150,300),X=W/2-b/2,Y=hoch?30:24;rr(X-3,Y-9,b+6,18,9,INK);rr(X,Y-6,max(8,b*min(1,r.z/T.l)),12,6,'#ffd24a');at(X+b*min(1,r.z/T.l),Y+2,.5,()=>{el(0,-2,20,20,INK);el(0,-2,16,16,'#ff4a4a');el(0,-2,7,7,'#fff')});txt(String(r.pkt),W-14,Y+1,20,'#fff','right',4);at(W-24-c.measureText(String(r.pkt)).width,Y+4,.62,bluete)}
 if(r.t<0){const q=Math.ceil(-r.t),e=-r.t%1;txt(q>2?T.n:String(q),W/2,HH*.42,q>2?passt(T.n,W-50,46):90*(.8+e*.4),'#ffe27a','center',9);for(const s of [-1,1])pa(`M${W/2+s*(W*.34)},${HH*.72} l${-s*22},-16 l0,32Z`,'#fff',INK,3)}
 if(r.wort){const u=r.wort.t;c.globalAlpha=min(1,(1-u)*4);txt(r.wort.s,W/2,HH*.24,passt(r.wort.s,W-50,54)*(u<.1?.6+u*4:1),'#ffe27a','center',9);c.globalAlpha=1}}
function wahl(){const L=S.geb.lido.lv;document.body.classList.remove('rutscht');dialog('<h2>Rutschbahnen</h2><div class="boote bahnen">'+TYP.map((b,i)=>{const z=L<b.ab,n=(S.lido?.best||{})[i];return'<button data-b="'+i+'"'+(z?' disabled':'')+' class="'+(z?'':'mein')+'" style="--a:'+b.k[0]+';--b:'+b.k[1]+'"><i></i><b>'+b.n+'</b><small>'+(z?'ab Stufe '+b.ab:n?'Beste Note '+n:'Rutschen')+'</small></button>'}).join('')+'</div>',[['ZURÜCK',()=>{mode='stadt';hausDialog('lido')}]],'breit');for(const e of $('box').querySelectorAll('[data-b]'))e.onclick=()=>los(+e.dataset.b)}
const knopf=()=>'<button id="insLido">Rutschen</button>';
document.head.insertAdjacentHTML('beforeend','<style>body.rutscht #hud,body.rutscht #zoom,body.rutscht #nav,body.rutscht #alles,body.rutscht #meld,body.rutscht header{display:none!important}.bahnen i{display:block;width:100%;height:58px;background:repeating-linear-gradient(115deg,var(--a) 0 16px,var(--b) 16px 32px)}#rx{display:none;position:fixed;z-index:5;top:calc(env(safe-area-inset-top,0px) + 8px);left:max(10px,env(safe-area-inset-left,0px));width:44px;height:44px;border-radius:14px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;font:900 19px system-ui;box-shadow:0 3px 0 #14213f}body.rutscht #rx{display:block}</style>');
document.body.insertAdjacentHTML('beforeend','<button id="rx" aria-label="Aufhören">✕</button>');$('rx').onclick=()=>{if(R){SND.ui();heim()}};
cv.addEventListener('pointerdown',e=>{if(mode!=='rutsche'||!R)return;audio();R.steuer=ort(e)[0]<W/2?-1:1;R.fi=e.pointerId});cv.addEventListener('pointermove',e=>{if(mode==='rutsche'&&R?.steuer&&R.fi===e.pointerId)R.steuer=ort(e)[0]<W/2?-1:1});for(const k of ['pointerup','pointercancel'])cv.addEventListener(k,e=>{if(R&&R.fi===e.pointerId)R.steuer=0});
addEventListener('keydown',e=>{if(mode!=='rutsche'||!R)return;if(e.key==='Escape')return heim();if(/^Arrow|^[ad]$/.test(e.key)){e.preventDefault();R.tasten[e.key]=1}});addEventListener('keyup',e=>{if(R)R.tasten[e.key]=0});
// Ufer beim Strandbad: Liegewiese statt Quai, Sand bis ins flache Wasser, Floss mit Rutsche im See
function strand(){put(pic('strand'+(+winter()),480,330,min(2,max(1.3,K)),()=>{c.translate(-1480,-420);const u=x=>hoehe(rathausquai,x),l=[],m=[],n=[],o=[];for(let x=1290;x<=1680;x+=10){const q=sin((x-1290)/390*Math.PI),w=sin(x*.05)*4;l.push([x,u(x)-44*Math.min(1,q*3)]);const e=min(1,q*5);m.push([x,u(x)-10*e-6*q]);n.push([x,u(x)+(4+w)*e+36*q]);o.push([x,u(x)+(14+w)*e+66*q])}const f=(a,b,k)=>fl(k,[...a,...[...b].reverse()],0);f(m,o,'#6adcea80');f(m,n.map(([x,y])=>[x,y+7]),'#d8f8ff');f(l,n,'#e6ca8e');f(l,n.map(([x,y])=>[x,y-6]),'#f6e2ac');f(l,m,winter()?'#e4f0f4':'#8ccc6a');
  for(let i=0;i<60;i++){const x=1310+hash(i)*350,y=u(x)-40+hash(i+9)*30;rr(x,y,2,4,1,winter()?'#b8d0dc':'#5aa84a')}for(let i=0;i<12;i++){const x=1320+i*29,y=u(x)-24+(i%3)*7;if(abs(x-1475)<62)continue;fl(['#ff5a4a','#3ab0ff','#ffd24a','#ff8ad0','#5ac88a'][i%5],[[x-9,y],[x,y-4.500],[x+9,y],[x,y+4.500]],1.200);ln('#ffffffb0',1.500,x-5,y+2,x+4,y-2.500)}
  // Hecke zur Strasse, Bäume
  for(let i=0;i<26;i++){const x=1296+i*15,y=u(x)-46;el(x,y,9,8,'#24614a');el(x,y-2,8,6,'#5ab04a');if(winter())el(x-1,y-5,6,2.600,'#fff')}
  // Beachvolleyball
  {const x=1620,y=u(1620)+4;for(const d of [-20,20]){ln(INK,3.600,x+d,y+d*.5,x+d,y+d*.5-24);ln('#fff',1.700,x+d,y+d*.5,x+d,y+d*.5-24)}for(let i=0;i<4;i++)ln('#fff',.9,x-20,y-34+i*3.500,x+20,y-14+i*3.500);for(let i=0;i<9;i++)ln('#fff',.7,x-20+i*5,y-34+i*2.500,x-20+i*5,y-23.500+i*2.500)}
 }),1480,420);const b=sin(t*1.300)*1.600;at(1600,500+b,1,()=>{el(0,8,40,14,'#0a305a50');fl('#8a5a30',[[-36,0],[0,-17],[36,0],[0,17]],1.600);fl('#d8a868',[[-36,-4],[0,-21],[36,-4],[0,13]],1.600);for(let i=1;i<6;i++)ln('#8a5a3080',1,-36+i*6,-4-i*2.800,i*6,13-i*2.800);ln(INK,4,8,-6,8,-30);ln('#fff',2,8,-6,8,-30);ln(INK,4,18,-10,18,-30);ln('#fff',2,18,-10,18,-30);pa('M4 -30 L22 -30 C14 -24 -6 -12 -24 0',null,INK,9);pa('M4 -30 L22 -30 C14 -24 -6 -12 -24 0',null,'#3ab0ff',5.500)});
 for(let i=0;i<16;i++){const u=i/15,x=mix(1318,1650,u),y=mix(438,430,u)+sin(u*Math.PI)*62+sin(t*2+i)*1.200;el(x,y,3.200,2.600,INK);el(x,y-.4,2.300,1.800,i%2?'#ff4a4a':'#fff')}}
return{strand,haus,turm,leben,bild,wahl,los,knopf,TYP,get R(){return R}}})();
