// Drachenflug: Der Pilatusdrache steigt, mit ihm der Faktor. Wer aussteigt, bevor er verpufft, bekommt den Einsatz mal Faktor.
const AUTO=[0,1.5,2,3,5,10,25];let F=null,phase='bereit',bereitT=0,cam=0,wolken=[],rauchT=0;
M.a=clamp(M.a??0,0,AUTO.length-1);
const hoehe=s=>Math.floor(Math.exp(.125*s+.0016*s*s)*100)/100,faktor=()=>F?min(F.ende,hoehe(F.t)):1;
function knoepfe(){const an=phase==='flug';einsatzZeig(phase!=='bereit',F?F.E:einsatz());$('auto').disabled=phase!=='bereit';$('auto').innerHTML='<span>'+(AUTO[M.a]?'× '+fmt(AUTO[M.a]):'Hand')+'<small>Ausstieg</small></span>';const l=$('los');l.disabled=phase==='weg'||phase==='nach';l.classList.toggle('gruen',an);l.classList.toggle('gold',!an);if(!an)l.textContent=phase==='bereit'?'Abheben':F?.aus?'+ '+fmt(F.g):'Weg'}
async function abheben(){if(phase!=='bereit'||!reicht())return;const E=einsatz();F={E,ende:REGELN.dr.ende(),t:0,aus:0,g:0};zahle(E);zielG=anzG=0;phase='flug';knoepfe();SND.jeton();rausch(0,.7,.16,300,.8,1800);for(let i=0;i<8;i++)note(hz(48+i*2),i*.05,.16,.07)}
function aussteigen(x=faktor()){if(phase!=='flug'||F.aus)return;if(x>=F.ende&&F.ende<=1)return;F.aus=x;F.g=Math.floor(F.E*x+1e-6);phase='nach';gewinne(F.g);rekord('flug',x);knoepfe();funken(...drachenOrt(),26,'#ffe27a');zeigeAus()}
async function zeigeAus(){const f=F;if(f.g/f.E<10)melden('× '+f.aus.toFixed(2),'+ '+fmt(f.g),'#7affb0',1.300);await enthuelle(f.g,f.E)}
async function verpufft(){const ohne=!F.aus;phase='weg';M.v=[F.ende,...(M.v||[])].slice(0,20);merke();rauchT=.001;const [x,y]=drachenOrt();for(let i=0;i<16;i++)wolken.push({x,y,vx:(Math.random()-.5)*190,vy:(Math.random()-.5)*150-30,r:12+Math.random()*24,t:0});rausch(0,.6,.3,700,.6,150,'lowpass');note(220,0,.5,.2,'sawtooth',50);ruckel=RM?0:.3;knoepfe();if(ohne){SND.nein();melden('VERPUFFT','bei × '+F.ende.toFixed(2),'#ff9a8a',1.300)}
  await warte(1500);while(feier)await warte(60);phase='bereit';F=null;rauchT=0;knoepfe()}
function lauf(dt){if(phase==='flug'||phase==='nach'){F.t+=dt*(F.aus&&!feier?min(5,1.500+(F.t2=(F.t2||0)+dt)*1.600):F.aus?0:1);const x=hoehe(F.t);if(phase==='flug'&&AUTO[M.a]&&x>=AUTO[M.a]&&F.ende>=AUTO[M.a])aussteigen(AUTO[M.a]);if(x>=F.ende){F.t=min(F.t,40);verpufft()}
    else if(phase==='flug'){$('los').innerHTML='<span>Aussteigen<small>+ '+fmt(Math.floor(F.E*x))+'</small></span>';F.k=(F.k||0)+dt;if(F.k>max(.12,.34-F.t*.012)){F.k=0;note(180+x*26,0,.07,.05,'sine',240+x*30);rausch(0,.1,.04,500,.8,300)}}}
  if(rauchT)rauchT+=dt;const z=F?Math.log(faktor()):0;cam=mix(cam,z,min(1,dt*(phase==='bereit'?3:6)));for(const w of wolken){w.t+=dt;w.x+=w.vx*dt;w.y+=w.vy*dt;w.vx*=.96;w.vy*=.96}wolken=wolken.filter(w=>w.t<1.200)}
