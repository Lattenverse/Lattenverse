// «Latte or No Latte»: zwanzig Becher, der eigene bleibt zu, nach jeder Runde bietet der Hai. Eintritt und Gewinn in THC-Blüten der Stadt.
const TAU=Math.PI*2,INK='#140a28',{sin,cos,min,max,abs}=Math,mix=(a,b,u)=>a+(b-a)*u,clamp=(v,a,b)=>v<a?a:v>b?b:v,hash=n=>{const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)};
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
const $=k=>document.getElementById(k),fmt=n=>Math.round(n).toLocaleString('de-CH').replace(/’/g,"'"),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cv=$('feld'),X=cv.getContext('2d');c=X;
const BLUETE="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-13 -13 26 26'%3E%3Cg fill='%233ac85a' stroke='%230a2a14' stroke-width='1.500'%3E%3Cpath id='a' d='M0 3C-3-3-3-8 0-12 3-8 3-3 0 3Z'/%3E%3Cuse href='%23a' transform='rotate(48)'/%3E%3Cuse href='%23a' transform='rotate(-48)'/%3E%3Cuse href='%23a' transform='rotate(96) scale(.8)'/%3E%3Cuse href='%23a' transform='rotate(-96) scale(.8)'/%3E%3C/g%3E%3Cpath d='M0 2V11' stroke='%230a2a14' stroke-width='2.500'/%3E%3C/svg%3E";
const BLATT=new Image;BLATT.src=BLUETE;
// ===== Kasse: Die Stadt führt den Bestand, casino.d ist die Differenz seither. casino.w sagt der Stadt, woher sie kommt. =====
const lies=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const konto=()=>max(0,Math.floor((lies('stadt',null)?.blu||0)+(+lies('casino',{}).d||0)+1e-6)),stufe=()=>lies('stadt',null)?.geb?.tv?.lv||1;
const D={v:1,best:0,n:0,e:0,...lies('show',{})};
let S=lies('show-lauf',null),stand=S?JSON.stringify(S):null,gesperrt=false;
if(!Array.isArray(S?.a)||S.a.length!==SHOW.N)S=null;
function fehler(text){
 fenster('<h2>'+text+'</h2><div class="btns"><button id="neuLaden" class="gross">Neu laden</button></div>','schmal');
 kl('neuLaden',()=>location.reload());return false
}
function aktuell(){
 try{if(localStorage.getItem('show-lauf')===stand)return true}catch{return fehler('Speicher gesperrt')}
 return fehler('Runde in anderem Tab')
}
function sichern(){
 if(!aktuell())return false;
 try{const neu=JSON.stringify(S);localStorage.setItem('show-lauf',neu);stand=neu;return true}
 catch{return fehler('Speicher voll')}
}
// Zwei Fenster dürfen dieselbe Sendung nur einmal abrechnen.
async function einzeln(fn){
 if(gesperrt)return;gesperrt=true;
 try{if(navigator.locks)await navigator.locks.request('show-lauf',fn);else fn()}
 finally{gesperrt=false}
}
function buchen(n,neu,daten){
 if(!aktuell())return false;
 try{
  const k=JSON.parse(localStorage.getItem('casino')||'{}'),delta=Number(k.d??0);
  if(!Number.isFinite(delta)||!Number.isSafeInteger(n))return fehler('Kasse prüfen');
  k.v=1;k.d=delta+n;k.w='Show';
  const vor=localStorage.getItem('show'),lauf=neu?JSON.stringify(neu):null;
  // Erst den Platz für den Spielstand sichern, bei Fehlern die letzte Runde behalten.
  try{
   localStorage.setItem('show',JSON.stringify(daten));
   if(lauf)localStorage.setItem('show-lauf',lauf);else localStorage.removeItem('show-lauf');
   localStorage.setItem('casino',JSON.stringify(k))
  }catch(e){
   if(stand===null)localStorage.removeItem('show-lauf');
   if(vor===null)localStorage.removeItem('show');else localStorage.setItem('show',vor);
   if(stand!==null)localStorage.setItem('show-lauf',stand);
   throw e
  }
  Object.assign(D,daten);stand=lauf;return true
 }catch{return fehler('Speicher prüfen')}
}
const WAHL=()=>SHOW.EINSAETZE.filter(e=>e<=SHOW.hoechst(stufe()));
// ===== Ton =====
let ton=true;try{ton=localStorage.lattesound!=='off'}catch{}let ac=null,mg=null,mu=null,ku=null,leise=.5;
function audio(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=ton?.6:0;mu=ac.createGain();mu.gain.value=.5;const k=ac.createDynamicsCompressor();mu.connect(mg);mg.connect(k);k.connect(ac.destination);publikum()}catch{ac=null}}
const note=(f,t0,l,v=.2,a='triangle',nach=f)=>{if(!ac||!ton)return;const o=ac.createOscillator(),g=ac.createGain(),z=ac.currentTime+t0;o.type=a;o.frequency.setValueAtTime(f,z);if(nach!==f)o.frequency.exponentialRampToValueAtTime(max(20,nach),z+l);g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.006);g.gain.exponentialRampToValueAtTime(.0008,z+l);o.connect(g);g.connect(mg);o.start(z);o.stop(z+l+.03)};
let rb=null;const puffer=()=>rb??=(()=>{const b=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b})();
const rausch=(t0,l,v,f=1800,q=.8,nach=f,a='bandpass')=>{if(!ac||!ton)return;const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),z=ac.currentTime+t0;s.buffer=puffer();s.loop=true;b.type=a;b.Q.value=q;b.frequency.setValueAtTime(f,z);b.frequency.exponentialRampToValueAtTime(max(40,nach),z+l);g.gain.setValueAtTime(v,z);g.gain.exponentialRampToValueAtTime(.0008,z+l);s.connect(b);b.connect(g);g.connect(mg);s.start(z,Math.random());s.stop(z+l+.03)};
function publikum(){const s=ac.createBufferSource(),b=ac.createBiquadFilter();ku=ac.createGain();s.buffer=puffer();s.loop=true;b.type='bandpass';b.frequency.value=700;b.Q.value=.6;ku.gain.value=.012;s.connect(b);b.connect(ku);ku.connect(mg);s.start()}
const laut=(v,l)=>{if(!ku)return;const z=ac.currentTime;ku.gain.cancelScheduledValues(z);ku.gain.setTargetAtTime(v,z,.07);ku.gain.setTargetAtTime(.012,z+l,.5)},hz=n=>440*2**((n-69)/12);
const SND={klick(){note(620,0,.06,.12,'square',880)},wahl(){[0,7,12].forEach((n,i)=>note(hz(67+n),i*.07,.26,.15))},wirbel(l){const n=Math.floor(l/.045);for(let i=0;i<n;i++)rausch(i*.045,.05,.05+.13*i/n,900,.7,500)},plopp(){note(300,0,.14,.4,'sine',900);rausch(0,.1,.3,2400,.8,900)},gut(){[0,4,7,12].forEach((n,i)=>note(hz(72+n),i*.06,.24,.14));laut(.2,.8)},schlecht(){[7,6,5,0].forEach((n,i)=>note(hz(53+n),i*.16,.3,.16,'sawtooth'));laut(.14,.7)},
 telefon(){for(const a of [0,.62])for(let i=0;i<9;i++)note(i%2?1180:960,a+i*.045,.05,.13,'square')},angebot(){for(const n of [36,43,48])note(hz(n),0,1.4,.16,'sawtooth');note(hz(75),0,.9,.1);note(hz(74),.45,1,.1)},nein(){note(260,0,.2,.16,'square',140);rausch(.05,.2,.3,500,.8);laut(.24,.7)},auflegen(){rausch(0,.07,.5,1500,.8);for(let i=0;i<4;i++)note(420,.4+i*.35,.18,.1,'sine')},feier(){[0,4,7,12,7,12,16,19,24].forEach((n,i)=>{note(hz(60+n),i*.1,.4,.17);note(hz(72+n),i*.1,.3,.06,'square')});laut(.4,2);rausch(0,1.6,.16,1600,.5,3000)},ende(){[12,7,4,0].forEach((n,i)=>note(hz(55+n),i*.14,.4,.16));laut(.12,.8)}};
