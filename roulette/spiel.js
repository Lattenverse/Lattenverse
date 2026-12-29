// Roulette: Tisch mit allen Innen- und Aussenwetten, Kessel mit Kugel. Die Zahl steht fest, bevor die Kugel rollt.
const R=REGELN.ro,FACH=TAU/37,FARB=n=>n?R.ROT.has(n)?'#d8102c':'#1c1d2c':'#0f9a56';
let quer=false,TA={x:0,y:0,b:0,h:0},nx=0,ny=0,ZB=0,ZH=0,KL0={},KG={},FELD=[],wetten=[],ziel=null,laeuft=false,wert=0,nah=0,nahZ=0,rw=0,rv=.25,kugel=null,erg=null,treffer=null;
const nr=(a,l)=>l*3+a+1,bereich=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const P=(a,l)=>quer?[nx+l*ZB,ny+(3-a)*ZH]:[nx+a*ZB,ny+l*ZH];
function lage(){
  quer=W>HH*1.050;const h=UNTEN-OBEN;
  if(quer){const b=min(W*.62,1000);ZB=b/14;ZH=min(ZB*1.200,(h-26)/4.900);TA={b,h:ZH*4.800,x:W-b-max(16,W*.02)};TA.y=OBEN+(h-TA.h)/2;nx=TA.x+ZB;ny=TA.y;const r=min((TA.x-14)/2-8,h/2-4);KL0=KG={x:TA.x/2-3,y:OBEN+h/2,r}}
  else{const b=min(W-22,480);ZH=clamp((h-74)/14.300,19,40);TA={b,h:ZH*14,x:(W-b)/2,y:UNTEN-ZH*14-9};const A=b*.150,B=b*.120;ZB=(b-A-B)/3;nx=TA.x+A+B;ny=TA.y+ZH;const r=min(W*.480,230);KL0={x:W/2,y:TA.y-20-r,r};const R0=min(W*.470,h*.470);KG={x:W/2,y:OBEN+h*.480,r:R0}}
  const f=(id,z,r,s,k)=>({id,z,r,s,k}),L=[];
  const A=TA.b*.150,B=TA.b*.120;
  L.push(f('n0',[0],quer?[TA.x,ny,ZB,3*ZH]:[nx,TA.y,3*ZB,ZH],'0','#0f9a56'));
  for(let l=0;l<12;l++)for(let a=0;a<3;a++){const n=nr(a,l),[x,y]=quer?P(a+1,l):P(a,l);L.push(f('n'+n,[n],[x,y,ZB,ZH],String(n),FARB(n)))}
  for(let a=0;a<3;a++){const [x,y]=quer?P(a+1,12):P(a,12);L.push(f('k'+a,bereich(0,11).map(l=>nr(a,l)),[x,y,ZB,ZH],'2:1'))}
  for(let d=0;d<3;d++)L.push(f('d'+d,bereich(d*12+1,d*12+12),quer?[nx+d*4*ZB,ny+3*ZH,4*ZB,ZH*.9]:[nx-B,ny+d*4*ZH,B,4*ZH],['1–12','13–24','25–36'][d]));
  [['1–18',bereich(1,18)],['GERADE',bereich(1,36).filter(n=>n%2===0)],['ROT',[...R.ROT],'#d8102c'],['SCHWARZ',bereich(1,36).filter(n=>!R.ROT.has(n)),'#1c1d2c'],['UNGERADE',bereich(1,36).filter(n=>n%2)],['19–36',bereich(19,36)]].forEach(([s,z,k],i)=>L.push(f('c'+i,z,quer?[nx+i*2*ZB,ny+3.900*ZH,2*ZB,ZH*.9]:[nx-B-A,ny+i*2*ZH,A,2*ZH],s,k)));
  FELD=L;if(!laeuft)nah=nahZ=0
}
// Wo landet ein Jeton? Mitte = Zahl, Kante = zwei Zahlen, Ecke = vier, Rand = Dreier- und Sechserreihe
function treff(px,py){
  const l=quer?(px-nx)/ZB:(py-ny)/ZH,a=quer?3-(py-ny)/ZH:(px-nx)/ZB,ta=min(.22,10/(quer?ZH:ZB)),tl=min(.24,(quer?10:7)/(quer?ZB:ZH));
  if(l>-tl&&l<12&&a>-ta*.7&&a<3){const ia=clamp(Math.floor(a),0,2),il=clamp(Math.floor(l),0,11);let A=abs(a-Math.round(a))<ta?Math.round(a):null,Q=abs(l-Math.round(l))<tl?Math.round(l):null;if(A===3)A=null;if(Q===12)Q=null;
    let z;if(Q===0)z=A===null?[0,nr(ia,0)]:A===0?[0,1,2,3]:[0,nr(A-1,0),nr(A,0)];else{const as=A===null?[ia]:A===0?[0,1,2]:[A-1,A],ls=Q===null?[il]:[Q-1,Q];z=ls.flatMap(l=>as.map(a=>nr(a,l)))}
    return{id:'z'+z.join('-'),z,p:[A??ia+.5,Q??il+.5]}}
  const f=FELD.find(({r:[x,y,b,h]})=>px>=x&&px<x+b&&py>=y&&py<y+h);return f?{id:f.id,z:f.z}:null}