const MITTE=()=>[W*(W>HH?.5:.5),OBEN+(UNTEN-OBEN)*.62];
function drachenOrt(){const [x,y]=MITTE(),u=sanft(min(1,(F?.t||0)/2.600)),s=min(W/390,(UNTEN-OBEN)/420);return[mix(x-W*.27,x,u),mix(UNTEN-46*s,y,u)+sin(t*2.300)*7*(F?1:.4)]}
// ===== Der Pilatusdrache, Blick nach rechts =====
const fluegel=(f,k,o)=>{c.save();c.scale(1,f);pa('M-4,0 C-10,-34 -34,-58 -66,-60 C-58,-50 -58,-42 -60,-34 C-50,-38 -44,-34 -42,-24 C-34,-30 -26,-26 -25,-14 C-18,-20 -10,-12 -4,0Z',k,INK,3.200/max(.45,abs(f)));for(const [a,b] of [[-60,-34],[-42,-24],[-25,-14]])pa(`M-4,-4 Q${a*.5},${b-16} ${a},${b}`,null,o,1.800);c.restore()};
function drachen(fl,m){const tot=m==='tot',g=tot?['#3a3a44','#1c1c24']:['#5af08a','#0f8a4a'],bauch=tot?'#55555f':'#ffe9a0',H=tot?'#6a6a74':'#ffd24a';
  at(4,-14,1,()=>fluegel(fl*.9,tot?'#26262e':'#c8501a',tot?'#111':'#8a2a08'));
  pa('M-30,10 C-60,22 -78,10 -92,-8 C-84,24 -60,42 -22,28Z',lin(-90,0,-20,20,g[1],g[0]),INK,3.200);pa('M-92,-8 L-108,-14 L-98,-26 L-84,-18Z',H,INK,2.800);for(const [x,y] of [[-74,8],[-58,14],[-42,13]])pa(`M${x-7},${y+2} L${x-2},${y-11} L${x+7},${y+3}Z`,H,INK,2);
  pa('M-34,14 C-38,-16 -10,-30 14,-26 C34,-24 42,-8 38,8 C34,30 8,40 -12,36 C-26,34 -33,26 -34,14Z',lin(0,-28,0,38,g[0],g[1]),INK,3.400);pa('M-16,33 C-4,38 22,34 34,14 C36,6 36,0 34,-4 C22,8 0,16 -22,20 C-24,26 -21,31 -16,33Z',bauch,INK,2);for(let i=0;i<4;i++)pa(`M${-15+i*13},${19-i*4} Q${-10+i*13},${27-i*4} ${-8+i*13},${34-i*4.500}`,null,'#c89a4a88',2);
  for(const [x,y] of [[-14,34],[12,34]]){pa(`M${x-8},${y-4} C${x-10},${y+10} ${x-2},${y+14} ${x+6},${y+12} C${x+12},${y+8} ${x+8},${y-2} ${x+6},${y-6}Z`,g[1],INK,2.600);for(let i=0;i<3;i++)el(x-1+i*4.500,y+12.500,2,2.600,'#fff',INK,1)}
  pa('M20,-14 C18,-34 28,-50 44,-54 L62,-30 C54,-26 46,-12 38,4Z',lin(20,-50,50,0,g[0],g[1]),INK,3.200);pa('M50,-24 C46,-16 42,-6 37,4 C34,0 33,-6 34,-10Z',bauch);
  for(const d of [0,1])pa(d?'M54,-66 C50,-82 54,-92 64,-98 C64,-86 68,-78 68,-68Z':'M40,-62 C34,-76 36,-88 44,-96 C46,-84 52,-76 54,-68Z',H,INK,2.600);
  pa('M32,-46 C30,-66 48,-76 66,-70 C76,-66 80,-60 92,-58 C104,-56 108,-44 102,-36 C96,-28 78,-26 64,-28 C46,-28 34,-34 32,-46Z',lin(40,-74,70,-26,g[0],g[1]),INK,3.400);pa('M60,-36 C76,-30 92,-31 103,-40',null,INK,2.600);if(!tot)for(const x of [74,86])pa(`M${x-3.500},-34 l3.500,7 l3.500,-7Z`,'#fff',INK,1.200);el(96,-51,2.400,3,INK);el(88,-53,2,2.600,INK);el(58,-40,5,3,'#ff8a6a66');
  if(tot){for(const [x,y] of [[62,-54]]){ln('#fff',3,x-5,y-5,x+5,y+5);ln('#fff',3,x+5,y-5,x-5,y+5)}}else{el(62,-54,9.500,10.500,'#fff',INK,2.600);el(65,-53,4.600,5.600,INK);el(66.500,-55.500,1.700,2,'#fff');pa('M52,-66 Q62,-71 72,-63',null,INK,3.400)}
  // Sattel mit Lattenpharao
  at(-2,-26,1,()=>{pa('M-17,4 C-10,12 12,12 18,3 L15,-4 L-14,-4Z','#c4162c',INK,2.400);pa('M-12,-2 C-14,-16 -6,-22 2,-22 C10,-22 16,-16 14,-2Z','#ff8a2a',INK,2.400);at(1,-39,.46,()=>{if(tot)c.filter='grayscale(1)';SYM.pharao()});pa('M10,-14 Q20,-14 26,-20',null,INK,7);pa('M10,-14 Q20,-14 26,-20',null,'#ff8a2a',4);at(28,-14,.26,()=>latte(0))});
  at(-6,-12,1,()=>fluegel(fl,tot?'#3a3a44':lin(-60,-60,0,0,'#ffb02a','#ff5a2a'),tot?'#111':'#b0300a'))}