setInterval(()=>LIED.takt(ac,mu,{an:ton,laut:leise}),120);
// ===== Figuren =====
const BOGEN=new Image;BOGEN.src='figuren.webp';const FIGUR=['latte','jade','gaggi','anwalt','samshel','sevderus','becher','pilot','michelle'],ICH=(lies('stadt',null)?.figur)||'latte';let ichB=null;try{const q=JSON.parse(sessionStorage['show-ich']||'null');if(q){ichB=new Image;ichB.src=q}}catch{}
const figur=(r,p,h,B=BOGEN)=>{if(B.complete&&B.naturalWidth){const H=h*320/225,b=H*.75;c.drawImage(B,p*240,r*320,240,320,-b/2,-H+H*6/320,b,H)}},ich=(p,h)=>ichB?.naturalWidth?figur(0,p,h,ichB):figur(2+max(0,FIGUR.indexOf(ICH)),p,h);
// ===== Masse =====
let W=390,HH=844,K=1,wide=false,Z={};
function flaeche(){const w=innerWidth,h=innerHeight,d=min(devicePixelRatio||1,2.2);wide=w>h*1.05;const s=wide?h/430:min(w/390,h/600);cv.width=Math.round(w*d);cv.height=Math.round(h*d);W=w/s;HH=h/s;K=cv.width/W;QK=min(3,max(1.5,K));leereCache();
 const css=getComputedStyle(document.documentElement);
 const rand=k=>(parseFloat(css.getPropertyValue(k))||0)/s;
 const oben=rand('--sa'),unten=rand('--sb'),rechts=rand('--sr');
 const o=52+oben,u=(wide?66:86)+unten;if(wide){const sw=min(W*.44,470),x0=sw+6,x1=W-6-rechts,sp=min(84,(x1-x0)*.17);Z={sw,sh:HH,bo:HH*.83,y0:o+4,y1:HH-u,xl:x0,xr:x1-sp,sp,gx:x0+sp+6,gw:x1-x0-sp*2-12,n:5,m:4,u}}else{const br=min(W,520),x0=(W-br)/2,sh=clamp(HH*.355,226,330)+oben,sp=66;Z={sw:W,sh,bo:sh-22,y0:sh+8,y1:HH-u,xl:x0+5,xr:x0+br-5-sp,sp,gx:x0+sp+10,gw:br-sp*2-20,n:4,m:5,u}}
 Z.oben=oben;Z.unten=unten;
 const p=$('pult'),k=s;p.style.left=(wide?Z.xl:max(8,(W-520)/2+8))*k+'px';p.style.right=(wide?6+rechts:max(8,(W-520)/2+8))*k+'px';p.style.bottom='calc(env(safe-area-inset-bottom) + '+(wide?6:14)+'px)'}
