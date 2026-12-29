// Alpabzug: Mit dem Hund die Herde in den Stall treiben. Zuerst die Regeln (ohne Grafik, auch in Node testbar).
const Trieb=(()=>{
'use strict';
const {hypot,min,max,floor,sin,cos,PI,abs}=Math,TAU=PI*2;
const zufall=s=>()=>{s=(s*16807+7)%2147483647;return s/2147483647};
const MAX=40;
// Was ein Level enthält. Neues kommt einzeln dazu, danach wird gemischt.
function plan(n){
 const w={n,kuh:min(3+floor(n*.42),12),kalb:0,geiss:0,wolf:0,stier:0,stein:min(1+floor(n*.35),7),bach:false,sumpf:0,nacht:false,blitz:false,zaun:false};
 if(n>=3)w.geiss=min(1+floor((n-3)/7),4);
 if(n===4||n>8&&n%4===0)w.bach=true;
 if(n===5||n>9&&n%5===0)w.wolf=1;else if(n>12&&n%3===1)w.wolf=1+(n>22);
 if(n===6||n>10&&n%6===0)w.nacht=true;
 if(n===7||n>14&&n%7===0)w.blitz=true;
 if(n===8||n>12&&n%4===2)w.stier=1;
 if(n===9||n>13&&n%5===2)w.zaun=!w.bach;
 if(n===10||n>10&&n%3===2)w.sumpf=1+(n>20);
 if(n>=2)w.kalb=n%3===2?min(1+floor(n/10),3):0;
 w.kuh=max(2,w.kuh-(w.geiss>>1));if(w.zaun)w.kuh=min(w.kuh,7);w.zahl=w.kuh+w.kalb+w.geiss;
 w.zeit=27+w.zahl*2.9+(w.bach?9:0)+(w.zaun?14+w.zahl:0)+(w.nacht?6:0)+w.wolf*6+w.stier*5+w.sumpf*3;
 return w
}
function neu(n,B,H,o={}){
 const w=plan(n),r=zufall(n*7919+13),ox=B/2,oy=o.oben??118;
 const S={n,w,B,H,tor:{x:ox,y:oy,b:34},t:0,zeit:w.zeit,rest:w.zeit,herde:[],drin:0,weg:0,punkte:0,kombo:0,komboT:0,besteKombo:0,verjagt:0,hund:{x:ox,y:H-70,vx:0,vy:0,r:1,weg:0,betaeubt:0},ziel:null,bell:0,bellT:-9,tempo:o.tempo||1,steine:[],sumpf:[],blumen:[],waende:[],bach:null,woelfe:[],stiere:[],blitzT:8,blitz:0,ereignis:[],ende:null};
 const frei=(x,y,a)=>hypot(x-ox,y-oy)>a+74&&S.steine.every(q=>hypot(q.x-x,q.y-y)>q.r+a+30)&&(!S.bach||abs(y-S.bach.y)>S.bach.h/2+a+16);
 const unten=H-46,mitte=oy+(unten-oy)*.46;
 // Trichter vor dem Stall
 S.waende.push([0,oy+16,ox-36,oy+16],[ox+36,oy+16,B,oy+16]);
 if(w.bach)S.bach={y:mitte,h:34,x:B*(.24+r()*.52),b:33};
 if(w.zaun){const y=mitte+10,x=B*(r()<.5?.3:.7);S.waende.push([26,y,x-54,y],[x+54,y,B-26,y]);S.luecke={x,y}}
 for(let i=0,k=0;i<w.stein&&k<200;k++){const a=12+r()*8,x=30+r()*(B-60),y=oy+70+r()*(unten-oy-110);if(frei(x,y,a)&&(!S.luecke||hypot(x-S.luecke.x,y-S.luecke.y)>80)&&(!w.zaun||abs(y-mitte-10)>a+16)){S.steine.push({x,y,r:a,art:r()<.55?1:0});i++}}
 for(let i=0;i<w.sumpf;i++)S.sumpf.push({x:B*(.25+r()*.5),y:mitte+(i?-86:74),a:58,b:26});
 for(let i=0;i<2+floor(n/6);i++){const x=40+r()*(B-80),y=oy+90+r()*(unten-oy-130);if(frei(x,y,14))S.blumen.push({x,y})}
 const setz=(art)=>{for(let k=0;k<300;k++){const x=36+r()*(B-72),y=mitte+30+r()*(unten-mitte-70);if(frei(x,y,16)&&S.herde.every(q=>hypot(q.x-x,q.y-y)>30)||k===299){S.herde.push({x,y,vx:0,vy:0,art,i:S.herde.length,r:r()<.5?1:-1,ruhe:r()*3,wx:0,wy:0,angst:0,ph:r()*9});return}}};
 for(let i=0;i<w.kuh;i++)setz(0);for(let i=0;i<w.kalb;i++)setz(1);for(let i=0;i<w.geiss;i++)setz(2);
 for(let i=0;i<w.stier;i++)S.stiere.push({x:B*(i?.25:.75),y:mitte-40,hx:B*(i?.25:.75),hy:mitte-40,vx:0,vy:0,r:-1,wut:0,ph:0,pause:0});
 S.wolfT=Array.from({length:w.wolf},(_,i)=>9+i*13+r()*4);S.r=r;return S
}
const TYP=[{v:84,f:1,g:15},{v:64,f:.85,g:11},{v:122,f:1.45,g:12}];
function wand(q,[a,b,d,e],rad){const l=(d-a)**2+(e-b)**2,u=max(0,min(1,((q.x-a)*(d-a)+(q.y-b)*(e-b))/l)),x=a+(d-a)*u,y=b+(e-b)*u,D=hypot(q.x-x,q.y-y);if(D<rad&&D>.01){q.x=x+(q.x-x)/D*rad;q.y=y+(q.y-y)/D*rad;const nx=(q.x-x)/rad,ny=(q.y-y)/rad,v=q.vx*nx+q.vy*ny;if(v<0){q.vx-=v*nx;q.vy-=v*ny}}}
function huerden(S,q,rad,wasser){
 for(const s of S.steine){const d=hypot(q.x-s.x,q.y-s.y),m=s.r+rad;if(d<m&&d>.01){const nx=(q.x-s.x)/d,ny=(q.y-s.y)/d;q.x=s.x+nx*m;q.y=s.y+ny*m;const v=q.vx*nx+q.vy*ny;if(v<0){q.vx-=v*nx*1.05;q.vy-=v*ny*1.05;q.vx+=-ny*8;q.vy+=nx*8}}}
 for(const w of S.waende)wand(q,w,rad);
 const b=S.bach;if(b&&wasser){const o=b.y-b.h/2,u=b.y+b.h/2;if(abs(q.x-b.x)<b.b-rad*.45){if(q.y>o-6&&q.y<u+6)q.x+=(b.x-q.x)*.02}else if(q.y>o-rad*.6&&q.y<u+rad*.6){if(q.y<b.y){q.y=o-rad*.6;q.vy=min(0,q.vy)}else{q.y=u+rad*.6;q.vy=max(0,q.vy)}
  // Am Ufer rutscht das Tier der Brücke entgegen
  if(q.angst>0)q.vx+=(b.x>q.x?1:-1)*3.2}}
 q.x=max(14,min(S.B-14,q.x));q.y=max(S.tor.y-6,min(S.H-30,q.y))
}
const melde=(S,k,x,y,n)=>S.ereignis.push({k,x,y,n});
function bellen(S){if(S.t-S.bellT<1.7||S.hund.betaeubt>0)return false;S.bellT=S.t;S.bell=.32;melde(S,'bell',S.hund.x,S.hund.y);return true}
function schritt(S,dt){
 if(S.ende)return;S.t+=dt;S.rest-=dt;S.bell=max(0,S.bell-dt);S.blitz=max(0,S.blitz-dt);if(S.komboT>0&&(S.komboT-=dt)<=0)S.kombo=0;
 const D=S.hund,T=S.tor;
 // Hund: läuft dem Finger nach
 if(D.betaeubt>0){D.betaeubt-=dt;D.vx*=1-dt*4;D.vy*=1-dt*4}
 else{const z=S.ziel,tempo=212*S.tempo*(S.bach&&abs(D.y-S.bach.y)<S.bach.h/2&&abs(D.x-S.bach.x)>S.bach.b?.55:1);let wx=0,wy=0;if(z){const dx=z.x-D.x,dy=z.y-D.y,l=hypot(dx,dy);if(l>5){const v=min(tempo,l*7);wx=dx/l*v;wy=dy/l*v}}const k=min(1,dt*9);D.vx+=(wx-D.vx)*k;D.vy+=(wy-D.vy)*k}
 D.x+=D.vx*dt;D.y+=D.vy*dt;huerden(S,D,9,false);D.y=max(T.y+26,D.y);const dv=hypot(D.vx,D.vy);D.weg+=dv*dt;if(abs(D.vx)>12)D.r=D.vx>0?1:-1;
 if(S.w.blitz&&(S.blitzT-=dt)<=0){S.blitzT=8.5+S.r()*4;S.blitz=.5;melde(S,'blitz');for(const q of S.herde){const a=S.r()*TAU;q.vx+=cos(a)*95;q.vy+=sin(a)*70;q.angst=1.4}}
 for(let i=S.wolfT.length-1;i>=0;i--)if(S.t>S.wolfT[i]&&S.herde.length){S.wolfT.splice(i,1);const l=S.r()<.5;S.woelfe.push({x:l?-20:S.B+20,y:T.y+110+S.r()*(S.H-T.y-220),vx:0,vy:0,r:l?1:-1,flucht:0,ph:0});melde(S,'wolf')}
 // Herde
 for(const q of S.herde){const P=TYP[q.art];let ax=0,ay=0,d=hypot(q.x-D.x,q.y-D.y)||1;const R=S.bell>0?195:104;
  if(d<R&&!(D.betaeubt>0)){const f=(1-d/R)*(S.bell>0?900:560)*P.f;ax+=(q.x-D.x)/d*f;ay+=(q.y-D.y)/d*f;q.angst=max(q.angst,.7)}
  for(const o of S.woelfe){const e=hypot(q.x-o.x,q.y-o.y)||1;if(e<74){ax+=(q.x-o.x)/e*(1-e/74)*420;ay+=(q.y-o.y)/e*(1-e/74)*420;q.angst=1}}
  let mx=0,my=0,n=0;for(const o of S.herde){if(o===q)continue;const dx=q.x-o.x,dy=q.y-o.y,e=hypot(dx,dy)||.1,g=P.g+TYP[o.art].g;if(e<g+4){const f=(1-e/(g+4))*430;ax+=dx/e*f;ay+=dy/e*f}if(e<96){mx+=o.x;my+=o.y;n++}}
  if(n&&(q.angst>0||q.art===1)){const dx=mx/n-q.x,dy=my/n-q.y,e=hypot(dx,dy)||1,f=q.art===2?26:62;ax+=dx/e*f;ay+=dy/e*f}
  // In Ruhe grasen, Blumen locken
  if(q.angst>0)q.angst-=dt;else{q.ruhe-=dt;if(q.ruhe<=0){q.ruhe=2+S.r()*4;const a=S.r()*TAU,v=S.r()<.45?0:26+q.art*9;q.wx=cos(a)*v;q.wy=sin(a)*v}const b=S.blumen.find(b=>hypot(b.x-q.x,b.y-q.y)<84);if(b){const e=hypot(b.x-q.x,b.y-q.y);if(e>16){q.wx=(b.x-q.x)/e*34;q.wy=(b.y-q.y)/e*34}else q.wx=q.wy=0}ax+=q.wx;ay+=q.wy}
  // Ränder und Ecken: Aufgescheuchte Tiere drängen wieder ins Feld, oben dem Tor entgegen
  if(q.angst>0){if(q.x<46)ax+=(46-q.x)*13;if(q.x>S.B-46)ax-=(q.x-S.B+46)*13;if(q.y>S.H-74)ay-=(q.y-S.H+74)*13;if(q.y<T.y+58)ax+=(T.x>q.x?1:-1)*120}
  // Offenes Stalltor zieht an
  const gx=T.x-q.x,gy=T.y-q.y,ge=hypot(gx,gy)||1;if(ge<92&&q.y>T.y){ax+=gx/ge*150;ay+=gy/ge*150}
  const s=S.sumpf.some(m=>((q.x-m.x)/m.a)**2+((q.y-m.y)/m.b)**2<1),br=Math.exp(-dt*(s?5.2:2.5));
  q.vx=(q.vx+ax*dt)*br;q.vy=(q.vy+ay*dt)*br;const v=hypot(q.vx,q.vy),m=P.v*(s?.45:1)*(q.angst>1?1.25:1);if(v>m){q.vx*=m/v;q.vy*=m/v}
  q.x+=q.vx*dt;q.y+=q.vy*dt;q.ph+=v*dt;if(abs(q.vx)>7)q.r=q.vx>0?1:-1;huerden(S,q,P.g*.8,q.art!==2||true);
  if(abs(q.x-T.x)<T.b&&q.y<T.y+17){q.drin=1;S.drin++;S.kombo=S.komboT>0?min(S.kombo+1,8):1;S.komboT=3.2;S.besteKombo=max(S.besteKombo,S.kombo);const p=100*S.kombo;S.punkte+=p;melde(S,'drin',q.x,T.y+8,S.kombo)}
 }
 // Stier: ruhig, bis der Hund zu nahe kommt. Dann stürmt er.
 for(const q of S.stiere){const d=hypot(D.x-q.x,D.y-q.y)||1;q.pause-=dt;if(q.wut>0){q.wut-=dt;if(q.wut<=1.1&&!q.los){q.los=1;q.zx=(D.x-q.x)/d;q.zy=(D.y-q.y)/d}if(q.los){q.vx=q.zx*255;q.vy=q.zy*255}if(d<24&&q.los&&!(D.betaeubt>0)){D.betaeubt=1.5;D.vx=q.vx*1.1;D.vy=q.vy*1.1;q.wut=0;melde(S,'stoss',D.x,D.y)}if(q.wut<=0){q.los=0;q.pause=3}}else{const e=hypot(q.hx-q.x,q.hy-q.y);q.vx=e>6?(q.hx-q.x)/e*34:0;q.vy=e>6?(q.hy-q.y)/e*34:0;if(d<92&&q.pause<=0&&!(D.betaeubt>0)){q.wut=1.75;q.los=0;q.vx=q.vy=0;melde(S,'stier',q.x,q.y)}}
  if(q.wut>1.1)q.vx=q.vy=0;q.x+=q.vx*dt;q.y+=q.vy*dt;q.ph+=hypot(q.vx,q.vy)*dt;q.r=(q.los?q.vx:D.x-q.x)>0?1:-1;huerden(S,q,15,true)}
 // Wolf: schleicht sich an, flieht vor Hund und Bellen
 for(const q of S.woelfe){const d=hypot(D.x-q.x,D.y-q.y)||1;q.ph+=hypot(q.vx,q.vy)*dt;
  if(!q.flucht&&(d<58||S.bell>0&&d<175)&&!(D.betaeubt>0)){q.flucht=1;S.verjagt++;S.punkte+=150;melde(S,'verjagt',q.x,q.y)}
  if(q.flucht){const s=q.x<S.B/2?-1:1;q.vx+=(s*190-q.vx)*min(1,dt*6);q.vy*=1-dt*2;if(q.beute){S.herde.push(q.beute);q.beute.angst=1;q.beute.x=q.x;q.beute.y=q.y;q.beute=null}}
  else if(q.beute){q.vx=(q.x<S.B/2?-1:1)*46;q.vy=0;q.beute.x=q.x+q.r*-16;q.beute.y=q.y;if(q.x<-24||q.x>S.B+24){S.weg++;melde(S,'geholt');q.tot=1}}
  else{let b=null,e=1e9;for(const o of S.herde){const f=hypot(o.x-q.x,o.y-q.y);if(f<e){e=f;b=o}}if(b){q.vx+=((b.x-q.x)/e*64-q.vx)*min(1,dt*4);q.vy+=((b.y-q.y)/e*64-q.vy)*min(1,dt*4);if(e<17){q.beute=b;S.herde.splice(S.herde.indexOf(b),1);melde(S,'packt',q.x,q.y)}}else q.vx=(q.x<S.B/2?-1:1)*90}
  q.x+=q.vx*dt;q.y+=q.vy*dt;q.y=max(T.y+40,min(S.H-34,q.y));if(abs(q.vx)>8)q.r=q.vx>0?1:-1;if(q.x<-60||q.x>S.B+60)q.tot=1}
 S.woelfe=S.woelfe.filter(q=>!q.tot);S.herde=S.herde.filter(q=>!q.drin);
 if(!S.herde.length&&!S.woelfe.some(q=>q.beute)){const u=max(0,S.rest)/S.zeit;S.zeitPunkte=Math.round(max(0,S.rest)*20);S.punkte+=S.zeitPunkte;S.ende=S.drin?'geschafft':'verloren';S.sterne=S.weg?1:u>.4?3:u>.17?2:1}
 else if(S.rest<=0){S.rest=0;S.ende='verloren';S.sterne=0}
}
return{plan,neu,schritt,bellen,MAX}
})();
if(typeof module!=='undefined')module.exports=Trieb;
