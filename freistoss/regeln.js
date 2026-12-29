// Freistoss: Flug, Mauer, Goalie, Level und Punkte ohne Grafik (in Node testbar). Masse in Metern:
// x seitlich, y hoch, z Abstand zur Torlinie. Der Ball liegt bei (x0, D), das Tor steht bei z=0.
const FR=(()=>{
const B=7.32,H=2.44,R=.16,VMIN=17,VMAX=31;
const mix=(a,b,u)=>a+(b-a)*u,cl=(v,a,b)=>v<a?a:v>b?b:v;
// Goalies: v Tempo, r Reaktion, w Reichweite, h Höhe, l Täuschbar durch Effet
const GOALIE={npc1:{n:'Aushilfe',v:1.700,r:.5,w:.950,h:1.950,l:1},gaggi:{n:'Gaggimann',v:1.850,r:.54,w:1.050,h:1.900,l:1.100},pilot:{n:'Kapitän Latte',v:2.050,r:.48,w:1,h:2,l:1},becher:{n:'Wütender Becher',v:2.150,r:.43,w:.950,h:1.900,l:1.200},samshel:{n:'Samshel',v:2.250,r:.45,w:1,h:2,l:1},latte:{n:'Lattenmann',v:2.300,r:.43,w:1.050,h:2.050,l:1},sozi:{n:'Sozialarbeiter',v:2.900,r:.62,w:1.050,h:2.050,l:.8},anwalt:{n:'Anwaltmann',v:2.350,r:.41,w:1.050,h:2.100,l:.9},jade:{n:'Jademann',v:2.450,r:.4,w:1,h:2.050,l:1.100},michelle:{n:'Michelle Fuchs',v:2.350,r:.37,w:1.050,h:2.050,l:.95},hai:{n:'Immobilienhai',v:2.100,r:.43,w:1.200,h:2.250,l:1},sevderus:{n:'Sevderus',v:2.300,r:.4,w:1.200,h:2.300,l:1}};
// Level: D Abstand, x Seite, m Leute in der Mauer, g Goalie, dazu s springt, b Mauer wandert, w Wind, z zweite Mauer, t Taube, k Becher im Winkel
const LEVEL=[{D:17,x:0,m:0,g:'npc1'},{D:18,x:2,m:2,g:'npc1'},{D:19,x:-3,m:3,g:'gaggi'},{D:20,x:0,m:3,g:'gaggi',k:1},{D:18,x:5,m:3,g:'pilot'},{D:21,x:-2,m:4,g:'pilot',s:1},{D:20,x:3,m:3,g:'becher',k:1},{D:22,x:0,m:4,g:'becher',w:1.200},
{D:19,x:-6,m:3,g:'samshel'},{D:22,x:2,m:4,g:'samshel',s:1,k:1},{D:23,x:-1,m:4,g:'latte',b:1},{D:20,x:6,m:3,g:'latte',w:-1.500},{D:24,x:0,m:4,g:'sozi',k:1},{D:21,x:-4,m:4,g:'sozi',t:1},{D:22,x:4,m:4,g:'anwalt',s:1},{D:24,x:-2,m:4,g:'anwalt',w:1.800,k:1},
{D:20,x:0,m:3,g:'jade',b:1.500},{D:23,x:5,m:4,g:'jade',s:1},{D:23,x:-3,m:4,g:'michelle',t:1},{D:21,x:3,m:4,g:'michelle',k:1,w:-1.200},{D:22,x:0,m:3,g:'hai',z:1},{D:23,x:-5,m:3,g:'hai',s:1,b:.8},{D:22,x:2,m:4,g:'sevderus',k:1,t:1},{D:23,x:-1,m:4,g:'sevderus',s:1,w:1.200}];
const SCHUESSE=5,STERNE=[2,3,4];
// Schuss: tx,ty Ziel in der Torebene, c Effet in Metern (+ dreht zuerst nach rechts), v Tempo
const flug=(L,s)=>{const T=L.D/s.v,p=(s.v-VMIN)/(VMAX-VMIN),arc=mix(2.250,.62,p)*(L.D/21);return{T,arc,pos(u){const q=cl(u,0,1.6);return[mix(L.x,s.tx,q)+s.c*4*q*(1-q)+(L.w||0)*q*q*.55,Math.max(R,R+(s.ty-R)*q+arc*4*q*(1-q)),L.D*(1-q)]}}};
// Mauer steht 9.15 m vor dem Ball und deckt die nähere Ecke
const mauerX=(L,t,i=0)=>{const d=i?5.500:9.150,u=d/L.D,ecke=L.x>.5?-1.700:L.x<-.5?1.700:i?1.300:-1.300;return{z:L.D-d,x:mix(L.x,i?-ecke:ecke,u)+(L.b?Math.sin(t*1.300*L.b)*1.100*L.b:0),b:L.m*.27,h:1.840}};
const sprung=(L,t)=>L.s&&t>.08&&t<.75?Math.sin((t-.08)/.67*Math.PI)*.42:0;
// Ablauf in festen Schritten. Gibt zurück, was passiert, und die Bahn des Goalies
function schuss(L,s,o={}){const f=flug(L,s),G=GOALIE[L.g],lang=1-(o.bonus||0)*.02,v=G.v*lang*(o.schwer||1),dt=1/120,t0=o.t0||0;let k=o.kx||0,t=0,bahn=[],erg=null;const [ex,ey]=f.pos(1),fehl=(o.zufall?.()??0)*.5;
 while(t<f.T){const u=t/f.T,[x,y,z]=f.pos(u),[,,z2]=f.pos((t+dt)/f.T);for(let i=0;i<(L.z?2:1);i++)if(L.m){const m=mauerX(L,t0+t,i);if(z>=m.z&&z2<m.z&&Math.abs(x-m.x)<m.b+R&&y<m.h+sprung(L,t)+R*.6)return{e:'mauer',t,x,y,z:m.z,k,bahn,f}}
  if(L.t&&o.taube){const [a,b,d]=o.taube(t0+t);if(z>=d&&z2<d&&Math.hypot(x-a,y-b)<.55)return{e:'taube',t,x,y,z:d,k,bahn,f}}
  if(t>G.r){const sicht=1-u,wo=ex+s.c*4*sicht*sicht*.55*G.l+fehl*sicht;k+=cl(cl(wo,-3.400,3.400)-k,-v*dt,v*dt)}bahn.push(k);t+=dt}
 const x=ex,y=ey,dx=Math.abs(x-k),rein=Math.abs(x)<B/2-R*.7&&y<H-R*.7;
 const pfo=Math.abs(Math.abs(x)-B/2)<R*1.150&&y<H+R,lat=Math.abs(y-H)<R*1.150&&Math.abs(x)<B/2+R;
 if(pfo||lat)return{e:lat?'latte':'pfosten',t,x,y,z:0,k,bahn,f};if(!rein)return{e:y>H?'drueber':'daneben',t,x,y,z:0,k,bahn,f};
 const hoch=G.h-.16*dx*dx;if(dx<G.w+R&&y<hoch+R)return{e:'gehalten',t,x,y,z:0,k,bahn,f};
 const winkel=Math.abs(x)>B/2-.95&&y>H-.85;return{e:'tor',winkel,becher:!!L.k&&winkel,t,x,y,z:0,k,bahn,f}}
// Endlos: jede Runde etwas schwerer
const REIH=['npc1','gaggi','pilot','becher','samshel','latte','sozi','anwalt','jade','michelle','hai','sevderus'];
const endlos=(n,z)=>{const g=Math.min(REIH.length-1,Math.floor(n/2.500));return{D:cl(17+n*.25+z()*3,17,25),x:(z()*2-1)*Math.min(6,1.500+n*.35),m:Math.min(5,Math.floor((n+1)/2)),g:REIH[Math.max(0,g-(z()<.3?1:0))],s:n>6&&z()<.4?1:0,b:n>9&&z()<.35?1:0,w:n>5&&z()<.4?(z()<.5?-1:1)*(1+z()*1.300):0,k:z()<.45?1:0,t:n>10&&z()<.3?1:0,z:n>16&&z()<.25?1:0}};
const punkte=(r,n,s)=>r.e!=='tor'?0:Math.round((100+(r.winkel?50:0)+(r.becher?50:0)+Math.min(40,Math.abs(s.c)*25))*(1+Math.min(n,10)*.1)/5)*5;
return{B,H,R,VMIN,VMAX,GOALIE,LEVEL,SCHUESSE,STERNE,flug,mauerX,sprung,schuss,endlos,punkte}})();
if(typeof module!=='undefined')module.exports=FR;