const zelle=b=>{const cw=Z.gw/Z.n,ch=(Z.y1-Z.y0)/Z.m;return[Z.gx+cw*(b%Z.n+.5),Z.y0+ch*(Math.floor(b/Z.n)+.5),min(cw/58,ch/66)]};
// ===== Bühne =====
const BUNT=['#ff4ad0','#4ae0ff','#ffd24a','#8a5aff'];
function buehne(){return pic('bu'+Math.round(W)+'x'+Math.round(HH),W,HH,()=>{c.fillStyle=lin(0,0,0,HH,'#12062e','#2a0f5a','#160a34');c.fillRect(0,0,W,HH);const w=Z.sw,b=Z.bo;
 // Rückwand mit Leuchtstreifen
 for(let i=0;i<14;i++){const x=i*w/13;ln('#ffffff0c',w/26,x,0,x,b)}for(let i=0;i<5;i++){c.save();c.strokeStyle=BUNT[i%4]+'50';c.lineWidth=3;c.beginPath();c.ellipse(w/2,b+10,w*(.2+i*.09),b*(.42+i*.16),0,Math.PI,TAU);c.stroke();c.restore()}
 // Verspiegelte Seitenkulissen und gestaffelte Lichtleisten
 for(const d of [-1,1]){
   c.save();c.translate(d<0?0:w,0);c.scale(-d,1);
   const breite=w*.092;
   rr(0,0,breite,b,0,lin(0,0,breite,0,'#090b24','#2f1865','#180f3a'));
   for(let i=0;i<10;i++){
     const y=(i+.15)*b/10;
     rr(3,y,breite-9,b*.071,2,lin(0,y,0,y+b*.07,'#4a3381','#26134d'));
     rr(3,y,breite-10,1.6,1,i%2?'#9457e8':'#3968cc');
   }
   rr(breite-4,0,2.8,b,1,d<0?'#70e5ff':'#ff71c1');
   glow(breite,b-5,42,d<0?'#2adeff':'#ed37aa',.55);
   c.restore();
 }
 // Boden
 pa(`M0,${b} L${w},${b} L${w},${Z.sh} L0,${Z.sh}Z`,lin(0,b,0,Z.sh,'#6a2ab8','#2a0f5a'));ln('#ff4ad0',3,0,b,w,b);ln('#ffffffa0',1,0,b,w,b);for(let i=-7;i<8;i++)ln('#ffffff18',1.4,w/2+i*w/13,b,w/2+i*w/7,Z.sh);
 for(let i=0;i<9;i++){
   const x=w*(i+.5)/9;
   rr(x-7,b,14,Z.sh-b,0,lin(0,b,0,Z.sh,BUNT[i%4]+'94',BUNT[i%4]+'00'));
   rr(x-6,b-2,12,3,1,'#fff4de');
 }
 if(wide){rr(Z.sw,0,W-Z.sw,HH,0,'#140830');ln('#8a3ae0',3,Z.sw,0,Z.sw,HH)}else{rr(0,Z.sh,W,HH-Z.sh,0,'#140830');ln('#8a3ae0',3,0,Z.sh,W,Z.sh)}})}
const becherBild=(n,ich)=>pic('be'+n+(ich?'i':''),70,78,()=>{c.translate(35,42);const gold=ich;pa('M-20,-20 L20,-20 L14.500,29 Q0,33 -14.500,29Z',gold?lin(-20,0,20,0,'#fff0b0','#ffc22a','#b8760c'):lin(-20,0,20,0,'#ff5a66','#e0142c','#8a0a1c'),INK,3);pa('M-17,-12 L-13.500,24',null,'#ffffff70',3);rr(-24,-30,48,12,5,INK);rr(-21.500,-27.500,43,7,3,gold?'#fff6d0':'#ff8a90');rr(-15,-35,30,7,3,INK);rr(-13,-33,26,5,2,gold?'#ffe08a':'#ff6a74');el(0,5,13.500,13.500,INK);el(0,5,11.500,11.500,'#fff');txt(String(n),0,6,n>9?14:16,INK)});
const karte=(i,l)=>{const w=Z.sp,h=(Z.y1-Z.y0)/10-3.500,r=min(9,h/2.600),hoch=i>=10;return pic('ka'+i+(l?'x':'')+S.E+'_'+Math.round(h),w,h+3,()=>{rr(0,0,w,h,r,INK);rr(1.500,1.500,w-3,h-3,r-1.500,l?'#221440':hoch?lin(0,0,0,h,'#ffe58a','#f0a01a'):lin(0,0,0,h,'#7ae4ff','#2a9ad8'));const s=fmt(SHOW.wert(i,S.E));txt(s,w/2,h/2+1,passt(s,w-10,min(18,h*.62)),l?'#aa95c8':INK)})};
// ===== Ablauf =====
let ph='heim',f=0,offenB=null,wort='',wortT=0,wand={s:0,z:0},teile=[],ruckel=0,laune={m:0,h:3,i:0},jubel=0,einE=0;
const sage=s=>{wort=s;wortT=0},wahl=l=>l[Math.floor(Math.random()*l.length)],geh=p=>{ph=p;f=0;pult()};
const regen=n=>{for(let i=0;i<(RM?n/5:n);i++)teile.push({x:Math.random()*W,y:-20-Math.random()*HH*.4,vx:(Math.random()-.5)*50,vy:120+Math.random()*190,r:Math.random()*6,k:i%3?0:['#ffd24a','#ff4ad0','#4ae0ff'][i%9/3],l:4,t:0,s:8+Math.random()*9})};
function pult(){const p=$('pult'),an=(h,...l)=>{p.innerHTML=h;p.hidden=false;[...p.querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{if(gesperrt||p.hidden||!b.isConnected)return;audio();l[i]()})};p.hidden=true;
 const live=S&&ph!=='heim'&&ph!=='ende';
 $('mitte').innerHTML=live?'<span>'+min(S.r+1,SHOW.RUNDEN.length)+' / 8</span><i style="--fort:'+((S.auf.length+(S.eigen>=0?1:0))*100/19)+'%"></i>':'';
 $('pause').disabled=offen();document.body.classList.toggle('spielt',ph!=='heim'&&ph!=='ende');$('kasse').innerHTML='<img alt="Blüten" src="'+BLUETE+'"> '+fmt(konto());if(!S||offen())return;p.style.gridTemplateColumns='';
 if(ph==='angebot'){const m=!S.feil;if(!m)p.style.gridTemplateColumns='1fr 1fr';an('<button class="ja">Nehmen<small>+'+fmt(S.an)+'</small></button>'+(m?'<button class="mehr">Mehr!</button>':'')+'<button class="nein">Weiter</button>',annehmen,...(m?[mehr]:[]),weiter)}
 else if(ph==='tausch'){p.style.gridTemplateColumns='1fr 1fr';an('<button class="mehr" style="font-size:19px">Behalten</button><button class="ja">Tauschen</button>',()=>letzter(0),()=>letzter(1))}}
