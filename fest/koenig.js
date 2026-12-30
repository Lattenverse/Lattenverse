// Dreikönigskuchen am 6. Januar, jedes Jahr: Popup beim Öffnen, sieben Brote, jeder Bewohner wählt sich eines aus. Läuft in der Stadt-Engine von index.html.
// Wer zuerst greift, hat das Brot: Der Griff geht sofort ins Profil und wird geprüft, bevor das Brot aufbricht (greifen, staerker).
// Ob der König drin ist, entscheidet sich erst beim Aufbrechen: Chance 1 zu «so viele haben noch nicht gegessen». Vorher weiss es niemand, und einen König gibt es sicher.
// Hat um 20 Uhr noch keiner den König, geht er an einen, der schon gegessen hat (los_, auf allen Geräten gleich).
// Stand: S.dk = {j Jahr, d 6 bis 20 Uhr, 7 später, k König, b Brot, t Griff in ms, f Griff bestätigt, e gegessen, h alter Kopf}, im Profil dk:[j,d,k,b,t,f]. Ansehen: ?probe=koenig (nichts wird gespeichert).
window.KOENIG=(()=>{
'use strict';
const PROBE=new URLSearchParams(location.search).get('probe')==='koenig',BIS=8,REICH=12,NG='#ffd24a',RB=112;
let P=null,R=null,auto=false,zeigt='',geprueft=0;
const datum=()=>{const d=new Date(Date.now()+36e5);return PROBE?{j:2027,m:0,g:6,h:12}:{j:d.getUTCFullYear(),m:d.getUTCMonth(),g:d.getUTCDate(),h:d.getUTCHours()}};
const kuchen=()=>{const d=datum();return d.m===0&&d.g>=6&&d.g<=BIS},reich=()=>{const d=datum();return d.m===0&&d.g>=6&&d.g<=REICH},spaet=()=>{const d=datum();return d.g>6||d.h>=20};
const lies=v=>Array.isArray(v)&&v.length===6&&v.every(Number.isInteger)&&v[0]>2026&&v[0]<2100&&(v[1]===6||v[1]===7)&&(v[2]===0||v[2]===1)&&v[3]>=0&&v[3]<7&&v[4]>0&&(v[5]===0||v[5]===1)?v:null;
const mein=()=>PROBE?P:S?.dk?.j===datum().j?S.dk:null,melden=()=>S?.dk?.j?{dk:[S.dk.j,S.dk.d,S.dk.k?1:0,S.dk.b,S.dk.t,S.dk.f?1:0]}:{};
// ===== Wer ist König? =====
const los_=k=>{let h=2166136261;for(const z of k+'|koenig|'+datum().j){h^=z.charCodeAt(0);h=Math.imul(h,16777619)}h^=h>>>15;h=Math.imul(h,2246822507);h^=h>>>13;return h>>>0};
const PROBENACHBARN=['Lia','Max','Zoe','Tim','Eva','Udo'].map((n,i)=>({key:'probe'+i,n,f:'latte',c:npcD(i*7+1),sitz:i<3?i:i+1,at:9e9,dk:i<2?[2027,6,0,i*3,1,1]:null}));
const andere=()=>PROBE?PROBENACHBARN:bewohner;
// Wer seit einer Woche nicht mehr da war, zählt bei der Ziehung nicht mit
const wach=n=>n.at>Date.UTC(datum().j,0,6)/1000-7*86400,offen=n=>n.dk?.[0]===datum().j;
const kleinste=l=>l.sort((a,b)=>los_(a.key)-los_(b.key))[0]||null;
function alle(){const m=mein();return[...andere().map(n=>({...n,k:offen(n)&&n.dk[2]===1,d:offen(n)?n.dk[1]:0,b:offen(n)?n.dk[3]:-1,ich:false})),{key:NETZ?.me||'ich',n:NETZ?.clean(lsG('latte-name'))||'Du',ich:true,sitz:PROBE?3:meinP(),k:!!m?.k,d:m?m.d:0,b:m?m.b:-1,at:9e9}]}
function wer(){if(!reich())return null;const l=alle();return kleinste(l.filter(q=>q.k))||(spaet()?kleinste(l.filter(q=>q.d===6)):null)}
function ziehen(){if(PROBE)return Math.random()<1/3;if(wer())return false;return spaet()||Math.random()<1/(1+alle().filter(q=>!q.ich&&!q.d&&wach(q)).length)}
const titel=(key,n)=>{const k=reich()&&!PROBE?wer():null;return k&&(k.key===key||k.ich&&key==='ich')?'König '+n:n};
// ===== Krone: kommt als normales Kopfteil auf die Figur, so sehen sie alle überall =====
function kroenen(){if(PROBE)return;S.dk.k=1;S.kl=S.kl||[];if(S.ich==null&&S.figur!=='becher'){const v=VOR[S.figur]||VOR.latte;TEIL.forEach(([k],i)=>{if(PREIS[k]?.[v[i]]&&!S.kl.includes(k+v[i]))S.kl.push(k+v[i])});S.ich=[...v]}if(S.ich){if(S.ich[IX.hut]!==3)S.dk.h=S.ich[IX.hut];S.ich=[...S.ich];S.ich[IX.hut]=3}if(!S.kl.includes('hut3'))S.kl.push('hut3');save();profil();hud();spielerLaufen()}
function abdanken(){if(PROBE||S?.dk?.h==null||reich())return;if(S.ich?.[IX.hut]===3){S.ich=[...S.ich];S.ich[IX.hut]=S.dk.h}delete S.dk.h;save();profil();hud();spielerLaufen()}
// ===== Bilder =====
const krone=(x,y,s)=>at(x,y,s,()=>{pa('M-22,12 L-27,-15 L-12,-1 L0,-21 L12,-1 L27,-15 L22,12Z',lin(-24,-18,20,14,'#fff0a0',NG,[.55,'#ffc02a'],'#c8860e'),INK,3);rr(-22,8,44,9,2.500,INK);rr(-20,9.500,40,6,1.500,'#ffdf6a');for(const [a,b,k] of [[-27,-16,'#e0143c'],[0,-22,'#3ac8ff'],[27,-16,'#e0143c']]){el(a,b,5,5,INK);el(a,b,3.300,3.300,k)}for(const a of [-12,0,12])el(a,12.500,2.200,2.200,a?'#e0143c':'#3ae08a')});
const figur=()=>{el(0,1,17,5,'#00000040');pa('M-15,0 C-16,-20 -8,-30 0,-30 C8,-30 16,-20 15,0 Q0,6 -15,0Z',lin(-14,0,14,0,'#ffe98a','#ffcf3a','#b8780c'),INK,2.600);pa('M-3,-28 L-5,1 L5,1 L3,-28Z','#fff6d0');el(0,-38,11,11,INK);el(0,-38,9,9,'#ffdcae');el(-3.300,-38.500,1.500,1.900,INK);el(3.300,-38.500,1.500,1.900,INK);pa('M-8.500,-36 Q-7,-25 0,-23 Q7,-25 8.500,-36 Q4,-33 0,-33.500 Q-4,-33 -8.500,-36Z','#fff8e8',INK,1.300);pa('M-2.500,-31.500 Q0,-29.500 2.500,-31.500',null,'#c4162c',1.500);krone(0,-51,.46)};
const brot=(n,r)=>{// ein Brötchen aus der Nähe, Hagelzucker drauf
 el(0,r*.12,r*1.040,r*.95,'#3a1a0850');el(0,0,r,r*.9,INK);el(0,0,r-2.600,r*.9-2.600,rad(-r*.3,-r*.42,r*1.500,'#ffd890','#eda23c',[.55,'#c8701c'],'#8a4210'));c.save();c.globalAlpha=.55;el(-r*.28,-r*.4,r*.36,r*.19,'#fff0c8');c.restore();for(let i=0;i<19;i++){const a=hash(i+n*31)*TAU,q=Math.sqrt(hash(i*3+n*7))*r*.72;c.save();c.translate(cos(a)*q,sin(a)*q*.86-r*.06);c.rotate(a*3);rr(-3.600,-2.600,7.200,5.200,1.600,'#8a5a2ab0');rr(-3,-2.600,6,4.200,1.300,'#fffdf4');c.restore()}};
const brotPic=(n,r)=>pic('dk_b'+n+'_'+r,r*2+20,r*2+20,min(3,K*2),()=>{c.translate(0,(r*2+20)/2-0);c.translate(0,-(r+10)+(r+10));brot(n,r)});
const haelfte=(n,r,s)=>{c.save();c.beginPath();c.moveTo(0,-r*1.200);for(let i=0;i<=8;i++)c.lineTo((i%2?5:-5)*r/60,-r+i*r/4);c.lineTo(s*r*1.300,r*1.200);c.lineTo(s*r*1.300,-r*1.200);c.closePath();c.clip();brot(n,r);c.restore();c.beginPath();for(let i=0;i<=8;i++)c.lineTo((i%2?5:-5)*r/60,-r*.88+i*r*.22);for(let i=8;i>=0;i--)c.lineTo(s*(8+sin(i/8*Math.PI)*r*.2)+(i%2?3:-3),-r*.84+i*r*.21);c.closePath();c.fillStyle='#fff0cc';c.fill();c.strokeStyle='#b87a34';c.lineWidth=1.600;c.stroke();for(let i=0;i<7;i++)el(s*(5+hash(i+n)*r*.14),-r*.6+i*r*.19,2.200,1.600,'#e8c88a')};
const kopfD=n=>n.ich?ichD():n.c||VOR[n.f]||VOR.latte;
const kopf=q=>{const d=kopfD(q),g=grossFig(d);return pic('dk_k'+d.join('.'),64,64,min(3,K*2),()=>{el(0,0,30,30,INK);el(0,0,27.500,27.500,q.ich?NG:'#fff7e3');c.beginPath();c.arc(0,0,27,0,TAU);c.clip();at(0,g?82:88,g?1.180:1.450,()=>kerl(d,null,{m:'froh'}))})};
const ORTB=i=>{const a=-Math.PI/2+i/7*TAU;return[cos(a)*RB,sin(a)*RB*.94]};
// ===== Tisch auf dem Platz am Quai =====
const TISCH=[232,1003];
function tisch(){el(0,3,54,24,'#16213c40');for(const s of [-1,1]){rr(s*30-4,-20,8,22,2,INK);rr(s*30-2.500,-20,5,20,1,'#8a5a34')}pa('M-52,-26 L-52,-14 Q-26,4 0,4 Q26,4 52,-14 L52,-26Z','#c4162c',INK,2.400);for(let i=-4;i<5;i++)ln('#ffffff70',3,i*12,-24,i*12,1-abs(i)*2.600);el(0,-26,53,22,INK);el(0,-26,51,20,'#e02a40');el(0,-27,40,15.500,INK);el(0,-28,38.500,14.500,'#a8743c');for(let i=0;i<7;i++){const a=-Math.PI/2+i/7*TAU,x=cos(a)*24,y=-32+sin(a)*9;el(x,y,10.500,8,INK);el(x,y,9,6.600,rad(x-3,y-3,13,'#ffd890','#e0963a','#a85a1c'));for(let j=0;j<4;j++)rr(x-5+hash(i*4+j)*9,y-4+hash(i+j*5)*6,2,1.500,.5,'#fff')}krone(0,-46,.52)}
function inStadt(add){if(!reich())return;if(kuchen())add(...raster(...TISCH),(x,y)=>put(pic('dk_tisch',130,110,min(2.600,K*1.600),()=>{c.translate(0,32);tisch()}),x,y-32))}
// Schilder: Krone über dem Königshaus, Kuchen antippen
function ueber_(){if(mode!=='stadt'||!S)return;if(kuchen()){const [x,y]=zuS(TISCH[0],TISCH[1]),z=cam.z,Y=y-82*z-20+(RM?0:sin(t*3)*2);if(x>-60&&x<W+60&&Y>30&&y<HH){if(!mein()?.e){platte(x,Y,46,40,NG,'#593616');krone(x,Y+1,.62)}blasen.unshift({x,y:y-28*z,w:max(30,56*z),h:max(30,50*z),f:rein})}}
 const k=PROBE?null:wer();if(!k)return;const p=PLATZ[k.ich?meinP()%VP:k.sitz],L=k.ich?S.haus:nachbarn[k.sitz]?.h;if(!p)return;const [a,b]=P3(...p),[x,y]=zuS(a,b),Y=y-(hoch('haus',L||0)+34)*cam.z-(cam.z>.7?26:10)+(RM?0:sin(t*2)*3);if(x<-60||x>W+60||Y<-40||Y>HH+40)return;const s=clamp(cam.z,.55,1.200);if(!RM){c.save();c.translate(x,Y);c.rotate(t*.25);for(let i=0;i<10;i++){c.rotate(TAU/10);c.fillStyle='#ffe27a30';c.beginPath();c.moveTo(0,0);c.lineTo(-7*s,-54*s);c.lineTo(7*s,-54*s);c.fill()}c.restore()}glow(x,Y,52*s,'#ffd24a',.5);krone(x,Y,s)}
// ===== Das Popup =====
// R.ph: 'wahl' Brot aussuchen, 'ganz' gewählt und zum Aufbrechen, 'offen' gebrochen, 'schau' nur anschauen
const hoch_=()=>HH>W,feld=()=>{if(hoch_()){const w=min(W-20,440),h=min(HH-70,w*1.560);return{x:(W-w)/2,y:(HH-h)/2,w,h,cx:w/2,cy:h*.455,m:min((w-14)/424,(h-170)/420)}}const w=min(W-28,760),h=min(HH-20,520);return{x:(W-w)/2,y:(HH-h)/2,w,h,cx:(w-276)/2+6,cy:h/2,m:min((h-18)/424,(w-290)/424)}};
const besetzt=()=>{const B=Array(7).fill(null);for(const q of alle())if(q.b>=0&&(!B[q.b]||q.ich))B[q.b]=q;return B};
function bild(dt){if(!R)return;R.f+=dt;R.w=max(0,R.w-dt*3);const F=feld(),g=RM?1:1-Math.exp(-dt*4),k=R.kam,nah=R.b>=0&&R.ph!=='schau'&&R.ph!=='wahl',[zx,zy]=nah?ORTB(R.b):[0,0],Z={x:zx,y:zy,z:nah?1.750:1};for(const q of ['x','y','z'])k[q]=mix(k[q],Z[q],g);
 if(PROBE&&R.ph==='wahl'&&R.f>R.naechst){R.naechst=R.f+2.500+Math.random()*3;const n=PROBENACHBARN.find(q=>!q.dk),B=besetzt(),fr=[0,1,2,3,4,5,6].filter(i=>!B[i]);if(n&&fr.length>2){n.dk=[2027,6,0,fr[Math.floor(Math.random()*fr.length)],1,1];wahlKarte()}}
 if(R.warte&&R.ok&&R.f>R.bis)brechen();if(!R)return;
 c.setTransform(K,0,0,K,0,0);if(R.hg)c.drawImage(R.hg,0,0,W,HH);c.fillStyle='#0a1226b0';c.fillRect(0,0,W,HH);const u0=RM?1:min(1,R.f*4),s0=.9+.1*(1-(1-u0)**3);
 c.save();c.globalAlpha=u0;c.translate(F.x+F.w/2,F.y+F.h/2);c.scale(s0,s0);c.translate(-F.w/2,-F.h/2);rr(-3,3,F.w+6,F.h+4,29,'#00000060');rr(-3,-3,F.w+6,F.h+6,28,INK);rr(-.5,-.5,F.w+1,F.h+1,26,'#fff5da');c.beginPath();c.roundRect(3,3,F.w-6,F.h-6,22);c.clip();
 put(pic('dk_holz'+Math.round(F.w)+'_'+Math.round(F.h),F.w,F.h,min(2,K),()=>{const w=F.w,h=F.h;c.translate(-w/2,-h/2);c.fillStyle='#7a4420';c.fillRect(0,0,w,h);for(let y=0,i=0;y<h;y+=58,i++){c.fillStyle=['#8a5028','#7e4622','#935830'][i%3];c.fillRect(0,y,w,56);for(let j=0;j<7;j++)ln('#4a240c38',1.500,hash(i*9+j)*w,y+6+hash(j+i*3)*44,hash(i*9+j)*w+60+hash(j)*170,y+6+hash(j+i*3)*44)}c.fillStyle=rad(w/2,h*.46,max(w,h)*.7,'#ffb85a30','#1a080000','#1a0800a0');c.fillRect(0,0,w,h)}),F.w/2,F.h/2);
 c.save();c.translate(F.cx,F.cy);c.scale(F.m*k.z,F.m*k.z);c.translate(-k.x,-k.y);const m=F.m;
 put(pic('dk_brett',430,430,min(3,K*m*1.500),()=>{el(0,4,205,202,'#1a080050');for(let i=0;i<44;i++){const a=i/44*TAU;el(cos(a)*200,sin(a)*196,8,8,i%2?'#d8243c':'#fff4ea')}c.save();c.beginPath();c.ellipse(0,0,200,196,0,0,TAU);c.clip();c.rotate(.12);for(let i=0;i<16;i++)for(let j=0;j<16;j++){c.fillStyle=(i+j)%2?'#d8243c':'#fff4ea';c.fillRect(-232+i*29,-232+j*29,29.500,29.500)}c.restore();el(0,5,190,184,'#2a0a0860');el(0,0,186,180,INK);el(0,0,183,177,'#a8743c');for(let i=0;i<9;i++){c.beginPath();c.ellipse(0,0,176-i*18,170-i*17.500,0,0,TAU);c.strokeStyle=i%2?'#8a5a2a':'#c08a4a';c.lineWidth=2;c.stroke()}}),0,0);
 put(pic('dk_mitte',150,150,min(3,K*m*1.500),()=>brot(9,56)),0,0);krone(0,-6,1.500);
 const B=besetzt(),kn=wer(),wahl=R.ph==='wahl';
 for(let i=0;i<7;i++){const q=B[i],[x,y]=ORTB(i);if(q?.ich&&R.ph!=='schau')continue;at(x,y,1,()=>{if(q){for(let j=0;j<9;j++)el((hash(i*9+j)-.5)*78,(hash(i*5+j)-.5)*66,2+hash(j)*2.400,1.700+hash(j)*1.600,'#d8a050');at(17,8,.62,()=>{c.rotate(.5);haelfte(i,54,1)});if(q.k)at(-16,20,.95,figur)}else{const v=wahl&&!RM?.5+.5*sin(R.f*4-i*.9):0;if(wahl)glow(0,0,76,NG,.22+v*.3);at(0,-v*3,1+v*.025,()=>put(pic('dk_brot'+i,140,140,min(3,K*m*1.500),()=>brot(i,54)),0,0))}})}
 if(R.b>=0&&R.ph!=='schau'){const b=R.b,[mx,my]=ORTB(b);at(mx,my,1,()=>{const w=RM?0:sin(R.f*46)*R.w*3.500;if(R.ph==='ganz'){c.rotate(w*.02);at(w,0,1,()=>{put(pic('dk_brot'+b,140,140,min(3,K*m*1.500),()=>brot(b,54)),0,0);if(R.tap>0){c.beginPath();for(let i=0;i<=5+R.tap*2;i++)c.lineTo((i%2?5:-5),-46+i*(R.tap>1?92/9:56/7));c.strokeStyle=INK;c.lineWidth=2+R.tap*1.700;c.stroke();c.strokeStyle='#fff0cc';c.lineWidth=R.tap*1.800;c.stroke()}})}
  else{const u=min(1,(R.f-R.t0)/.55),e=1-(1-u)**3,d=e*44,v=clamp((R.f-R.t0-.35)/.5,0,1);if(R.erg&&!RM){c.save();c.rotate(R.f*.4);for(let i=0;i<12;i++){c.rotate(TAU/12);c.fillStyle=i%2?'#ffe27a70':'#fff8d850';c.beginPath();c.moveTo(0,0);c.lineTo(-15,-170*e);c.lineTo(15,-170*e);c.fill()}c.restore();glow(0,0,130,NG,.6*e)}
   for(const s of [-1,1])at(s*d,s*5*e,1,()=>{c.rotate(s*.24*e);haelfte(b,54,s)});if(R.erg){const h=v<1?sin(v*Math.PI)*46:0;if(v>0)at(0,20-h,1.250*(.5+.5*v),figur)}else for(let j=0;j<12;j++)el((hash(j+3)-.5)*56*e,(hash(j*3)-.5)*60*e,2.400,1.800,'#d8a050');if(u<1&&!RM)for(let i=0;i<5;i++){c.globalAlpha=(1-u)*.5*u0;el((i-2)*12,-20-u*50-i%2*12,10+u*10,8+u*8,'#fff')}c.globalAlpha=u0}})}
 // Fähnchen mit Gesicht und Namen auf vergebenen Broten
 for(let i=0;i<7;i++){const q=B[i];if(!q||q.ich&&R.ph!=='schau')continue;const [x,y]=ORTB(i);at(x-6,y-14,1,()=>{ln(INK,4,0,0,0,24);ln('#e8d0a0',2,0,0,0,24);at(0,-10,.72,()=>put(kopf(q),0,0));if(kn&&kn.key===q.key&&kopfD(q)[IX.hut]!==3)krone(0,-37,.6);const n=q.ich?'Du':q.n;c.font='800 13px system-ui,Arial,sans-serif';const b=min(92,c.measureText(n).width+16);platte(0,22,b,19,q.ich?'#a93229':'#2c5d95');etikett(n,0,22,12,'#fff9eb',b-8)})}
 for(let i=R.konf.length-1;i>=0;i--){const p=R.konf[i];p.f+=dt;p.vy+=(p.kr?420:230)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.f>p.d){R.konf.splice(i,1);continue}at(p.x,p.y,1,()=>{c.rotate(p.f*p.q);c.globalAlpha=min(1,(p.d-p.f)*3);p.kr?el(0,0,2.600,2,p.k):rr(-3.500,-2.200,7,4.400,1,p.k);c.globalAlpha=1})}
 c.restore();
 const ruf=R.weg>0?['SCHON WEG!','#ff9a7a',1]:R.ph==='offen'&&R.f-R.t0>.7?R.erg?['DU BIST KÖNIG!','#ffe27a',min(1,(R.f-R.t0-.7)*4)]:['NUR BROT!','#fff4e0',min(1,(R.f-R.t0-.7)*4)]:null;if(R.weg>0)R.weg-=dt;
 if(ruf)at(F.cx,hoch_()?F.h*.12:F.h*.16,1.500-.5*ruf[2],()=>{c.globalAlpha=ruf[2];c.rotate(-.04);const q=passt(ruf[0],hoch_()?F.w*.72:F.cx*1.500,46);txt(ruf[0],0,0,q,ruf[1],'center',q*.24);c.globalAlpha=1});
 else if(!nah)txt('DREIKÖNIGSKUCHEN',hoch_()?F.w/2:F.w-140,hoch_()?46:F.h*.25,passt('DREIKÖNIGSKUCHEN',hoch_()?F.w-116:236,30),'#ffe27a','center',8);
 c.restore();
 // Knöpfe sitzen im Popup, darum folgen sie dem Feld
 const e=$('koeK'),X=$('koeX'),q=innerWidth/W,l=hoch_()?[F.x+12,F.y+F.h-13,F.w-24]:[F.x+F.w-268,F.y+F.h*.38,256],st=l.join();if(R.st!==st){R.st=st;e.style.left=l[0]*q+'px';e.style.top=l[1]*q+'px';e.style.width=l[2]*q+'px';e.classList.toggle('quer',!hoch_());e.style.transform=hoch_()?'translateY(-100%)':'';X.style.left=(F.x+F.w-54)*q+'px';X.style.top=(F.y+10)*q+'px'}}
const streu=(n,kr)=>{if(RM)return;const [x,y]=ORTB(R.b);for(let i=0;i<n;i++){const a=Math.random()*TAU,v=kr?50+Math.random()*110:70+Math.random()*210;R.konf.push({x,y:y-10,vx:cos(a)*v,vy:sin(a)*v-(kr?70:140),f:0,d:kr?.7:1.900,q:(Math.random()-.5)*14,kr,k:kr?['#e0963a','#ffe0a0','#b8661c'][i%3]:['#ffd24a','#e0143c','#3ac8ff','#5af08a','#fff'][i%5]})}};
// ===== Greifen: wer zuerst kommt =====
const warten=ms=>new Promise(f=>setTimeout(f,ms)),staerker=(d,key)=>!!d[5]||d[4]<S.dk.t||d[4]===S.dk.t&&key<NETZ.me;
function wahlKarte(){const n=besetzt().filter(q=>!q).length;karte('Such dir ein Brot aus',n===1?'Nur noch eines da':'Noch '+n+' da','')}
async function greifen(b){const r=R,d=datum();if(besetzt()[b])return SND.nein();SND.ui();R.b=b;R.ph='ganz';R.tap=0;R.w=1;R.ok=false;R.warte=false;const griff={j:d.j,d:spaet()?7:6,k:0,b,t:Date.now(),f:0,e:0};karte('Dein Brot','Dreimal antippen','Aufbrechen',tipp);
 if(PROBE){P=griff;P.f=1;R.ok=true;return}
 S.dk=griff;save();const n=await profil(1);if(!n){if(R===r)zurueck('Keine Verbindung');else{delete S.dk;save()}return}
 return pruefen(r,b)}
async function pruefen(r,b){await warten(1100);await nachbarnLaden();const w=bewohner.find(q=>offen(q)&&q.dk[3]===b&&staerker(q.dk,q.key));if(!S.dk)return;if(w){if(R===r)zurueck(w.n+' war schneller',1);else{delete S.dk;save();profil(1)}return}
 S.dk.f=1;save();profil(1);if(R===r)R.ok=true}
function zurueck(s,weg){delete S.dk;save();if(weg)profil(1);Object.assign(R,{ph:'wahl',b:-1,tap:0,warte:false,ok:false,weg:weg?1.600:0});SND.nein();wahlKarte();$('koeK').querySelector('span').textContent=s}
function tipp(){if(!R||R.ph!=='ganz'||R.warte)return;if(R.tap<2){R.tap++;R.w=1;streu(9,1);noise(.09,0,.3,500+R.tap*180,220,.9);noise(.05,.02,.16,2600);tone(150,.09,0,'triangle',.18,90);karte('','');return}
 R.warte=true;R.w=1.600;R.bis=R.f+(RM?.25:.76);karte('','');trommel()}
function trommel(){if(!R?.warte)return;R.w=1.600;for(let i=0;i<11;i++)noise(.05,i*.065,.07+i*.016,260+i*26,0,1.200);setTimeout(trommel,720)}
function brechen(){if(!R||R.ph!=='ganz')return;R.warte=false;const m=mein();if(!m||m.e)return;const k=ziehen();m.e=1;m.k=k?1:0;R.erg=k;R.ph='offen';R.t0=R.f;R.w=0;streu(24,1);noise(.16,0,.42,900,260,.8);const std=KR.std(S,LH),w=Math.round(max(120,std*(k?3:1))),g=k?10:3;
 if(!PROBE){S.blu+=w;S.gem+=g;if(k)kroenen();else{save();profil()}hud()}const r=R;
 setTimeout(()=>{if(R!==r)return;if(k){[523,659,784,1047,784,1047].forEach((f,i)=>{const q=[0,.14,.28,.42,.66,.8][i];tone(f,i===5?.9:.2,q,'sawtooth',.13,0,sg,2400);tone(f/2,i===5?.9:.2,q,'square',.05,0,sg,1200)});streu(90)}else{tone(330,.2,0,'triangle',.16,300);tone(262,.4,.18,'triangle',.16,210)}},RM?0:380);
 setTimeout(()=>{if(R!==r)return;const kn=wer();karte(k?'Majestät!':kn&&!kn.ich?'König ist '+kn.n:'Noch kein König',(PROBE?'Probe, zählt nicht':'+'+fmt(w)+' '+bl+' · +'+g+' '+gemI),k&&!PROBE?'Krone aufsetzen':PROBE?'Nochmal':'Mmh, fein',()=>{if(PROBE){P=null;PROBENACHBARN.forEach((n,i)=>{n.dk=i<2?[2027,6,0,i*3,1,1]:null});return rein()}raus();if(k){flieg(...ortVon('haus'),1.100,-40);SND.fertig()}})},RM?500:1700)}
function karte(t_,s,b,f){const e=$('koeK');e.classList.toggle('on',!!t_);if(!t_)return;e.querySelector('b').textContent=t_;e.querySelector('span').innerHTML=mitBl(s||'');const k=e.querySelector('.mk');k.hidden=!b;k.textContent=b||'';k.onclick=()=>{audio();SND.ui();f()}}
function hintergrund(){try{const b=document.createElement('canvas');b.width=Math.round(W/3);b.height=Math.round(HH/3);const g=b.getContext('2d');g.filter='blur(1.500px)';g.drawImage(cv,0,0,b.width,b.height);return b}catch{return null}}
function rein(){if(!kuchen()||!S)return;if(mode==='dialog')stadt();audio();auto=true;const alt=R,m=mein(),hg=alt?.hg||(mode==='stadt'?(draw(),hintergrund()):null);R={f:alt?1:0,w:0,tap:0,ph:m?m.e?'schau':'ganz':'wahl',b:m?m.b:-1,erg:!!(m?.e&&m.k),ok:!!m?.f,warte:false,weg:0,konf:[],kam:{x:0,y:0,z:1},t0:-9,naechst:3,hg};mode='koenig';document.body.classList.add('imKoenig');if(!alt)SND.hallo();
 if(m?.e){const kn=wer(),n=besetzt().filter(q=>!q).length;karte(kn?kn.ich?'Du bist König':'König ist '+kn.n:'Noch kein König',n?n===1?'Ein Brot ist noch da':'Noch '+n+' Brote da':'Alles gegessen','Zurück',raus)}
 else if(!PROBE&&NETZ&&!netzOk){R.ph='zu';karte('Noch im Ofen','Keine Verbindung','Nochmal',()=>nachbarnLaden().finally(()=>{if(R)rein()}))}
 else if(m){karte('Dein Brot','Dreimal antippen','Aufbrechen',tipp);if(!m.f)profil(1).then(()=>pruefen(R,m.b))}else wahlKarte();
 if(!alt&&!PROBE)schauen(R)}
// Solange das Popup offen ist, alle drei Sekunden schauen, welche Brote schon weg sind
async function schauen(){const lauf=++schauen.n;while(R&&lauf===schauen.n){try{await nachbarnLaden()}catch{}if(!R||lauf!==schauen.n)return;if(R.ph==='wahl'&&!(R.weg>0))wahlKarte();await warten(3000)}}schauen.n=0;
function raus(){R=null;karte('');document.body.classList.remove('imKoenig');for(const k in cache)if(/^dk_(?!tisch)/.test(k)){cache[k].width=0;delete cache[k]}stadt()}
// ===== Jede Sekunde =====
function takt(){if(!S)return;if(!reich()){if(S.dk?.h!=null)abdanken();return}const da=mode==='stadt'&&kuchen()&&!mein()?.e;if(da!==zeigt){zeigt=da;$('koeB').classList.toggle('on',da)}
 if(da&&!auto&&S.tut>1&&t-titleT>1.500&&(PROBE||!NETZ||netzOk!==null)){auto=true;rein();return}
 // Nachrücken: Der gezogene König hat verschlafen
 if(!PROBE&&mode==='stadt'&&netzOk&&S.dk?.j===datum().j&&S.dk.e&&!S.dk.k&&spaet()&&++geprueft>4){geprueft=0;if(wer()?.ich){const w=Math.round(max(240,KR.std(S,LH)*2));S.blu+=w;S.gem+=7;kroenen();dialog(mitBl('<h2>Du bist König!</h2><img class="selbst" alt="" src="'+kerlURL(ichD(),!S.ich&&S.figur==='becher')+'"><p class="sub">Er steckte in den Resten.</p><h3 class="mid">+'+fmt(w)+' '+bl+' · +7 '+gemI+'</h3>'),[['Krone aufsetzen',()=>{SND.fertig();stadt();flieg(...ortVon('haus'),1.100,-40)},'big']]);SND.fertig()}}}
document.head.insertAdjacentHTML('beforeend',`<style>#koeB,#koeX,#koeK{display:none;position:fixed;font-family:var(--ui)}
#koeB{z-index:3;left:50%;transform:translateX(-50%);top:calc(var(--top) + 70px);min-height:44px;padding:0 18px;border-radius:99px;border:2px solid #fff5da;background:linear-gradient(120deg,#c4162c,#8a1030);box-shadow:var(--rim);color:#ffe9a8;font:850 15px/1 var(--ui);white-space:nowrap}#koeB.on{display:block}.zu #koeB,body.start #koeB,body.imKoenig #koeB{display:none}@media(orientation:landscape) and (max-height:520px){#koeB{top:calc(var(--top) + 52px)}}
body.imKoenig #hud,body.imKoenig #zoom,body.imKoenig #nav,body.imKoenig #alles,body.imKoenig #meld,body.imKoenig #pokal,body.imKoenig #liveB,body.imKoenig header{display:none!important}
body.imKoenig #koeX{display:block}#koeX{z-index:5;width:44px;height:44px;border-radius:14px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;font:900 19px system-ui;box-shadow:0 3px 0 #14213f}
#koeK{z-index:5;box-sizing:border-box;align-items:center;gap:12px;padding:13px 13px 13px 18px;border-radius:20px;border:2.500px solid #14213f;background:#fffaf0;color:#14213f;box-shadow:0 4px 0 #14213f}body.imKoenig #koeK.on{display:flex}#koeK div{flex:1;min-width:0}#koeK b{display:block;font-size:18px;font-weight:900;line-height:1.2;overflow-wrap:anywhere}#koeK span{font:650 14px/1.3 var(--ui);color:#4a5a72}#koeK span :is(svg,img){width:15px;height:15px;vertical-align:-2px}
#koeK .mk{min-height:50px;padding:0 18px;border:0;border-radius:14px;background:linear-gradient(#ffd45a,#ffac2a);box-shadow:0 3px #b8741a;color:#3a2408;font:900 16px var(--ui);white-space:nowrap}#koeK .mk[hidden]{display:none}#koeK.quer{flex-direction:column;align-items:stretch;padding:16px}</style>`);
document.body.insertAdjacentHTML('beforeend','<button id="koeB">Dreikönigskuchen</button><button id="koeX" aria-label="Zurück">✕</button><section id="koeK" aria-live="polite"><div><b></b><span></span></div><button class="mk"></button></section>');
$('koeB').onclick=()=>{audio();SND.ui();rein()};$('koeX').onclick=()=>{audio();SND.ui();raus()};
cv.addEventListener('pointerdown',e=>{if(mode!=='koenig'||!R)return;audio();if(R.ph!=='wahl')return tipp();const [x,y]=ort(e),F=feld(),k=R.kam,X=(x-F.x-F.cx)/(F.m*k.z)+k.x,Y=(y-F.y-F.cy)/(F.m*k.z)+k.y;let b=-1,n=66;for(let i=0;i<7;i++){const [p,q]=ORTB(i),d=Math.hypot(X-p,Y-q);if(d<n){n=d;b=i}}if(b>=0)greifen(b)});
addEventListener('keydown',e=>{if(mode!=='koenig'||!R||e.repeat)return;if(e.key===' '||e.key==='Enter'){e.preventDefault();tipp()}if(e.key==='Escape')raus()});
return{lies,melden,wer,titel,takt,greifen,besetzt,feld,ORTB,inStadt,ueber:ueber_,bild,rein,raus,tipp,kroenen,abdanken,alle,los_,kuchen,reich,PROBE,get R(){return R}}})();
