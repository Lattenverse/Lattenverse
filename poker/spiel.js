// Poker am Automaten: fünf Karten, antippen zum Halten, einmal tauschen. Danach auf Wunsch verdoppeln.
const Q=REGELN.po;let laeuft=false,KB=70,O={},halt=[false,false,false,false,false],blattI=-1,fertig=0,rz=0;
// M.h: laufende Runde {deck, k, E}
function lage(){const h=UNTEN-OBEN,b=min(W-16,760);O.quer=W>HH*1.150&&h<420;O.b=O.quer?W-24:b;O.x=(W-O.b)/2;
  if(O.quer){O.pb=O.b*.33;KB=min((O.b*.64-30)/5.400,(h-46)/1.520);O.py=OBEN+4;O.ph=h-8;O.kx=O.x+O.pb+(O.b-O.pb)/2+6;O.ky=OBEN+h*.52}
  else{KB=min((O.b-26)/5.250,120,h*.3);O.pb=O.b;const kh=KB*1.420;O.ky=UNTEN-kh/2-34;O.py=OBEN+2;O.ph=min(O.ky-kh/2-30-O.py,O.b*1.160);O.kx=W/2}stell(1)}
const ort=i=>[O.kx+(i-2)*KB*1.060,O.ky];
function stell(sofort){KL.forEach(q=>{const [x,y]=ort(q.i);q.tx=x;q.ty=y-(halt[q.i]&&M.h?KB*.12:0);q.b=KB;if(sofort){q.x=q.tx;q.y=q.ty;q.b0=q.b;q.w=q.tw;q.u=q.auf}})}
const legen=(k,i)=>{const [x,y]=ort(i);KL=KL.filter(q=>q.i!==i);legKarte(k,x,y,KB,{i,vx:W+40,vy:O.ky-60})};
// Bester Gewinn einer Runde zählt für die Rangliste. Beim Verdoppeln erst, wenn genommen wurde.
let beute=0;const zaehle=()=>{if(beute&&!offen()){const n=beute;beute=0;rekord('hand',n)}};
function knoepfe(){zaehle();const m=M.h;einsatzZeig(laeuft||!!m,m?m.E:einsatz());$('los').disabled=laeuft;$('los').textContent=m?'Tauschen':'Geben';$('risiko').hidden=!rz||laeuft||!!m}
async function geben(){if(laeuft||M.h)return;if(!reicht())return;const E=einsatz(),d=REGELN.stapel();laeuft=true;rz=0;fertig=0;zielG=anzG=0;schildT=null;M.h={deck:d.slice(5,10),k:d.slice(0,5),E};merke(-E);halt=[false,false,false,false,false];blattI=-1;KL=KL.map(q=>({...q,tx:-80,auf:q.u,weg:1}));knoepfe();await warte(140);KL=[];
  for(let i=0;i<5;i++){legen(M.h.k[i],i);await warte(110)}await warte(330);blattI=Q.blatt(M.h.k);if(blattI>=0)SND.klein();halt=Q.halten(M.h.k);if(halt.some(x=>x))SND.jeton();stell();laeuft=false;knoepfe()}
async function tauschen(){const m=M.h;if(laeuft||!m)return;laeuft=true;const E=m.E,neu=m.k.map((k,i)=>halt[i]?k:m.deck.shift()),b=Q.blatt(neu),g=b>=0?Q.PLAN[b][1]*E:0,tausch=halt.map((h,i)=>h?-1:i).filter(i=>i>=0);M.h=null;gewinne(g);merke();knoepfe();blattI=-1;
  KL.forEach(q=>{if(tausch.includes(q.i)){q.tx=-90;q.ty=O.ky+40;q.tw=-.6}});if(tausch.length)SND.wende();await warte(180);for(const i of tausch){legen(neu[i],i);await warte(130)}await warte(tausch.length?340:120);halt=[false,false,false,false,false];stell();blattI=b;fertig=1;
  if(g){const n=Q.PLAN[b][0].toUpperCase();if(b<=3)funken(O.kx,O.ky,30,'#ffe27a');if(g/E<10)melden(n,'+ '+fmt(g),'#ffd24a',1.300);await enthuelle(g,E);rz=g;beute=g;await warte(300)}else{SND.nein();await warte(250)}
  laeuft=false;knoepfe()}