function start(E){
 if(!['heim','ende'].includes(ph)||!WAHL().includes(E))return;
 audio();einzeln(()=>{
 if(!aktuell())return;
 if(konto()<E)return heim();
 wahlFokus=-1;const neu=SHOW.neu(E);
 if(!buchen(-E,neu,{...D,e:E,n:D.n+1}))return;
 S=neu;zu();SND.wahl();wand={s:0,z:0};laune={m:0,h:3,i:0};sage('Dein Glücksbecher?');geh('eigen')})}
function tippe(b){if(ph==='auf'){if(f<offenB.l*.62)f=offenB.l*.62;return}if(gesperrt||!S||b<0||b>=SHOW.N||S.auf.includes(b))return;if(ph==='eigen'){S.eigen=b;if(!sichern())return;SND.wahl();laune.i=1;sage('Deiner ist die '+(b+1)+'!');geh('oeffnen');return}
 if(ph!=='oeffnen')return;if(b===S.eigen){sage('Deiner!');SND.nein();return}S.auf.push(b);const n=SHOW.zu(S).length;offenB={b,i:S.a[b],l:n<7?1.900:n<12?1.500:1.150};if(!sichern())return;SND.wirbel(offenB.l*.45);offenB.p=0;geh('auf')}
const GUT=['Weg mit dem Kleingeld!','Perfekt!','Den brauchte niemand.','Läuft bei dir!','Schaumfrei!'],SCHL=['Autsch!','Oh nein …','Das tut weh.','Der Hai grinst.','Verschüttet!'];
function aufDeck(){const i=offenB.i,gut=i<10;offenB.p=1;SND.plopp();const [x,y]=mitte();for(let k=0;k<18;k++)teile.push({x,y:y-30,vx:(Math.random()-.5)*300,vy:-90-Math.random()*220,k:k%2?'#c8905a':'#fff3dc',l:.9,t:0,s:3+Math.random()*4,g:520});gut?SND.gut():SND.schlecht();laune={m:gut?1:2,h:gut?2:1,i:gut?1:2};if(gut)jubel=1;ruckel=i>16?.35:0;sage(gut?wahl(GUT):i===19?'Das war der grösste!':wahl(SCHL))}
function nachAuf(){offenB=null;laune={m:0,h:3,i:0};const n=SHOW.offenIn(S);if(n>0){sage('Noch '+n+'.');geh('oeffnen')}else{laune.h=0;laune.m=3;sage(wahl(['Der Hai ruft an!','Telefon!','Moment, die Leitung …']));SND.telefon();geh('ring')}}
function bieten(neu=1){if(neu){S.an=SHOW.angebot(S);sichern()}SND.angebot();wand={s:0,z:S.an};laune={m:3,h:0,i:0};sage(S.an>=S.E*1.500?'Das ist viel Latte!':S.an>=S.E?'Mehr als dein Einsatz.':wahl(['Latte or no Latte?','Was sagst du?','Nimmst du das?']));geh('angebot')}
function mehr(){S.feil=1;const r=SHOW.feilschen(S);if(r.n){S.an=r.n;if(!sichern())return;wand={s:wand.z,z:r.n};laune={m:1,h:1,i:1};SND.gut();jubel=1;sage(r.ja?'Der Hai legt drauf!':'Mehr gibt es nicht.');geh('angebot')}else{S.an=0;S.boese=1;S.weg=1;if(!sichern())return;SND.auflegen();laune={m:2,h:2,i:2};wand={s:0,z:0};ruckel=.4;sage('Aufgelegt! Er ist beleidigt.');geh('beleidigt')}}
function weiter(){SND.nein();laune={m:1,h:2,i:3};jubel=1;wand={s:0,z:0};S.an=0;S.weg=0;S.r++;if(!sichern())return;if(S.r>=SHOW.RUNDEN.length){sage('Letzter Becher. Tauschen?');geh('tausch')}else{const n=SHOW.offenIn(S);sage('NO LATTE! Noch '+n+' öffnen.');geh('oeffnen')}}
function zahlen(n){
 if(S.fertig!==undefined||!Number.isSafeInteger(n)||n<0)return false;
 const d={...D,best:max(D.best,n),bilanz:(D.bilanz||0)+n-S.E,gespielt:(D.gespielt||0)+1,
  siege:(D.siege||0)+(n>S.E?1:0),serie:n>S.E?(D.serie||0)+1:0};
 d.reihe=max(d.serie,D.reihe||0);
 if(!buchen(n,null,d))return false;
 S.fertig=n;return true
}
function annehmen(){einzeln(()=>{
 if(ph!=='angebot'||!S.an||!zahlen(S.an))return;
 S.deal=S.an;SND.feier();jubel=1;laune={m:1,h:2,i:1};regen(90);sage('Abgemacht!');geh('deal')
})}
function letzter(t){einzeln(()=>{
 if(ph!=='tausch')return;
 const w=t?SHOW.zu(S).find(b=>b!==S.eigen):S.eigen;
 if(!zahlen(SHOW.wert(S.a[w],S.E)))return;
 if(t){S.eigen=w;sage('Getauscht! Nummer '+(w+1)+'.');SND.wahl()}else sage('Nerven wie Drahtseile.');
 laune.m=3;offenB={b:w,i:S.a[w],l:2.600,ich:1,p:0};SND.wirbel(1.200);geh('auf')
})}
let wahlFokus=-1;
const mitte=()=>[Z.gx+Z.gw/2,(Z.y0+Z.y1)/2];
function schritt(dt){if(offen()&&ph!=='heim'&&ph!=='ende')return;t+=dt;f+=dt;wortT+=dt;ruckel=max(0,ruckel-dt);jubel=max(0,jubel-dt*.45);wand.s+=(wand.z-wand.s)*min(1,dt*5);leise=ph==='angebot'||ph==='ring'?.18:.5;for(const q of teile){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.g)q.vy+=q.g*dt}teile=teile.filter(q=>q.t<q.l&&q.y<HH+30);if(offen())return;
 if(ph==='auf'){if(!offenB.p&&f>offenB.l*.45)aufDeck();if(f>offenB.l){if(offenB.ich){offenB=null;schluss()}else nachAuf()}}
 else if(ph==='ring'&&f>1.450)bieten();else if(ph==='beleidigt'&&f>1.600)weiter();
 else if(ph==='deal'&&f>1.900){offenB={b:S.eigen,i:S.a[S.eigen],l:2.200,ich:1,p:0};SND.wirbel(.9);sage('Und in deinem Becher …');geh('auf')}}