const platz=w=>{if(w.p)return P(...w.p);const [x,y,b,h]=FELD.find(f=>f.id===w.id).r;return[x+b/2,y+h/2+(quer||h<ZH*1.500?0:h*.2)]};
const summe=()=>wetten.reduce((a,w)=>a+w.b,0),jetons=()=>{const l=WAHL(),n=l.length;return n<=5?l:[...new Set([0,.3,.55,.8,1].map(u=>l[Math.round(u*(n-1))]))]};
let folge=[];
function setze(q,b){if(!b||laeuft)return false;let w=wetten.find(x=>x.id===q.id);const frei=min(b,HOCH()-(w?.b||0));if(frei<=0){SND.leer();return false}if(zeigK()<frei){if(!wetten.length)leer();else SND.leer();return false}if(!w)wetten.push(w={...q,b:0});w.b+=frei;w.t=t;folge.push([w.id,frei]);gesetzt=summe();treffer=null;return true}
function knoepfe(){const l=jetons();if(!l.includes(wert))wert=l[min(l.length-1,1)];if($('jetons').dataset.l!==l.join()){$('jetons').dataset.l=l.join();$('jetons').innerHTML=l.map(v=>{const p=pic('je'+v,50,50,()=>chip(25,24.500,22.500,v),2);return'<button data-v="'+v+'" aria-label="Jeton '+fmt(v)+'"><img alt="" src="'+p.toDataURL()+'"></button>'}).join('');for(const b of $('jetons').children)b.onclick=()=>{audio();wert=+b.dataset.v;SND.jeton();knoepfe()}}
  for(const b of $('jetons').children)b.classList.toggle('an',+b.dataset.v===wert);$('zurueck').disabled=$('weg').disabled=laeuft||!wetten.length;$('los').disabled=laeuft||!wetten.length;$('nochmal').disabled=laeuft||!wetten.length&&!M.w?.length;$('nochmal').innerHTML=wetten.length?'× 2':'Nochmal'}
async function drehen(){
  if(laeuft||!wetten.length)return;const E=summe();laeuft=true;ziel=null;treffer=null;zielG=anzG=0;const n=BUCH.zufall(37),g=R.zahlt(wetten,n);
  M.w=wetten.map(({id,z,p,b})=>({id,z,p,b}));M.v=[n,...(M.v||[])].slice(0,20);zeigV=1;gesetzt=0;zahle(E);gewinne(g);knoepfe();
  nahZ=1;note(hz(50),0,.5,.12);await warte(quer?200:520);
  // Die Kugel läuft gegen den Kessel und wird im Fach langsamer
  kugel={n,t:0,T:RM?2.600:5.600+Math.random()*.9,A:TAU*(3.600+Math.random()),k:0,hop:0};rv=1.150;await new Promise(r=>kugel.fertig=r);
  erg={n,t:0};zeigV=0;SND[g?'klein':'gleich']();funken(...kugelOrt(),14,'#fff');await warte(1050);nahZ=0;treffer={n,t:0};await warte(quer?200:620);erg=null;
  if(g){await enthuelle(g,E);if(g/E<10)melden('+ '+fmt(g),null,'#ffe27a',1.100);await warte(500)}else{SND.nein();await warte(500)}
  wetten=[];folge=[];await warte(300);kugel=null;laeuft=false;rv=.25;knoepfe()}
