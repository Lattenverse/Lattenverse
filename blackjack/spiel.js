// Blackjack gegen die Jadekatze. Jede Entscheidung wird gespeichert, eine angefangene Hand geht nach dem Neuladen weiter.
const B=REGELN.bj;let laeuft=false,KB=80,TX={},miene='ruhig',mienT=0;
// M.h: laufende Runde {schuh, bank, haende:[{k,e,f}], i, E, geteilt}
let bankK=[],handK=[];
function lage(){const h=UNTEN-OBEN,flach=h<330;TX.y0=OBEN+(flach?8:h*.255);TX.x=max(14,(W-900)/2);TX.b=W-2*TX.x;TX.h=UNTEN-TX.y0-10;KB=clamp(min(W*.2,TX.h*.27),46,118);TX.bank=TX.y0+TX.h*(flach?.3:.27);TX.spiel=TX.y0+TX.h*(flach?.73:.7);TX.flach=flach;stell(1)}
const zeile=(n,b)=>{const a=min(b*.62,(min(W-60,560)-b)/max(1,n-1));return i=>(i-(n-1)/2)*a};
// Alle Karten an ihren Platz
function stell(sofort){const m=M.h,x=TX.flach?W*.5:W/2;const zb=zeile(bankK.length,KB);bankK.forEach((q,i)=>{q.tx=x+zb(i)*1.080;q.ty=TX.bank;q.b=KB*.94;q.tw=(i-(bankK.length-1)/2)*.03});
  const n=handK.length;handK.forEach((l,j)=>{const br=min((W-24)/max(1,n),320),X=n>1?W/2+(j-(n-1)/2)*br:x,b=n>1?min(KB,br*.44):KB,schr=min(b*.46,(br-b-10)/max(1,l.length-1));l.forEach((q,i)=>{q.tx=X+(i-(l.length-1)/2)*schr;q.ty=TX.spiel-(m&&n>1&&m.i===j?8:0);q.b=b;q.tw=(i-(l.length-1)/2)*.045})});
  if(sofort)for(const q of KL){q.x=q.tx;q.y=q.ty;q.b0=q.b;q.w=q.tw;q.u=q.auf}}
const platzHand=j=>{const l=handK[j]||[];return l.length?[l.reduce((a,q)=>a+q.tx,0)/l.length,TX.spiel]:[W/2,TX.spiel]};
const neu=(k,wo,o={})=>{const q=legKarte(k,W/2,TX.bank,KB,{vx:W+30,vy:TX.y0+10,...o});wo.push(q);stell();return q};
const zugAn=()=>M.h&&!laeuft;
function knoepfe(){const m=M.h,an=zugAn(),h=m?.haende[m.i];einsatzZeig(laeuft||!!m,m?m.E:einsatz());$('setzen').hidden=!!m||laeuft&&!!KL.length;$('spielen').hidden=!$('setzen').hidden;for(const k of ['zieh','halt','doppelt','teilen'])$(k).disabled=!an;if(an){$('doppelt').disabled=h.k.length!==2||zeigK()<h.e;$('teilen').disabled=!B.paar(h.k)||m.haende.length>=4||zeigK()<h.e}$('geben').disabled=laeuft}
const text=k=>{const {s,weich}=B.wert(k);return weich&&s<21?(s-10)+' / '+s:String(s)};
async function geben(){
  if(laeuft||M.h)return;if(!reicht())return;const E=einsatz(),S=REGELN.stapel(6);laeuft=true;zielG=anzG=0;KL=[];bankK=[];handK=[[]];schildT=null;miene='ruhig';
  const m=M.h={schuh:S.slice(4,70),bank:[S[1],S[3]],haende:[{k:[S[0],S[2]],e:E}],i:0,E};merke(-E);knoepfe();SND.jeton();await warte(220);
  neu(S[0],handK[0]);await warte(230);neu(S[1],bankK);await warte(230);neu(S[2],handK[0]);await warte(230);neu(S[3],bankK,{zu:1});await warte(420);
  if(B.black(m.haende[0].k)||B.black(m.bank))return schluss();
  laeuft=false;knoepfe()}