// ===== Zeichnen =====
function schein(x,y,w,k,b,h){c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(w);c.fillStyle=lin(0,0,0,h,k+'70',k+'00');pa(`M-4,0 L4,0 L${b},${h} L${-b},${h}Z`,c.fillStyle);c.restore()}
function zeichne(){c.setTransform(K,0,0,K,0,0);c.globalAlpha=1;c.drawImage(buehne(),0,0,W,HH);if(ruckel>0&&!RM)c.translate((Math.random()-.5)*ruckel*22,(Math.random()-.5)*ruckel*16);const w=Z.sw,b=Z.bo,klein=wide?1.250:clamp(Z.sh/300,.78,1.080);
 c.save();c.beginPath();c.rect(-20,-20,(wide?w:W)+(wide?20:40),(wide?HH:Z.sh)+20);c.clip();for(let i=0;i<5;i++)schein(w*(.08+i*.21),-8,(i-2)*-.18+(RM?0:sin(t*.7+i*1.700)*.28),BUNT[i%4],w*.09,b*1.150);
 // LED-Wand
 {const lw=wide?w*.5:min(178,W*.46),lh=wide?112:92*klein,x=w/2-lw/2-(wide?0:4),y=(wide?64:56)+Z.oben;rr(x-6,y-6,lw+12,lh+12,12,INK);rr(x-3.500,y-3.500,lw+7,lh+7,10,'#3a2a6a');rr(x,y,lw,lh,7,lin(x,y,x,y+lh,'#1a0640','#3a0f7a'));for(let i=0;i<22;i++){const u=i/22,q=(u*2*(lw+lh)),p=q<lw?[x+q,y-2]:q<lw+lh?[x+lw+2,y+q-lw]:q<2*lw+lh?[x+lw-(q-lw-lh),y+lh+2]:[x-2,y+lh-(q-2*lw-lh)];const an=RM||(i+Math.floor(t*6))%3===0;el(...p,2.600,2.600,an?'#fffbe0':'#8a6a1a');if(an)glow(...p,8,'#ffd24a',.8)}
  const cx=x+lw/2;if(ph==='ring'){at(cx+(RM?0:sin(t*46)*3),y+lh*.5,lh/92*1.050,()=>{c.rotate(RM?0:sin(t*40)*.12);pa('M-34,-8 Q-34,-26 0,-26 Q34,-26 34,-8 L20,-4 Q18,-13 0,-13 Q-18,-13 -20,-4Z','#ff3a50',INK,3);pa('M-24,26 L-16,-5 L16,-5 L24,26Z','#ff3a50',INK,3);el(0,11,9,9,INK);el(0,11,6.500,6.500,'#fff')})}
  else if(ph==='angebot'||ph==='deal'){txt(ph==='deal'?'LATTE!':'DER HAI BIETET',cx,y+lh*.2,passt(ph==='deal'?'LATTE!':'DER HAI BIETET',lw-20,17),'#ffb0ec');const s=fmt(ph==='deal'?S.deal:S.an);txt(s,cx,y+lh*.57,passt(s,lw-32,38)*(RM?1:1+max(0,.25-f)*.45),'#ffe27a',4);}
  else if(ph==='tausch'){txt('TAUSCHEN?',cx,y+lh*.5,passt('TAUSCHEN?',lw-20,30),'#ffe27a',4)}
  else{txt('LATTE',cx,y+lh*.28,passt('LATTE',lw*.62,36),'#ff4a5e',4);txt('OR',cx,y+lh*.53,13,'#fff',2);txt('NO LATTE',cx,y+lh*.76,passt('NO LATTE',lw*.8,30),'#4ae0ff',4)}}
 // Der Hai in der Regie
 {const hw=wide?98:76*klein,hh=wide?138:112*klein,x=w-hw-(wide?14:10),y=(wide?70:58)+Z.oben,an=ph==='ring'||ph==='angebot'||ph==='beleidigt';if(an)glow(x+hw/2,y+hh/2,hw*1.200,ph==='beleidigt'?'#ff3a3a':'#ffd24a',.5+.3*sin(t*9));rr(x-5,y-5,hw+10,hh+10,12,INK);rr(x-2.500,y-2.500,hw+5,hh+5,10,an?'#ffd24a':'#5a4a8a');c.save();c.beginPath();c.roundRect(x,y,hw,hh,8);c.clip();c.fillStyle=lin(0,y,0,y+hh,'#2a4a7a','#0c1a3a');c.fillRect(x,y,hw,hh);for(let i=0;i<4;i++)rr(x+hw*.1+i*hw*.22,y+hh*.12,hw*.15,hh*.2,2,i%2?'#5af0c8':'#ffb04a');c.translate(x+hw/2+(ph==='beleidigt'&&!RM?sin(t*40)*2:0),y+hh*1.420+(RM?0:sin(t*2.200)*1.500));figur(1,laune.h,hh*1.180);c.restore();rr(x,y+hh-17*klein,hw,17*klein,0,'#160a2ed0');txt('DER HAI',x+hw/2,y+hh-8*klein,11*klein,'#ffe27a');pa(`M${x+5},${y+hh*.5} L${x+hw*.35},${y+3}`,null,'#ffffff28',7)}
 // Moderator und Kandidat
 {const h=(wide?150:116)*klein/(wide?1.250:1),hu=q=>RM?0:abs(sin(t*q))*jubel*10,mx=wide?w*.2:w*.165,ix=wide?w*.765:w*.735;for(const x of [mx,ix])el(x,b+13,h*.28,6,'#0006');
  // Leuchtende Podeste unter den beiden Figuren
  for(const x of [mx,ix]){
   el(x,b+14,h*.37,6,INK);el(x,b+12,h*.34,5,x===mx?'#e965bc':'#47d2ee');
   el(x,b+11,h*.32,4,'#331550');
  }
  at(mx,b+13-hu(9),1,()=>{if(!RM)c.rotate(sin(t*2.200)*.02);figur(0,laune.m,h)});at(ix,b+13-hu(10.500),1,()=>ich(laune.i,h));
  if(wort&&(wortT<3.6||ph==='angebot'||ph==='eigen')&&ph!=='heim'){const z=wide?14:13;c.font='800 '+z+'px '+UI;const max_=max(78,ix-mx-h*.63-25),l=[];let q='';for(const v of wort.split(' ')){if(q&&c.measureText(q+' '+v).width>max_){l.push(q);q=v}else q=q?q+' '+v:v}l.push(q);const bw=max(...l.map(s=>c.measureText(s).width))+20,bh=l.length*(z+3)+13,x=(mx+ix-bw)/2,y=b+13-h*.46-bh/2,u=RM?1:.82+min(1,wortT*8)*.18;c.save();c.translate(x,y+bh/2);c.scale(u,u);c.translate(-x,-y-bh/2);pa(`M${x-9},${y+bh*.55} L${x+4},${y+bh*.3} L${x+4},${y+bh*.72}Z`,'#fff',INK,2.500);rr(x-2.500,y-2.500,bw+5,bh+5,13,INK);rr(x,y,bw,bh,11,'#fff');pa(`M${x-6},${y+bh*.54} L${x+4},${y+bh*.36} L${x+4},${y+bh*.66}Z`,'#fff');l.forEach((s,i)=>{c.font='800 '+z+'px '+UI;c.textAlign='left';c.textBaseline='middle';c.fillStyle='#2a1250';c.fillText(s,x+10,y+7+(i+.5)*(z+3))});c.restore()}}
 // Publikum von hinten
 {const n=Math.ceil(w/27),y=wide?HH-2:Z.sh+3;for(let i=0;i<=n;i++){const x=i*27+(hash(i)-.5)*8,h=(hash(i+9)*7)+(RM?0:abs(sin(t*(5+hash(i)*4)+i))*jubel*13),k=['#1c0c3a','#24104a','#1a0a34'][i%3];if(jubel>.2&&i%2)for(const s of [-1,1])ln(k,6,x+s*8,y-6-h,x+s*13,y-30-h);el(x,y-9-h,11,12,k);el(x-1,y-13-h,9,7,'#ffffff10');rr(x-14,y-3-h,28,20,8,k)}}c.restore();
 if(S&&ph!=='heim'){
  for(let i=0;i<20;i++){const q=S.a.indexOf(i),weg=S.auf.includes(q)&&!(offenB&&offenB.b===q&&!offenB.p)||ph==='ende',j=i%10,h=(Z.y1-Z.y0)/10,x=i<10?Z.xl:Z.xr,y=Z.y0+j*h,im=karte(i,weg);c.drawImage(im,x,y,im.w,im.h);if(offenB?.p&&offenB.i===i){const u=1-(f-offenB.l*.45)/(offenB.l*.55);c.globalAlpha=max(0,u);rr(x-2,y-2,Z.sp+4,h+1,9,'#ffffffb0');c.globalAlpha=1}}
  for(let q=0;q<20;q++){const [x,y,s]=zelle(q);if(!S.auf.includes(q)){
    el(x,y+25*s,26*s,7*s,'#432456');
    el(x,y+24*s,24*s,5*s,q===S.eigen?'#ffce54':'#8057b5');
   }
   if(q===wahlFokus&&['eigen','oeffnen'].includes(ph))rr(x-s*28,y-s*31,s*56,s*64,11,'#6cfff680');if(offenB?.b===q&&!offenB.ich)continue;if(S.auf.includes(q)){el(x,y+20*s,17*s,5*s,'#ffffff14');const v=fmt(SHOW.wert(S.a[q],S.E));txt(v,x,y+4*s,passt(v,48*s,13*s),'#b5a3d4');continue}if(q===S.eigen){if(offenB?.ich)continue;el(x,y+4*s,28*s,30*s,'#ffd24a30');glow(x,y,46*s,'#ffd24a',.5+.2*sin(t*3))}el(x,y+27*s,20*s,5*s,'#0007');const wa=(ph==='eigen'||ph==='oeffnen'&&q!==S.eigen)&&!RM?sin(t*3+q*1.300)*1.500:0;const im=becherBild(q+1,q===S.eigen);stamp(im,x,y+wa,s*.92)}
  // Unten: was zu tun ist
  const ux=Z.gx+Z.gw/2,uy=HH-(Z.u+Z.unten)/2-(wide?-2:4);const T_={eigen:'Becher wählen',oeffnen:SHOW.offenIn(S)>1?'Noch '+SHOW.offenIn(S)+' öffnen':'Noch einen öffnen',ring:'Anruf …',beleidigt:'Tuut … tuut …'}[ph];if(T_){const z=wide?20:22;c.font=z+'px '+FONT;const bw=c.measureText(T_).width+40;rr(ux-bw/2-3,uy-24,bw+6,48,24,INK);rr(ux-bw/2,uy-21,bw,42,21,lin(0,uy-21,0,uy+21,'#a04af0','#5a1ea8'));txt(T_,ux,uy+1,z,'#fff',2.500)}
  if(offenB){const [x0,y0,s0]=zelle(offenB.b),[mx,my]=mitte(),u=min(1,f/.28),e=1-(1-u)**3,zurueck=clamp((f-offenB.l+.22)/.22,0,1),q=e*(offenB.ich?1:1-zurueck),s=mix(s0*.92,wide?2.300:2.500,q),x=mix(x0,mx,q),y=mix(y0,my,q);c.globalAlpha=q*.72;rr(wide?Z.sw:0,wide?0:Z.sh,wide?W-Z.sw:W,HH,0,'#0c0420');c.globalAlpha=1;const p=offenB.p?clamp((f-offenB.l*.45)/.3,0,1):0;if(p){const gut=offenB.ich?offenB.i>=14:offenB.i<10;for(let i=0;i<12;i++){const a=i*TAU/12+t*.5;c.globalAlpha=.3*p*(1-zurueck);pa(`M${x},${y} L${x+cos(a-.12)*260},${y+sin(a-.12)*260} L${x+cos(a+.12)*260},${y+sin(a+.12)*260}Z`,gut?'#5af0a0':'#ff4a6a')}c.globalAlpha=1}
   const wk=!offenB.p&&!RM?sin(t*52)*min(1,f*2)*.05:0;c.save();c.translate(x,y+(p?14*s*.4*p:0));c.rotate(wk);stamp(becherBild(offenB.b+1,offenB.b===S.eigen),0,0,s);c.restore();if(p){const v=fmt(SHOW.wert(offenB.i,S.E)),z=passt(v,Z.gw*1.250,74)*(p<1?.5+p*.7:1.200-min(.2,(f-offenB.l*.45-.3)*1.500)),k=1-zurueck;c.globalAlpha=k;txt(v,x,y-62*s*.36,z,offenB.i<10?'#8ae8ff':'#ffd24a',8);c.globalAlpha=1}}}
 for(const q of teile){c.globalAlpha=min(1,(q.l-q.t)*2);if(q.k===0){c.save();c.translate(q.x,q.y);c.rotate(q.r+q.t*2);if(BLATT.complete)c.drawImage(BLATT,-q.s,-q.s,q.s*2,q.s*2);c.restore()}else if(q.g)el(q.x,q.y,q.s,q.s,q.k);else{c.save();c.translate(q.x,q.y);c.rotate(q.r+q.t*7);rr(-5,-3,10,6,1,q.k);c.restore()}c.globalAlpha=1}}