let zeigV=0;
// ===== Kessel =====
const rotor=r=>bildPic('rotor',r*1.420,r*1.420,()=>{c.translate(r*.71,r*.71);el(0,0,r*.705,r*.705,GOLD(-r*.7,-r*.7,r*.7,r*.7),INK,2);
  for(let i=0;i<37;i++){const n=R.RAD[i],q=i*FACH;for(const [r0,r1,h] of [[.690,.540,1],[.535,.415,0]]){c.beginPath();c.arc(0,0,r*r0,q-FACH/2,q+FACH/2);c.arc(0,0,r*r1,q+FACH/2,q-FACH/2,true);c.closePath();const k=FARB(n);c.fillStyle=h?k:lin(cos(q)*r*r1,sin(q)*r*r1,cos(q)*r*r0,sin(q)*r*r0,'#05050a',k);c.fill();c.strokeStyle='#ffd98a';c.lineWidth=max(.7,r*.006);c.stroke()}c.save();c.rotate(q);c.translate(r*.617,0);c.rotate(Math.PI/2);txt(String(n),0,0,r*.074,'#fff');c.restore()}
  el(0,0,r*.41,r*.41,rad(-r*.1,-r*.14,r*.5,'#c8803a','#7a3e18','#4a200c'),'#ffd24a',r*.014);for(let i=0;i<8;i++){const q=i*TAU/8;ln('#00000033',r*.006,cos(q)*r*.12,sin(q)*r*.12,cos(q)*r*.4,sin(q)*r*.4)}
  for(let i=0;i<4;i++){c.save();c.rotate(i*TAU/4);pa(`M${-r*.026},0 L${-r*.016},${-r*.25} L${r*.016},${-r*.25} L${r*.026},0Z`,GOLD(-r*.03,0,r*.03,0),INK,1.300);el(0,-r*.27,r*.036,r*.036,GOLD(-r*.03,-r*.3,r*.03,-r*.23),INK,1.300);c.restore()}el(0,0,r*.125,r*.125,GOLD(-r*.12,-r*.12,r*.12,r*.12),INK,2);el(0,0,r*.085,r*.085,'#7a0a1a','#ffd24a',1.500)});
const schuessel=r=>bildPic('schuessel',r*2.160,r*2.160,()=>{c.translate(r*1.080,r*1.080);el(0,r*.03,r*1.050,r*1.050,'#00000066');el(0,0,r,r,lin(-r,-r,r,r,'#d88a4a','#7a3a18',[.55,'#a85a28'],'#3a1808'),INK,3);el(0,0,r*.955,r*.955,null,'#ffd24a',r*.014);el(0,0,r*.925,r*.925,rad(0,0,r*.93,'#2a1206',[.74,'#3a1a0a'],[.8,'#8a4a22'],[.93,'#b86a34'],'#6a3214'),INK,1.500);el(0,0,r*.79,r*.79,null,'#ffd98a88',r*.006);
  for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8+.2);c.translate(r*.805,0);if(i%2)c.rotate(Math.PI/2);pa(`M${-r*.045},0 L0,${-r*.017} L${r*.045},0 L0,${r*.017}Z`,GOLD(-r*.04,-r*.02,r*.04,r*.02),INK,1.300);c.restore()}});
const kesselOrt=()=>({x:mix(KL0.x,KG.x,nah),y:mix(KL0.y,KG.y,nah),r:mix(KL0.r,KG.r,nah)});
function kugelLage(){const k=kugel,u=min(1,k.t/k.T),v=clamp((u-.58)/.42,0,1),i=R.RAD.indexOf(k.n);let q=k.A*(1-u)**2.150,r=.865;if(v>0){r=mix(.865,.475,min(1,v*1.750)**1.500)+abs(sin(v*Math.PI*4.500))*(1-v)**1.700*.105;q+=sin(v*26)*(1-v)**2*.13}return{w:rw+i*FACH+q,r}}
const kugelOrt=()=>{const o=kesselOrt(),k=kugelLage();return[o.x+cos(k.w)*k.r*o.r,o.y+sin(k.w)*k.r*o.r]};
function kessel(){const {x,y,r}=kesselOrt(),g=KG.r;c.drawImage(schuessel(g),x-r*1.080,y-r*1.080,r*2.160,r*2.160);c.save();c.translate(x,y);c.rotate(rw);const z=r*1.420;c.drawImage(rotor(g),-z/2,-z/2,z,z);c.restore();at(x,y+r*.045,r/330,()=>latte());
  c.save();c.globalCompositeOperation='lighter';c.beginPath();c.arc(x,y,r*.9,-2.500,-1.400);c.strokeStyle='#ffffff16';c.lineWidth=r*.12;c.stroke();c.restore();
  if(kugel){const [X,Y]=kugelOrt(),b=r*.034;el(X+b*.5,Y+b*.7,b,b,'#00000077');el(X,Y,b+1.200,b+1.200,INK);el(X,Y,b,b,rad(X-b*.3,Y-b*.4,b*1.500,'#fff','#e8ecf4','#8a94a8'))}
  if(erg){erg.t+=1/60;const u=auf(min(1,erg.t/.35)),q=r*.3;at(x,y,u,()=>{el(0,0,q+7,q+7,INK);el(0,0,q+4,q+4,GOLD(-q,-q,q,q));el(0,0,q,q,FARB(erg.n));txt(String(erg.n),0,0,q*1.150,'#fff',q*.13)})}}