// ===== Himmel: vom Pilatus bis ins All =====
const STUFEN=[[0,'#2a8ae8','#bfeaff'],[.9,'#1a5ad0','#8ad0ff'],[1.900,'#2a2a9a','#7a8aff'],[3,'#140a4a','#5a2a9a'],[4.600,'#04030f','#1a0a3a']];
const misch=(a,b,u)=>{const f=k=>[1,3,5].map(i=>parseInt(k.slice(i,i+2),16)),A=f(a),B=f(b);return'rgb('+A.map((v,i)=>Math.round(mix(v,B[i],u)))+')'};
function himmel(){let i=0;while(i<STUFEN.length-2&&cam>STUFEN[i+1][0])i++;const [a,b]=[STUFEN[i],STUFEN[i+1]],u=clamp((cam-a[0])/(b[0]-a[0]),0,1);c.fillStyle=lin(0,0,0,UNTEN,misch(a[1],b[1],u),misch(a[2],b[2],u));c.fillRect(0,0,W,HH);
  const tief=UNTEN-OBEN,s=clamp((cam-1.300)/1.600,0,1);if(s)for(let i=0;i<120;i++){const x=hash(i)*W,y=((hash(i+70)*HH+cam*60*(1+hash(i)*.6))%HH);c.globalAlpha=s*(.5+.5*sin(t*2+i));el(x,y,.7+hash(i+9)*1.500,.7+hash(i+9)*1.500,'#fff')}c.globalAlpha=1;
  // Sonne, Mond, Lattenplanet
  const ding=(h,x,r,f)=>{const y=OBEN+tief*.3+(cam-h)*tief*.55;if(y>-r*2&&y<HH+r*2)at(x,y,r/50,f)};
  ding(.05,W*.8,30,()=>{glow(0,0,130,'#ffe9a0',.8);el(0,0,44,44,rad(-10,-10,60,'#fffbe0','#ffd24a'),INK,3)});ding(2.500,W*.18,34,()=>{glow(0,0,110,'#dfe6ff',.5);el(0,0,46,46,rad(-14,-14,70,'#fff','#c8d0e8'),INK,3);for(const [x,y,r] of [[-14,-10,9],[14,6,12],[-6,20,6],[16,-20,5]])el(x,y,r,r,'#a8b2d0')});
  ding(3.700,W*.8,46,()=>{el(0,0,46,46,rad(-14,-16,72,'#ff7a86','#d8102c','#5a0010'),INK,3);pa('M-45,12 Q0,34 45,10 Q30,46 0,46 Q-34,44 -45,12Z','#fff6ec');c.save();c.rotate(-.28);c.beginPath();c.ellipse(0,0,78,17,0,-.42,Math.PI+.42);c.strokeStyle=INK;c.lineWidth=13;c.stroke();c.strokeStyle='#ffd24a';c.lineWidth=8;c.stroke();c.restore()});
  ding(5,W*.2,50,()=>{for(let i=0;i<5;i++)el(0,0,90-i*16,30-i*5,null,['#ff7aff44','#c86aff66','#7a8aff88','#ffd24aaa','#fff'][i],5,-.4)});
  // Wolken in drei Tiefen
  for(let i=0;i<16;i++){const z=.5+hash(i)*.9,h=hash(i+20)*2.300,y=OBEN+tief*.85-(h-cam)*tief*.75*z,x=((hash(i+40)*W*1.500+t*(6+i%4*4)*(F?2.200:1))%(W*1.500))-W*.25;if(y<-60||y>HH+60)continue;c.globalAlpha=.82*clamp(2.700-cam,0,1);if(!c.globalAlpha)continue;at(x,y,z*min(1.300,W/420),()=>{for(const [a,b,r] of [[-34,4,18],[-12,-8,25],[16,-4,23],[38,6,16],[0,8,24]])el(a,b,r,r*.78,'#ffffff')})}c.globalAlpha=1;
  // Pilatus unter dem Drachen
  const y=cam*tief*.8;if(y<HH){const B=max(W*1.200,560),o=UNTEN-190+y;c.save();pilatus(W/2-B*.56,o,B,HH-o+y+120);c.fillStyle=lin(0,o,0,UNTEN+y,'#8a9ac0','#4a5a86');c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();c.clip();for(let i=0;i<34;i++){const x=W/2-B*.56+hash(i+3)*B,Y=o+hash(i+14)*120;po('#ffffff'+(i%2?'cc':'88'),x,Y,x-16-hash(i)*26,Y+30+hash(i+2)*30,x+8+hash(i+5)*20,Y+26+hash(i+7)*26)}c.restore();at(W/2-B*.09,o+4,.9,()=>{rr(-46,-18,60,20,2,'#a84a2a',INK,2.500);rr(-50,-24,68,8,2,'#e8e4da',INK,2);for(let i=0;i<5;i++)rr(-41+i*11,-12,6,8,1,'#ffe9a0');el(24,-10,13,12,'#dfe6f0',INK,2.500)})}}
