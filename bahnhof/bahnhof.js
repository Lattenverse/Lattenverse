// Bahnhof: altes Portal vor der Glashalle, Perrons und Gleise nach Süden. Alle zehn Minuten kommt ein Zug mit Gästen, die Blüten bringen.
// S.zug merkt sich die Nummer des letzten Zuges, bei dem abgeholt wurde.
window.BAHNHOF=(()=>{
'use strict';
const TAKT=6e5,HALT=24e4,nr=j=>Math.floor(j/TAKT),da=()=>!!S&&jetzt()%TAKT<HALT&&S.zug!==nr(jetzt()),std=()=>KR.std(S,LH);
function gaeste(){audio();S.zug=nr(jetzt());const n=max(6,Math.round(std()*.05*(1+.04*BON_())));S.blu+=n;S.stat.zug=(S.stat.zug||0)+1;const [x,y]=P3(...ORT.bahnhof);gewinn(n,x,y-70);pfiff();save();hud();return true}
const BON_=()=>(S.geb.bahnhof?.lv||1)-1,pfiff=()=>{tone(1180,.5,0,'square',.07,1240);tone(1480,.5,0,'square',.05,1550);noise(.6,.1,.18,2600,900,.8)};
// ===== Zug =====
// Zwei feste Wagenbilder. Nur Bremsdunst und Licht folgen der Einfahrt.
function zugTeil(lok){
 return pic('zugWagen'+lok,116,126,min(2,K*1.25),()=>{
  c.translate(0,23);c.scale(1.7,1.7);
  const l=.68,b=l*64;
  quader(-.61,-.16,.61,.16,3,8,'#29344d');
  for(const u of [-.51,-.37,.37,.51]){
   const [x,y]=P3(u,.2,3);el(x,y,3.1,3.5,INK);el(x,y,1.85,2,'#6b8098');el(x,y,.84,.9,'#c6d4df');
  }
  quader(-l,-.2,l,.2,6,24,'#eef4fd',{r:lok?'#d42036':'#677890',t:'#c3d0df'});
  quader(-.54,-.13,.5,.13,24,25.5,'#798ba2',{t:'#e0e8ed'});
  for(let j=0;j<6;j++)ln('#60738a',.7,...P3(-.44+j*.067,-.09,25.5),...P3(-.44+j*.067,.09,25.5));
  if(lok){
   ln(INK,1.2,...P3(.38,0,25),...P3(.02,0,30),...P3(.33,0,34));
   ln('#78212c',1.5,...P3(.23,0,34),...P3(.44,0,34));
  }
  wandL(-l,.2,24,()=>{
   rr(0,1,b,1.5,0,'#e12b45');rr(0,12,b,5,0,'#ce1938');
   rr(0,3,b,8,0,'#1c2b42');
   for(let i=0;i<6;i++){
    const x=1.6+6.94*i;rr(x,4,5.8,5.7,.7,lin(x,4,x+5,9,'#e4f9ff','#538bb3','#345a7d'));
    ln('#fef4cc',.75,x+.4,4.5,x+5,4.5);
   }
   for(const x of (lok?[8]:[6,31])){
    rr(x,2.7,7.4,14.7,.6,INK);rr(x+.6,3.4,6.2,13.4,.5,'#fafbf3');
    for(const u of [x+1,x+4.1])rr(u,4,2.25,5.7,.3,'#346485');
    ln('#233143',.6,x+3.7,3.6,x+3.7,17);rr(x,17.1,7.4,.7,0,'#ffcc45');
   }
   if(lok)fl('#df1c38',[[28,16.8],[40,10],[40,1],[b,1],[b,17]],0);
   for(let j=0;j<3;j++)rr(-1.8+j*.82,1,.5,15,0,'#495668');
  });
  wandR(l,.2,24,()=>{
   rr(.6,1,11.6,10,1.8,INK);rr(1.5,2,9.8,7,1.3,lin(2,2,10,9,'#c4efff','#1f3f69'));
   ln(INK,.8,6.4,2,6.4,9);rr(2,15.6,9,1.8,.5,INK);
   for(const x of [2.7,10.1]){el(x,13,1.9,1.9,INK);el(x,13,1.35,1.35,lok?'#fff8bf':'#d93a4d')}
  });
 });
}
// Gleise vom Perron schräg nach rechts unten aus der Stadt hinaus
const G0=[800,1506],GL=[0,1],bahnP=(i,s)=>[G0[0]+i*-34+s*2,G0[1]+i*17+s];
function gleise(){put(pic('gleise',640,330,min(1.8,max(1.2,K)),()=>{c.translate(-1010,-1640);for(const i of GL){for(let s=-4;s<220;s+=7){const [x,y]=bahnP(i,s);ln('#5a4a3a',5,x-13,y+6.500,x+13,y-6.500)}for(const d of [-1,1]){const A=bahnP(i,-6),B=bahnP(i,224);ln(INK,4,A[0]+d*7,A[1]-d*3.500,B[0]+d*7,B[1]-d*3.500);ln('#b8c4d8',2,A[0]+d*7,A[1]-d*3.500-1,B[0]+d*7,B[1]-d*3.500-1)}}for(const s of [40,110,180]){const [x,y]=bahnP(0,s),[a,b]=bahnP(1,s),X=x+22,Y=y-11,V=a-22,Z=b+11;for(const [q,r] of [[X,Y],[V,Z]]){ln(INK,5,q,r,q,r-62);ln('#8a94ac',2.600,q,r,q,r-62)}ln(INK,4.500,X,Y-60,V,Z-60);ln('#8a94ac',2.200,X,Y-60,V,Z-60)}}),1010,1640);
 if(!S)return;const j=jetzt()%TAKT/1e3,H=HALT/1e3;let s=null;if(j<9)s=mix(230,24,1-(1-j/9)**2);else if(j<H)s=24;else if(j<H+9)s=mix(24,230,((j-H)/9)**2);for(const [i,q] of [[0,s],[1,Math.floor(jetzt()/TAKT)%2?null:120+sin(t*.05)*70]]){if(q===null)continue;for(let w=2;w>=0;w--){const [x,y]=bahnP(i,q+w*39);if(x>1700||y>1900)continue;put(zugTeil(w===2),x,y-20);
   if(w===2&&nacht()>.15)glow(x+43,y-1,20,'#ffedab',.54);
   if(i===0&&j<9&&!RM){
    const kalt=winter();
    for(let a=0;a<6;a++){
     const f=(t*1.55+a*.37)%1;
     c.save();c.globalAlpha=(1-j/9)*(1-f)*.65;
     el(x+(a%2?25:-24)+f*42,y+(a%2?12:-12)-f*(kalt?13:24),kalt?2:3+f*7,kalt?2:2+f*5,kalt?'#fff':'#deebf4');c.restore()
    }
   }
  }}
 const [x,y]=bahnP(0,110),[X,Y]=bahnP(0,180),[a,b]=bahnP(0,40);for(const d of [0,1]){const v=d*-34,w=d*17;ln('#2a3048',1.200,a+v,b+w-57,x+v,y+w-57,X+v,Y+w-57)}}
// ===== Gebäude, Stufen 1 bis 6 =====
function haus(L){const g=2.6,h=44+L*2,w1='#e8dcc4';quader(-g,-g,g,g,0,4,'#6a665e',{t:'#cfc8b8'});for(let i=1;i<9;i++){const w=-g+i*g/4.5;ln('#a89f8a55',1,...P3(w,-g,4),...P3(w,g,4));ln('#a89f8a55',1,...P3(-g,w,4),...P3(g,w,4))}
 // Perrons rechts mit Dach
 for(const v of [-1.450,.05]){quader(.55,v-.24,2.5,v+.24,4,9,'#8a8478',{t:'#dcd6c8'});ln('#ffffff',2,...P3(.55,v+.2,9),...P3(2.5,v+.2,9));if(L>=3||v<0){for(const u of [.8,1.55,2.3]){const [x,y]=P3(u,v,9);ln(INK,4,x,y,x,y-27);ln('#9aa6c0',2,x,y,x,y-27)}quader(.6,v-.3,2.45,v+.3,36,39,'#3a4a6a',{t:'#5a7098'});
   for(const u of [.83,1.55,2.26]){
    ln('#d4e7f6',1.2,...P3(u,v-.28,39),...P3(u,v+.28,39));
    ln('#fff4bb',2,...P3(u-.19,v+.3,35),...P3(u+.19,v+.3,35));
   }}}
 // Glashalle
 const a=[-1.9,-2.1,.55,.95];quader(...a,4,h,'#7ab8d8',{r:'#4a8ab0',t:'#5a6a8a'});wandR(a[2],a[3],h,()=>{const b=(a[3]-a[1])*32;for(let i=0;i<8;i++){rr(i*b/8+1,3,b/8-2.500,h-8,.6,i%2?'#bfeaff':'#8ad0f0');ln('#fff',1,i*b/8+2,h-9,i*b/8+b/8-3,5)}for(let y=12;y<h-6;y+=11)ln('#2a4a6a',1.400,0,y,b,y)});wandL(a[0],a[3],h,()=>{const b=(a[2]-a[0])*32;for(let i=0;i<9;i++){rr(i*b/9+1,3,b/9-2.500,h-8,.6,i%2?'#dff6ff':'#a8e0f8')}for(let y=12;y<h-6;y+=11)ln('#3a6a8a',1.400,0,y,b,y)});
 // Betonrippen tragen das Vordach
 quader(a[0]-.1,a[1]-.1,a[2]+.1,a[3]+.42,h,h+5,'#f0f4fa',{r:'#b8c4d8',t:L>=6?'#ffd870':'#8a96b4'});for(let i=0;i<8;i++){const u=mix(a[0],a[2],(i+.4)/7.800),[x,y]=P3(u,a[3],h),[X,Y]=P3(u,a[3]+.36,h);ln(INK,3.600,x,y+19,x,y+9,X,Y+1);ln('#fff',1.900,x,y+19,x,y+9,X,Y+1)}
 // Gewölbte Glasbänder mit Querrippen und einem zweiten Dach ab Stufe vier
 for(let j=0;j<(L>=4?2:1);j++){
  const u=-1.8+j*1.14,r=L>=4?.52:1.08;
  const P=(n,v)=>P3(u+r*(1-cos(n*Math.PI/6)),v,h+5+(L>=4?14:9)*sin(n*Math.PI/6));
  for(let n=0;n<6;n++){
   fl(['#38729b','#68b4d3','#d7f9ff','#96dcf7','#62aed5','#3879a0'][n],
    [P(n,-1.94),P(n+1,-1.94),P(n+1,.88),P(n,.88)],.9,'#254369');
   for(let i=1;i<7;i++)ln('#285374',.95,...P(n,i*.41-1.94),...P(n+1,i*.41-1.94));
   fl('#477ba3',[P(n,.88),P(n+1,.88),P3(u+r,.88,h+5)],.9,'#f4faff')
  }
 }
 // Altes Portal mit Bogen und Figuren, steht frei auf dem Platz
 {const u0=-1.55,u1=-.05,v=1.62,H_=54+(L>=2?4:0);quader(u0,v-.36,u1,v,4,H_,w1,{r:'#b8a888',t:'#d8ccb0'});wandL(u0,v,H_,()=>{const b=48;for(let i=0;i<9;i++)ln('#c8b89850',1,0,i*6,b,i*6);rr(0,0,b,5,0,'#f8f0dc');rr(0,5,b,1.500,0,'#a89874');rr(11.500,16,25,40,[12.500,12.500,0,0],INK);rr(13,17.500,22,38,[11,11,0,0],'#5a7a9a');rr(13,38,22,18,0,'#8aa8c0');for(const x of [4,39.500]){rr(x,9,5,H_-14,.8,'#fff8e8');rr(x-.8,8,6.600,2.200,.6,'#d8c8a0');rr(x-.8,H_-8,6.600,3,.6,'#d8c8a0')}rr(10,8,28,6.600,1,INK);rr(11,9,26,4.600,.6,'#c4162c');txt('LUZERN',24,11.500,4.600,'#fff')});quader(u0-.06,v-.42,u1+.06,v+.06,H_,H_+4,'#f8f0dc',{r:'#c8b898',t:'#e8dcc0'});const [x,y]=P3((u0+u1)/2,v-.18,H_+4);pa(`M${x-13},${y+1} L${x-9},${y-13} L${x+9},${y-13} L${x+13},${y+1}Z`,'#c8b898',INK,1.500);at(x,y-12,.3,()=>{pa('M-22 0 C-26 -30 -10 -44 0 -52 C10 -44 26 -30 22 0Z','#6a9a8a',INK,4);el(0,-60,11,12,INK);el(0,-60,8,9,'#7ab0a0');pa('M-20 -34 L-52 -50 L-24 -20Z M20 -34 L52 -50 L24 -20Z','#7ab0a0',INK,4)});if(L>=6)glow(x,y-20,34,'#ffd24a',.45)}
 // Bahnhofsuhr mit roter Kelle
 if(L>=2){const [x,y]=P3(.95,1.750,4),d=new Date,m=d.getMinutes()/60*TAU,st=(d.getHours()%12+d.getMinutes()/60)/12*TAU;ln(INK,5,x,y,x,y-38);ln('#c8d2e4',2.600,x,y,x,y-38);el(x,y-45,12,12,INK);el(x,y-45,10,10,'#fff');for(let i=0;i<12;i++){const w=i*TAU/12;ln(INK,1.300,x+cos(w)*7.300,y-45+sin(w)*7.300,x+cos(w)*9,y-45+sin(w)*9)}ln(INK,2.200,x,y-45,x+sin(st)*5,y-45-cos(st)*5);ln(INK,1.700,x,y-45,x+sin(m)*7.500,y-45-cos(m)*7.500);ln('#e0142c',1,x,y-45,x+4.500,y-51);el(x+4.800,y-51.500,1.700,1.700,'#e0142c')}
 // Vorplatz: Velos, Abfahrtstafel
 {const [x,y]=P3(1.750,1.55,4);ln(INK,3.600,x-13,y,x-13,y-23);ln(INK,3.600,x+13,y,x+13,y-23);rr(x-20,y-41,40,20,2,INK);rr(x-18.500,y-39.500,37,17,1,'#14204a');for(let i=0;i<3;i++){rr(x-16.500,y-37.500+i*5,7,2.600,.4,'#ffd24a');rr(x-7.500,y-37.500+i*5,17+(i%2)*4,2.600,.4,'#fff')}}
 if(L>=5){for(const u of [-2.3,-2]){const [x,y]=P3(u,2.2,4);ln(INK,4,x,y,x,y-50);ln('#fff',2,x,y,x,y-50);pa(`M${x+1},${y-50} q8,-3 15,0 l0,10 q-7,-3 -15,0Z`,u<-2.1?'#e0142c':'#2a7ad0',INK,1.200)}}
}
// Ab Stufe 7: Sternbahnhof, Röhren steigen in Schleifen um den Turm
function turm(H,g,q,A,B,L){const h=H-44,n=2+Math.round(q*2);el(0,-8,g*30,g*14,INK);el(0,-9,g*29,g*13,'#3a4a6a');const R=i=>g*(26-i*3.500),Y=i=>-26-i*h/n*.8;const ring=(i,v)=>{const r=R(i),y=Y(i),k=i%2?B:A;c.beginPath();c.ellipse(0,y,r,r*.4,-.12+i*.06,v?0:Math.PI,v?Math.PI:TAU);c.strokeStyle=INK;c.lineWidth=15;c.stroke();c.strokeStyle=v?'#dff2ff':'#8aa8c8';c.lineWidth=11.500;c.stroke();c.strokeStyle=k;c.lineWidth=3;c.stroke();c.setLineDash([9,6]);c.strokeStyle='#ffe9a0';c.lineWidth=3.600;c.beginPath();c.ellipse(0,y+4,r,r*.4,-.12+i*.06,v?0:Math.PI,v?Math.PI:TAU);c.stroke();c.setLineDash([])};
 for(let i=0;i<n;i++)ring(i,0);stumpf(0,-10,g*13,g*8,h*.94,['#ffffff','#e8eef8','#8a9ac0'],'#dff2ff');reihen(0,-10,g*13,g*8,h*.94,6+Math.round(q*6),['#ffe9a0','#8adcff'],[5,4],4);for(let i=0;i<n;i++)ring(i,1);
 {const y=-10-h*.94;el(0,y-13,17,17,INK);el(0,y-13,14.500,14.500,'#fff');for(let i=0;i<12;i++){const w=i*TAU/12;ln(INK,1.700,cos(w)*10.500,y-13+sin(w)*10.500,cos(w)*13,y-13+sin(w)*13)}const d=new Date,m=d.getMinutes()/60*TAU,s=(d.getHours()%12+d.getMinutes()/60)/12*TAU;ln(INK,3,0,y-13,sin(s)*7,y-13-cos(s)*7);ln(INK,2.200,0,y-13,sin(m)*11,y-13-cos(m)*11);el(6,y-22,2.400,2.400,'#e0142c');ln('#e0142c',1.500,0,y-13,6,y-22);if(L>=15)glow(0,y-13,40,'#ffd24a',.6)}}
function leben(L,A){if(L>6)return;
 const n=nacht();
 if(n>.1)for(const v of [-1.45,.05])if(v<0||L>=3)for(const u of [.83,1.55,2.26])A(u,v+.3,()=>glow(0,-33,19,'#ffde87',n*.57));
 const d=S&&jetzt()%TAKT<HALT,l=d?6:3;for(let i=0;i<l;i++){const u=mix(-2.2,2.2,hash(i+3)),v=2.05+hash(i+9)*.35,w=RM?0:sin(t*.35+i*2)*.3;A(clamp(u+w,-2.4,2.4),v,()=>at(0,-4,KS*.9,()=>{put(kerlPic(npcD(i*23+(d?nr(jetzt())*7%50:5)),cos(t*.35+i*2)>0?1:-1,'da'),0,-44);if(i%2===0){rr(12,-16,12,15,2,INK);rr(13.500,-14.500,9,12,1.500,['#c4162c','#1f5ab8','#e8a02a'][i%3]);ln(INK,2,16,-16,16,-22,21,-22,21,-16)}}))}}
return{da,gaeste,gleise,haus,turm,leben}})();