// ===== Tisch =====
function tisch(){
  const an=new Set(ziel?ziel.z:[]),puls=.5+.5*sin(t*7);
  c.drawImage(bildPic('tisch',TA.b+40,TA.h+40,()=>{c.translate(20-TA.x,20-TA.y);filz(TA.x-5,TA.y-5,TA.b+10,TA.h+10,8);
    for(const {r:[x,y,b,h],s,k,z} of FELD){rr(x+.8,y+.8,b-1.600,h-1.600,4,k||'#0c5a3c','#ffe9b8',1.300);if(k)rr(x+3,y+2.500,b-6,h*.36,3,'#ffffff1c');const senk=!quer&&h>ZH*1.500;c.save();c.translate(x+b/2,y+h/2);if(senk&&h>b)c.rotate(-Math.PI/2);const B=(senk&&h>b?h:b)-8;if(s==='ROT'||s==='SCHWARZ'){const g=min(B*.3,(senk?b:h)*.3);po(k==='#d8102c'?'#ff5a6a':'#4a4c66',0,-g,g*1.700,0,0,g,-g*1.700,0);txt(s,0,0,passt(s,B*.9,15),'#fff',3)}else txt(s,0,0,passt(s,B,z.length===1?min(ZH*.62,22):15),'#fff');c.restore()}}),TA.x-20,TA.y-20,TA.b+40,TA.h+40);
  if(an.size)for(const f of FELD)if(f.z.length===1&&an.has(f.z[0])||ziel&&f.id===ziel.id){const [x,y,b,h]=f.r;rr(x+1,y+1,b-2,h-2,4,'rgba(255,255,255,'+(.24+.12*puls)+')')}
  if(treffer){treffer.t+=1/60;for(const f of FELD)if(f.z.includes(treffer.n)){const [x,y,b,h]=f.r;rr(x+1.500,y+1.500,b-3,h-3,4,f.z.length===1?'rgba(255,226,122,'+(.3+.2*puls)+')':null,'rgba(255,226,122,'+(.55+.45*puls)+')',f.z.length===1?4:2.500)}}
  const r=clamp(ZH*.43,9,19);for(const w of wetten){const [x,y]=platz(w),gut=!treffer||w.z.includes(treffer.n),u=min(1,(t-(w.t||0))/.18),a=gut?1:max(0,1-treffer.t*2.200);if(a<=0)continue;c.globalAlpha=a;const hub=(1-sanft(u))*18,n=min(4,1+Math.floor(Math.log2(max(1,w.b/10))/2.600));for(let i=0;i<n;i++)chip(x,y-hub-i*3,r,w.b);c.globalAlpha=1;if(treffer&&gut)glow(x,y-4,r*2.200,'#ffe27a',.35+.3*puls)}
  if(treffer){const f=FELD.find(f=>f.id==='n'+treffer.n).r;at(f[0]+f[2]*(quer?.5:.82),f[1]+f[3]*.82-(1-sanft(min(1,treffer.t*3)))*40,min(ZH,ZB)*.0165,()=>latte(0))}}