const los=()=>M.h?tauschen():geben();
// Verdoppeln: die eigene Karte muss höher sein als die der Bank
function verdoppeln(){let n=rz,mal=0,frei=true;rz=0;knoepfe();const url=k=>{const p=pic('v'+k,120,170,()=>{c.translate(60,85);c.scale(1.150,1.150);karteBild(k)},2);return p.toDataURL()};
  const runde=()=>{const d=REGELN.stapel();dialog('<h2>Höher als die Bank?</h2><div class="hoch"><figure><img alt="Bank" src="'+url(d[0])+'"><figcaption>Bank</figcaption></figure><div>'+[1,2,3,4].map(i=>'<button data-i="'+i+'" aria-label="Karte '+i+'"><img alt="" src="'+url(-1)+'"></button>').join('')+'</div></div><div class="wette"><span><i>jetzt</i>'+fmt(n)+'</span><span><i>doppelt</i>'+fmt(n*2)+'</span></div><button class="gelb" id="nimm">Nehmen</button>','karten');$('nimm').onclick=()=>{SND.klick();zu()};
    box.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(!frei)return;frei=false;box.querySelectorAll('button').forEach(q=>q.disabled=true);const k=d[+b.dataset.i],a=REGELN.rang(k),z=REGELN.rang(d[0]),e=a>z?1:a===z?0:-1;merke(e*n);b.classList.add('um');SND.wende();setTimeout(()=>b.firstChild.src=url(k),170);setTimeout(()=>{box.querySelectorAll('[data-i]').forEach(q=>{if(q!==b)q.firstChild.src=url(d[+q.dataset.i])});if(e>0){n*=2;mal++;beute=n;SND.gewinn()}else if(e<0){n=0;SND.nein()}else SND.gleich();zielG=n;setTimeout(()=>{if(!n||mal>=5||box.hidden)zu();else{frei=true;runde()}},1300)},620)})};runde()}
// ===== Zeichnen =====
function plan(){const {x,py,pb,ph}=O,n=Q.PLAN.length,zh=ph/(n+.6),E=M.h?M.h.E:einsatz(),z=clamp(zh*.6,10,23);
  rr(x-3,py-3,pb+6,ph+6,16,INK);rr(x,py,pb,ph,14,lin(x,py,x,py+ph,'#1a2468','#0c1034'));rr(x+4,py+4,pb-8,ph-8,11,null,'#ffd24a',2);
  for(let i=0;i<n;i++){const [s,q]=Q.PLAN[i],y=py+zh*(i+.8),an=i===blattI,p=an?.5+.5*sin(t*8):0;if(an)rr(x+9,y-zh*.48,pb-18,zh*.96,7,'rgba(255,210,74,'+(.75+.25*p)+')');else if(i%2===0)rr(x+9,y-zh*.48,pb-18,zh*.96,7,'#ffffff0c');const g=an?'#3a1004':i<2?'#ffe27a':'#fff';txt(s,x+20,y,passt(s,pb*.56,z),g,0,INK,'left');const w=fmt(q*E);txt(w,x+pb-20,y,passt(w,pb*.34,z),an?'#3a1004':'#ffd24a',0,INK,'right')}}
