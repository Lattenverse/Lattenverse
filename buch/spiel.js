// Buch der Latten: Ablauf, Walzen, Ton und Bedienung. Gespielt wird nur mit THC-Blüten aus der Stadt.
const $=k=>document.getElementById(k),fmt=n=>Math.round(n).toLocaleString('de-CH').replace(/’/g,"'"),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ===== Konto: Die Stadt führt den Bestand, hier steht nur, was seither dazukam oder wegging (d) =====
const liesStadt=()=>{try{return JSON.parse(localStorage.stadt||'null')}catch{return null}};
const S=Object.assign({v:1,d:0,e:1,turbo:0,n:0,best:0,tag:'',frei:null,gratis:null},(()=>{try{return JSON.parse(localStorage.casino||'{}')}catch{return{}}})());
// Die Stadt setzt d auf null, sobald sie abgerechnet hat: vor jedem Schreiben frisch lesen
// Gleiches gilt für die anderen Tische: ihre Einträge gehören ihnen, eine Kopie von vorher würde fertige Hände zurückbringen.
// Nur das zuletzt geöffnete Fenster darf buchen, sonst zahlen Freispiele im zweiten Tab oder nach der Zurück-Taste doppelt.
const MEIN=new Set(['v','e','turbo','n','best','tag','frei','gratis','st','tab']),TAB=Date.now().toString(36)+Math.random().toString(36).slice(2,7);S.tab=TAB;let altF=false,erst=true;
const frisch=()=>{let a={};try{a=JSON.parse(localStorage.casino||'{}')||{}}catch{}if(!erst&&(altF||a.tab!==undefined&&a.tab!==TAB)){if(!altF){altF=true;if(!document.hidden)location.reload()}return}erst=false;for(const k in S)if(!MEIN.has(k)&&!(k in a))delete S[k];for(const k in a)if(!MEIN.has(k))S[k]=a[k];S.d=+a.d||0},schreib=()=>{if(altF)return;try{localStorage.casino=JSON.stringify(S)}catch{}},sichern=()=>{frisch();schreib()},konto=()=>max(0,Math.floor((liesStadt()?.blu||0)+S.d)),buche=n=>{frisch();if(altF)return;S.d+=n;schreib()};sichern();
const stufe=()=>liesStadt()?.geb?.casino?.lv||1,HOCH=()=>BUCH.hoechst(stufe()),wahl=()=>BUCH.EINSAETZE.filter(e=>e<=HOCH());
const einsatz=()=>wahl()[clamp(S.e,0,wahl().length-1)],jetztE=()=>S.frei?S.frei.e:S.gratis?.n>0?S.gratis.e:einsatz();
{const d=new Date().toDateString();if(S.tag!==d&&liesStadt()){S.tag=d;if(!(S.gratis?.n>0))S.gratis={n:5,e:BUCH.EINSAETZE[min(BUCH.EINSAETZE.length-1,stufe())]};sichern()}}
// ===== Ton =====
let ton=true;try{ton=localStorage.lattesound!=='off'}catch{}
let ac=null,mg=null,mu=null;
function audio(){if(ac){if(ac.state!=='running')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();mg=ac.createGain();mg.gain.value=ton?.55:0;const k=ac.createDynamicsCompressor();mg.connect(k);k.connect(ac.destination);mu=ac.createGain();mu.gain.value=0;mu.connect(mg)}catch{}}
const note=(f,t0,l,v=.2,a='triangle',nach=f,ziel=mg)=>{if(!ac||!ton)return;const o=ac.createOscillator(),g=ac.createGain(),z=ac.currentTime+t0;o.type=a;o.frequency.setValueAtTime(f,z);if(nach!==f)o.frequency.exponentialRampToValueAtTime(max(20,nach),z+l);g.gain.setValueAtTime(0,z);g.gain.linearRampToValueAtTime(v,z+.008);g.gain.exponentialRampToValueAtTime(.0008,z+l);o.connect(g);g.connect(ziel);o.start(z);o.stop(z+l+.03)};
let rb=null;const rausch=(t0,l,v,f=1800,q=.8,nach=f,a='bandpass',ziel=mg)=>{if(!ac||!ton)return;if(!rb){rb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=rb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain(),z=ac.currentTime+t0;s.buffer=rb;s.loop=true;b.type=a;b.Q.value=q;b.frequency.setValueAtTime(f,z);b.frequency.exponentialRampToValueAtTime(max(40,nach),z+l);g.gain.setValueAtTime(v,z);g.gain.exponentialRampToValueAtTime(.0008,z+l);s.connect(b);b.connect(g);g.connect(ziel);s.start(z,Math.random()*.5);s.stop(z+l+.03)};
const hz=n=>440*2**((n-69)/12),ORIENT=[0,1,4,5,7,8,11,12,13,16,17,19,20,23,24];
const SND={
 klick(){note(620,0,.06,.12,'square',880)},
 start(){rausch(0,.35,.16,500,.7,2600);note(196,0,.16,.12,'triangle',330)},
 halt(i){note(150-i*6,0,.13,.4,'sine',62);rausch(0,.06,.2,2600,.7,900);note(880+i*60,0,.05,.04,'square')},
 buch(n){for(const [f,v] of [[1,.26],[2.01,.12],[2.76,.09],[4.1,.05]])note(hz(52+n*4)*f,0,1.5,v,'sine');note(hz(76+n*4),.06,.7,.09,'triangle');rausch(0,.5,.05,5000,.6,9000)},
 spannung(l){for(let i=0;i<l*11;i++)note(hz(48+i*.62),i/11,.1,.07+i*.003,'sawtooth');for(let i=0;i<l*2.500;i++){note(64,i/2.500,.16,.34,'sine',44);note(64,i/2.500+.17,.13,.24,'sine',44)}},
 zaehl(u){note(hz(72+Math.round(u*19)),0,.05,.05,'square')},
 mini(){[0,7].forEach((n,i)=>note(hz(67+n),i*.06,.16,.08))},
 klein(){[0,4,7].forEach((n,i)=>note(hz(72+n),i*.07,.22,.13))},
 gewinn(){[0,4,5,7,8,12].forEach((n,i)=>{note(hz(64+n),i*.085,.3,.15,'triangle');note(hz(76+n),i*.085,.18,.05,'square')})},
 gross(){const m=[0,4,7,12,11,12,16,12,16,17,16,12,19];m.forEach((n,i)=>{note(hz(60+n),i*.13,.42,.17,'triangle');note(hz(72+n),i*.13,.26,.06,'square');if(i%2===0)note(hz(36+[0,5,7][Math.floor(i/4)%3]),i*.13,.4,.26,'sine')});rausch(0,1.500,.07,3000,.5,8000)},
 wachs(i){note(hz(55+i*3),0,.5,.17,'sawtooth',hz(67+i*3));rausch(0,.42,.14,400,1,4200);note(hz(79+i*3),.3,.5,.1,'triangle')},
 seite(){rausch(0,.13,.11,1500,.7,4800)},
 tor(){note(55,0,2.200,.4,'sine',40);rausch(0,1.900,.12,180,.7,700,'lowpass');ORIENT.slice(0,12).forEach((n,i)=>{note(hz(52+n),.25+i*.09,.5,.13,'triangle');note(hz(64+n),.25+i*.09,.3,.05,'sawtooth')});for(const n of [52,59,64,68])note(hz(n),1.350,1.800,.11,'triangle')},
 karte(){rausch(0,.09,.16,3000,.8,1200)},ja(){[0,7,12,16].forEach((n,i)=>note(hz(67+n),i*.07,.28,.15))},nein(){note(260,0,.25,.16,'sawtooth',130);note(180,.16,.4,.16,'sawtooth',80)},
 leer(){note(200,0,.14,.12,'square',150)}
};
// Musik der Freispiele
let mt=0;function musik(an){if(!ac)return;clearInterval(mt);mu.gain.value=1;const l=()=>LIED.takt(ac,mu,{an,laut:.62,tempo:1.08});if(an)mt=setInterval(l,120);l()}
// ===== Fläche =====
const cv=$('feld'),g2=cv.getContext('2d');c=g2;let W=0,HH=0,D=1,F={x:0,y:0,b:0,h:0},CB=0,CH=0,ALTAR={x:0,y:0,s:1},kul=null,kulF=null,seit=false;
function flaeche(){D=min(devicePixelRatio||1,2.500);W=innerWidth;HH=innerHeight;cv.width=W*D;cv.height=HH*D;const pult=$('pult').getBoundingClientRect(),oben=(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--o'))||0)+50,unten=pult.top-8,platz=unten-oben;
  seit=W>HH*1.150&&platz<460;const br=min(W-16,seit?W*.62:760);let r=.17;CB=br/(5+2*r);CH=min(CB*1.280,(platz-(seit?0:min(130,platz*.24))-CB*.62)/3);CB=min(CB,CH*1.150);
  F.b=CB*5;F.h=CH*3;F.x=seit?W-F.b-CB*.17-max(14,W*.04):(W-F.b)/2;F.y=unten-F.h-CB*.3;
  ALTAR=seit?{x:F.x/2-4,y:oben+platz*.52,s:min(F.x/250,platz/230)}:{x:W/2,y:oben+(F.y-CB*.3-oben)*.5,s:min((F.y-CB*.3-oben)/190,W/300,1.900)};
  kul=kulF=null;for(const k in lager)delete lager[k]}
const kulisse=f=>{const n=f?'kulF':'kul';let b=f?kulF:kul;if(!b){b=document.createElement('canvas');b.width=W*D;b.height=HH*D;const o=c;c=b.getContext('2d');c.scale(D,D);tempel(W,HH,f,seit?HH*.86:F.y+F.h*.3);rahmen(F,CB,f);c=o;f?kulF=b:kul=b}return b};
// ===== Walzen =====
let st=BUCH.dreh();if(S.st?.length===5)st=S.st;
const WZ=BUCH.WALZEN.map((w,i)=>({w,n:w.length,p:st[i],z:'steht',t:0,ziel:st[i],v:0,buch:0,heiss:0}));
let t=0,tempoZ=1,uhren=[],hopp=false,laeuft=false,auto=false,zeig=null,zyk=0,voll=[0,0,0,0,0],vollS=null,anzK=konto(),zielK=anzK,anzG=0,zielG=0,ruckel=0,blitz=0,teile=[],feier=null,intro=null,freiBild=S.frei?1:0,ende=null;
const warte=(ms,fest)=>new Promise(r=>{uhren.push({t:ms/1000,r,fest})});
const feldJetzt=()=>BUCH.feld(WZ.map(w=>((Math.round(w.p)%w.n)+w.n)%w.n));
const aus=u=>1+2.550*(u-1)**3+1.550*(u-1)**2; // schwingt leicht über
async function walzen(ziel){
  const f=BUCH.feld(ziel),tu=S.turbo?1:0;SND.start();let b=0;const plan=[];
  for(let i=0,z=tu?.24:.62;i<5;i++){const heiss=b>=2;if(heiss)z+=tu?.9:1.350;plan.push([z,heiss]);z+=tu?.07:.23;b+=f[i].filter(s=>s==='buch').length}
  let buecher=0;hopp=false;
  WZ.forEach((w,i)=>{w.z='start';w.t=-i*(tu?0:.035);w.ziel=ziel[i];w.buch=0;w.heiss=0});
  const s0=t;let gesp=-1;
  for(let i=0;i<5;i++){const w=WZ[i],[z,heiss]=plan[i];
    if(heiss&&!hopp){w.heiss=1;if(gesp<i-1||gesp<0)SND.spannung(tu?.9:1.350);gesp=i}
    while(t-s0<z&&!(hopp&&t-s0>.16))await warte(12,1);
    if(hopp)await warte(45,1);
    w.z='bremst';w.t=0;w.von=w.ziel+3+(w.p-Math.floor(w.p));w.p=w.von;w.dauer=tu?.24:.4;
    await warte(tu?90:170,1);SND.halt(i);w.heiss=0;const n=f[i].filter(x=>x==='buch').length;if(n){buecher+=n;if(buecher<3||i<5)SND.buch(buecher);w.buch=1;const r=f[i].indexOf('buch');funken(F.x+(i+.5)*CB,F.y+(r+.5)*CH,14,'#ffd24a')}
  }
  while(WZ.some(w=>w.z!=='steht'))await warte(12,1);
  WZ.forEach((w,i)=>w.p=ziel[i]);return f}
function walzenLauf(dt){for(const w of WZ){if(w.z==='steht')continue;w.t+=dt;if(w.z==='start'){if(w.t<0)continue;const u=min(1,w.t/.13);w.p+=dt*2.600*(1-u)*(u<1?1:0);if(u>=1){w.z='rollt';w.v=8}}else if(w.z==='rollt'){w.v=min(S.turbo?44:30,w.v+dt*170);w.p-=w.v*dt;if(w.p<-1e4)w.p+=w.n*400}else if(w.z==='bremst'){const u=min(1,w.t/w.dauer);w.p=mix(w.von,w.ziel,aus(u));if(u>=1){w.p=w.ziel;w.z='steht'}}}}
// ===== Teilchen =====
const funken=(x,y,n,k)=>{if(RM)n=min(n,4);for(let i=0;i<n;i++){const q=Math.random()*TAU,v=60+Math.random()*170;teile.push({x,y,vx:cos(q)*v,vy:sin(q)*v-60,g:260,l:.5+Math.random()*.5,t:0,a:'funke',k,r:2+Math.random()*4})}};
const regen=n=>{if(RM)n=Math.ceil(n/6);for(let i=0;i<n&&teile.length<240;i++)teile.push({x:Math.random()*W,y:-20-Math.random()*HH*.5,vx:(Math.random()-.5)*40,vy:140+Math.random()*180,g:150,l:4,t:0,a:Math.random()<.4?'blatt':'muenze',w:Math.random()*TAU,dw:3+Math.random()*7,r:8+Math.random()*7})};
function teilchen(dt){teile=teile.filter(p=>(p.t+=dt)<p.l&&p.y<HH+40);for(const p of teile){p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(p.a==='funke'){c.globalAlpha=1-p.t/p.l;funkel(p.x,p.y,p.r*1.600,p.k)}
  else if(p.a==='muenze'){const q=cos(p.w+p.t*p.dw);el(p.x,p.y,max(1.500,abs(q)*p.r)+1.300,p.r+1.300,INK);el(p.x,p.y,max(1.200,abs(q)*p.r),p.r,q>0?'#ffd24a':'#e89a1a');if(abs(q)>.5)at(p.x,p.y+p.r*.5,[abs(q)*p.r*.02,p.r*.02],()=>latte(0))}
  else at(p.x,p.y,p.r/34,()=>{c.rotate(p.w+p.t*p.dw*.5);blatt()});c.globalAlpha=1}}
// ===== Gewinne =====
const NAMEN=[[10,'LATTE!'],[25,'DOPPELLATTE!'],[60,'GRAND LATTE!'],[200,'LATTENVERSUM!']];
async function zaehle(n,ms){const a=anzG;zielG=a+n;const s=t;zielK+=n;let l=0;while(t-s<ms/1000&&!hopp){const u=(t-s)/(ms/1000);anzG=a+n*u;anzK=zielK-n*(1-u);if(t-l>.055){SND.zaehl(u);l=t}anzeige();await warte(10,1)}anzG=zielG;anzK=zielK;anzeige()}
async function grosserGewinn(n,E){const x=n/E,name=NAMEN.findLast(q=>x>=q[0]);if(!name)return false;hopp=false;feier={n:0,name:name[1],t:0,x};SND.gross();ruckel=RM?0:.5;blitz=.8;const l=x>=60?5200:x>=25?3900:2800,s=t,a=anzG;zielG=a+n;zielK+=n;let z=0;
  while(t-s<l/1000&&!hopp){const u=(t-s)/(l/1000);feier.n=n*(1-(1-u)**2);anzG=a+feier.n;anzK=zielK-n+feier.n;if(t-z>.07){SND.zaehl(u);z=t;regen(x>=25?5:3)}if(x>=25&&u>.33&&u<.34)SND.gross();anzeige();await warte(10,1)}
  feier.n=n;anzG=zielG;anzK=zielK;anzeige();funken(W/2,HH*.42,30,'#ffe58a');hopp=false;await warte(1300);feier=null;return true}
async function zeige(f,w,E){
  // Linien und Bücher
  const normal=w.treffer.reduce((a,q)=>a+q.g,0)+w.streu,F10=E/10;hopp=false;
  if(normal){zeig={treffer:w.treffer,streu:w.streu,f,alle:1};zyk=0;const x=normal/10;if(x>=10&&!w.fuell)await grosserGewinn(normal*F10,E);else{x>=2?SND.gewinn():x>=1?SND.klein():SND.mini();await zaehle(normal*F10,(x<1?180:clamp(260+x*170,300,1700))*(S.turbo?.45:1));await warte(S.turbo?140:x<1?260:420)}zeig.alle=0;if(w.treffer.length>1&&(S.frei||auto)&&!S.turbo&&!w.fuell)await warte(500)}
  if(w.fuell){hopp=false;zeig=null;vollS=w.fuell.s;for(const i of w.fuell.walzen){SND.wachs(i);const s=t;while(t-s<.36){voll[i]=min(1,(t-s)/.34);await warte(10,1)}voll[i]=1;ruckel=RM?0:.16;funken(F.x+(i+.5)*CB,F.y+F.h/2,18,FARBE[vollS]);if(!hopp)await warte(S.turbo?30:110)}
    zeig={fuell:w.fuell,treffer:[],f,alle:1};const n=w.fuell.g*F10;if(w.fuell.g/10>=10)await grosserGewinn(n,E);else{SND.gewinn();await zaehle(n,S.turbo?600:1300)}await warte(S.turbo?200:600);zeig=null;const s=t;while(t-s<.2){for(const i of w.fuell.walzen)voll[i]=1-(t-s)/.2;await warte(10,1)}voll=[0,0,0,0,0]}
}
function rekord(x){x=Math.floor(x);if(x<=S.best)return;S.best=x;sichern();if(x>=20&&window.BOARD)try{BOARD.result(document.createElement('div'),'casino','mal',x)}catch{}}
// ===== Eine Runde: Der Ausgang steht fest und ist verbucht, bevor sich etwas dreht =====
async function drehung(){
  const fr=S.frei,gr=!fr&&S.gratis?.n>0,E=jetztE();
  const ziel=BUCH.dreh(),f=BUCH.feld(ziel),w=BUCH.werte(f,fr?.s),g=w.summe*E/10;
  zeig=null;voll=[0,0,0,0,0];anzK=zielK=konto();
  if(!fr){anzG=zielG=0;if(gr)S.gratis.n--;else{anzK=zielK=anzK-E}}
  if(fr){fr.n--;fr.ges++;fr.sum+=g;if(w.frei&&fr.ges+fr.n<BUCH.MAXFREI)fr.n+=BUCH.FREI}
  else if(w.frei)S.frei={n:BUCH.FREI,s:BUCH.lose(),e:E,sum:g,ges:0,neu:1};
  S.st=ziel;S.n++;buche((fr||gr?0:-E)+g);anzeige();
  await walzen(ziel);await zeige(f,w,E);
  return{f,w,g,E}}
async function spielen(){
  if(laeuft){hopp=true;for(const u of uhren)if(!u.fest)u.t=0;return}
  audio();if(intro||ende)return;
  if(!S.frei&&!(S.gratis?.n>0)&&konto()<einsatz()){const e=wahl().filter(q=>q<=konto()).at(-1);if(e){S.e=wahl().indexOf(e);sichern();anzeige();SND.klick();return}auto=false;SND.leer();leer();return}
  laeuft=true;risiko(0);knoepfe();
  try{
    if(!S.frei){const r=await drehung();if(!S.frei){rekord(r.g/r.E);if(r.g&&!auto)risiko(r.g)}else await warte(500)}
    if(S.frei)await freispiele()
  }finally{laeuft=false;knoepfe()}
  if(auto){await warte(zeig?(S.turbo?300:750):(S.turbo?80:260),1);if(auto&&!laeuft&&!offen())spielen()}
}
async function freispiele(){
  const F0=S.frei;
  if(F0.neu){SND.tor();zeig=null;intro={t:0,s:F0.s,blatt:0,zeigt:null,fertig:0};knoepfe();
    // Blättern, bis das Buch beim ausgelosten Zeichen stehen bleibt
    await warte(900);hopp=false;const Z=BUCH.Z.slice(1);let v=.07,i=Math.floor(Math.random()*9);
    while(v<.42){intro.zeigt=Z[i++%9];SND.seite();const s=t;while(t-s<v){intro.blatt=(t-s)/v;await warte(8,1)}v*=hopp?1.6:1.115}
    intro.zeigt=F0.s;intro.blatt=0;intro.fertig=.001;SND.gewinn();blitz=.5;funken(W/2,HH*.44,34,FARBE[F0.s]);await new Promise(r=>{intro.weiter=r;setTimeout(r,auto?1800:6000)});F0.neu=0;sichern();intro=null}
  audio();musik(1);anzG=zielG=F0.sum;anzeige();
  while(S.frei.n>0){const vor=S.frei.n;knoepfe();await warte(S.turbo?120:420,1);const r=await drehung();if(S.frei.n>=vor+BUCH.FREI-1){SND.tor();feier={mehr:1,t:0};funken(W/2,HH*.42,34,'#ffd24a');await warte(1700);feier=null}await warte(r.g?(S.turbo?120:320):60)}
  const sum=S.frei.sum,E=S.frei.e;zeig=null;musik(0);await warte(300);ende={n:0,ziel:sum,x:sum/E,t:0};SND.gross();const s=t;hopp=false;while(t-s<2.400&&!hopp){ende.n=sum*(1-(1-(t-s)/2.400)**2);if(Math.random()<.5)regen(2);await warte(10,1)}ende.n=sum;await new Promise(r=>{ende.weiter=r;setTimeout(r,auto?2200:7000)});ende=null;S.frei=null;sichern();rekord(sum/E);anzK=zielK=konto();anzeige();knoepfe()}
// ===== Zeichnen =====
const mitte=(w,r)=>[F.x+(w+.5)*CB,F.y+(r+.5)*CH];
function feuer(x,y,s){glow(x,y-14*s,58*s,'#ff9a3a',.55+.1*sin(t*9+x));for(let i=0;i<(RM?4:11);i++){const u=(t*1.300+i/11+hash(i+x))%1,q=sin(t*5+i*2+x)*5*s*u;c.globalAlpha=(1-u)*.9;el(x+q+(hash(i)-.5)*13*s*(1-u),y-u*46*s,(9-7*u)*s,(12-8*u)*s,u<.16?'#fff0a0':u<.5?'#ffab1a':'#ff4a14')}c.globalAlpha=1;pa(`M${x-13*s},${y-2*s} L${x+13*s},${y-2*s} L${x+7*s},${y+13*s} L${x-7*s},${y+13*s}Z`,GOLD(x-13*s,y,x+13*s,y+13*s),INK,2*s);rr(x-3*s,y+12*s,6*s,34*s,2,'#7a4418',INK,2*s)}
function altar(){const {x,y,s}=ALTAR,f=S.frei&&!S.frei.neu;
  // Wenig Platz: nur der Schriftzug oder nur die Zahl der Freispiele
  if(!seit&&s<1.050){if(f){at(x-70,y,1,()=>c.drawImage(symPic(S.frei.s,70,D),-45,-45,91,91));txt(S.frei.n+'',x+34,y-6,46,GOLD(x,y-26,x+70,y+20),8);txt('FREISPIELE',x+34,y+27,13,'#fff6d8',4)}else{const z=clamp(s*62,20,min(46,W*.118));txt('BUCH DER',x,y-z*.62,z*.56,'#fff6d8',z*.2);txt('LATTEN',x,y+z*.2,z*1.220,GOLD(0,y-z*.4,0,y+z*.8),z*.3)}return}
  if(!f){const z=seit?26:clamp(W*.118,30,64)*min(1,s);
    at(x,y+sin(t*1.300)*3*s,s,()=>{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<10;i++){const q=i*TAU/10+t*.12;c.beginPath();c.moveTo(0,14);c.lineTo(cos(q-.1)*125,14+sin(q-.1)*125);c.lineTo(cos(q+.1)*125,14+sin(q+.1)*125);c.fillStyle=rad(0,14,120,'#ffe58a66','#ffe58a00');c.fill()}c.restore();at(0,26,.98,()=>c.drawImage(symPic('buch',120,D*s),-78,-78,156,156))});
    const Y=y-70*s,zz=min(z,W*.8/7.200);c.save();txt('BUCH DER',x,Y-zz*.12,zz*.56,'#fff6d8',zz*.2);txt('LATTEN',x,Y+zz*.66,zz*1.220,GOLD(0,Y,0,Y+zz*1.250),zz*.3);c.restore();
    for(const d of [-1,1])feuer(x+d*min(W*.36,125*s),y+34*s,s*.95)}
  else at(x,y+6*s,s*.98,()=>{const F0=S.frei,q=.7+sin(t*2.400)*.02;buchOffen(()=>{c.drawImage(symPic(F0.s,84*q,D*s*1.200),-84*q*.65,-84*q*.65,84*q*1.300,84*q*1.300)},()=>{txt(F0.n+'',0,-8,passt(F0.n+'',70,46),'#8a0a1e');txt('FREISPIELE',0,28,passt('FREISPIELE',78,14),'#5a2a10')})})}
function zeichneWalzen(){const frei=S.frei&&!S.frei.neu,tr=zeig&&!zeig.alle&&!zeig.fuell&&(zeig.treffer.length+(zeig.streu?1:0))>1?Math.floor(zyk/1.150)%(zeig.treffer.length+(zeig.streu?1:0)):-1;
  // Welche Felder leuchten
  const an=new Set();if(zeig){zeig.treffer.forEach((q,i)=>{if(tr<0||tr===i)for(let w=0;w<q.n;w++)an.add(w+','+BUCH.LINIEN[q.l][w])});if(zeig.streu&&(tr<0||tr===zeig.treffer.length))zeig.f.forEach((z,w)=>z.forEach((s,r)=>s==='buch'&&an.add(w+','+r)))}
  c.save();c.beginPath();c.rect(F.x,F.y,F.b,F.h);c.clip();
  const grund=pic('w'+(frei?1:0),CB,F.h,(b,h)=>walzenGrund(b,h,frei),D),gz=min(CB,CH*.95);
  for(let i=0;i<5;i++){const w=WZ[i],x=F.x+i*CB,ip=Math.floor(w.p),fr=w.p-ip,schnell=w.z==='rollt'&&w.v>16;c.drawImage(grund,x,F.y,CB,F.h);
    for(let r=-1;r<4;r++){const s=w.w[(((ip+r)%w.n)+w.n)%w.n],X=x+CB/2,Y=F.y+(r-fr+.5)*CH,b=symPic(s,gz,D),G=gz*1.300,hell=an.has(i+','+r)&&w.z==='steht';
      if(schnell){c.globalAlpha=.3;c.drawImage(b,X-G/2,Y-G*.95,G,G*1.500);c.globalAlpha=.6;c.drawImage(b,X-G/2,Y-G*.62,G,G*1.240);c.globalAlpha=1}
      else{let k=1;if(zeig&&!hell&&!zeig.fuell)c.globalAlpha=.34;if(hell){k=1.060+.07*sin(zyk*8);glow(X,Y,CB*.8,FARBE[s],.5+.2*sin(zyk*8))}else if(w.buch&&s==='buch'&&w.z==='steht'){k=1.030+.04*sin(t*6);glow(X,Y,CB*.7,'#ffd24a',.5)}
        c.drawImage(b,X-G*k/2,Y-G*k/2,G*k,G*k);c.globalAlpha=1}}
    if(voll[i]>0){const r=max(0,feldJetzt()[i].indexOf(vollS)),u=voll[i],y0=F.y+mix(r*CH,0,u),y1=F.y+mix((r+1)*CH,F.h,u);c.save();c.beginPath();c.rect(x+1,y0,CB-2,y1-y0);c.clip();c.fillStyle=lin(x,0,x+CB,0,'#7a3a08','#ffd24a',[.5,'#fff2b8'],'#ffc22a','#7a3a08');c.fillRect(x,F.y,CB,F.h);const G=gz*1.300*(1+.03*sin(t*7+i));for(let q=0;q<3;q++)c.drawImage(symPic(vollS,gz,D),x+CB/2-G/2,F.y+(q+.5)*CH-G/2,G,G);c.restore();rr(x+2,y0+1,CB-4,y1-y0-2,6,null,INK,5);rr(x+2,y0+1,CB-4,y1-y0-2,6,null,'#ffe58a',2.500)}
    if(w.heiss){const q=.5+.5*sin(t*16);rr(x+2,F.y+2,CB-4,F.h-4,8,null,`rgba(255,210,74,${.6+q*.4})`,4+q*3);glow(x+CB/2,F.y+F.h/2,CB*1.500,'#ffb02a',.35+.25*q)}}
  c.drawImage(pic('sch',8,F.h,(b,h)=>{c.fillStyle=lin(0,0,0,h,'#000000a0',[.13,'#0000'],[.87,'#0000'],'#000000a0');c.fillRect(0,0,b,h)}),F.x,F.y,F.b,F.h);
  for(let i=1;i<5;i++){const x=F.x+i*CB;ln(INK,5,x,F.y,x,F.y+F.h);ln('#e8a83a',1.800,x,F.y,x,F.y+F.h)}
  // Linien
  if(zeig){const L=zeig.fuell?BUCH.LINIEN.map((_,i)=>i).filter(i=>i===Math.floor(zyk*9)%10):zeig.treffer.filter((_,i)=>tr<0||tr===i).map(q=>q.l);
    for(const l of L){const p=BUCH.LINIEN[l].map((r,w)=>mitte(w,r)),q=[[F.x,p[0][1]],...p,[F.x+F.b,p[4][1]]].flat(),u=min(1,zyk*3);c.save();c.beginPath();c.rect(F.x,F.y,F.b*(tr<0?u:1),F.h);c.clip();ln(INK,8,...q);ln(LFARBE[l],4.500,...q);ln('#ffffffcc',1.500,...q);c.restore()}
    if(tr>=0||zeig.treffer.length+(zeig.streu?1:0)===1&&!zeig.alle){const q=zeig.treffer[max(0,tr)],n=q&&!(tr===zeig.treffer.length)?q.g:zeig.streu,E=jetztE(),[x,y]=q&&tr!==zeig.treffer.length?mitte(min(2,q.n-1),BUCH.LINIEN[q.l][min(2,q.n-1)]):mitte(2,1);txt(fmt(n*E/10),x,y+CH*.3,clamp(CB*.3,17,34),'#fff',clamp(CB*.09,5,9))}}
  c.restore();
}
function abdunkeln(a){c.fillStyle=`rgba(10,4,24,${a})`;c.fillRect(0,0,W,HH)}
const strahlen=(x,y,r,k,n=16)=>{c.save();c.globalCompositeOperation='lighter';for(let i=0;i<n;i++){const q=i*TAU/n+(RM?0:t*.25);c.beginPath();c.moveTo(x,y);c.lineTo(x+cos(q-.09)*r,y+sin(q-.09)*r);c.lineTo(x+cos(q+.09)*r,y+sin(q+.09)*r);c.fillStyle=rad(x,y,r,k+'66',k+'00');c.fill()}c.restore()};
const auf=u=>u<1?1+2.700*(u-1)**3+1.700*(u-1)**2:1;
function zeichnen(dt){
  c=g2;c.setTransform(D,0,0,D,0,0);c.save();if(ruckel>0){ruckel-=dt;c.translate((Math.random()-.5)*9*ruckel*2,(Math.random()-.5)*9*ruckel*2)}
  const ziel=S.frei&&!S.frei.neu?1:0;freiBild+=clamp(ziel-freiBild,-dt*2.200,dt*2.200);
  c.drawImage(kulisse(freiBild>=.5),0,0,W,HH);if(freiBild>0&&freiBild<1){const o=freiBild<.5?freiBild*2:2-freiBild*2;c.fillStyle=`rgba(255,240,200,${o})`;c.fillRect(0,0,W,HH)}
  altar();zeichneWalzen();
  // Glanz auf dem Rahmen
  if(!RM){const u=(t*.22)%1;if(u<.5){c.save();c.beginPath();c.rect(F.x-CB*.16,F.y-CB*.29,F.b+CB*.32,CB*.2);c.clip();const x=F.x+F.b*(u*2.600-.15);c.fillStyle=lin(x-40,0,x+40,0,'#fff0','#ffffffaa','#fff0');c.fillRect(x-40,F.y-CB*.3,80,CB*.24);c.restore()}}
  if(intro){intro.t+=dt;const a=min(1,intro.t*2.500);abdunkeln(.74*a);const s=min(W/250,HH/420,2.600)*auf(min(1,intro.t/.5)),x=W/2,y=HH*.47;strahlen(x,y,max(W,HH)*.6,intro.fertig?FARBE[intro.s]:'#ffd24a');
    txt('10 FREISPIELE',x,y-88*s-10,passt('10 FREISPIELE',min(W*.88,560),62),GOLD(0,y-88*s-40,0,y-88*s+20),9);
    at(x,y,s,()=>{const z=intro.zeigt,bild=q=>z&&c.drawImage(symPic(z,84,D*min(2,s)),-42*1.300*q,-42*1.300*q,84*1.300*q,84*1.300*q);buchOffen(()=>bild(intro.fertig?.98+.05*sin(t*6):.92),()=>{if(intro.fertig)for(let q=0;q<3;q++)at(0,-32+q*30,.31,SYM[z])},intro.blatt)});
    if(intro.fertig){intro.fertig+=dt;if(intro.fertig>.5)txt('TIPPEN',x,y+98*s,20+sin(t*5),'#fff6d8',6)}}
  if(feier){feier.t+=dt;abdunkeln(.66*min(1,feier.t*5));const x=W/2,y=HH*.4,k=auf(min(1,feier.t/.42));strahlen(x,y,max(W,HH)*.6,'#ffd24a');
    if(feier.mehr)at(x,y,k,()=>{txt('+10',0,-10,96,GOLD(0,-52,0,32),14);txt('FREISPIELE',0,58,passt('FREISPIELE',W*.8,38),'#fff6d8',8)});
    else at(x,y,k*(1+.02*sin(t*9)),()=>{const z=passt(feier.name,min(W*.9,760),72);txt(feier.name,0,-z*.9,z,GOLD(0,-z*1.350,0,-z*.45),z*.2);txt(fmt(feier.n),0,z*.45,passt(fmt(feier.n),W*.8,64),'#fff',11);txt('× '+fmt(Math.floor(feier.x)),0,z*.45+56,26,'#ffd24a',7)})}
  if(ende){ende.t+=dt;abdunkeln(.7*min(1,ende.t*4));const x=W/2,y=HH*.42,k=auf(min(1,ende.t/.45));strahlen(x,y,max(W,HH)*.6,'#ff9aff');at(x,y,k,()=>{at(0,-112,1.150,()=>c.drawImage(symPic('buch',100,D*1.200),-65,-65,130,130));txt('FREISPIELE',0,-26,passt('FREISPIELE',W*.8,42),GOLD(0,-46,0,-6),9);txt(fmt(ende.n),0,38,passt(fmt(ende.ziel),W*.82,68),'#fff',12);txt('× '+fmt(Math.floor(ende.x)),0,92,28,'#ffd24a',7)})}
  teilchen(dt);if(blitz>0){blitz-=dt*2;c.fillStyle=`rgba(255,250,225,${max(0,blitz)*.6})`;c.fillRect(0,0,W,HH)}
  c.restore()}
let vorher=0;function bild(z){const dt=min(.05,(z-vorher)/1000||.016);vorher=z;if(document.hidden){requestAnimationFrame(bild);return}t+=dt;zyk+=dt;walzenLauf(dt);const f=uhren;uhren=[];for(const u of f){u.t-=dt;if(u.t<=0)u.r();else uhren.push(u)}zeichnen(dt);requestAnimationFrame(bild)}
// ===== Bedienung =====
function anzeige(){$('k').textContent=fmt(anzK);$('g').textContent=anzG?fmt(anzG):'–';const gr=!S.frei&&S.gratis?.n>0;$('e').textContent=fmt(jetztE());$('ew').textContent=gr?S.gratis.n+' × gratis':'Einsatz'}
function knoepfe(){const zu=laeuft||!!S.frei||S.gratis?.n>0;$('min').disabled=zu||S.e<=0;$('plus').disabled=zu||S.e>=wahl().length-1;$('auto').classList.toggle('an',auto);$('turbo').classList.toggle('an',!!S.turbo);$('dreh').classList.toggle('laeuft',laeuft);$('tab').disabled=laeuft;anzeige()}
let rz=0;function risiko(n){rz=n;$('risiko').hidden=!n}
const box=$('box'),offen=()=>!box.hidden,zu=()=>{box.hidden=true;box.innerHTML='';knoepfe()};
function dialog(h,k){box.innerHTML='<article class="'+(k||'')+'"><button class="x" aria-label="Schliessen">✕</button>'+h+'</article>';box.hidden=false;box.querySelector('.x').onclick=()=>{SND.klick();zu()};box.onclick=e=>{if(e.target===box)zu()}}
const url=(s,g=96)=>{const o=c,b=symPic(s,g,2);c=o;return b.toDataURL()};
function tabelle(){const E=jetztE()/10,z=(s,n)=>'<div class="z"><img alt="" src="'+url(s)+'"><p>'+(S.frei?.s===s?BUCH.FUELL[s].map(g=>g*10):BUCH.GEW[s]).map((g,i)=>g?'<span><i>'+(i+2)+'</i>'+fmt(g*E)+'</span>':'').reverse().join('')+'</p></div>';
  dialog('<h2>Gewinne</h2><div class="z buch"><img alt="Buch" src="'+url('buch')+'"><p>'+[2,1,0].map(i=>'<span><i>'+(i+3)+'</i>'+fmt(BUCH.STREU[i]*E*10)+'</span>').join('')+'</p><b>Joker<br>3 = 10 Freispiele</b></div><div class="tab">'+BUCH.Z.slice(1).map(z).join('')+'</div><div class="lin">'+BUCH.LINIEN.map((l,i)=>'<svg viewBox="0 0 50 30"><rect width="50" height="30" rx="4"/><polyline points="'+l.map((r,w)=>(5+w*10)+','+(5+r*10)).join(' ')+'" style="stroke:'+LFARBE[i]+'"/></svg>').join('')+'</div><p class="leise">Nur THC-Blüten, nie echtes Geld. Zurück kommen im Schnitt 98 %.</p><button class="gelb" id="rang">Rangliste</button>','breit');
  $('rang').onclick=()=>{SND.klick();dialog('<h2>Bester Gewinn</h2><div id="lb"></div>');window.BOARD?.panel($('lb'),'casino','mal')}}
function leer(){dialog('<h2>Keine Blüten mehr</h2><img class="gross" alt="" src="'+url('eichel',120)+'"><a class="gelb" href="../">In die Stadt</a>')}
// Verdoppeln: eine Karte, Rot oder Schwarz
function verdoppeln(){let n=rz,mal=0,frei=true;const alt=[];risiko(0);audio();
  const mal2=()=>{dialog('<h2>Rot oder Schwarz?</h2><div class="alt">'+alt.map(s=>'<img alt="" src="'+url(s,40)+'">').join('')+'</div><div id="karte"><div class="hinten"><img alt="" src="'+url('buch',120)+'"></div><div class="vorn"></div></div><div class="wette"><span><i>jetzt</i>'+fmt(n)+'</span><span><i>doppelt</i>'+fmt(n*2)+'</span></div><div class="zwei"><button class="rot" data-k="r">Rot</button><button class="schwarz" data-k="s">Schwarz</button></div><button class="gelb" id="nimm">Nehmen</button>','karten');
    $('nimm').onclick=()=>{SND.klick();zu()};box.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{if(!frei)return;frei=false;box.querySelectorAll('button').forEach(q=>q.disabled=true);
      const rot=BUCH.zufall(2)===0,s=(rot?['rose','schelle']:['schilte','eichel'])[BUCH.zufall(2)],ok=(b.dataset.k==='r')===rot;buche(ok?n:-n);const v=box.querySelector('.vorn');v.className='vorn '+(rot?'r':'s');v.innerHTML='<img alt="'+(rot?'Rot':'Schwarz')+'" src="'+url(s,120)+'">';$('karte').classList.add('um');SND.karte();
      setTimeout(()=>{alt.push(s);mal++;if(ok){n*=2;SND.ja();anzG=zielG=n;anzK=zielK=konto();anzeige();if(mal<5)setTimeout(()=>{frei=true;mal2()},1000);else setTimeout(zu,1500)}else{SND.nein();anzG=zielG=0;anzK=zielK=konto();anzeige();setTimeout(zu,1500)}},520)})};mal2()}
