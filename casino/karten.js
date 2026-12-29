// Das Lattendeck: Schweizer Farben, König Lattenpharao, Dame Jadekatze, Bube Skarabäus
const KFARBE=[['rose','#d8102c'],['schelle','#b86a08'],['schilte','#2a3a8a'],['eichel','#1a7a34']],KRANG={11:'B',12:'D',13:'K',14:'A'},KBILD={11:'skarab',12:'katze',13:'pharao'};
const rangName=r=>KRANG[r]||String(r);
const AUGEN={2:[[0,-1],[0,1]],3:[[0,-1],[0,0],[0,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]],7:[[-1,-1],[1,-1],[0,-.5],[-1,0],[1,0],[-1,1],[1,1]],8:[[-1,-1],[1,-1],[0,-.5],[-1,0],[1,0],[0,.5],[-1,1],[1,1]],9:[[-1,-1],[1,-1],[-1,-.34],[1,-.34],[0,0],[-1,.34],[1,.34],[-1,1],[1,1]],10:[[-1,-1],[1,-1],[0,-.67],[-1,-.34],[1,-.34],[-1,.34],[1,.34],[0,.67],[-1,1],[1,1]]};
// Karte im Mass 100 × 142, Mitte im Ursprung
function karteBild(k){rr(-51.500,-72.500,103,145,11,INK);rr(-49,-70,98,140,9,lin(-49,-70,49,70,'#fffefa','#f4ecd8'));
  if(k<0){rr(-44,-65,88,130,6,lin(-44,-65,44,65,'#a81434','#5a0618'),'#ffd24a',2.500);c.save();c.beginPath();c.roundRect(-42,-63,84,126,5);c.clip();c.globalAlpha=.4;for(let y=-60,r=0;y<70;y+=15,r++)for(let x=-45+(r%2)*9;x<50;x+=18)pa(`M${x},${y-8} l8,8 l-8,8 l-8,-8Z`,null,'#ffb0a0',1.400);c.restore();el(0,0,27,27,'#5a0618','#ffd24a',2.500);at(0,1,.5,()=>SYM.buch());return}
  const r=REGELN.rang(k),[s,f]=KFARBE[REGELN.farbe(k)],n=rangName(r);
  for(const d of [0,1]){c.save();if(d)c.rotate(Math.PI);txt(n,-36,-54,n.length>1?20:24,f);at(-36,-34,.17,SYM[s]);c.restore()}
  if(KBILD[r]){rr(-25,-52,50,104,6,lin(0,-52,0,52,'#fff0c0','#ffd98a'),f,2.200);at(0,-2,.52,SYM[KBILD[r]]);at(-15,-41,.13,SYM[s]);at(15,41,.13,SYM[s])}
  else if(r===14){glow(0,0,44,'#ffd98a',.5);at(0,0,.62,SYM[s])}
  else for(const [x,y] of AUGEN[r])at(x*14.500,y*44,r>8?.2:.23,()=>{if(y>0)c.rotate(Math.PI);SYM[s]()})}
const kartePic=(k,b)=>pic('k'+k,b*1.060,b*1.500,()=>{c.translate(b*.53,b*.75);c.scale(b/100,b/100);karteBild(k)},D);
// Gezeichnete Karte mit Drehung um die Hochachse: u 0 = Rückseite, 1 = Vorderseite
function karte(k,x,y,b,u=1,w=0,schatten=.28){const s=cos(u*Math.PI),p=kartePic(s>0?-1:k,b),q=max(.02,abs(s));c.save();c.translate(x,y-sin(u*Math.PI)*b*.12);c.rotate(w);if(schatten){c.globalAlpha*=schatten;rr(-b*.5*q+b*.03,-b*.7+b*.06,b*q,b*1.410,b*.1,'#000');c.globalAlpha/=schatten}c.drawImage(p,-b*.53*q,-b*.75,b*1.060*q,b*1.500);c.restore()}
// Karten auf dem Weg vom Schlitten zum Platz
let KL=[];const legKarte=(k,x,y,b,o={})=>{const q={k,x:o.vx??W*.9,y:o.vy??OBEN,b0:b*.7,tx:x,ty:y,b,t:0,u:0,auf:o.zu?0:1,w:1.200,tw:o.w||0,...o};KL.push(q);SND.karte(KL.length%5);return q};
function kartenLauf(dt){const f=min(1,dt*(RM?40:11));for(const q of KL){q.t+=dt;q.x=mix(q.x,q.tx,f);q.y=mix(q.y,q.ty,f);q.b0=mix(q.b0,q.b,f);q.w=mix(q.w,q.tw,f);if(q.t>(o=>o??.16)(q.warte)&&q.u!==q.auf)q.u=clamp(q.u+Math.sign(q.auf-q.u)*dt*4.600,min(q.u,q.auf),max(q.u,q.auf))}}