function verlauf(){const l=(M.v||[]).slice(zeigV),y=(OBEN-8)-21,n=min(l.length,Math.floor((W-232)/26));for(let i=0;i<n;i++){const x=W/2+(i-(n-1)/2)*26;c.globalAlpha=1-i*.09;el(x,y,12.500,12.500,INK);el(x,y,11,11,FARB(l[i]),i?null:'#ffe27a',2);txt(String(l[i]),x,y,12,'#fff');c.globalAlpha=1}}
function zeichne(){c.drawImage(bildPic('saal',W,HH,()=>saal(W,HH,{farbe:['#4a1030','#1c0414'],leuchter:quer&&HH>600})),0,0,W,HH);
  if(quer){tisch();kessel()}else{if(nah<.02){kessel();tisch()}else{c.globalAlpha=1;tisch();c.fillStyle='rgba(16,4,12,'+.8*nah+')';c.fillRect(0,0,W,HH);kessel()}}verlauf()}
function lauf(dt){nah=abs(nahZ-nah)<.004?nahZ:mix(nah,nahZ,min(1,dt*7));rw=(rw+rv*dt)%TAU;if(kugel&&kugel.t<kugel.T){const vor=kugelLage();kugel.t+=dt;const u=kugel.t/kugel.T;rv=mix(1.150,.55,min(1,u));kugel.k+=dt*(1-u);if(kugel.k>.055){kugel.k=0;if(u<.6)rausch(0,.07,.05+.05*(1-u),900+1500*(1-u),3,700+1300*(1-u))}const v=clamp((u-.58)/.42,0,1),h=Math.floor(v*4.500);if(h>kugel.hop){kugel.hop=h;note(1500-h*120,0,.05,.16*(1-v)+.03,'square',900);rausch(0,.04,.2*(1-v)+.03,3800,1.400,2200)}void vor;if(kugel.t>=kugel.T){kugel.t=kugel.T;note(700,0,.06,.1,'square',420);kugel.fertig()}}}
$('tasten').innerHTML='<div id="jetons"></div><div class="dreh"><button class="taste blau" id="zurueck" aria-label="Letzten Jeton zurück"><svg viewBox="0 0 24 24"><path d="M9 7H15a5 5 0 0 1 0 10H8M9 7l4-4M9 7l4 4"/></svg></button><button class="taste blau" id="weg" aria-label="Tisch leeren"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button><button class="taste" id="nochmal">Nochmal</button><button class="taste gold" id="los">Drehen</button></div>';
druck('zurueck',()=>{const f=folge.pop();if(!f)return;const w=wetten.find(x=>x.id===f[0]);w.b-=f[1];if(w.b<=0)wetten=wetten.filter(x=>x!==w);gesetzt=summe();SND.jeton();knoepfe()});
druck('weg',()=>{wetten=[];folge=[];gesetzt=0;SND.jeton();knoepfe()});druck('los',drehen);
druck('nochmal',()=>{const l=wetten.length?wetten.map(w=>({...w})):M.w||[];let n=0;for(const {id,z,p,b} of l)if(setze({id,z,...(p?{p}:{})},b))n++;else break;if(n)SND.jeton(1);knoepfe()});
const ort=e=>[e.clientX,e.clientY];
cv.addEventListener('pointerdown',e=>{audio();if(laeuft){if(feier)hopp=true;return}ziel=treff(...ort(e));if(ziel)cv.setPointerCapture?.(e.pointerId)});cv.addEventListener('pointermove',e=>{if(laeuft)return;if(ziel||e.pointerType==='mouse')ziel=treff(...ort(e))});
cv.addEventListener('pointerup',e=>{if(laeuft)return;const q=treff(...ort(e));ziel=null;if(q&&setze(q,wert)){SND.jeton();knoepfe()}});cv.addEventListener('pointercancel',()=>ziel=null);cv.addEventListener('pointerleave',()=>ziel=null);
start({lage,zeichne,schritt:lauf,knoepfe,taste:()=>druecken('los'),regeln:()=>regelHtml([['Eine Zahl','35 : 1'],['Zwei Zahlen, auf die Kante','17 : 1'],['Drei Zahlen, an den Rand','11 : 1'],['Vier Zahlen, auf die Ecke','8 : 1'],['Sechs Zahlen, Rand und Kante','5 : 1'],['Dutzend, Kolonne','2 : 1'],['Rot, Schwarz, Gerade, Ungerade, 1–18, 19–36','1 : 1'],['Höchsteinsatz je Feld',fmt(HOCH())],['Zurück kommen im Schnitt','97.3 %']])});