async function weiter(){const m=M.h;for(;;){const h=m.haende[m.i];if(!h)return schluss();if(h.k.length===1){h.k.push(m.schuh.shift());merke();neu(h.k[1],handK[m.i]);await warte(380);if(B.wert(h.k).s===21||h.f){h.f=1;m.i++;merke();stell();continue}}if(h.f||B.wert(h.k).s>=21){m.i++;merke();stell();continue}break}laeuft=false;knoepfe()}
async function karteZiehen(){if(!zugAn())return;const m=M.h,h=m.haende[m.i];laeuft=true;knoepfe();h.k.push(m.schuh.shift());merke();neu(h.k.at(-1),handK[m.i]);await warte(430);if(B.wert(h.k).s>21){SND.nein();miene='froh';mienT=t;await warte(300)}await weiter()}
async function halten(){if(!zugAn())return;const m=M.h;laeuft=true;m.haende[m.i].f=1;m.i++;merke();SND.klick();stell();knoepfe();await warte(160);await weiter()}
async function verdoppeln(){if(!zugAn()||$('doppelt').disabled)return;const m=M.h,h=m.haende[m.i];laeuft=true;const e=h.e;h.e*=2;h.f=1;h.k.push(m.schuh.shift());merke(-e);SND.jeton(1);knoepfe();await warte(200);neu(h.k.at(-1),handK[m.i],{w:1.500}).tw=.1;await warte(480);if(B.wert(h.k).s>21)SND.nein();m.i++;merke();await weiter()}
async function teilen(){if(!zugAn()||$('teilen').disabled)return;const m=M.h,h=m.haende[m.i];laeuft=true;const zwei={k:[h.k.pop()],e:h.e},ass=REGELN.rang(h.k[0])===14;if(ass)h.f=zwei.f=1;m.geteilt=1;m.haende.splice(m.i+1,0,zwei);merke(-h.e);SND.jeton(2);const q=handK[m.i].pop();handK.splice(m.i+1,0,[q]);stell();knoepfe();await warte(420);await weiter()}
// Bank spielt, Ergebnis wird zuerst verbucht
async function schluss(){const m=M.h;laeuft=true;knoepfe();const lebt=m.haende.some(h=>B.wert(h.k).s<=21)&&!(m.haende.length===1&&!m.geteilt&&B.black(m.haende[0].k)),bank=lebt&&!B.black(m.bank)?B.bank(m.bank,m.schuh):m.bank,aus=m.haende.map(h=>B.zahlt(h,bank,m.geteilt)),g=aus.reduce((a,b)=>a+b,0),E=m.haende.reduce((a,h)=>a+h.e,0);
  M.h=null;gewinne(g);const blackS=!m.geteilt&&B.black(m.haende[0].k);letzte={m,bank,aus,fertig:0};
  await warte(260);bankK[1].auf=1;SND.wende();await warte(520);for(let i=2;i<bank.length;i++){neu(bank[i],bankK);await warte(480)}
  letzte.fertig=1;const plus=g-E;if(plus>0){M.s=(M.s||0)+1;rekord('serie',M.s)}else if(plus<0)M.s=0;merke();
  if(plus>0){miene='traurig';mienT=t;if(blackS){funken(W/2,TX.spiel,30,'#ffe27a');SND.gross();melden('BLACKJACK!','+ '+fmt(plus))}else{SND.gewinn();melden(B.wert(bank).s>21?'BANK ÜBERKAUFT':'GEWONNEN','+ '+fmt(plus))}if(g)await enthuelle(g,E,1);zielG=g;if(plus/E>=1&&E>=HOCH())regen(24)}
  else if(plus===0){SND.gleich();melden('GLEICHSTAND',null,'#fff6d8',1.200);await enthuelle(g,E,1);zielG=g}
  else{miene='froh';mienT=t;SND.nein();melden(B.black(bank)?'BANK: BLACKJACK':m.haende.every(h=>B.wert(h.k).s>21)?'ÜBERKAUFT':'BANK GEWINNT',null,'#ff9a8a',1.200);if(g)await enthuelle(g,E,1);zielG=g}
  await warte(1150);laeuft=false;KLalt=KL;knoepfe()}
