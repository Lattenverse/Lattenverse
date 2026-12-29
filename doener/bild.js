// Taube Döner: alles Gezeichnete
const TAU=Math.PI*2,INK='#1a0d14',{sin,cos,min,max,abs}=Math,mix=(a,b,u)=>a+(b-a)*u,clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const FONT='"Dela Gothic One",Impact,sans-serif',UI='system-ui,-apple-system,"Segoe UI",sans-serif';
let c=null,t=0;
const at=(x,y,s,fn)=>{c.save();c.translate(x,y);if(s!==1)c.scale(s,s);fn();c.restore()};
const pa=(d,f,s,w)=>{const p=typeof d==='string'?new Path2D(d):d;if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w||1;c.lineJoin=c.lineCap='round';c.stroke(p)}return p};
const el=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,max(0,a),max(0,b),0,0,TAU);c.fillStyle=f;c.fill()};
const rr=(x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()};
const ln=(k,w,...a)=>{c.beginPath();for(let i=0;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.strokeStyle=k;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()};
const stops=(g,s)=>{s.forEach((k,i)=>g.addColorStop(Array.isArray(k)?k[0]:i/(s.length-1),Array.isArray(k)?k[1]:k));return g};
const lin=(x0,y0,x1,y1,...s)=>stops(c.createLinearGradient(x0,y0,x1,y1),s),rad=(x,y,r,...s)=>stops(c.createRadialGradient(x,y,0,x,y,r),s);
const glow=(x,y,r,k,a=1)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=rad(x,y,r,k,k.slice(0,7)+'00');c.fillRect(x-r,y-r,r*2,r*2);c.restore()};
const txt=(s,x,y,z,k,o=0,al='center')=>{c.font=z+'px '+FONT;c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(o){c.strokeStyle=INK;c.lineWidth=o*2;c.strokeText(s,x,y)}c.fillStyle=k;c.fillText(s,x,y)};
const passt=(s,b,z)=>{c.font=z+'px '+FONT;const w=c.measureText(s).width;return w>b?z*b/w:z};
const CACHE={};let QK=2;const pic=(k,w,h,fn,q=QK)=>CACHE[k]??=(()=>{const b=document.createElement('canvas');b.width=Math.ceil(w*q);b.height=Math.ceil(h*q);b.w=w;b.h=h;const o=c;c=b.getContext('2d');c.scale(q,q);fn();c=o;return b})(),leereCache=()=>{for(const k in CACHE){CACHE[k].width=0;delete CACHE[k]}};
const stamp=(b,x,y,s=1)=>c.drawImage(b,x-b.w*s/2,y-b.h*s/2,b.w*s,b.h*s);
// ===== Gäste: Bilderbogen mit drei Launen =====
const BOGEN=new Image;BOGEN.src='gaeste.webp';const REIHE=['npc0','npc1','npc2','npc3','npc4','npc5','latte','pilot','gaggi','sevderus','jade','michelle','sozi','anwalt','samshel','benno','becher','hai'],SPIELER={};
function gastBild(k,laune,x,y,h){const b=h*.8;if(SPIELER[k]){const i=SPIELER[k].bild;if(i.complete&&i.naturalWidth)c.drawImage(i,0,0,300,300,x-h*.56,y-h*1.060,h*1.120,h*1.120);return}const r=REIHE.indexOf(k);if(BOGEN.complete&&BOGEN.naturalWidth)c.drawImage(BOGEN,{da:0,froh:1,wut:2}[laune]*200,r*250,200,250,x-b/2,y-h,b,h)}
// ===== Zutaten: kleine Zeichen, je etwa 24 breit =====
const FL=['#e89a8a','#b0682e','#8a4620','#3a1a0c'],flFarbe=q=>q===0?FL[0]:q<.5?FL[3]:q<.75?(q>.65?'#5a2c12':'#c08048'):FL[2];
const blattS=(x,y,s,k)=>pa(`M${x-6*s},${y+2*s} C${x-7*s},${y-5*s} ${x-1*s},${y-7*s} ${x+1*s},${y-4*s} C${x+5*s},${y-7*s} ${x+8*s},${y-1*s} ${x+5*s},${y+3*s} C${x+2*s},${y+6*s} ${x-4*s},${y+6*s} ${x-6*s},${y+2*s}Z`,k,INK,1.200*s);
const ZEI={
 brot(){pa('M-12,1 A12,10 0 0 1 12,1 L12,3 Q0,8 -12,3Z',lin(0,-9,0,6,'#ffe3ac','#d89a4a'),INK,1.800);for(const [x,y] of [[-6,-2],[0,-5],[5,-1],[-1,0]])el(x,y,1.300,.9,'#b9702a')},
 duerum(){c.save();c.rotate(.5);rr(-6,-12,12,24,5.500,INK);rr(-4.500,-10.500,9,21,4.500,lin(-5,0,5,0,'#fff0cc','#e0b070'));for(const [x,y] of [[-1,-5],[2,-1]])el(x,y,1.100,1.400,'#b9803a');rr(-4.500,2,9,8.500,2,'#fff');rr(-4.500,4.500,9,2.500,0,'#e0143c');c.restore()},
 box(){pa('M-9,-4 L9,-4 L6.500,11 L-6.500,11Z','#fff',INK,1.800);for(let i=0;i<3;i++)pa(`M${-6.500+i*5},-3 L${-4+i*5},-3 L${-3.300+i*3.700},10 L${-5.500+i*3.900},10Z`,'#e0143c');for(const [x,y,k] of [[-5,-6,'#8a4620'],[0,-8,'#6acb4a'],[5,-6,'#a85a28']])el(x,y,4,3,INK),el(x,y,3,2.100,k)},
 fleisch(){for(const [x,y,q] of [[-4,3,-.4],[4,1,.3],[-1,-4,.1]]){c.save();c.translate(x,y);c.rotate(q);pa('M-8,-2 Q-3,-5 2,-2 T8,-2 L8,2 Q3,5 -2,2 T-8,2Z',lin(0,-4,0,4,'#c27a3e','#8a4620'),INK,1.500);c.restore()}},
 falafel(){for(const [x,y] of [[-5,3],[5,3],[0,-4]]){el(x,y,6,5.500,INK);el(x,y,4.800,4.300,'#a8762e');el(x-1.500,y-1.500,1.300,1,'#d8a85a');el(x+2,y+1,1,.8,'#6a4414')}},
 salat(){blattS(-4,1,1.100,'#5fc04a');blattS(4,0,1.100,'#7ad85a');ln('#3a9a2a',1,-8,2,-1,0)},
 tomate(){el(0,0,10,9.500,INK);el(0,0,8.500,8,'#f0442e');el(0,0,6.500,6,'#ff7a5a');for(let i=0;i<5;i++){const q=i*TAU/5;el(cos(q)*3.600,sin(q)*3.400,1.500,1.200,'#ffe0a0')}},
 zwiebel(){for(const [r,k] of [[9,'#a85ab8'],[6,'#c88ad8'],[3,'#e0b0ea']]){c.beginPath();c.ellipse(0,0,r,r*.86,0,0,TAU);c.strokeStyle=INK;c.lineWidth=3.800;c.stroke();c.strokeStyle=k;c.lineWidth=2;c.stroke()}},
 kraut(){for(let i=0;i<7;i++)pa(`M${-9+i*2.800},6 Q${-11+i*3},-2 ${-6+i*2.400},-7`,null,INK,3.600);for(let i=0;i<7;i++)pa(`M${-9+i*2.800},6 Q${-11+i*3},-2 ${-6+i*2.400},-7`,null,i%2?'#a04ac0':'#7a2a9a',2)},
 feta(){for(const [x,y] of [[-5,2],[4,3],[0,-5]]){rr(x-5,y-4,10,8.500,1.500,INK);rr(x-3.700,y-2.700,7.400,6,1,'#fffdf2');rr(x-3.700,y+1.500,7.400,1.800,.6,'#dfe0d0')}},
 joghurt(){pa('M-5,-9 L5,-9 L7,11 L-7,11Z','#fff',INK,1.800);pa('M-2,-13 L2,-13 L3.500,-9 L-3.500,-9Z','#dfe6f4',INK,1.500);rr(-5,-2,10,8,1,'#8ad84a')},
 cocktail(){pa('M-5,-9 L5,-9 L7,11 L-7,11Z','#ff9a6a',INK,1.800);pa('M-2,-13 L2,-13 L3.500,-9 L-3.500,-9Z','#ffd0b0',INK,1.500);rr(-5,-2,10,8,1,'#fff')},
 scharf(){pa('M-7,-7 C-2,-9 5,-5 7,4 C8,8 9,10 11,11 C3,13 -4,8 -7,0 C-8,-3 -8,-5 -7,-7Z','#f0202e',INK,1.900);pa('M-7,-7 C-9,-10 -7,-12 -4,-12',null,'#3a9a2a',2.600);pa('M-4,-4 C0,-3 3,1 4,5',null,'#ff8a8a',1.600)},
 latte(){pa('M-7,-9 L7,-9 L5,11 L-5,11Z','#e0143c',INK,1.800);rr(-8,-12,16,4.500,1.500,INK);rr(-6.800,-11,13.600,2.600,1,'#ff5a6a');pa('M-6,3 L6,3 L5,10 L-5,10Z','#fff')},
 pommes(){for(let i=0;i<5;i++){rr(-8+i*3.400,-12+(i%2)*3,3.600,15,1,INK);rr(-7.300+i*3.400,-11.300+(i%2)*3,2.200,14,.6,'#ffd24a')}pa('M-9,-1 L9,-1 L7,11 L-7,11Z','#e0143c',INK,1.800);rr(-3,2,6,6,1,'#fff')}
};
const ikon=(k,x,y,g=24)=>stamp(pic('i_'+k,30,30,()=>{c.translate(15,15);ZEI[k]()},3),x,y,g/24);
// ===== Der Döner auf dem Brett =====
function werk(d,o={}){const B=46,n=d.fl.length+(d.fa?1:0)+d.drin.length;
 if(d.brot==='brot')pa(`M${-B-3},-2 C${-B-4},-34 ${B+4},-34 ${B+3},-2 L${B-12},26 L${-B+12},26Z`,'#c98a3e',INK,2.800);
 else if(d.brot==='duerum')pa(`M${-B},4 C${-B},-22 ${B},-22 ${B},4 L${B-10},22 L${-B+10},22Z`,'#e6c48a',INK,2.800);
 else pa(`M${-B-6},-6 L${-B+6},-18 L${B-6},-18 L${B+6},-6Z`,'#d8c8a8',INK,2.600);
 let y=-3;const reihe=(st,fn,a,dy=3.600)=>{for(let i=0;i<st;i++){const u=(i+.5)/st*2-1;fn(u*(B-10)+(hash(i+a)-.5)*5,y-7-(1-u*u)*9+(hash(i*3+a)-.5)*4,i)}y-=dy};
 const L=[...d.reihe||[]];for(const [j,k] of L.entries()){
  if(k.startsWith('fl')){const f=flFarbe(+k.slice(2));reihe(9,(x,Y,i)=>{c.save();c.translate(x,Y);c.rotate((hash(i+j)-.5)*1.200);pa('M-10,-2 Q-4,-5.500 2,-2.500 T10,-3 L9,2.500 Q3,5 -3,2 T-10,2Z',HELLER(f,(i%3-1)*.14),INK,1.300);c.restore()},j*7,5)}
  else if(k==='falafel')reihe(4,(x,Y)=>{el(x,Y,9,8,INK);el(x,Y,7.600,6.600,'#a8762e');el(x-2.500,Y-2,2,1.300,'#d8a85a')},j*7,5);
  else if(k==='salat')reihe(7,(x,Y,i)=>blattS(x,Y,1.550,i%2?'#5fc04a':'#7ad85a'),j*7);
  else if(k==='tomate')reihe(5,(x,Y)=>{el(x,Y,8.500,5.500,INK);el(x,Y,7.200,4.400,'#f0442e');el(x,Y-.5,5,2.800,'#ff7a5a')},j*7);
  else if(k==='zwiebel')reihe(6,(x,Y)=>{c.beginPath();c.ellipse(x,Y,6.500,4,.3,0,TAU);c.strokeStyle=INK;c.lineWidth=3.800;c.stroke();c.strokeStyle='#c88ad8';c.lineWidth=2.200;c.stroke()},j*7);
  else if(k==='kraut')reihe(12,(x,Y,i)=>{pa(`M${x-6},${Y+2} Q${x},${Y-6} ${x+6},${Y+1}`,null,INK,3.800);pa(`M${x-6},${Y+2} Q${x},${Y-6} ${x+6},${Y+1}`,null,i%2?'#a04ac0':'#7a2a9a',2.200)},j*7);
  else if(k==='feta')reihe(6,(x,Y,i)=>{rr(x-5,Y-4,10,8,1.500,INK);rr(x-3.800,Y-2.800,7.600,5.600,1,i%2?'#fff':'#f4f0dc')},j*7);
 }
 const so=(f,q)=>{let s=`M${-B+8},${y-4}`;for(let i=0;i<6;i++)s+=` Q${-B+14+i*14},${y-4+(i%2?10:-9)+q} ${-B+21+i*14},${y-4+q}`;pa(s,null,INK,6);pa(s,null,f,3.600)};
 if(d.drin.includes('joghurt'))so('#fffef6',0);if(d.drin.includes('cocktail'))so('#ff9a6a',5);
 for(let i=0;i<d.sch*7;i++){const x=(hash(i*5+1)-.5)*72,Y=y-4+(hash(i*9+2)-.5)*16;rr(x-2.400,Y-1.600,4.800,3.200,1,INK);rr(x-1.600,Y-.900,3.200,1.800,.6,'#ff2a1a')}
 if(d.brot==='brot'){pa(`M${-B-3},-2 C${-B+14},9 -16,1 6,5 C24,8 ${B-14},4 ${B+3},-3 L${B-14},38 Q0,45 ${-B+14},38Z`,lin(-B,-4,B,38,'#ffe3ac','#e9b468',[.6,'#dca254'],'#b97a34'),INK,2.800);for(let i=0;i<16;i++)el(-32+(i*11%66),12+(i*7%22),2.200,1.600,'#b9702a');pa(`M${-B+22},21 L${B-20},21 L${B-16},38 Q0,45 ${-B+16},38Z`,'#fff',INK,2.300);rr(-B+24,26,B*2-46,6,0,'#e0143c')}
 else if(d.brot==='duerum'){pa(`M${-B},3 C${-B+16},12 -10,6 8,9 C26,12 ${B-10},8 ${B},2 L${B-8},34 Q0,42 ${-B+8},34Z`,lin(-B,0,B,30,'#fff2d4','#eacb96','#c89a5a'),INK,2.800);for(let i=0;i<9;i++)el(-30+i*7.500,15+(i*5%13),3,1.800,'#d8a860');pa(`M${-B+4},22 L${B-4},22 L${B-8},34 Q0,42 ${-B+8},34Z`,'#dfe6f4',INK,2.200);for(let i=0;i<6;i++)ln('#a8b4c8',1.300,-30+i*12,25,-34+i*12,36)}
 else{pa(`M${-B-6},-6 L${B+6},-6 L${B-6},38 L${-B+6},38Z`,'#fff',INK,2.800);for(let i=0;i<4;i++)pa(`M${-B+4+i*24},-4.600 L${-B+15+i*24},-4.600 L${-B+20+i*20},36.500 L${-B+11+i*20},36.500Z`,'#e0143c');el(0,16,15,14,INK);el(0,16,13,12,'#fff6da');at(1,27,.26,()=>TB.taube())}
}
const HELLER=(k,u)=>{const p=[1,3,5].map(i=>parseInt(k.slice(i,i+2),16));return'#'+p.map(v=>Math.round(clamp(u>0?v+(255-v)*u:v*(1+u),0,255)).toString(16).padStart(2,'0')).join('')};
// ===== Chromstahlwannen =====
const HAUFEN={
 salat:()=>{for(let i=0;i<13;i++)blattS((i*.7549%1-.5)*46,(i*.5698%1-.45)*26,1.700,['#5fc04a','#7ad85a','#4aa83a'][i%3])},
 tomate:()=>{for(let i=0;i<9;i++)at((i*.7549%1-.5)*42,(i*.5698%1-.45)*24,.86,ZEI.tomate)},
 zwiebel:()=>{for(let i=0;i<9;i++)at((i*.7549%1-.5)*44,(i*.5698%1-.45)*24,.8,ZEI.zwiebel)},
 kraut:()=>{for(let i=0;i<8;i++)at((i*.7549%1-.5)*42,(i*.5698%1-.45)*24,1.100,()=>{c.rotate(i);ZEI.kraut()})},
 feta:()=>{for(let i=0;i<9;i++)at((i*.7549%1-.5)*44,(i*.5698%1-.45)*24,.9,ZEI.feta)},
 falafel:()=>{for(let i=0;i<7;i++)at((i*.7549%1-.5)*42,(i*.5698%1-.45)*22,1,ZEI.falafel)},
 pommes:()=>{for(let i=0;i<26;i++){c.save();c.translate((i*.7549%1-.5)*50,(i*.5698%1-.45)*28);c.rotate(hash(i+4)*3);rr(-10,-2.600,20,5.200,1.400,INK);rr(-9,-1.600,18,3.200,.9,i%3?'#ffd24a':'#f0b02a');c.restore()}}
};
const FLASCHE={joghurt:['#fffef6','#8ad84a'],cocktail:['#ff9a6a','#fff'],scharf:['#f0202e','#ffd24a']};
function wanne(k,b,h){const m=4;rr(m,m,b-m*2,h-m*2,9,INK);rr(m+2,m+2,b-m*2-4,h-m*2-4,7.500,lin(0,m,0,h,'#f4f8ff','#a8b4c8'));
 if(k==='brot'||k==='duerum'||k==='box'){rr(m+6,m+6,b-m*2-12,h-m*2-12,5,'#8a5a30');rr(m+7.500,m+7.500,b-m*2-15,h-m*2-15,4,lin(0,0,0,h,'#d8a060','#b87a3a'));for(let i=1;i<3;i++)ln('#8a5a3055',1.400,m+9,m+7+i*(h-22)/3,b-m-9,m+7+i*(h-22)/3);for(let i=0;i<3;i++)at(b/2+(i-1)*b*.17,h/2+(i%2?3:-2),min(b,h)*.021,ZEI[k]);return}
 if(FLASCHE[k]){const [f,e]=FLASCHE[k];rr(m+6,m+6,b-m*2-12,h-m*2-12,5,'#5a6478');at(b/2,h/2+2,min(b/80,h/70),()=>{pa('M-13,-16 L13,-16 L17,24 L-17,24Z',f,INK,2.600);pa('M-4,-30 L4,-30 L9,-16 L-9,-16Z',HELLER(f==='#fffef6'?'#dfe6f4':f,.35),INK,2.300);rr(-13,-6,26,20,4,INK);rr(-11.500,-4.500,23,17,3,e);if(k==='scharf')at(0,4,.8,ZEI.scharf);else if(k==='joghurt')blattS(0,4,1.200,'#fff');else at(0,4,.62,ZEI.tomate);pa('M-10,-12 L-7,-12 L-9,20 L-12,20Z','#ffffff66')});return}
 rr(m+6,m+6,b-m*2-12,h-m*2-12,5,INK);const g=pa(new Path2D(`M${m+8},${m+8} h${b-m*2-16} v${h-m*2-16} h${-(b-m*2-16)}Z`),'#4a5468');c.save();c.clip(g);
 if(k==='latte')for(let i=0;i<4;i++)at(b*(.2+i*.2),h/2+(i%2?4:-1),min(b,h)*.021,ZEI.latte);else if(HAUFEN[k])at(b/2,h/2+2,max(b/66,h/52),HAUFEN[k]);c.restore();ln('#ffffff55',2,m+9,m+9,b-m-9,m+9)}
