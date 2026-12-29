// Plinko: zwölf Reihen Nägel vor dem Pilatus. Jeder Weg ist gewürfelt und verbucht, bevor die Kugel fällt.
const L=REGELN.pl,RISIKO=['Tief','Mittel','Hoch'];let kugeln=[],G={},hieb=new Map(),fach=Array(13).fill(0),zahlen=[];
M.r=clamp(M.r??1,0,2);
function lage(){const h=UNTEN-OBEN,b=min(W-14,760);G.s=min(b/14.600,(h-70)/11.900);G.dy=min(G.s*1.060,(h-46-G.s*1.250)/12.600);G.cx=W/2;G.kasten=min(34,G.s*1.150);const hoch=34+G.dy*11+G.dy*.95+G.kasten;G.y=OBEN+34+max(0,(h-hoch-8)*.45);G.fy=G.y+G.dy*11.950;G.r=G.s*.30}
const nagel=(r,j)=>[G.cx+(j-(r+2)/2)*G.s,G.y+r*G.dy],farbe=i=>{const u=abs(i-6)/6;return u<.18?'#ffd24a':u<.36?'#ffb02a':u<.52?'#ff8a2a':u<.7?'#ff5a3a':u<.86?'#e8243c':'#c2104a'};
function knoepfe(){const frei=!kugeln.length;einsatzZeig(!frei);$('risiko1').disabled=!frei;$('risiko1').innerHTML='<span>'+RISIKO[M.r]+'<small>Risiko</small></span>';$('los').disabled=kugeln.length>=14}
function los(){if(kugeln.length>=14||!reicht())return;const E=einsatz(),w=L.wurf(),k=w.reduce((a,b)=>a+b,0),x=L.FAKTOR[M.r][k],g=Math.round(E*x);zahle(E);gewinne(g);kugeln.push({w,k,x,g,E,r:-1,t:0,l:.26,x0:G.cx+(Math.random()-.5)*G.s*.3,q:0});SND.jeton();knoepfe()}
// Abschnitt r: von Nagel r zu Nagel r + 1, davor der Einwurf, danach das Fach
const stelle=(q,r)=>{if(r<0)return[q.x0/1,G.y-30];const k=q.w.slice(0,r).reduce((a,b)=>a+b,0);return r>=12?[G.cx+(q.k-6)*G.s,G.fy+G.kasten*.42]:[G.cx+(k-r/2)*G.s,G.y+r*G.dy-G.r-G.s*.1]};
const ortK=q=>{const [a,b]=stelle(q,q.r),[x,y]=stelle(q,q.r+1),u=q.t/q.l,h=q.r<0?0:G.dy*(q.r>10?.25:.42);return[mix(a,x,q.r<0?u:u*(2-u)*.6+u*.4),q.r<0?mix(b,y,u*u):b+(y-b)*(u*.35+u*u*.65)-h*4*u*(1-u)]};
const KLANG=[0,2,4,7,9,12,14,16,19,21,24,26,28];
function lauf(dt){for(const q of [...kugeln]){q.t+=dt*(RM?2.500:1);q.q+=dt*9;while(q.t>=q.l&&kugeln.includes(q)){q.t-=q.l;q.r++;if(q.r<12){const k=q.w.slice(0,q.r).reduce((a,b)=>a+b,0);hieb.set(q.r+','+(k+1),1);note(hz(60+KLANG[q.r]),0,.12,.07,'triangle');q.l=q.r===11?.2:.165+hash(q.r+q.k*3)*.03}else landen(q)}}
  for(const [k,v] of hieb){const n=v-dt*3.200;n<=0?hieb.delete(k):hieb.set(k,n)}for(let i=0;i<13;i++)fach[i]=max(0,fach[i]-dt*3);zahlen=zahlen.filter(z=>(z.t+=dt)<1.300)}
function landen(q){kugeln=kugeln.filter(k=>k!==q);fach[q.k]=1;const [x,y]=stelle(q,12);zahlen.push({x,y:G.fy-6,t:0,s:'× '+fmt(q.x),k:q.x>=1?'#ffe27a':'#ffb0a0'});M.v=[q.x,...(M.v||[])].slice(0,20);
  if(q.x>=10){funken(x,y,26,'#ffe27a');enthuelle(q.g,q.E)}else{verdeckt-=q.g;zielG=q.g;if(q.x>=2){SND.klein();funken(x,y,12,'#ffd24a')}else note(q.x>=1?520:230,0,.12,.12,'sine',q.x>=1?700:150)}merke();knoepfe()}