// ===== Bedienung =====
cv.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(offen()||!S)return;const x=e.clientX*W/innerWidth,y=e.clientY*HH/innerHeight,cw=Z.gw/Z.n,ch=(Z.y1-Z.y0)/Z.m,i=Math.floor((x-Z.gx)/cw),j=Math.floor((y-Z.y0)/ch);if(ph==='auf')return tippe(0);wahlFokus=-1;tippe(i>=0&&i<Z.n&&j>=0&&j<Z.m?j*Z.n+i:-1)},{passive:false});
addEventListener('keydown',e=>{
 if(e.repeat||!S||ph==='heim'||ph==='ende')return;
 if(e.key==='Escape'){if($('pW'))zu();else if(!offen())pause();return}
 if(offen()||!['eigen','oeffnen'].includes(ph)||e.target.closest('button,a'))return;
 const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-Z.n,ArrowDown:Z.n}[e.key];
 if(d){e.preventDefault();wahlFokus=wahlFokus<0?0:(wahlFokus+d+SHOW.N)%SHOW.N}
 if((e.key==='Enter'||e.key===' ')&&wahlFokus>=0){e.preventDefault();audio();tippe(wahlFokus)}
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&S&&!offen()&&!['heim','ende'].includes(ph))pause()
});
// ===== Fenster =====
const box=$('box'),offen=()=>!box.hidden,zu=()=>{box.hidden=true;box.innerHTML='';pult()},kl=(id,fn)=>{const e=$(id);if(e)e.onclick=()=>{audio();SND.klick();fn()}},BI='<img alt="Blüten" src="'+BLUETE+'">';
function fenster(h,k=''){box.innerHTML='<article class="'+k+'">'+h+'</article>';box.hidden=false;pult()}
function heim(){S=null;offenB=null;teile=[];wand={s:0,z:0};laune={m:0,h:3,i:0};wort='';geh('heim');const l=WAHL();einE=clamp(l.indexOf(D.e)<0?1:l.indexOf(D.e),0,l.length-1);while(einE>0&&l[einE]>konto())einE--;fenster('<div class="plakat"><img src="../show.jpg" alt="Latte or No Latte"></div><div class="regie"><h2>Einsatz</h2><div class="eins"><button id="hM" aria-label="Weniger Einsatz">−</button><span>'+BI+'<b id="hE"></b></span><button id="hP" aria-label="Mehr Einsatz">+</button></div><p class="bis">Bis zu <b id="hB"></b></p><div class="btns"><button id="hS" class="gross">Auf Sendung</button><button id="hR">Mein Studio'+(D.best?'<small>Mein Rekord '+fmt(D.best)+'</small>':'')+'</button></div></div>','studio');
 const z=()=>{const E=l[einE];$('hE').textContent=fmt(E);$('hB').textContent=fmt(E*SHOW.M.at(-1));$('hM').disabled=einE<=0;$('hP').disabled=einE>=l.length-1;const zw=konto()<E;$('hS').disabled=zw;$('hS').textContent=zw?'Zu wenig Blüten':'Auf Sendung'};z();kl('hM',()=>{einE--;z()});kl('hP',()=>{einE++;z()});$('hS').onclick=()=>start(l[einE]);kl('hR',bilanz)}