function deckel(b,h){const m=4;rr(m,m,b-m*2,h-m*2,9,INK);rr(m+2,m+2,b-m*2-4,h-m*2-4,7.500,lin(0,0,b,h,'#c8d2e0','#8a95aa',[.5,'#dfe6f0'],'#7a859a'));rr(b/2-13,h/2-3,26,7,3.500,'#5a6478');rr(b/2-11.500,h/2-2,23,3.500,2,'#eef2f8')}
function muell(b,h){at(b/2,h/2+4,min(b/80,h/70),()=>{pa('M-19,-12 L19,-12 L14,26 L-14,26Z',lin(-19,0,19,0,'#6a7488','#3a4458'),INK,2.800);for(const x of [-8,0,8])ln(INK,2.400,x,-5,x*.8,19);rr(-23,-19,46,8,3,INK);rr(-21,-17.500,42,5,2,'#8a95aa');rr(-7,-24,14,6,2,INK);rr(-5,-22.500,10,4,1,'#8a95aa')})}
// ===== Hintergrund: Gasse in Luzern bei Nacht, von der Theke aus =====
function gasse(b,h,e){c.fillStyle=lin(0,0,0,h,'#10123a','#3a2a6a',[.7,'#8a4a7a'],'#e08a5a');c.fillRect(0,0,b,h);for(let i=0;i<40;i++)el(hash(i)*b,hash(i+50)*h*.45,.8+hash(i+9),.8+hash(i+9),'#ffffffcc');
 // Pilatus
 pa(`M0,${h*.62} L${b*.16},${h*.4} L${b*.27},${h*.47} L${b*.4},${h*.2} L${b*.5},${h*.36} L${b*.62},${h*.3} L${b*.8},${h*.5} L${b},${h*.42} L${b},${h} L0,${h}Z`,'#2a2458');pa(`M${b*.4},${h*.2} L${b*.35},${h*.29} L${b*.4},${h*.27} L${b*.43},${h*.31} L${b*.46},${h*.3}Z`,'#f4f0ffcc');
 // Häuserzeile
 const F=['#c8603a','#e0a84a','#7a9a6a','#b04a5a','#5a7aa8','#d8c090'];let x=-10,i=0;while(x<b){const w=54+hash(i+3)*30,H=h*(.36+hash(i+7)*.16),y=h-H,k=F[i%6];rr(x,y,w,H,0,INK);rr(x+1.500,y+1.500,w-3,H,0,lin(x,0,x+w,0,HELLER(k,-.25),HELLER(k,-.42)));pa(`M${x-4},${y+3} L${x+w/2},${y-w*.5} L${x+w+4},${y+3}Z`,'#5a2a2a',INK,2.200);for(let r=0;r<4;r++)for(let j=0;j<3;j++){const X=x+8+j*(w-22)/2,Y=y+12+r*26;rr(X-1.500,Y-1.500,11,15,1,INK);rr(X,Y,8,12,.5,hash(i*9+r*3+j)>.45?'#ffd98a':'#2a2a4a');rr(X-2,Y+13,12,2.500,0,'#3a7a3a')}x+=w;i++}
 c.fillStyle=lin(0,h*.6,0,h,'#1a103000','#1a1030aa');c.fillRect(0,h*.6,b,h*.4)}
const lichter=(b,y0,durch,aus)=>{for(let k=0;k<2;k++){let s='';const n=9;for(let i=0;i<=40;i++){const u=i/40;s+=(i?'L':'M')+u*b+','+(y0+k*13+sin(u*Math.PI*(k?2:3))*durch*(k?-1:1)+durch)}pa(s,null,INK,1.800);for(let i=0;i<n+k;i++){const u=(i+.5)/(n+k),x=u*b,y=y0+k*13+sin(u*Math.PI*(k?2:3))*durch*(k?-1:1)+durch+4,f=['#ffd24a','#ff6a5a','#7af08a','#7ac8ff'][(i+k)%4],an=!aus&&sin(t*2+i*1.700+k)>-.6;el(x,y,3.600,4.400,INK);el(x,y,2.600,3.400,an?f:'#4a4458');if(an)glow(x,y,13,f,.55)}}};