let letzte=null,KLalt=null;
// ===== Zeichnen =====
function croupiere(){if(TX.flach){return}const y=TX.y0+4,s=clamp((TX.y0-OBEN)/92,.7,2.200)*1.050,k=t-mienT<2.200?miene:'ruhig',wipp=RM?0:sin(t*1.600)*1.200;at(W/2,y-44*s+wipp+(k==='froh'?-abs(sin(t*9))*4:0),s,()=>{if(k==='traurig')c.rotate(-.06);c.drawImage(symPic('katze',100,D*s),-65,-65,130,130);
    // Fliege und Augenbrauen
    pa('M0,31 L-13,24 L-13,39Z M0,31 L13,24 L13,39Z','#c4162c',INK,2);el(0,31.500,3.400,4,'#ff5a6a',INK,1.500);
    if(k==='froh')for(const d of [-1,1])pa(`M${d*7},-19 Q${d*14},-25 ${d*22},-19`,null,INK,3);if(k==='traurig')for(const d of [-1,1])ln(INK,3,d*7,-21,d*21,-16);
    // Zwinkern: das rechte Glas blitzt
    if(sin(t*.7)>.985)funkel(14,-7,9,'#fff')})}
function tisch(){c.drawImage(bildPic('filz',W,HH,()=>{const {x,b}=TX,y=TX.y0,h=TX.h;filz(x,y,b,h,[min(b*.3,150),min(b*.3,150),22,22],['#1a7a8a','#083a4a']);
    c.save();c.beginPath();c.roundRect(x,y,b,h,[min(b*.3,150),min(b*.3,150),22,22]);c.clip();const m=TX.flach?W*.5:W/2,Y=(TX.bank+TX.spiel)/2;
    c.globalAlpha=.5;const r=b*.9;c.beginPath();c.ellipse(m,Y-r*.5,r,r*.5+KB*.18,0,.2,Math.PI-.2);c.strokeStyle='#ffd98a';c.lineWidth=1.500;c.stroke();c.globalAlpha=.8;const z=clamp(b*.045,11,24);if(!TX.flach){txt('BLACKJACK ZAHLT 3 ZU 2',m,Y-z*.2+2,passt('BLACKJACK ZAHLT 3 ZU 2',b*.8,z),'#ffd98a');c.globalAlpha=.55;txt('BANK STEHT AB 17',m,Y+z*.95,z*.62,'#fff')}c.restore();
    // Kartenschlitten
    at(x+b-26,y+(TX.flach?30:34),TX.flach?.7:1,()=>{c.rotate(.12);rr(-22,-24,44,52,7,lin(0,-24,0,28,'#5a2a14','#2a0f06'),INK,3);rr(-16,-18,32,26,4,'#a81434','#ffd24a',1.500);rr(-18,14,36,9,3,GOLD(-18,14,18,23),INK,2)})}),0,0,W,HH)}
function schildchen(s,x,y,k='#1a0d14',f='#fff'){const z=clamp(KB*.2,14,20),b=breit(s,z)+18;rr(x-b/2-2,y-z*.8-2,b+4,z*1.600+4,z,'#ffd98a');rr(x-b/2,y-z*.8,b,z*1.600,z,k);txt(s,x,y,z,f)}
function zeichne(dt){c.drawImage(bildPic('saal',W,HH,()=>saal(W,HH,{farbe:['#1a4a4a','#061a20'],boden:TX.flach?HH:TX.y0+40})),0,0,W,HH);croupiere();tisch();
  if(!KL.length){const r=KB*.44;c.setLineDash([7,6]);el(W/2,TX.spiel,r,r,null,'#ffd98aaa',2.500);c.setLineDash([]);chip(W/2,TX.spiel,r*.78,einsatz());return}
  const m=M.h,q=m||letzte?.m;for(const k of KL)karte(k.k,k.x,k.y,k.b0,k.u,k.w);
  if(!q)return;
  if(bankK.length>1){const offenB=bankK.filter(k=>k.u>.5);if(offenB.length)schildchen(offenB.length<bankK.length?String(B.wert(offenB.map(k=>k.k)).s):text(offenB.map(k=>k.k)),bankK.at(-1).x+KB*.88,TX.bank,B.wert(offenB.map(k=>k.k)).s>21?'#a81434':'#1a0d14')}
  handK.forEach((l,j)=>{const offenH=l.filter(k=>k.u>.5);if(!offenH.length)return;const h=q.haende[j],[x]=platzHand(j),b=l[0].b,w=B.wert(offenH.map(k=>k.k)).s,an=m&&m.i===j&&!laeuft,e=letzte?.fertig&&!m?letzte.aus[j]-h.e:null;
    if(an&&handK.length>1){const br=b+(l.at(-1).tx-l[0].tx)+14;rr(x-br/2,TX.spiel-b*.82-6,br,b*1.640,14,null,'#ffe27a',3+sin(t*6))}
    schildchen(offenH.length===2&&w===21&&!q.geteilt?'BLACKJACK':text(offenH.map(k=>k.k)),x,TX.spiel-b*.88,w>21?'#a81434':e>0?'#0f8a4a':'#1a0d14',w>21?'#ffd0c8':'#fff');
    const r=clamp(b*.24,13,22),Y=TX.spiel+b*.86+ (TX.flach?-6:4),n=h.e>q.E?2:1;for(let i=0;i<n;i++)chip(x+(i-(n-1)/2)*r*1.500,Y,r,h.e/n);if(e>0){const u=sanft(min(1,(letzte.pt=(letzte.pt||0)+dt/handK.length)*2.500));chip(mix(W/2,x+r*2.300,u),mix(TX.bank,Y,u),r,e)}})}