// ===== Zeichnen =====
function kulisse(){const b=UNTEN;c.fillStyle=lin(0,0,0,HH,'#070b2c','#1b1f63',[.45,'#4a2a86'],[.62,'#a8447a'],'#2a1030');c.fillRect(0,0,W,HH);for(let i=0;i<110;i++){const x=hash(i)*W,y=hash(i+60)*b*.62;el(x,y,.5+hash(i+9)*1.400,.5+hash(i+9)*1.400,'#ffffff'+(i%3?'77':'cc'))}
  el(W*.84,OBEN+34,20,20,'#fff6d8');glow(W*.84,OBEN+34,80,'#ffe9b0',.6);el(W*.84-8,OBEN+29,17,17,'#121648');
  const B=max(W*1.350,b*.9);pilatus(W/2-B/2,b*.2,B,b*.86);c.fillStyle=lin(0,b*.2,0,b,'#5a4a9a','#2a1c54');c.fill();c.save();c.clip();for(let i=0;i<26;i++){const x=W/2-B/2+hash(i+3)*B,y=b*(.2+hash(i+14)*.32);po('#e8ecff'+(i%2?'55':'33'),x,y,x-18-hash(i)*30,y+34+hash(i+2)*34,x+10+hash(i+5)*24,y+30+hash(i+7)*30)}c.restore();
  // Brett
  const s=G.s,o=(r,d)=>[G.cx+d*((r+3)/2*s+s*.35),G.y+r*G.dy],[lx,ly]=[G.cx-s*2.100,G.y-s*1.150];c.beginPath();c.moveTo(lx,ly);c.lineTo(...[G.cx+s*2.100,ly]);c.lineTo(G.cx+s*7.100,G.fy);c.lineTo(G.cx+s*7.100,G.fy+G.kasten+4);c.lineTo(G.cx-s*7.100,G.fy+G.kasten+4);c.lineTo(G.cx-s*7.100,G.fy);c.closePath();c.fillStyle='rgba(12,10,44,.72)';c.fill();c.strokeStyle=INK;c.lineWidth=9;c.lineJoin='round';c.stroke();c.strokeStyle=GOLD(G.cx-s*7,ly,G.cx+s*7,G.fy);c.lineWidth=5;c.stroke();void o;
  // Trichter mit Becher
  at(G.cx,G.y-s*.95,s/46,()=>{pa('M-46,-30 L46,-30 L20,4 L-20,4Z',GOLD(-46,-30,46,4),INK,4);rr(-22,2,44,9,3,'#c4162c',INK,3)})}
function zeichne(){c.drawImage(bildPic('berg',W,HH,kulisse),0,0,W,HH);const s=G.s,F=L.FAKTOR[M.r];
  for(let r=0;r<12;r++)for(let j=0;j<r+3;j++){const [x,y]=nagel(r,j),v=hieb.get(r+','+j)||0;if(v)glow(x,y,s*1.100,'#ffd24a',v);const q=s*.115*(1+v*.5);el(x,y,q+1.300,q+1.300,INK);el(x,y,q,q,v?'#ffe27a':'#dfe6f8');if(!v)el(x-q*.3,y-q*.3,q*.35,q*.35,'#fff')}
  for(let i=0;i<13;i++){const x=G.cx+(i-6)*s,v=fach[i],y=G.fy+sin(v*Math.PI)*7,b=s*.92,h=G.kasten,k=farbe(i);rr(x-b/2-1.500,y-1.500,b+3,h+5,6,INK);rr(x-b/2,y+2,b,h,5,'#00000055');rr(x-b/2,y,b,h-1,5,k);rr(x-b/2+2,y+2,b-4,h*.32,3,'#ffffff44');if(v)rr(x-b/2,y,b,h-1,5,'rgba(255,255,255,'+v*.6+')');const z=fmt(F[i]);txt(z,x,y+h*.52,passt(z,b*.86,s*.5),'#fff',s*.13)}
  for(const q of kugeln){const [x,y]=ortK(q),r=G.r;glow(x,y,r*2.800,'#ffb93a',.45);at(x,y,1,()=>{c.rotate(q.q*(q.k>6?1:-1)*.5);el(0,0,r+1.500,r+1.500,INK);el(0,0,r,r,rad(-r*.3,-r*.4,r*1.500,'#fff6c2','#ffd24a','#c87a10'));at(0,r*.56,r*.021,()=>latte(0))})}
  for(const z of zahlen){c.globalAlpha=min(1,(1.300-z.t)*3);txt(z.s,clamp(z.x,40,W-40),z.y-z.t*40,20+auf(min(1,z.t*4))*8,z.k,7);c.globalAlpha=1}}
$('tasten').innerHTML='<div class="reihe" style="grid-template-columns:1.200fr .8fr 1.200fr;grid-auto-columns:auto">'+einsatzHtml()+'<button class="taste blau" id="risiko1">Mittel</button><button class="taste gold" id="los">Los</button></div>';
einsatzAn();druck('los',los);druck('risiko1',()=>{M.r=(M.r+1)%3;merke();SND.klick();knoepfe()});
cv.addEventListener('pointerdown',()=>{audio();if(feier)hopp=true;else if(!offen())los()});
start({lage,zeichne,schritt:lauf,knoepfe,taste:()=>druecken('los'),regeln:()=>regelHtml([['Zwölf Nägel, zwölfmal links oder rechts',''],['Tief','bis × 9'],['Mittel','bis × 30'],['Hoch','bis × 150'],['Zurück kommen im Schnitt','98 %']])});