const druck=(k,f)=>$(k).onclick=()=>{audio();f()};
druck('dreh',()=>{if(auto&&laeuft){auto=false;knoepfe();return}weiter()||spielen()});
druck('min',()=>{S.e=max(0,min(S.e,wahl().length-1)-1);SND.klick();sichern();risiko(0);knoepfe()});druck('plus',()=>{S.e=min(wahl().length-1,S.e+1);SND.klick();sichern();risiko(0);knoepfe()});
druck('auto',()=>{auto=!auto;SND.klick();knoepfe();if(auto&&!laeuft)spielen()});druck('turbo',()=>{S.turbo=S.turbo?0:1;SND.klick();sichern();knoepfe()});druck('tab',()=>{SND.klick();tabelle()});druck('risiko',()=>{SND.klick();verdoppeln()});
const tonBild=()=>{$('ton').classList.toggle('aus',!ton);$('ton').setAttribute('aria-pressed',ton)};druck('ton',()=>{ton=!ton;try{localStorage.lattesound=ton?'on':'off'}catch{}if(mg)mg.gain.value=ton?.55:0;tonBild();SND.klick()});
const weiter=()=>{const w=intro?.fertig>.3?intro.weiter:ende&&ende.t>.6?(ende.n<ende.ziel?(hopp=true,null):ende.weiter):null;if(w){w();return true}if(intro||ende||feier){hopp=true;for(const u of uhren)if(!u.fest)u.t=0;return true}return false};
cv.addEventListener('pointerdown',()=>{audio();if(!weiter()&&laeuft)spielen()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&offen())zu();else if((e.key===' '||e.key==='Enter')&&!offen()&&(e.target===document.body||e.target===cv||e.target.id==='dreh')){e.preventDefault();if(!e.repeat)$('dreh').click()}});
addEventListener('resize',flaeche);document.addEventListener('visibilitychange',()=>{if(document.hidden){auto=false;ac?.suspend?.()}else{if(altF)return location.reload();ac?.resume?.();if(!laeuft){anzK=zielK=konto();knoepfe()}}});addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
(async()=>{tonBild();anzeige();await document.fonts.load('40px "Dela Gothic One"','LATTE 0123').catch(()=>{});flaeche();knoepfe();requestAnimationFrame(bild);window.READY=1;
  // Unterbrochene Freispiele gehen weiter
  if(S.frei){if(!S.frei.neu){anzG=zielG=S.frei.sum;anzeige()}laeuft=true;knoepfe();await warte(700);try{await freispiele()}finally{laeuft=false;knoepfe()}}})();
