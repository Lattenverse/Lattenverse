// Buch der Latten: alles Gezeichnete. Jedes Zeichen füllt ein Feld von -50 bis 50.
const TAU=Math.PI*2,INK='#1a0d14',{sin,cos,min,max,abs}=Math,mix=(a,b,u)=>a+(b-a)*u,clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const FONT='"Dela Gothic One",Impact,sans-serif';
let c=null;
const at=(x,y,s,fn)=>{c.save();c.translate(x,y);if(Array.isArray(s))c.scale(...s);else if(s!==1)c.scale(s,s);fn();c.restore()};
const pa=(d,f,s,w)=>{const p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.lineJoin=c.lineCap='round';c.stroke(p)}return p};
const el=(x,y,a,b,f,s,w,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.stroke()}};
const rr=(x,y,w,h,r,f,s,b)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=b||1;c.stroke()}};
const po=(f,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();c.fillStyle=f;c.fill()};
const ln=(k,w,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const lin=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((k,i)=>g.addColorStop(Array.isArray(k)?k[0]:i/(s.length-1),Array.isArray(k)?k[1]:k));return g};
const rad=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((k,i)=>g.addColorStop(Array.isArray(k)?k[0]:i/(s.length-1),Array.isArray(k)?k[1]:k));return g};
const glow=(x,y,r,k,a=1)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=rad(x,y,r,k,k.slice(0,7)+'00');c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const GOLD=(x0,y0,x1,y1)=>lin(x0,y0,x1,y1,'#fff6c2','#ffd24a',[.5,'#d8901a'],[.62,'#ffe58a'],'#9a5a08');
const txt=(s,x,y,z,k='#fff',w=0,o=INK,al='center')=>{c.font=z+'px '+FONT;c.fontKerning='none';c.textAlign=al;c.textBaseline='middle';if(w){c.lineJoin='round';c.strokeStyle=o;c.lineWidth=w;c.strokeText(s,x,y+z*.04)}c.fillStyle=k;c.fillText(s,x,y+z*.04)};
const breit=(s,z)=>{c.font=z+'px '+FONT;c.fontKerning='none';return c.measureText(s).width},passt=(s,b,z)=>{const w=breit(s,z);return w>b?z*b/w:z};
const funkel=(x,y,r,k='#fff')=>{if(r<=0)return;c.beginPath();for(let i=0;i<8;i++){const q=i*TAU/8-Math.PI/2,R=i%2?r*.24:r;c.lineTo(x+cos(q)*R,y+sin(q)*R)}c.closePath();c.fillStyle=k;c.fill()};
// ===== Bausteine =====
function latte(schrift=1){pa('M-15,-46 L15,-46 L11,0 L-11,0Z',lin(-15,0,15,0,'#8a0018','#ff4452','#d8001c','#7a0012'),INK,3);rr(-18.600,-53.600,37.200,10.200,4.500,INK);rr(-17,-52,34,7,3,lin(-17,0,17,0,'#ffb0b8','#ff5a66','#c81028'));pa('M-12,-13 C-5,-16 5,-10 12,-14 L11,0 L-11,0Z','#fffaf3');po('#ffffff55',-11.500,-42,-7,-42,-6.500,-17,-9.500,-17);if(schrift)txt('LATTE',0,-29,6.700,'#fff')}
function blatt(k='#3ac85a',d='#0f6a34'){for(const q of [-1.95,-1.3,-.65,1.95,1.3,.65,0]){const l=q?abs(q)>1.8?17:abs(q)>1?27:35:40;c.save();c.rotate(q);pa(`M0,2 C-6,${-l*.35} -5,${-l*.7} 0,${-l} C5,${-l*.7} 6,${-l*.35} 0,2Z`,lin(0,0,0,-l,d,k),INK,2);ln(d,1.200,0,-2,0,-l*.82);c.restore()}ln(INK,4.200,0,0,2,15);ln(d,2,0,0,2,15)}
const federn=(d,s)=>{c.save();c.scale(d,1);for(const [l,k,o] of [[1,'#1f7fd0','#0c3a7a'],[.74,'#ff5a3a','#a01a1a'],[.5,'#ffd24a','#a86a08']]){for(let i=6;i>=0;i--){const q=-.62+i*.2,L=s*l*(1-abs(i-2.500)*.055);c.save();c.rotate(q);pa(`M4,-4 C${L*.5},-9 ${L*.9},-7 ${L},0 C${L*.9},6 ${L*.5},6 4,4Z`,lin(0,0,L,0,o,k),INK,1.900);c.restore()}}c.restore()};
const kragen=(y,b)=>{for(const [r,k] of [[1,'#ffd24a'],[.86,'#1fb0a8'],[.7,'#ff6a2a'],[.54,'#ffd24a'],[.4,'#1f4fa8']])el(0,y,b*r,b*r*.62,k,INK,1.700);for(let i=0;i<13;i++){const q=.12+i*(Math.PI-.24)/12;el(cos(q)*b*.93,y+sin(q)*b*.57,2.300,2.300,i%2?'#e0243c':'#fff2b8')}};
// ===== Zeichen =====
const SYM={
 buch(){glow(0,0,60,'#ffb93a',.75);c.save();c.rotate(-.09);
  rr(-32,-38,73,84,7,'#4a0812',INK,3.200);rr(-31,-38,68,79,3,lin(0,-38,0,42,'#fff6da','#e8c88a'),INK,1.600);for(let i=0;i<5;i++){ln('#c09a5a',.9,33+i*.9,-34,33+i*.9,40);ln('#c09a5a',.9,-24,37+i*.9,34,37+i*.9)}
  rr(-39,-45,71,84,7,lin(-39,-45,32,39,'#e83a48','#b01426',[.7,'#7a0a1a'],'#5a0612'),INK,3.200);rr(-39,-45,13,84,[7,0,0,7],lin(-39,0,-26,0,'#5a0612','#a01424','#5a0612'));for(const y of [-34,-4,26])rr(-39,y,13,5,0,GOLD(-39,y,-26,y+5));ln(INK,1.600,-26,-44,-26,38);
  rr(-20.500,-39,46.500,72,4,null,INK,5.200);rr(-20.500,-39,46.500,72,4,null,'#ffd24a',2.700);
  for(const [x,y,a,b] of [[32,-45,-1,1],[32,39,-1,-1]]){pa(`M${x},${y} l${a*17},0 l${-a*17},${b*17}Z`,GOLD(x+a*17,y,x,y+b*17),INK,2);el(x+a*5,y+b*5,2.800,2.800,'#3ae0c0',INK,1.200)}
  for(let i=0;i<16;i++){const q=i*TAU/16;pa(`M${2.700+cos(q-.12)*18},${-7+sin(q-.12)*18} L${2.700+cos(q)*(i%2?24:27)},${-7+sin(q)*(i%2?24:27)} L${2.700+cos(q+.12)*18},${-7+sin(q+.12)*18}Z`,'#ffd24a')}
  el(2.700,-7,19.500,19.500,GOLD(-17,-26,22,13),INK,2.200);el(2.700,-7,15,15,rad(2,-10,16,'#3a7ad8','#122a6a'),INK,1.600);at(2.700,6.500,.49,()=>latte(0));
  txt('BUCH',2.700,24.500,12,'#ffe58a',3,INK);rr(27,-12,15,13,3,GOLD(27,-12,42,1),INK,2);el(34.500,-5.500,2.600,2.600,INK);po('#ffffff2e',-24,-43,-6,-43,-19,37,-24,37);c.restore()},
 pharao(){el(0,2,45,46,rad(0,0,46,'#ffb93a66','#ffb93a00'));
  const n=new Path2D('M-43,46 C-47,22 -42,-2 -34,-21 C-28,-40 -14,-48 0,-48 C14,-48 28,-40 34,-21 C42,-2 47,22 43,46 L17,46 L17,0 L-17,0 L-17,46Z');pa(n,lin(-44,0,44,0,'#c87a10','#ffd24a',[.5,'#fff0a8'],'#ffc22a','#a85a08'));c.save();c.clip(n);
  for(let i=0;i<10;i++){c.beginPath();c.ellipse(0,8,12+i*8,18+i*7.500,0,Math.PI,TAU);c.strokeStyle='#e0561a';c.lineWidth=3.400;c.stroke()}for(let i=0;i<7;i++)for(const d of [-1,1])ln('#e0561a',3.400,d*50,6+i*7.600,d*15,9+i*7.600);c.restore();pa(n,null,INK,3.200);
  for(const d of [-1,1]){pa(`M${d*17},-12 C${d*25},4 ${d*25},24 ${d*21},40 C${d*17},34 ${d*15},28 ${d*13},16Z`,'#3a2016',INK,2);ln('#6a4228',1.500,d*19,2,d*20,30);el(d*21,-2,3.600,5.600,'#e0a878',INK,1.700);el(d*21.500,6.500,2.400,3,'#ffd24a',INK,1.200)}
  pa('M-20,-21 C-21,4 -17,19 0,26 C17,19 21,4 20,-21 C12,-29 -12,-29 -20,-21Z',lin(-20,-20,18,24,'#ffe0b8','#f0bc8a','#cf8e58'),INK,2.600);
  for(const d of [-1,1]){el(d*12.500,3,4.500,2.800,'#ff8a6a50');pa(`M${d*3},-7 Q${d*9},-13.500 ${d*15.500},-7 Q${d*9.500},-2.500 ${d*3},-7Z`,'#fff',INK,1.500);el(d*9,-7,2.900,3,'#6a3a1a');el(d*9,-7,1.500,1.600,INK);pa(`M${d*2.500},-7.200 Q${d*9},-14.500 ${d*16},-7.500 L${d*14},-7.800 Q${d*9},-9.800 ${d*3},-7Z`,'#d89a68',INK,1.300);ln(INK,2.600,d*15,-7,d*20.500,-4.500);ln('#1a0f0a',3.400,d*3.500,-14.500,d*10,-17.500,d*16.500,-14)}
  pa('M-1.500,-8 C-3.500,-1 -5,2 -3.500,4 Q0,6 3.500,4 C5,2 3.500,-1 2,-6',null,'#a8683a',1.700);
  pa('M-7.500,10.500 Q0,13.500 7.500,10.500 Q5.500,18 0,18 Q-5.500,18 -7.500,10.500Z','#fffdf6',INK,1.500);rr(2,11.400,3.200,4.200,.8,'#ffd24a',INK,.8);
  pa('M-12.500,10.500 C-9,4 -3,5 0,7.200 C3,5 9,4 12.500,10.500 C8,11.500 4,11 0,10 C-4,11 -8,11.500 -12.500,10.500Z','#1a0f0a');
  pa('M-5.500,20 L5.500,20 L7,42 Q0,48 -7,42Z',lin(-7,0,7,0,'#120a06','#4a2a1a','#120a06'),INK,2);for(const y of [25,31.500,38])ln('#ffd24a',2.300,-5.800,y,0,y+2,5.800,y);
  pa('M-30,-20.500 Q0,-37 30,-20.500 L28,-12 Q0,-28 -28,-12Z',GOLD(-30,-34,30,-12),INK,2.200);for(const d of [-1,1])for(const x of [11,20])el(d*x,-23.500+x*.22,2.200,2.200,x===11?'#1fb0a8':'#e0243c',INK,1);
  at(0,-20,.42,()=>latte(0))},
 katze(){el(0,2,45,46,rad(0,0,46,'#2affb055','#2affb000'));
  pa('M-17,12 C-34,24 -40,40 -41,50 L41,50 C40,40 34,24 17,12Z',lin(-40,0,40,0,'#04382c','#12a070','#04382c'),INK,3);kragen(24,25);
  pa('M-27,-12 L-34,-47 C-27,-46 -17,-40 -12,-33 Q0,-37 12,-33 C17,-40 27,-46 34,-47 L27,-12 C29,8 14,20 0,21 C-14,20 -29,8 -27,-12Z',lin(-20,-44,20,20,'#8affd0','#1fc890',[.6,'#0a8a60'],'#045040'),INK,3.200);
  for(const d of [-1,1]){pa(`M${d*30},-40 L${d*26},-18 L${d*16},-31Z`,lin(0,-40,0,-18,'#ffd24a','#c86a2a'),INK,1.600);el(d*32.500,-27,4,4,null,INK,4);el(d*32.500,-27,4,4,null,'#ffd24a',2)}
  po('#ffffff30',-22,-22,-10,-30,-8,-26,-20,-14);pa('M-13,-33 Q0,-27 13,-33 L10,-23 Q0,-18 -10,-23Z',GOLD(-13,-34,13,-18),INK,1.800);pa('M0,-31 L5,-25.500 L0,-19 L-5,-25.500Z','#ff3a5a',INK,1.300);
  for(const d of [-1,1]){pa(`M${d*2.500},-13 L${d*23},-14.500 C${d*25},-3 ${d*20},3 ${d*12},3 C${d*5},3 ${d*2},-4 ${d*2.500},-13Z`,'#eafcff',INK,2.200);pa(`M${d*5.500},-10 L${d*20.500},-11 C${d*21.500},-3.500 ${d*17.500},.2 ${d*12},.2 C${d*7.500},.2 ${d*5},-4 ${d*5.500},-10Z`,lin(0,-12,0,1,'#9affd8','#0a8a60','#023a28'),INK,1.200);for(let i=0;i<6;i++)funkel(d*(4+i*3.700),-12.700-.2*i,1.900,'#fff');po('#ffffff88',d*8,-9.500,d*11,-9.700,d*9,-2.500,d*7,-5)}
  ln(INK,3,-3,-11.500,3,-11.500);pa('M-4,5 L4,5 L0,9.500Z','#ffb0a0',INK,1.400);pa('M0,9.500 Q-5,15 -10,11 M0,9.500 Q5,15 10,11',null,INK,2);pa('M-6,13.200 Q0,16 6,13.200 L5,16 Q0,18.500 -5,16Z','#e8fbff',INK,1);for(const d of [-1,1])for(const q of [-2,3])ln('#ffe58a',1.300,d*14,9+q*.5,d*33,6+q*1.700);
  el(0,43,8.500,8.500,GOLD(-8,35,8,51),INK,2.200);txt('J',0,43,11,'#0a6a4a')},
 becher(){glow(0,-6,54,'#ff8a2a',.7);for(let i=0;i<14;i++){const q=i*TAU/14;pa(`M${cos(q-.09)*27},${-8+sin(q-.09)*27} L${cos(q)*(i%2?38:44)},${-8+sin(q)*(i%2?38:44)} L${cos(q+.09)*27},${-8+sin(q+.09)*27}Z`,'#ffd24a',INK,1.300)}el(0,-8,29,29,rad(-6,-14,34,'#fff6c2','#ffc22a','#e8741a'),INK,2.800);
  at(-13,8,1,()=>federn(-1,36));at(13,8,1,()=>federn(1,36));at(0,41,1.270,()=>latte());pa('M-19,41 Q0,48 19,41 L16,47 Q0,52 -16,47Z',GOLD(-19,40,19,50),INK,2)},
 skarab(){glow(0,0,54,'#3ae0ff',.45);
  for(const d of [-1,1]){pa(`M${d*15},4 C${d*30},-22 ${d*48},-18 ${d*48},4 C${d*47},20 ${d*36},30 ${d*22},34 C${d*24},24 ${d*20},14 ${d*15},4Z`,lin(0,-18,0,34,'#ffe58a','#ff8a2a','#c83a1a'),INK,2.600);pa(`M${d*17},8 C${d*29},-10 ${d*41},-9 ${d*41},5 C${d*39},16 ${d*31},23 ${d*22},27 C${d*23},20 ${d*20},14 ${d*17},8Z`,lin(0,-10,0,28,'#5affe0','#128a9a'),INK,1.700);for(const q of [.32,.66])ln('#0a4a5a',1.500,d*18,10+q*6,d*(40-q*6),-3+q*18);
   for(const [a,b,e,f,g,h] of [[13,-14,23,-24,15,-38],[17,24,27,34,23,45],[11,32,16,42,10,49]]){ln(INK,6,d*a,b,d*e,f,d*g,h);ln('#ffd24a',3,d*a,b,d*e,f,d*g,h)}}
  pa('M0,-16 C16,-16 21,2 20,16 C19,34 9,43 0,43 C-9,43 -19,34 -20,16 C-21,2 -16,-16 0,-16Z',lin(-20,-10,20,40,'#8af4ff','#1f9ae0',[.6,'#1450b0'],'#0a2468'),INK,3);
  pa('M-18.500,1 Q0,-9 18.500,1',null,INK,2.600);pa('M-18.500,1 Q0,-9 18.500,1',null,'#ffd24a',1.300);ln(INK,2.400,0,-4,0,42);for(const d of [-1,1]){pa(`M${d*6},4 C${d*13},8 ${d*14},24 ${d*7},35`,null,'#ffffff40',2);el(d*8,14,2.500,2.500,'#ffd24a',INK,1.100);el(d*8.500,24,2,2,'#ffd24a',INK,1.100)}
  el(0,-17,11,7,lin(0,-24,0,-10,'#3aa0e0','#0a2a70'),INK,2.200);for(const d of [-1,1])el(d*5,-18.500,2,2,'#fff',INK,1);
  el(0,-34,14.500,14.500,rad(-4,-38,18,'#fff6c2','#ffc22a','#d8741a'),INK,2.600);at(0,-28,.31,()=>blatt())},
 rose(){for(let i=0;i<5;i++){const q=i*TAU/5+TAU/20;pa(`M${cos(q)*26},${sin(q)*26} L${cos(q+.2)*30},${sin(q+.2)*30} L${cos(q)*43},${sin(q)*43} L${cos(q-.2)*30},${sin(q-.2)*30}Z`,'#2a9a4a',INK,2.200)}
  for(let i=0;i<5;i++){const q=i*TAU/5-TAU/4;el(cos(q)*20,sin(q)*20,17,17,rad(cos(q)*15,sin(q)*15-4,22,'#ff9aa8','#f0304a','#a80c26'),INK,2.600)}for(let i=0;i<5;i++){const q=i*TAU/5+TAU/20;el(cos(q)*12.500,sin(q)*12.500,9,9,rad(cos(q)*10,sin(q)*10-3,12,'#ffc0c8','#ff5a6a','#c0142e'),INK,2)}
  el(0,0,9.500,9.500,rad(-2,-3,11,'#fff6c2','#ffd24a','#d88a10'),INK,2.200);for(let i=0;i<6;i++)el(cos(i)*4.600,sin(i)*4.600,1.200,1.200,'#a85a08')},
 schelle(){el(0,-33,8,8,null,INK,8.500);el(0,-33,8,8,null,'#ffd24a',4);el(0,6,33,33,rad(-11,-8,46,'#fff8d0','#ffd24a',[.6,'#e89a1a'],'#8a4a06'),INK,3.200);pa('M-32.500,1 Q0,14 32.500,1 L31.500,10 Q0,23 -31.500,10Z',lin(0,2,0,20,'#ffe58a','#c87a10'),INK,2.200);
  for(const d of [-1,1])el(d*15,24,5,5,INK);rr(-3,17,6,18,3,INK);el(-13,-10,8,5,'#ffffff90',null,0,-.6);for(let i=0;i<5;i++){const x=-22+i*11;el(x,9.500-abs(x)*.14,2,2,'#b01426',INK,1)}},
 schilte(){pa('M-31,-40 Q0,-31 31,-40 C37,-4 28,28 0,44 C-28,28 -37,-4 -31,-40Z',GOLD(-32,-40,32,44),INK,3.200);const p=new Path2D('M-24.500,-31.500 Q0,-24 24.500,-31.500 C29,-4 22,21 0,34.500 C-22,21 -29,-4 -24.500,-31.500Z');pa(p,lin(0,-32,0,34,'#3a4a78','#141a36'));c.save();c.clip(p);for(let i=0;i<4;i++){pa(`M-40,${-26+i*19} L0,${-6+i*19} L40,${-26+i*19} L40,${-17+i*19} L0,${3+i*19} L-40,${-17+i*19}Z`,lin(0,-30,0,40,'#ffe58a','#e89a1a'))}po('#ffffff26',-30,-40,-6,-40,-20,40,-30,40);c.restore();pa(p,null,INK,2.200);for(const [x,y] of [[-25,-32],[25,-32],[0,38]])el(x,y,3.200,3.200,'#e0243c',INK,1.500)},
 eichel(){pa('M6,-30 C24,-46 42,-36 45,-18 C36,-14 22,-14 8,-24Z',lin(8,-40,44,-14,'#8ae05a','#1a7a34'),INK,2.500);ln('#0f5a26',1.700,10,-26,38,-24);pa('M-24,-2 C-24,26 -10,38 0,46 C10,38 24,26 24,-2Z',lin(-24,0,24,20,'#ffe0a0','#d88a3a',[.6,'#a8561a'],'#6a2e0a'),INK,3.200);el(-11,14,4,12,'#ffffff66',null,0,.2);
  pa('M-31,-1 C-32,-22 -14,-29 0,-29 C14,-29 32,-22 31,-1 C16,6 -16,6 -31,-1Z',lin(-30,-28,30,4,'#6ac84a','#2a8a3a','#0f4a24'),INK,3.200);c.save();c.clip(new Path2D('M-31,-1 C-32,-22 -14,-29 0,-29 C14,-29 32,-22 31,-1 C16,6 -16,6 -31,-1Z'));for(let y=0;y<4;y++)for(let i=0;i<8;i++){c.beginPath();c.arc(-32+i*9+(y%2)*4.500,-25+y*8,5.500,.2,Math.PI-.2);c.strokeStyle='#0a3a1a';c.lineWidth=1.600;c.stroke()}c.restore();ln(INK,7,0,-28,-3,-41);ln('#7a4a22',3.400,0,-28,-3,-41)},
 banner(){ln(INK,9,-29,-42,-29,46);ln('#b87a3a',4.500,-29,-42,-29,46);el(-29,-43,5.500,5.500,'#ffd24a',INK,2.200);const p=new Path2D('M-26,-36 C-10,-46 6,-26 36,-36 L27,-13 L38,12 C10,22 -8,2 -26,12Z');pa(p,lin(-26,-30,38,10,'#ff6a5a','#d8182e',[.6,'#ff4a4a'],'#a00a20'));c.save();c.clip(p);c.globalAlpha=.25;for(let i=0;i<3;i++)ln('#fff',5,-10+i*19,-50,-16+i*19,30);c.restore();pa(p,null,INK,3.200);txt('10',4,-12,30,'#fff6d8',7,INK);pa('M-26,12 l-1,16 l6,-6 l5,8 l1,-18',"#ffd24a",INK,2)}
};
const FARBE={buch:'#ffd24a',pharao:'#ff9a2a',katze:'#2affb0',becher:'#ff5a4a',skarab:'#3ac8ff',rose:'#ff5a7a',schelle:'#ffd24a',schilte:'#8aa4ff',eichel:'#7ae05a',banner:'#ff7a5a'};
const LFARBE=['#ff4a5a','#3ae08a','#3ab0ff','#ffd24a','#ff7aff','#ff9a2a','#7af0ff','#b48aff','#c8ff5a','#ff9ab0'];
// Bildspeicher in Gerätepunkten
const lager={};
function pic(k,w,h,fn,q=1){const n=k+'|'+Math.round(w*q)+'|'+Math.round(h*q);if(lager[n])return lager[n];const b=document.createElement('canvas');b.width=max(1,Math.ceil(w*q));b.height=max(1,Math.ceil(h*q));const o=c;c=b.getContext('2d');c.scale(q,q);c.lineJoin='round';fn(w,h);c=o;return lager[n]=b}
const symPic=(s,g,q)=>pic('s'+s,g*1.3,g*1.3,()=>{c.translate(g*.65,g*.65);c.scale(g/100,g/100);SYM[s]()},q);
// ===== Kulisse =====
const pilatus=(x,y,b,h)=>{const p=[[0,1],[.07,.72],[.13,.78],[.2,.46],[.26,.52],[.33,.2],[.38,.28],[.45,0],[.5,.12],[.57,.05],[.64,.34],[.7,.28],[.79,.6],[.86,.56],[1,1]];c.beginPath();for(const [u,v] of p)c.lineTo(x+u*b,y+v*h);c.closePath();return p};
function tempel(W,H,frei,boden){
  c.fillStyle=frei?lin(0,0,0,H,'#0a0a2e','#2a1060',[.6,'#6a1a6a'],'#2a0a2a'):lin(0,0,0,boden,'#1c1450','#6a2a7a',[.55,'#e0604a'],[.82,'#ffb04a'],'#ffe08a');c.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){const x=hash(i)*W,y=hash(i+50)*boden*.5;el(x,y,.6+hash(i+9)*1.300,.6+hash(i+9)*1.300,'#fff'+(i%3?'8':'c'))}
  const s=min(W/390,H/700),X=W/2;
  if(!frei){const sy=boden*.52,r=min(W*.27,H*.17);el(X,sy,r*1.900,r*1.900,rad(X,sy,r*1.900,'#fff0b066','#ffb04a00'));el(X,sy,r,r,lin(0,sy-r,0,sy+r,'#fffbe0','#ffe07a','#ff9a3a'));
   // Pilatus im Dunst, davor die Pyramiden
   const b=max(W*1.050,H*.5);pilatus(X-b/2,boden*.38,b,boden*.62);c.fillStyle=lin(0,boden*.38,0,boden,'#8a4a8acc','#f0905acc');c.fill();
   const pyr=(x,y,b,h,k)=>{po(k?'#d88a3a':'#e8a04a',x,y-h,x-b,y,x+b*.32,y);po(k?'#8a4422':'#a85a2a',x,y-h,x+b*.32,y,x+b,y);for(let i=1;i<9;i++){const u=i/9;ln('#7a3a1a55',1,x-b*u,y-h+h*u,x+b*.32*u,y-h+h*u,x+b*u,y-h+h*u)}po('#fffaf0',x,y-h,x-b*.17,y-h*.83,x+b*.054,y-h*.83);po('#e0143c',x,y-h,x+b*.054,y-h*.83,x+b*.17,y-h*.83);po('#ff5a66',x-b*.17,y-h*.83,x+b*.054,y-h*.83,x+b*.065,y-h*.79,x-b*.21,y-h*.79)};
   pyr(X-W*.36,boden,W*.3+40*s,boden*.36,1);pyr(X+W*.39,boden,W*.36+40*s,boden*.44,0);
   c.fillStyle=lin(0,boden*.9,0,boden*1.1,'#ffd08a','#c8783a');c.beginPath();c.moveTo(0,boden);for(let i=0;i<=20;i++)c.lineTo(W*i/20,boden*.985-sin(i*.7)*7*s-sin(i*.31+1)*9*s);c.lineTo(W,H);c.lineTo(0,H);c.fill();
   for(const [x,h] of [[.16,64],[.21,44],[.86,56],[.8,40]]){const px=W*x,py=boden*.99;ln('#4a2414',4*s,px,py,px+4*s,py-h*s);for(let i=0;i<7;i++){const q=-2.9+i*.45;pa(`M${px+4*s},${py-h*s} Q${px+cos(q)*18*s},${py-h*s+sin(q)*22*s} ${px+cos(q)*30*s},${py-h*s+sin(q)*12*s+8*s}`,null,i%2?'#2a7a4a':'#1a5a3a',4.500*s)}}
  }else{const y=boden*.46;c.save();c.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const q=i*TAU/18;c.beginPath();c.moveTo(X,y);c.lineTo(X+cos(q-.07)*H,y+sin(q-.07)*H);c.lineTo(X+cos(q+.07)*H,y+sin(q+.07)*H);c.fillStyle=rad(X,y,H*.8,i%2?'#ffd24a30':'#ff5ad020','#0000');c.fill()}c.restore();
   // Schatzkammer
   for(let i=0;i<120;i++){const x=hash(i+3)*W,h=(abs(x-X)/(W/2))**2*boden*.2+6;el(x,boden-hash(i+8)*h,7*s,4*s,i%7?i%2?'#ffd24a':'#e89a1a':'#3ae0c0',INK,1.200)}}
  // Mauer hinter dem Pult
  c.fillStyle=lin(0,boden,0,H,frei?'#4a2a6a':'#c8863e',frei?'#160a26':'#3a1c10');c.fillRect(0,boden,W,H-boden);const bh=26*s;for(let y=boden,r=0;y<H;y+=bh,r++){ln('#00000038',1.500,0,y,W,y);for(let x=(r%2)*bh;x<W;x+=bh*2.1)ln('#00000030',1.500,x,y,x,y+bh)}
  // Säulen links und rechts
  for(const d of [-1,1]){const b=max(17,min(W*.075,60)),x=d<0?0:W-b,g=frei?['#2a1a5a','#7a5ac8','#1a0f3a']:['#8a4a1e','#ffd08a','#6a3414'];rr(x,0,b,H,0,lin(x,0,x+b,0,...g));ln(INK,2.500,d<0?b:x,0,d<0?b:x,H);const z=min(b*.8,30);for(let y=H*.09,i=0;y<H;y+=z*2.1,i++){c.globalAlpha=.62;at(x+b/2,y,z/100,()=>[()=>blatt('#5a2a10','#3a1808'),()=>at(0,24,1,()=>latte(0)),()=>{el(0,0,30,17,null,'#4a2010',7);el(0,0,9,9,'#4a2010');ln('#4a2010',7,-30,0,-44,14)},()=>{ln('#4a2010',8,-40,-8,40,-8);for(const x of [-24,24])el(x,8,9,9,'#4a2010')},()=>{el(0,-18,14,18,null,'#4a2010',7);ln('#4a2010',8,0,0,0,40);ln('#4a2010',8,-22,8,22,8)}][i%5]());c.globalAlpha=1}
   for(const y of [0,H*.055]){rr(x-4,y,b+8,H*.02+5,3,GOLD(x,y,x+b,y+20),INK,2)}}
}
// Goldener Rahmen mit geflügeltem Becher
function rahmen(F,K,frei){const {x,y,b,h}=F,r=K*.17,R=K*.3;
  rr(x-r-5,y-R-5,b+2*r+10,h+R+r+10,K*.17,'#00000066');rr(x-r,y-R,b+2*r,h+R+r,K*.14,frei?lin(x,y-R,x+b,y+h,'#ffe0ff','#c86aff',[.5,'#6a2ac8'],[.62,'#f0a8ff'],'#4a0a8a'):GOLD(x,y-R,x+b,y+h+r),INK,K*.05);
  rr(x-r*.62,y-R*.68,b+r*1.240,h+R*.68+r*.62,K*.09,null,'#fff8d8',K*.018);rr(x-r*.3,y-r*.3,b+r*.6,h+r*.6,K*.06,INK);
  for(let i=0;i<=8;i++){const X=x+b*i/8;if(i===4)continue;for(const Y of [y-R*.5,y+h+r*.62]){el(X,Y,K*.042,K*.042,INK);el(X,Y,K*.03,K*.03,['#ff3a5a','#3ae0c0','#3a8aff'][i%3])}}
  at(x+b/2,y-R*.32,K*.0098,()=>{at(-12,-2,1,()=>federn(-1,62));at(12,-2,1,()=>federn(1,62));at(0,22,1,()=>latte())})
}
const walzenGrund=(b,h,frei)=>{c.fillStyle=frei?lin(0,0,0,h,'#1a0838','#5a1a8a',[.5,'#7a2ab0'],'#1a0838'):lin(0,0,0,h,'#0c1030','#24306a',[.5,'#33428a'],'#0c1030');c.fillRect(0,0,b,h);c.fillStyle=lin(0,0,b,0,'#00000070','#0000',[.5,'#ffffff14'],[.8,'#0000'],'#00000070');c.fillRect(0,0,b,h)};
// Aufgeschlagenes Buch, u: Blatt in Bewegung von 0 bis 1
function buchOffen(links,rechts,u=0){glow(0,-10,150,'#ffcf5a',.6);
  pa('M-98,-52 Q-50,-68 0,-50 Q50,-68 98,-52 L98,62 Q50,46 0,64 Q-50,46 -98,62Z','#7a0a1a',INK,5);pa('M-98,-52 Q-50,-68 0,-50 Q50,-68 98,-52 L98,62 Q50,46 0,64 Q-50,46 -98,62Z',null,'#ffd24a',1.500);
  for(let i=3;i>=0;i--)for(const d of [-1,1])pa(`M0,${-52+i} Q${d*46},${-70+i*2} ${d*(90+i)},${-55+i*2} L${d*(90+i)},${50+i*2} Q${d*46},${36+i*2} 0,${54+i}Z`,i?'#d8b878':lin(0,0,d*90,0,'#c89a5a','#fff0c8',[.35,'#fff6da'],'#f0d8a0'),INK,i?1.200:2);
  const seite=(d,f)=>{c.save();c.transform(1,d*-.06,0,1,d*46,-6);f();c.restore()};
  seite(-1,()=>links?.());seite(1,()=>rechts?.());
  if(u>0&&u<1){const q=cos(u*Math.PI),k=sin(u*Math.PI);pa(`M0,-52 Q${q*50},${-70-k*22} ${q*90},${-55-k*26} L${q*90},${50-k*20} Q${q*50},${36-k*10} 0,54Z`,lin(0,0,q*90||1,0,'#b88a4a','#fff6da'),INK,2)}
  ln('#a8743a',2,0,-51,0,55)}
