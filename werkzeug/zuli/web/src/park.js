import {MM} from './kamera.js';          // Brennweite bei 36 mm Bildhöhe, von packen_fahrt.py aus park.py übernommen
// Parkplatz am See: «Anschleichen». Halten = schleichen, loslassen = stillstehen. Sagt Gaggimann laut etwas Dummes, dreht sich der Besitzer um.
// Wer sich dann bewegt, wird mit «He!» zum letzten Halt zurückgeschickt. Alles gezeichnet auf einem flachen Bild (kein WebGL).
//
// ==== Bilder (gerechnet mit park_film.py, gepackt mit packen_fahrt.py) =========================================================
// weg.bin     N Bilder 720 x 1280 (u32 Anzahl, u32 Länge je Bild, dann WebP), Kamera KAM(e) mit e = Bild/(N-1), ohne Figuren, mit ihren Schatten
// herr.webp, gaggi.webp   Bogen mit 8 Spalten, Felder FELD, Zeilen fortlaufend. Ein Feld zeigt genau HOCH Meter, die Füsse stehen bei FUSS der Feldhöhe
// Wo und wie gross die Figuren stehen, folgt allein aus KAM und ort. Bildfolgen: [erstes Bild, Anzahl, Bilder je Sekunde]
export const FELD=[240,480],SPALTEN=8,HOCH=2.05,FUSS=.94,BODEN=.13;
export const HERR={ort:[-3.15,17.05],z:{see:[0,8,5],dreht:[8,8,20],schaut:[16,4,3],ruft:[20,4,7]}};
export const GAGGI={ort:[-1.55,13.95],z:{steht:[0,8,4],redet:[8,12,9],zuckt:[20,4,4]}};
export const KAM=e=>[[-2.55+.95*e**1.4,-2.6+12*e,1.02+.12*Math.sin(Math.PI*e)+.06*e],[.10+.05*e,13.2+1.6*e,1.22-.05*e]];
export const HALT=[0,.36,.70],DAUER=15;  // Halte, zu denen man zurückgeschickt wird; Sekunden Schleichen von 0 bis 1
// ===============================================================================================================================
const kl=(x,a=0,b=1)=>x<a?a:x>b?b:x,wei=(a,b,x)=>{x=kl((x-a)/(b-a));return x*x*(3-2*x)};
/** Punkt der Szene (Meter, Blender: x rechts, y vorwärts, z oben) ins Bild: [x, y, Meter -> Bildhöhe], Anteile von 0 bis 1 */
export function punkt(e,[x,y,z],b=720/1280){const[p,q]=KAM(e),f=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],l=Math.hypot(...f),F=f.map(v=>v/l),r=[F[1],-F[0],0],n=Math.hypot(...r),R=r.map(v=>v/n),U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]],d=[x-p[0],y-p[1],z-p[2]],s=(A)=>A[0]*d[0]+A[1]*d[1]+A[2]*d[2],t=s(F),k=MM/36;return[.5+s(R)/t*k/b,.5-s(U)/t*k,k/t,t]}
export async function binbilder(b,bild){const a=await b.arrayBuffer(),d=new DataView(a),n=d.getUint32(0,true);let o=4+n*4;const l=[];for(let i=0;i<n;i++){const g=d.getUint32(4+i*4,true);l.push(new Blob([new Uint8Array(a,o,g)],{type:'image/webp'}));o+=g}return Promise.all(l.map(bild))}
/** lauf.bin: u32 Anzahl, je Bild u32 Länge und 4 x u16 Lage (x, y, Breite, Höhe im Quadrat zu 1024), dann WebP mit Deckkraft */
export async function laufbilder(b,bild){const a=await b.arrayBuffer(),d=new DataView(a),n=d.getUint32(0,true);let o=4+n*12;return Promise.all(Array.from({length:n},(_,i)=>{const q=4+i*12,g=d.getUint32(q,true),r={x:d.getUint16(q+4,true),y:d.getUint16(q+6,true),b:d.getUint16(q+8,true),h:d.getUint16(q+10,true)},s=new Uint8Array(a,o,g);o+=g;return g?bild(new Blob([s],{type:'image/webp'})).then(m=>({...r,m})):r}))}
export class Park{
 /** D: {weg:[Bilder],herr,gaggi}, melde(name,daten) */
 constructor(cv,D,melde,o={}){this.cv=cv;this.c=cv.getContext('2d');this.D=D;this.melde=melde;this.ruhig=!!o.ruhig;cv.width=720;cv.height=1280;this.neu(o.e||0)}
 neu(e=0){Object.assign(this,{e,t:0,v:0,haelt:false,z:'see',zt:0,naechst:2.2,gz:'steht',gt:0,kopf:0,schritt_:0,an:true,zurueck:0,mal:0})}
 schritt(dt){if(!this.an)return;this.t+=dt;this.zt+=dt;this.gt+=dt;const will=this.haelt&&this.zurueck<=0;this.v+=((will?1:0)-this.v)*(1-Math.exp(-dt*(will?7:16)));
  if(this.zurueck>0){this.zurueck-=dt;const z=this.ziel;if(this.zurueck<1.15)this.e+=(z-this.e)*(1-Math.exp(-dt*5));if(this.zurueck<=0){this.e=z;this.z='see';this.zt=0;this.naechst=1.6}return}
  this.e=kl(this.e+this.v*dt/DAUER);this.kopf+=this.v*dt;const s=Math.floor(this.kopf*1.9);if(s!==this.schritt_&&this.v>.3){this.schritt_=s;this.melde('schritt',s)}
  // Besitzer: schaut auf den See -> Gaggimann ruft -> dreht sich -> schaut -> dreht sich zurück
  if(this.z==='see'){if(this.e>.03)this.naechst-=dt*(.45+.55*this.v);if(this.naechst<=0){this.z='horcht';this.zt=0;this.gz='redet';this.gt=0;this.schrei=.62+Math.random()*.4-Math.min(.2,this.mal*.03);this.mal++;this.melde('laut')}}
  else if(this.z==='horcht'){if(this.zt>this.schrei){this.z='dreht';this.zt=0;this.melde('dreht')}}
  else if(this.z==='dreht'){if(this.zt>.40){this.z='schaut';this.zt=0;this.wie=1.0+Math.random()*1.3}}
  else if(this.z==='schaut'){if(this.zt>(this.mal<3?.28:.14)&&this.v>.22)return this.ertappt();if(this.zt>this.wie){this.z='zurueck';this.zt=0}}
  else if(this.z==='zurueck'){if(this.zt>.40){this.z='see';this.zt=0;this.naechst=1.3+Math.random()*2.6}}
  if(this.gz==='redet'&&this.gt>1.7||this.gz==='zuckt'&&this.gt>1.9)this.gz='steht',this.gt=0;if(this.e>=1){this.an=false;this.melde('tuer')}}
 ertappt(){this.ziel=[...HALT].reverse().find(h=>this.e>h+.04)??0;this.zurueck=1.7;this.zt=0;this.gz='zuckt';this.gt=0;this.v=0;this.melde('he')}
 figur(c,B,F,q,t,e,einmal){const n=q[0]+(einmal?Math.max(0,Math.min(q[1]-1,Math.floor(t*q[2]))):Math.floor(t*q[2])%q[1]),[X,Y,m,z]=punkt(e,[...F.ort,BODEN]);if(z<.4)return;const h=HOCH*m*1280,b=h*FELD[0]/FELD[1];c.drawImage(B,n%SPALTEN*FELD[0],Math.floor(n/SPALTEN)*FELD[1],FELD[0],FELD[1],X*720-b/2,Y*1280-h*FUSS,b,h)}
 male(){const{c,D,e}=this,n=D.weg.length,f=e*(n-1),a=Math.floor(f),u=f-a,wk=this.ruhig?0:this.v,wx=Math.sin(this.kopf*6)*3.2*wk,wy=Math.abs(Math.cos(this.kopf*6))*5*wk+Math.sin(this.t*1.1)*1.2;c.setTransform(1.025,0,0,1.025,-9+wx,-16+wy);c.globalAlpha=1;c.drawImage(D.weg[a],0,0,720,1280);if(u>.02&&D.weg[a+1]){c.globalAlpha=u;c.drawImage(D.weg[a+1],0,0,720,1280);c.globalAlpha=1}
  // Besitzer (hinten), dann Gaggimann
  const Z=HERR.z,z=this.z;if(z==='dreht')this.figur(c,D.herr,HERR,Z.dreht,this.zt,e,1);else if(z==='schaut'||this.zurueck>0)this.figur(c,D.herr,HERR,this.zurueck>0?Z.ruft:Z.schaut,this.zt,e);else if(z==='zurueck')this.figur(c,D.herr,HERR,Z.dreht,Z.dreht[1]/Z.dreht[2]-this.zt-.001,e,1);else this.figur(c,D.herr,HERR,Z.see,this.t,e);
  const g=GAGGI.z[this.gz];this.figur(c,D.gaggi,GAGGI,g,this.gt,e);
  // Rand dunkler, wenn er schaut
  const d=this.z==='schaut'?wei(0,.15,this.zt):this.z==='zurueck'?1-wei(0,.3,this.zt):0;if(d>.01){c.setTransform(1,0,0,1,0,0);const g=c.createRadialGradient(360,600,300,360,640,860);g.addColorStop(0,'#0000');g.addColorStop(1,'rgba(0,0,0,'+(.62*d)+')');c.fillStyle=g;c.fillRect(0,0,720,1280)}}
}