function zeichne(){c.drawImage(bildPic('saal',W,HH,()=>{saal(W,HH,{farbe:['#241a5a','#0a061e'],leuchter:false});const r=KB*.16;filz(O.kx-KB*2.780,O.ky-KB*.92,KB*5.560,KB*1.900,r+6,['#8a1a3a','#3a0818'])}),0,0,W,HH);plan();
  if(!KL.length)for(let i=0;i<5;i++){const [x,y]=ort(i);karte(-1,x,y,KB,0,0,.2)}
  for(const q of KL)karte(q.k,q.x,q.y,q.b0,q.u,q.w);
  // Zählende Karten leuchten
  if(blattI>=0&&KL.length===5&&(fertig||M.h)){const k=KL.slice().sort((a,b)=>a.i-b.i).map(q=>q.k),z=Q.halten(k);KL.forEach(q=>{if(z[q.i]&&fertig){const p=.6+.4*sin(t*7);rr(q.x-KB*.52,q.y-KB*.73,KB*1.040,KB*1.460,KB*.12,null,'rgba(255,226,122,'+p+')',4)}})}
  if(M.h&&!laeuft)for(let i=0;i<5;i++){const [x,y]=ort(i),Y=y+KB*.71+13;if(halt[i]){rr(x-KB*.47,Y-12,KB*.94,24,8,INK);rr(x-KB*.47+2,Y-10,KB*.94-4,20,6,GOLD(x,Y-10,x,Y+10));txt('HALTEN',x,Y,passt('HALTEN',KB*.8,13),'#3a1004')}}}
$('tasten').innerHTML='<div class="reihe" style="grid-template-columns:1fr 1.300fr;grid-auto-columns:auto">'+einsatzHtml()+'<button class="taste gold" id="los">Geben</button></div>';
$('pult').insertAdjacentHTML('afterbegin','<button id="risiko" hidden>Verdoppeln</button>');
document.head.insertAdjacentHTML('beforeend','<style>#risiko{background:linear-gradient(90deg,#7a3af0,#3a1a8a);color:#fff}.hoch{display:grid;grid-template-columns:auto 1fr;gap:10px;align-items:center;margin-bottom:12px}.hoch figure{margin:0;font-size:13px}.hoch figure img{width:92px;display:block}.hoch>div{display:grid;grid-template-columns:1fr 1fr;gap:4px;justify-items:center}.hoch button img{width:72px;display:block;transition:transform .17s}.hoch button.um img{animation:um .34s}@keyframes um{50%{transform:scaleX(.05)}}</style>');
einsatzAn();druck('los',los);druck('risiko',()=>{SND.klick();verdoppeln()});
for(const k of ['min','plus']){const f=$(k).onclick;$(k).onclick=()=>{rz=0;blattI=-1;fertig=0;f()}}
cv.addEventListener('pointerdown',e=>{audio();if(feier){hopp=true;return}if(!M.h||laeuft)return;const i=[0,1,2,3,4].find(i=>{const [x,y]=ort(i);return abs(e.clientX-x)<KB*.53&&abs(e.clientY-y)<KB*.98});if(i===undefined)return;halt[i]=!halt[i];SND.jeton(halt[i]?1:-2);stell()});
addEventListener('keydown',e=>{const i=+e.key-1;if(i>=0&&i<5&&M.h&&!laeuft&&!offen()){halt[i]=!halt[i];SND.jeton(halt[i]?1:-2);stell()}});
start({lage,zeichne,schritt:kartenLauf,knoepfe,taste:()=>druecken('los'),schildY:()=>O.py+O.ph*.5,
  bereit(){const m=M.h;if(m){m.k.forEach((k,i)=>legen(k,i));blattI=Q.blatt(m.k);halt=Q.halten(m.k);stell(1)}},
  regeln:()=>regelHtml([['Karten antippen','halten'],['Tauschen','einmal'],['Gewonnen ab','Paar Buben'],['Farben','Rose, Schelle, Schilte, Eichel'],['König, Dame, Bube','Pharao, Katze, Skarabäus'],['Verdoppeln','höhere Karte gewinnt'],['Zurück kommen im Schnitt','bis 99.5 %']],rangKnopf('hand'))});
// Zusammen am Tisch (live/live.js)
window.TISCH_STAND=()=>({e:M.h?M.h.E:einsatz(),g:M.h?-1:fertig?Math.round(zielG):-2,z:blattI});
window.TISCH_TEXT=s=>(Q.PLAN[s.z]?.[0]||(s.g===-1?'spielt …':s.g===0?'nichts':'Einsatz '+fmt(s.e)))+(s.g>0?' +'+fmt(s.g):'');