$('tasten').innerHTML='<div id="setzen" class="reihe" style="grid-auto-columns:auto;grid-template-columns:1fr 1.300fr">'+einsatzHtml()+'<button class="taste gold" id="geben">Geben</button></div><div id="spielen" class="reihe" hidden><button class="taste gruen" id="zieh">Karte</button><button class="taste" id="halt">Halten</button><button class="taste blau" id="doppelt">Doppelt</button><button class="taste blau" id="teilen">Teilen</button></div>';
einsatzAn();druck('geben',geben);druck('zieh',karteZiehen);druck('halt',halten);druck('doppelt',verdoppeln);druck('teilen',teilen);
cv.addEventListener('pointerdown',()=>{audio();hopp=true});
start({lage,zeichne,schritt:dt=>{kartenLauf(dt)},knoepfe,schildY:()=>TX.flach?TX.y0+TX.h*.5:TX.y0-14,schildX:()=>TX.flach?W*.2:W/2,taste:()=>druecken(M.h?'zieh':'geben'),
  bereit(){const m=M.h;if(!m)return;handK=m.haende.map(()=>[]);bankK=[];m.bank.forEach((k,i)=>neu(k,bankK,{zu:i}));m.haende.forEach((h,j)=>h.k.forEach(k=>neu(k,handK[j])));stell(1);laeuft=true;weiter()},
  regeln:()=>regelHtml([['Blackjack','3 : 2'],['Gewonnen','1 : 1'],['Gleichstand','Einsatz zurück'],['Bank zieht bis','17'],['Doppelt','eine Karte, doppelter Einsatz'],['Teilen','gleiche Werte, bis 4 Hände'],['Zurück kommen im Schnitt','rund 99 %']],rangKnopf('serie'))});
// ===== Zusammen am Tisch (live/live.js): eigene Hand melden, Hände der anderen zeigen. Jeder spielt seine Runde gegen die Bank. =====
window.TISCH_STAND=()=>{const m=M.h||letzte?.m;if(!m||!KL.length)return{e:einsatz(),g:-2};const j=M.h?min(m.i,m.haende.length-1):0;return{e:m.haende.reduce((a,h)=>a+h.e,0),g:M.h||!letzte?.fertig?-1:letzte.aus.reduce((a,b)=>a+b,0),k:m.haende[j].k.slice(0,(handK[j]||[]).length)}};
window.TISCH_TEXT=s=>{const w=s.k.length?B.wert(s.k).s:0;return s.g===-2?'Einsatz '+fmt(s.e):s.g===-1?w>21?'Überkauft':w===21&&s.k.length===2?'Blackjack!':String(w||'…'):s.g>s.e?'+'+fmt(s.g-s.e):s.g===s.e?'Gleichstand':w>21?'Überkauft':'−'+fmt(s.e-s.g)};
window.TISCH_KARTE=k=>TISCH_KARTE.l[k]??=(()=>{const o=c,b=document.createElement('canvas');b.width=78;b.height=111;c=b.getContext('2d');{const r=REGELN.rang(k),[s,f]=KFARBE[REGELN.farbe(k)],n=rangName(r);rr(1,1,76,109,12,INK);rr(5,5,68,101,9,'#fffdf4');txt(n,39,36,n.length>1?46:54,f);at(39,82,.4,SYM[s])}c=o;return b.toDataURL()})();TISCH_KARTE.l={};
window.TISCH_SITZ=()=>TX.flach?{andere:[[W-150,TX.y0+TX.h*.45],[W-52,TX.y0+TX.h*.45]],ich:[52,TX.y0+TX.h*.6]}:{andere:[[TX.x+38,TX.y0+TX.h*.27+6],[W-TX.x-38,TX.y0+TX.h*.27+6]],ich:[TX.x+34,TX.spiel+TX.h*.13]};