function pause(){fenster('<h2>Pause</h2><div class="btns"><button id="pW" class="gross">Weiter</button></div>','schmal');kl('pW',zu)}
function schluss(){const E=S.E,n=S.fertig,drin=SHOW.wert(S.a[S.eigen],E),d=n-E,deal=S.deal!==undefined;ph='ende';const gut=n>=E;if(gut){regen(n>=E*3?160:70);if(!deal)SND.feier()}else if(!deal)SND.ende();laune={m:gut?1:2,h:gut?2:1,i:gut?1:2};jubel=gut?1:0;
 fenster('<h2>'+(deal?drin===n?'Gleichstand':drin<n?'Klug verkauft!':'Verpokert!':n===E?'Einsatz zurück':n>=E*3?'Sensation!':gut?'Gewonnen!':'Der Hai lacht')+'</h2><div class="zahl">'+BI+fmt(n)+'</div>'+(deal?'<p class="war">Im Becher: <b>'+fmt(drin)+'</b></p>':'')+'<div class="bon"><p><span>Einsatz</span><b>'+fmt(E)+'</b></p><p><span>Bilanz</span><b class="'+(d<0?'minus':'plus')+'">'+(d<0?'−':'+')+fmt(abs(d))+'</b></p></div>'+(D.serie>1?'<p class="war">'+D.serie+' Gewinne in Folge</p>':'')+'<div class="btns"><button id="sN" class="gross">Nochmal</button><button id="sH">Einsatz ändern</button></div>','schmal');
 const zw=konto()<E;$('sN').disabled=zw;$('sN').onclick=()=>start(E);kl('sH',heim)}
