// Zeichnungen rund um die Döner-Taube. Die Stadt und das Spiel laden diese Datei beide, gezeichnet wird mit c, el, rr, pa, ln, lin, at und INK der jeweiligen Seite.
const TB={
 // Döner-Taube: Boden bei y=0, etwa 74 hoch. o: blick (−1…1), flug (0…1), schlag, mund, laune, messer, winkt
 taube(o={}){const f=o.flug||0,s=o.schlag??0,bl=o.blick||0,m=o.laune||'da';
  // Schwanz
  pa('M12,-20 L32,-10 L30,-4 L22,-5 L21,0 L10,-8Z','#5a6484',INK,2.200);ln('#3c4462',1.300,14,-15,27,-7);
  for(const d of [-1,1]){const x=d*7;if(f<.5){ln(INK,5,x,-10,x,-1);ln('#ff8a5a',2.600,x,-10,x,-1);for(const q of [-5,0,5])ln(INK,4.200,x,-1,x+q,1.500);for(const q of [-5,0,5])ln('#ff8a5a',2,x,-1,x+q,1.500)}else{ln(INK,4.500,x,-8,x+6,0);ln('#ff8a5a',2.200,x,-8,x+6,0)}}
  // Körper
  pa('M-19,-22 C-22,-46 -10,-52 0,-52 C12,-52 21,-42 19,-22 C18,-8 9,-5 0,-5 C-10,-5 -18,-9 -19,-22Z',lin(-16,-46,16,-8,'#c4ccdf','#9aa5c0',[.6,'#8a95b4'],'#66708f'),INK,2.600);
  // Schürze
  pa('M-13,-33 C-6,-30 6,-30 13,-33 C15,-22 14,-13 10,-8 C4,-6 -4,-6 -10,-8 C-14,-13 -15,-22 -13,-33Z','#fff',INK,1.900);rr(-6,-20,12,8,2,'#e8edf6');pa('M-13,-33 L-9,-45',null,'#fff',2.600);pa('M13,-33 L9,-45',null,'#fff',2.600);for(const [x,y,r] of [[-7,-26,1.800],[6,-14,1.400],[8,-27,1.200]])el(x,y,r,r*.8,'#e8452e');
  // Hals schillert
  pa('M-12,-44 C-13,-52 -9,-58 0,-58 C10,-58 13,-52 12,-43 C6,-38 -6,-38 -12,-44Z',lin(-11,-56,11,-40,'#2fae8a','#6a4ab0',[.55,'#3a8a9a'],'#8a3a9a'),INK,2);
  // Flügel
  for(const d of [-1,1]){c.save();c.translate(d*16,-38);const w=f?s*1.200+.3:d>0&&o.winkt?-1.900+sin((o.t||0)*9)*.3:0;c.scale(d,1);c.rotate(f?-1.200+w:d>0&&o.winkt?w+.4:.12);pa('M-3,-6 C8,-8 13,4 10,18 L6,25 L4,19 L0,24 L-1,17 L-5,20 C-8,10 -9,-2 -3,-6Z',lin(-6,-6,8,24,'#a6b1ca','#6d7796'),INK,2.200);ln('#48506e',1.500,-3,8,7,11);ln('#48506e',1.500,-3,13,6,16);if(d>0&&o.messer){c.rotate(.2);rr(1,20,5,9,2,INK);rr(2,21,3,7,1,'#7a3a1c');pa('M0,29 L7,29 L6,56 Q3,60 1,54Z','#e8eef8',INK,1.800)}c.restore()}
  // Kopf
  c.save();c.translate(bl*2.500,-62);if(o.nick)c.translate(0,sin((o.t||0)*8)*o.nick);el(0,0,15.500,14.500,INK);el(0,0,13.500,12.500,lin(-10,-12,10,12,'#93a0c0','#5d6888'));
  for(const d of [-1,1]){const x=d*6.200+bl*3;el(x,-2,5.200,5.600,INK);el(x,-2,4.200,4.600,'#ffb32a');el(x+bl*1.200,-1.700,2.200,2.500,INK);el(x+bl*1.200-.800,-2.700,.8,.8,'#fff');if(m==='wut')ln(INK,2.600,x-d*4,-6,x+d*4,-9.500);else if(m==='froh')pa(`M${x-5},-4 Q${x},-9.500 ${x+5},-4 L${x+5},-8 L${x-5},-8Z`,'#7784a4');else ln(INK,2.200,x-d*3.500,-8.500,x+d*4,-8)}
  const k=bl*4,au=o.mund||0;pa(`M${k-5},2 Q${k},-1 ${k+5},2 L${k+bl*4},${9}Z`,'#ffb95a',INK,1.800);if(au)pa(`M${k-3},5.500 L${k+3},5.500 L${k+bl*3},${9+au*6}Z`,'#e8452e',INK,1.600);el(k-1.800,1.500,2.200,1.500,'#fff');el(k+1.800,1.500,2.200,1.500,'#fff');
  // Papierhut
  pa('M-14,-9 C-8,-13 8,-13 14,-9 L11,-23 L-11,-23Z','#fff',INK,2.200);pa('M-14,-9 C-8,-13 8,-13 14,-9 L13,-13 C7,-17 -7,-17 -13,-13Z','#e0143c',INK,1.500);c.restore()},
 // Döner im Fladenbrot, Mitte bei 0, etwa 44 breit
 doener(o={}){const V=o.v||['salat','tomate','zwiebel','kraut'];
  pa('M-21,-8 C-16,-20 16,-20 21,-8 L12,18 L-12,18Z','#7a3f1c',INK,2.600);
  if(V.includes('salat'))for(let i=0;i<6;i++)el(-15+i*6,-11-(i%2)*3,5,3.600,i%2?'#6acb4a':'#4aa83a');
  for(let i=0;i<8;i++){const x=-15+i*4.200;pa(`M${x-2.500},-5 L${x-1.500},${-14-(i%3)*2} L${x+3},${-13-(i%2)*2.500} L${x+3},-5Z`,['#a85a28','#c2703a','#8a4620'][i%3],INK,1.200)}
  if(V.includes('tomate'))for(const x of [-10,3,13]){el(x,-13,4.200,3,INK);el(x,-13,3.200,2.200,'#f0442e')}
  if(V.includes('zwiebel'))for(const x of [-5,8]){c.beginPath();c.ellipse(x,-15,3.600,2.400,0,0,TAU);c.strokeStyle='#c88ad8';c.lineWidth=1.600;c.stroke()}
  if(V.includes('kraut'))for(let i=0;i<5;i++)ln('#8a3ab0',1.900,-14+i*6,-9,-11+i*6,-14-(i%2)*2);
  pa('M-9,-10 Q-4,-5 1,-10 Q6,-5 12,-10',null,'#fffdf4',2.600);
  pa('M-22,-7 C-14,-2 -4,-7 4,-4 C12,-2 18,-4 22,-8 L12,20 L-12,20Z',lin(-20,-6,20,18,'#ffe3ac','#e9b468',[.6,'#dca254'],'#b97a34'),INK,2.600);
  for(let i=0;i<9;i++)el(-13+i*3.200,1+(i*5%12),1.500,1.100,'#b9702a');
  pa('M-13,8 L16,8 L12,21 L-12,21Z','#fff',INK,2.200);rr(-11.500,12,24,4,0,'#e0143c')},
 // Drehspiess: Achse von oben (y=-h) bis 0. gar 0…1.4, ab = abgeschnittene Stelle, w = Drehwinkel
 spiess(h=80,b=26,o={}){const w=o.w||0,g=o.gar??.8,n=Math.max(7,Math.round(h/8)),mixK=(a,z,u)=>{const p=q=>[1,3,5].map(i=>parseInt(q.slice(i,i+2),16)),x=p(a),y=p(z);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*u).toString(16).padStart(2,'0')).join('')},F=g<.5?mixK('#e88a7a','#c87a48',g*2):g<1?mixK('#c87a48','#8f4a1e',(g-.5)*2):mixK('#8f4a1e','#2e1408',Math.min(1,(g-1)*2.500));
  ln(INK,6,0,-h-14,0,8);ln('#dfe6f4',3,0,-h-14,0,8);el(0,8,b*.95,5.500,INK);el(0,7,b*.86,4,'#c8d2e4');
  for(let i=0;i<n;i++){const u=i/(n-1),y=-u*h+2,r=(b*.62+b*.42*Math.sin(Math.min(1,u*1.150)*1.900))*(1-(o.rest!=null?(1-o.rest)*.45:0)),d=Math.sin(i*2.300+w)*1.600,H=h/(n-1)+2.500;
   rr(-r+d-1.600,y-H+1,r*2+3.200,H+1.600,5,INK);rr(-r+d,y-H+2,r*2,H-.500,4,lin(-r,0,r,0,mixK(F,'#000000',.28),F,[.35,mixK(F,'#ffd8a0',.32)],mixK(F,'#000000',.4)));
   for(let j=0;j<3;j++){const q=((j/3+w*.16+i*.21)%1+1)%1,x=(q*2-1)*r*.86;if(Math.abs(x)<r*.84)ln(mixK(F,'#000000',.42),1.600,x+d,y-H+4,x+d+2.500,y-3)}}
  // Tomate und Zwiebel obenauf
  el(0,-h-6,8,6.500,INK);el(0,-h-6,6.500,5.200,'#f0442e');el(-2,-h-8,2,1.300,'#ff9a8a');pa(`M-4,${-h-10} L0,${-h-16} L4,${-h-10}Z`,'#4aa83a',INK,1.400)}
};