function zeichne(dt){himmel();const x=faktor(),[X,Y]=drachenOrt(),s=min(W/390,(UNTEN-OBEN)/420,1.700)*1.080,flug=phase==='flug'||phase==='nach';
  // Spur
  if(F&&F.t>.15&&phase!=='weg'){const n=26;c.lineCap='round';for(const [k,b] of [['#ff5a1a55',22],['#ffb02a99',12],['#fff6c2',4]]){c.beginPath();for(let i=0;i<=n;i++){const u=i/n,q=1-u;c.lineTo(X-40*s-q*(X+40)*min(1,F.t/2),Y+16*s+q*q*(UNTEN-Y)*min(1,F.t/2)*.9+sin(t*7-u*9)*4*q)}c.strokeStyle=k;c.lineWidth=b*s*.7;c.stroke()}if(Math.random()<dt*22)teile.push({x:X-50*s,y:Y+20*s,vx:-80-Math.random()*70,vy:40+Math.random()*50,g:30,l:.7,t:0,a:'funke',k:'#ffd24a',r:3+Math.random()*3})}
  if(phase==='weg'){const f=rauchT;at(X,Y+f*f*260,s,()=>{c.rotate(f*1.700);c.globalAlpha=max(0,1-f*.75);drachen(.25,'tot');c.globalAlpha=1})}
  else at(X,Y,s,()=>{c.rotate(flug?-.2+sin(t*2)*.05:0);drachen(flug?sin(t*(9+min(8,F.t*.3)))*.85+.15:.55+sin(t*2.400)*.12,'gut')});
  for(const w of wolken){c.globalAlpha=max(0,1-w.t/1.200)*.9;el(w.x,w.y,w.r*(1+w.t*1.500),w.r*(1+w.t*1.500),'#4a4a58');el(w.x-4,w.y-5,w.r*(.7+w.t),w.r*(.7+w.t),'#8a8a9a')}c.globalAlpha=1;
  // Faktor
  const gy=OBEN+(UNTEN-OBEN)*.17,z=clamp((UNTEN-OBEN)*.17,42,104),k=phase==='weg'&&!F.aus?'#ff7a6a':F?.aus?'#7affb0':x>=10?'#ffd24a':'#fff',puls=flug?1+.02*sin(t*12):1;at(W/2,gy,puls,()=>txt('× '+(F?F.aus&&phase!=='weg'?F.aus:x:1).toFixed(2),0,0,passt('× '+x.toFixed(2),W*.86,z),k,z*.16));
  if(F?.aus&&phase!=='bereit')txt('Drache: × '+x.toFixed(2),W/2,gy+z*.8,z*.3,'#fff',5);
  // Letzte Flüge
  const l=(M.v||[]),n=min(l.length,Math.floor((W-226)/50));for(let i=0;i<n;i++){const v=l[i],a=W/2+(i-(n-1)/2)*50;c.globalAlpha=1-i*.12;rr(a-23,18,46,24,12,INK);rr(a-21,20,42,20,10,v>=10?'#e8a01a':v>=2?'#12824a':'#5a3040');const T=fmt(v>=100?Math.floor(v):v);txt(T,a,30,passt(T,35,12),'#fff');c.globalAlpha=1}}
$('tasten').innerHTML='<div class="reihe" style="grid-template-columns:1.150fr .75fr 1.300fr;grid-auto-columns:auto">'+einsatzHtml()+'<button class="taste blau" id="auto">Hand</button><button class="taste gold" id="los">Abheben</button></div>';
einsatzAn();druck('los',()=>phase==='flug'?aussteigen():abheben());druck('auto',()=>{M.a=(M.a+1)%AUTO.length;merke();SND.klick();knoepfe()});
cv.addEventListener('pointerdown',()=>{audio();if(feier)hopp=true;else if(phase==='flug')aussteigen()});
start({zeichne,schritt:lauf,knoepfe,weg:()=>{if(phase==='flug'&&hoehe(F.t)<F.ende)aussteigen()},taste:()=>druecken('los'),schildY:()=>OBEN+(UNTEN-OBEN)*.42,regeln:()=>regelHtml([['Aussteigen, bevor der Drache verpufft','Einsatz × Faktor'],['Ausstieg','von Hand oder fest'],['App weg im Flug','steigt für dich aus'],['Zurück kommen im Schnitt','97 %']],rangKnopf('flug'))});