function bilanz(){
 const werte=[['Sendungen',D.gespielt||0],['Gewinne',D.siege||0],['Beste Serie',D.reihe||0],['Höchste Auszahlung',D.best],['Bilanz',D.bilanz||0]];
 fenster('<h2>Mein Studio</h2><div class="bon">'+werte.map(([k,v])=>'<p><span>'+k+'</span><b>'+fmt(v)+'</b></p>').join('')+'</div><div class="btns"><button id="rZ" class="gross">Zurück</button></div>','schmal');kl('rZ',heim)
}
$('pause').onclick=()=>{audio();if(S&&ph!=='heim'&&!offen())pause()};const tonBild=()=>$('ton').setAttribute('aria-pressed',ton);$('ton').onclick=()=>{ton=!ton;try{localStorage.lattesound=ton?'on':'off'}catch{}audio();if(mg)mg.gain.value=ton?.6:0;tonBild();SND.klick()};tonBild();
document.addEventListener('visibilitychange',()=>{if(document.hidden)ac?.suspend();else if(ton)ac?.resume()});
// Eine unterbrochene Sendung geht dort weiter, wo sie aufgehört hat
function fortsetzen(){box.hidden=true;if(S.eigen<0){sage('Welcher Becher ist deiner?');geh('eigen')}else if(S.r>=SHOW.RUNDEN.length){sage('Letzter Becher. Tauschen?');geh('tausch')}else if(SHOW.offenIn(S)>0){sage('Wir sind zurück!');geh('oeffnen')}else if(S.an)bieten(0);else if(S.weg)geh('beleidigt');else bieten()}
let lt=0;function bildlauf(n){
 if(!document.hidden&&(!offen()||!lt||n-lt>=(ph==='ende'&&teile.length?32:90))){
  const dt=min(offen()?.1:.05,(n-lt)/1000||0);lt=n;schritt(dt);zeichne()
 }
 requestAnimationFrame(bildlauf)
}
addEventListener('pageshow',e=>{if(e.persisted)aktuell()});
addEventListener('storage',e=>{if(e.key==='show-lauf')aktuell()});
addEventListener('resize',flaeche);flaeche();document.fonts.load('20px "Dela Gothic One"').catch(()=>{}).finally(()=>{leereCache();S?fortsetzen():heim();requestAnimationFrame(bildlauf);window.READY=1});
