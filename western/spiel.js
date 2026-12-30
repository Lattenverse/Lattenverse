// Western-Revolver: Blechscheiben an einer Schiessbude, sechs Schuss, dann laden. Kein Blut, nur Pappe, Büchsen und Flaschen.
const DAUER=45,STUFEN=[[1200,1],[2200,1.500],[3500,2],[5000,3]],G={ph:'zu',t:0,p:0,serie:0,mul:1,kugel:6,laden:0,naechst:0,ex:0,ey:0,rueck:0,treffer:0,schuss:0},Z=[],LOCH=[],TEXT=[],SPLIT=[];let E_=0,B_={},ziel0=[0,0];
// ===== Lage: Bühne in Einheiten von 400 × 520 (hoch) oder 640 × 330 (quer) =====
const QUER=()=>W>HH;
function lage(){const h=UNTEN-OBEN,q=QUER(),bw=q?640:400,bh=q?330:560,s=min(W/bw,h/bh);B_={s:max(s,W/bw*.999>s?s:s),bw,bh,x:W/2-bw*s/2,y:OBEN+(h-bh*s)*.5,q};B_.b=W/s;B_.l=-(B_.b-bw)/2;ziel0=[bw/2,bh*.4]}
const SX=x=>B_.x+x*B_.s,SY=y=>B_.y+y*B_.s;
// Plätze der Ziele: Regale, Fenster, Türen, Himmel
const PLATZ_=()=>B_.q?{regal:[[92,238],[142,238],[192,238],[448,238],[498,238],[548,238]],fenster:[[150,118],[490,118],[320,96]],tuer:[[320,232]],bahn:276,himmel:46}:{regal:[[52,392],[102,392],[152,392],[248,392],[298,392],[348,392]],fenster:[[86,222],[314,222],[200,196]],tuer:[[200,386]],bahn:462,himmel:84};
const brett=(x,y,b,h,n=1)=>{rr(x-1.500,y-1.500,b+3,h+3,1.500,INK);rr(x,y,b,h,1,lin(0,y,0,y+h,'#b8743a','#8a4e22'));for(let i=0;i<b/26;i++)ln('#5a2e1240',1.200,x+i*26+hash(i+n)*20,y+2,x+i*26+hash(i+n)*20+4,y+h-2)};
function kulisse(){const {bw,bh,s,q}=B_;c.save();c.fillStyle='#1a0a06';c.fillRect(0,0,W,HH);c.translate(B_.x,B_.y);c.scale(s,s);const l=-(W/s-bw)/2-4,b=W/s+8,oben=-B_.y/s-4,unten=(HH-B_.y)/s+4,boden=q?292:478,P_=PLATZ_();
 // Himmel und Wüste
 c.fillStyle=lin(0,oben,0,boden,'#3a1a5a','#c8425a',[.45,'#ff8a4a'],'#ffd98a');c.fillRect(l,oben,b,unten-oben);el(bw*.76,q?70:120,30,30,'#fff2c0');glow(bw*.76,q?70:120,120,'#ffd98a',.7);
 const M_=(k,y,p)=>{c.beginPath();c.moveTo(l,y);p.forEach(([u,v])=>c.lineTo(l+u*b,y-v));c.lineTo(l+b,y);c.closePath();c.fillStyle=k;c.fill()};const hy=q?210:330;M_('#a8405a',hy,[[0,40],[.06,64],[.18,64],[.22,34],[.4,26],[.55,50],[.6,88],[.72,88],[.76,44],[.9,30],[1,52]]);M_('#7a2a3e',hy,[[0,18],[.14,30],[.3,14],[.5,22],[.7,12],[.86,28],[1,16]]);c.fillStyle=lin(0,hy,0,unten,'#d88a4a','#8a4a22');c.fillRect(l,hy,b,unten-hy);
 for(const [x,h] of [[l+30,46],[bw*.62,30],[l+b-36,56]]){ln(INK,13,x,hy+16,x,hy+16-h);ln('#3a7a4a',9,x,hy+16,x,hy+16-h);for(const d of [-1,1]){pa(`M${x},${hy+16-h*.4} h${d*11} v${-h*.3}`,null,INK,10);pa(`M${x},${hy+16-h*.4} h${d*11} v${-h*.3}`,null,'#3a7a4a',6.500)}}
 // Drei Häuser: Bank, Saloon, Büro
 const haus=(x,y,w,h,k,n,f)=>{rr(x-2.500,y-2.500,w+5,h+5,2,INK);rr(x,y,w,h,1,k);for(let i=1;i<h/13;i++)ln('#00000026',1.300,x,y+i*13,x+w,y+i*13);rr(x-6,y-9,w+12,12,2,INK);rr(x-4,y-7,w+8,8,1,HELL_(k));rr(x+w*.14-2,y+8,w*.72+4,25,3,INK);rr(x+w*.14,y+10,w*.72,21,2,'#f0dcae');txt(n,x+w/2,y+21,passt(n,w*.64,15),'#5a1c0a');f?.()};
 const fen=(x,y,w=46,h=48)=>{rr(x-w/2-5,y-h/2-5,w+10,h+10,2,INK);rr(x-w/2-3,y-h/2-3,w+6,h+6,1,'#e8c890');rr(x-w/2,y-h/2,w,h,0,'#1a0c10');rr(x-w/2-9,y+h/2+2,w+18,8,1.500,'#a8682e',INK,2)};
 if(q){haus(70,46,170,boden-46,'#a8583a','BANK',()=>fen(150,118,56,58));haus(400,46,170,boden-46,'#5a7a8a','POST',()=>fen(490,118,56,58));haus(232,24,176,boden-24,'#c88a3a','SALOON',()=>fen(320,96,60,54))}else{haus(18,146,132,boden-146,'#a8583a','BANK',()=>fen(86,222));haus(250,146,132,boden-146,'#5a7a8a','POST',()=>fen(314,222));haus(124,108,152,boden-108,'#c88a3a','SALOON',()=>fen(200,196,58,56))}
 // Saloontür
 {const [x,y]=P_.tuer[0],t0=q?178:300;rr(x-37,t0-4,74,boden-t0+4,2,INK);rr(x-33,t0,66,boden-t0,0,'#1a0c10');ln('#6a3a1a',5,x-34,t0-1,x+34,t0-1);void y}
 // Vordach mit Pfosten und Regale
 for(const [x0,x1] of q?[[70,218],[422,570]]:[[22,178],[222,378]]){const y=P_.regal[0][1]+2;brett(x0,y,x1-x0,9);for(const x of [x0+7,x1-14])brett(x,y+9,7,boden-y-6,x)}
 // Gehsteig und Bahn für bewegte Ziele
 brett(l,boden,b,12,3);c.fillStyle=lin(0,boden+12,0,unten,'#7a4420','#3a1c0c');c.fillRect(l,boden+12,b,unten-boden);rr(l,P_.bahn+16,b,7,0,INK);rr(l,P_.bahn+18,b,3,0,'#c8d2e4');
 // Budenrahmen: Vorhang oben mit Birnen
 c.restore();const n=Math.ceil(W/44),y0=OBEN-10;for(let i=0;i<n;i++){const x=i*44,k=i%2?'#f6ecd0':'#b8201c';rr(x,0,44,y0-4,0,k);el(x+22,y0-4,22,13,k,INK,2)}rr(0,0,W,y0-12,0,lin(0,0,0,y0,'#00000090','#00000010'));for(const x of [0,W-12]){rr(x,0,12,HH,0,lin(x,0,x+12,0,'#3a1808','#a8683a','#3a1808'));ln(INK,2,x?x:12,0,x?x:12,HH)}
 brettU()}
const HELL_=k=>k==='#a8583a'?'#d88a6a':k==='#5a7a8a'?'#8ab0c0':'#f0b860';
const brettU=()=>{};
// ===== Ziele, Ursprung unten Mitte =====
const ART={
 dose:{p:20,r:15,h:34,m(){rr(-12,-32,24,32,3,INK);rr(-10,-30,20,28,2,lin(-10,0,10,0,'#8a94ac','#f0f4ff','#8a94ac'));rr(-10,-25,20,17,0,'#c4162c');txt('LATTE',0,-16.500,6,'#fff');el(0,-30.500,10,2.500,'#c8d2e4',INK,1.200)}},
 flasche:{p:30,r:13,h:46,m(){pa('M-9,0 L-9,-24 C-9,-30 -4,-32 -4,-38 L-4,-46 L4,-46 L4,-38 C4,-32 9,-30 9,-24 L9,0Z',lin(-9,0,9,0,'#1a6a3a','#5ae08a','#0f4a26'),INK,2.500);rr(-9,-20,18,12,0,'#f0e0b0');txt('XXX',0,-14,6.500,'#5a1c0a');ln('#ffffff90',2,-5,-26,-5,-5)}},
 scheibe:{p:40,r:22,h:44,m(){for(const [r,k] of [[22,INK],[20,'#fff'],[15,'#e0243a'],[10,'#fff'],[5.500,'#e0243a']])el(0,-22,r,r,k)}},
 bandit:{p:50,r:23,h:62,m(){pappe('#5a3a6a',()=>{pa('M-14,-39 Q0,-29 14,-39 L12,-27 Q0,-20 -12,-27Z','#c4162c',INK,2);pa('M-9,-46 L-3,-44 M9,-46 L3,-44',null,INK,2.500)})}},
 gold:{p:150,r:16,h:44,m(){glow(0,-24,46,'#ffd24a',.9);pa('M-13,-42 L13,-42 L10,0 L-10,0Z',GOLD(-13,-42,13,0),INK,2.500);rr(-16,-49,32,8,3,GOLD(-16,-49,16,-41),INK,2.500);txt('LATTE',0,-23,6,'#7a4408')}},
 geier:{p:80,r:20,h:30,m(z){const f=RM?.4:sin(z.t*9)*.7;for(const d of [-1,1])pa(`M0,-16 Q${d*20},${-34*f-16} ${d*38},${-20*f-12} Q${d*22},${-10*f-8} 0,-10Z`,'#3a2a3a',INK,2.500);el(0,-13,13,8,'#4a3648',INK,2.500);el(z.vx>0?13:-13,-20,6,6,'#ffb0a0',INK,2);po('#ffb02a',z.vx>0?17:-17,-21,z.vx>0?26:-26,-18,z.vx>0?17:-17,-16);el(z.vx>0?14:-14,-21,1.500,1.500,INK)}},
 nein:{p:-100,r:23,h:62,m(){pappe('#3a8ad0',()=>{pa('M-6,-33 Q0,-28 6,-33',null,INK,2.200);txt('SOZI',0,-11,9,'#fff')},'#f0d8a0')}}
};
function pappe(k,ges,hut='#6a3a1a'){rr(-2.500,-6,5,8,0,'#a8743a',INK,1.500);pa('M-21,-2 L-19,-22 Q-14,-28 0,-28 Q14,-28 19,-22 L21,-2Z',k,INK,3);el(0,-41,16,15,INK);el(0,-41,13.500,12.500,'#f0c8a0');el(-5,-43,2.300,2.800,INK);el(5,-43,2.300,2.800,INK);pa('M-24,-51 Q0,-45 24,-51 Q14,-56 12,-58 L9,-68 Q0,-64 -9,-68 L-12,-58 Q-14,-56 -24,-51Z',hut,INK,2.500);ges()}
function neu(){const P_=PLATZ_(),u=G.t/DAUER,frei=(q)=>!Z.some(z=>Math.hypot(z.x-q[0],z.y-q[1])<30),nimm=l=>{const f=l.filter(frei);return f.length?f[Math.floor(Math.random()*f.length)]:null},r=Math.random();let z=null;
 if(r<.36){const q=nimm(P_.regal);if(q)z={a:Math.random()<.6?'dose':'flasche',x:q[0],y:q[1],l:mix(3.200,1.900,u),wo:'regal'}}
 else if(r<.66){const q=nimm([...P_.fenster,...P_.tuer]);if(q){const tu=P_.tuer.includes(q);z={a:Math.random()<.24?'nein':'bandit',x:q[0],y:q[1]+(tu?0:24),l:mix(2,1.050,u),wo:tu?'tuer':'fenster'}}}
 else if(r<.88){const d=Math.random()<.5?-1:1,v=mix(80,190,u)*(.8+Math.random()*.5);z={a:Math.random()<.16?'flasche':'scheibe',x:d>0?B_.l-20:B_.l+B_.b+20,y:P_.bahn+16,vx:d*v,l:99,wo:'bahn'}}
 else if(r<.96){const d=Math.random()<.5?-1:1;z={a:'geier',x:d>0?B_.l-30:B_.l+B_.b+30,y:P_.himmel+Math.random()*30,vx:d*mix(110,210,u),l:99,wo:'himmel'}}
 else{const q=nimm([...P_.regal,...P_.fenster]);if(q)z={a:'gold',x:q[0],y:q[1]+(P_.fenster.includes(q)?24:0),l:1.300,wo:'gold'}}
 if(z)Z.push({...z,t:0})}
const mitte=z=>{const a=ART[z.a];return[z.x,z.y-a.h*.5*auf_(z)]},auf_=z=>z.wo==='bahn'||z.wo==='himmel'?1:clamp(min(z.t/.14,(z.l-z.t)/.14),0,1);
// ===== Schuss =====
const knall=()=>{rausch(0,.16,.75,1500,.5,180,'lowpass');rausch(0,.05,.5,4200,.6,900);note(150,0,.16,.4,'sine',46);rausch(.1,.5,.1,900,.6,200)};
function schuss(px,py){if(G.ph!=='los')return;G.ex=px;G.ey=py;if(G.laden>0)return;if(G.kugel<1){note(1200,0,.03,.12,'square',700);return nachladen()}G.kugel--;G.schuss++;G.rueck=1;ruckel=RM?0:.13;knall();try{navigator.vibrate?.(18)}catch{}const x=(px-B_.x)/B_.s,y=(py-B_.y)/B_.s;let b=null,m=1;for(const z of Z){if(z.tot)continue;const a=ART[z.a],[X,Y]=mitte(z),d=Math.hypot((x-X)/a.r,(y-Y)/(a.h*.5+3));if(auf_(z)>.3&&d<m*1.120){m=d;b=z}}
 if(b){const a=ART[b.a];b.tot=.001;if(a.p<0){G.serie=0;G.mul=1;G.p=max(0,G.p+a.p);SND.nein();text(x,y,a.p,'#ff7a6a')}else{G.treffer++;G.serie++;G.mul=G.serie>=15?3:G.serie>=8?2:G.serie>=4?1.500:1;const n=Math.round(a.p*G.mul*(b.a==='scheibe'&&m<.3?1.500:1));G.p+=n;text(x,y,'+'+n,G.mul>1?'#ffe27a':'#fff');b.a==='flasche'?(rausch(0,.22,.3,5200,.9,7600),note(2600,0,.12,.08,'triangle',3400)):b.a==='gold'?SND.gewinn():(note(b.a==='scheibe'?1250:880,.01,.3,.14,'triangle'),note(b.a==='scheibe'?2510:1330,.01,.22,.06,'sine'))}
  const k={dose:'#dfe6f4',flasche:'#5ae08a',scheibe:'#e0243a',bandit:'#c89a5a',gold:'#ffd24a',geier:'#5a4658',nein:'#c89a5a'}[b.a];for(let i=0;i<(RM?4:12);i++)SPLIT.push({x,y,vx:(Math.random()-.5)*260,vy:-60-Math.random()*200,t:0,k,r:2+Math.random()*4,w:Math.random()*6})}
 else{G.serie=0;G.mul=1;LOCH.push([x,y]);if(LOCH.length>26)LOCH.shift();rausch(.02,.1,.14,700,.8)}
 if(!G.kugel)setTimeout(()=>{if(G.ph==='los'&&!G.kugel)nachladen()},160)}
function nachladen(){if(G.ph!=='los'||G.laden>0||G.kugel>=6)return;G.laden=.95;for(let i=0;i<6;i++){note(1900,.12+i*.11,.04,.07,'square',1200);rausch(.12+i*.11,.03,.1,3400)}note(700,.86,.06,.13,'square',420)}
const text=(x,y,s,k)=>TEXT.push({x,y,s:String(s),k,t:0});
// ===== Ablauf =====
function los(){if(G.ph==='los')return nachladen();if(G.ph!=='zu')return;const l=RUNDE.preise();if((M.e??1)>=l.length)M.e=l.length-1;if(!reicht())return;E_=einsatz();merke(-E_);SND.jeton();zielG=anzG=0;Z.length=LOCH.length=TEXT.length=SPLIT.length=0;Object.assign(G,{ph:'bereit',t:0,p:0,serie:0,mul:1,kugel:6,laden:0,naechst:.1,treffer:0,schuss:0,zz:3});knoepfe();(async()=>{for(let i=3;i>0;i--){G.zz=i;note(440,0,.12,.14,'square');await warte(520)}G.zz=0;note(880,0,.4,.16,'square');G.ph='los';knoepfe()})()}
async function ende(){G.ph='ende';knoepfe();note(660,0,.2,.16,'square');note(440,.22,.5,.16,'square');await warte(700);const f=RUNDE.fach(STUFEN,G.p),n=Math.round(E_*f);RUNDE.zaehl();rekord('schuss',G.p);merke();if(n)gewinne(n);const best=G.p>=(M.best||0)&&G.p>0;melden(fmt(G.p)+' PUNKTE',n?'+ '+fmt(n):best?'Rekord!':'',best?'#ffe27a':'#fff',2.600);if(n>E_)regen(30);if(n)await enthuelle(n,E_,f<2);else SND.nein();await warte(1400);G.ph='zu';E_=0;knoepfe()}
function knoepfe(){const l=RUNDE.preise();if((M.e??1)>=l.length)M.e=l.length-1;einsatzZeig(G.ph!=='zu');$('plus').disabled=G.ph!=='zu'||M.e>=l.length-1;$('los').textContent=G.ph==='los'?'Nachladen':'Start';$('los').disabled=G.ph!=='zu'&&G.ph!=='los'}
function lauf(dt){if(G.ph==='los'){G.t+=dt;if((G.naechst-=dt)<0){if(Z.filter(z=>!z.tot).length<(G.t>25?6:4))neu();G.naechst=mix(.62,.3,G.t/DAUER)}if(DAUER-G.t<5&&Math.ceil(DAUER-G.t)!==lauf.p){lauf.p=Math.ceil(DAUER-G.t);note(990,0,.06,.09,'square')}if(G.t>=DAUER)ende()}
 if(G.laden>0&&(G.laden-=dt)<=0){G.laden=0;G.kugel=6}G.rueck=max(0,G.rueck-dt*5);for(const z of Z){z.t+=dt;if(z.vx)z.x+=z.vx*dt*(z.tot?.2:1);if(z.tot)z.tot+=dt}for(let i=Z.length-1;i>=0;i--){const z=Z[i];if(z.tot>.5||z.t>z.l||z.vx&&(z.x<B_.l-60||z.x>B_.l+B_.b+60))Z.splice(i,1)}
 for(let i=SPLIT.length-1;i>=0;i--){const p=SPLIT[i];p.t+=dt;p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.t>.8)SPLIT.splice(i,1)}for(let i=TEXT.length-1;i>=0;i--)if((TEXT[i].t+=dt)>.8)TEXT.splice(i,1)}
function zeichne(){c.drawImage(bildPic('kulisse',W,HH,kulisse),0,0,W,HH);const s=B_.s,P_=PLATZ_();c.save();c.translate(B_.x,B_.y);c.scale(s,s);
 for(const [x,y] of LOCH){el(x,y,3.600,3.600,'#1a0a06');el(x,y,5.500,5.500,null,'#00000050',1.500)}
 for(const z of Z){const a=ART[z.a],u=auf_(z);c.save();if(z.wo==='fenster'){c.beginPath();c.rect(z.x-34,z.y-60,68,60);c.clip()}else if(z.wo==='tuer'){c.beginPath();c.rect(z.x-33,z.y-90,66,B_.q?62+90:92+90);c.clip()}const dy=z.wo==='fenster'||z.wo==='tuer'?(1-u)*66:0;at(z.x,z.y+dy,z.wo==='regal'||z.wo==='gold'?[u||.01,u||.01]:z.wo==='tuer'?1.300:1,()=>{if(z.wo==='bahn'){ln(INK,5,0,0,0,-6);ln('#c8d2e4',2.500,0,0,0,-6)}if(z.tot){const q=z.tot/.5;c.globalAlpha=1-q;if(z.a==='bandit'||z.a==='nein'||z.a==='scheibe'){c.scale(1,max(.05,cos(q*Math.PI/2)))}else{c.translate(0,-q*60+q*q*90);c.rotate(q*5)}}a.m(z)});c.restore()}
 // Schwingtüren vor dem Saloon
 {const [x]=P_.tuer[0],t0=B_.q?178:300,b0=B_.q?292:478,w=Z.some(z=>z.wo==='tuer')?.45:1;for(const d of [-1,1]){const h=(b0-t0)*.5,y=t0+(b0-t0)*.28;c.save();c.translate(x+d*33,0);c.scale(w,1);rr(d>0?-32:0,y,32,h,2,INK);rr(d>0?-30:2,y+2,28,h-4,1,'#b8743a');for(let i=0;i<5;i++)ln('#6a3a1a',2,d>0?-27:5,y+9+i*(h-14)/5,d>0?-5:27,y+9+i*(h-14)/5);c.restore()}}
 for(const p of SPLIT){c.globalAlpha=1-p.t/.8;at(p.x,p.y,1,()=>{c.rotate(p.w+p.t*9);rr(-p.r,-p.r*.6,p.r*2,p.r*1.200,1,p.k,INK,.8)})}c.globalAlpha=1;for(const q of TEXT){const u=q.t/.8;c.globalAlpha=1-u*u;txt(q.s,clamp(q.x,B_.l+26,B_.l+B_.b-26),q.y-20-u*34,22,q.k,5)}c.globalAlpha=1;c.restore();
 // Kopfzeile: Zeit und Punkte auf Holzschildern
 const g=min(1,W/420),y=OBEN+22*g;for(const [x,b,t_,k] of [[B_.q?W*.17:W/2-74*g,122*g,fmt(G.p),'#ffe27a'],[B_.q?W*.83:W/2+74*g,122*g,G.ph==='los'||G.ph==='bereit'?Math.ceil(DAUER-G.t)+' s':'Rekord '+fmt(M.best||0),G.ph==='los'&&DAUER-G.t<6?'#ff8a7a':'#fff']]){rr(x-b/2-2.500,y-18*g-2.500,b+5,36*g+5,7,INK);rr(x-b/2,y-18*g,b,36*g,5,lin(0,y-18*g,0,y+18*g,'#a8683a','#6a3a1a'));txt(t_,x,y,passt(t_,b-14*g,21*g),k,4*g)}
 if(G.mul>1){const x=B_.q?W*.17:W/2,Y=y+40*g;at(x,Y,1+.05*sin(t*9),()=>txt('× '+fmt(G.mul),0,0,24*g,'#ff9a2a',6*g))}
 // Fadenkreuz und Revolver
 const vx=G.ex||SX(ziel0[0]),vy=G.ey||SY(ziel0[1]),rs=clamp(W/390,.8,1.250)*(B_.q?.62:.9),rx=W/2+(vx-W/2)*.32,ry=UNTEN+30*rs;if(G.ph==='los')at(vx,vy,1,()=>{for(const [k,w] of [[INK,5],['#fff',2.200]]){el(0,0,15,15,null,k,w);for(let i=0;i<4;i++){const q=i*TAU/4;ln(k,w,cos(q)*10,sin(q)*10,cos(q)*21,sin(q)*21)}}el(0,0,2,2,'#ff4a3a')});
 const w=Math.atan2(vy-ry+90*rs,vx-rx)+Math.PI/2;at(rx,ry+G.rueck*22+(G.laden>0?sin(min(1,(.95-G.laden)/.2)*Math.PI/2)*30:0),rs,()=>{c.rotate(clamp(w,-.7,.7)*.8+(G.laden>0?.5:0));revolver()});if(G.rueck>.72){const q=clamp(w,-.7,.7)*.8,X=rx+sin(q)*158*rs,Y=ry-cos(q)*158*rs;glow(X,Y,80*rs,'#ffe27a',1);funkel(X,Y,34*rs,'#fff6c8')}
 // Trommel: übrige Schüsse
 {const x=W-46,Y=UNTEN-46;el(x,Y,35,35,INK);el(x,Y,32,32,rad(x-8,Y-10,44,'#8a94ac','#3a4258'));const r0=G.laden>0?(1-G.laden/.95)*TAU*2:0;for(let i=0;i<6;i++){const q=r0-Math.PI/2+i*TAU/6,an=G.laden>0?i<(1-G.laden/.95)*6:i<G.kugel;el(x+cos(q)*19,Y+sin(q)*19,7.500,7.500,INK);if(an){el(x+cos(q)*19,Y+sin(q)*19,6,6,GOLD(x-6,Y-6,x+6,Y+6));el(x+cos(q)*19,Y+sin(q)*19,2.200,2.200,'#9a5a08')}}el(x,Y,4,4,INK)}
 if(G.ph==='bereit'&&G.zz)txt(G.zz,W/2,HH*.42,120,'#fff',16);if(G.ph==='zu'){at(W/2,(OBEN+UNTEN)/2-10,1+.02*sin(t*3),()=>{const z=passt('WESTERN',W*.7,64);txt('WESTERN',0,3,z,'#3a0a06',z*.3);txt('WESTERN',0,0,z,GOLD(0,-z*.5,0,z*.5),z*.18)})}}
function revolver(){// von hinten gesehen: Lauf nach oben, Trommel, Hahn, Griff
 rr(-9,-160,18,92,4,INK);rr(-6.500,-158,13,90,3,lin(-7,0,7,0,'#2a3040','#c8d2e4',[.6,'#8a94ac'],'#2a3040'));rr(-2.500,-168,5,12,1.500,INK);rr(-1.200,-166,2.400,8,.5,'#ff8a2a');rr(-22,-84,44,48,9,INK);rr(-19.500,-81.500,39,43,7,lin(-20,0,20,0,'#3a4258','#dfe6f4',[.45,'#aab4cc'],'#2a3040'));for(const x of [-11,0,11])rr(x-3,-78,6,30,3,'#2a304088');rr(-15,-40,30,24,5,INK);rr(-12.500,-38,25,20,3.500,lin(-12,0,12,0,'#4a5268','#aab4cc','#3a4258'));rr(-5,-48-(G.rueck>0?0:5),10,17,3,INK);rr(-3,-46-(G.rueck>0?0:5),6,13,2,'#dfe6f4');pa('M-14,-18 L14,-18 C18,10 22,30 20,62 L-20,62 C-22,30 -18,10 -14,-18Z',lin(-20,0,20,0,'#4a2008','#b8682e',[.6,'#8a4a1e'],'#3a1806'),INK,3.500);for(let i=0;i<5;i++)ln('#3a180660',2,-13,2+i*10,13,-4+i*10);el(0,8,5,5,'#ffd24a',INK,1.500);
 pa('M-20,30 C-34,26 -36,46 -26,52 M20,34 C32,32 34,48 26,56',null,INK,20);pa('M-20,30 C-34,26 -36,46 -26,52 M20,34 C32,32 34,48 26,56',null,'#f0c8a0',14)}
$('tasten').innerHTML='<div class="reihe" style="grid-template-columns:1fr 1.300fr;grid-auto-columns:auto">'+einsatzHtml()+'<button class="taste gold" id="los">Start</button></div>';einsatzAn();druck('los',()=>los());
cv.addEventListener('pointerdown',e=>{audio();if(offen())return;const x=W-46,y=UNTEN-46;if(G.ph==='los'&&Math.hypot(e.clientX-x,e.clientY-y)<40)return nachladen();if(e.clientY>UNTEN)return;schuss(e.clientX,e.clientY)});cv.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){G.ex=e.clientX;G.ey=e.clientY}});
addEventListener('keydown',e=>{if(e.key==='r')nachladen()});window.TISCH_STAND=()=>({e:E_||einsatz(),g:G.ph==='zu'?Math.round(zielG):-1,z:G.p});window.TISCH_TEXT=s=>s.g===-1?s.z+' P.':s.g>0?'+'+fmt(s.g):'';
start({lage,zeichne,schritt:lauf,knoepfe,taste:()=>{if(G.ph==='zu')los()},schildY:()=>OBEN+(UNTEN-OBEN)*.34,regeln:()=>regelHtml([['Tippen','schiessen'],['Sechs Schuss','dann laden'],['Treffer in Folge','bis dreifache Punkte'],['Sozialarbeiter','nicht treffen, − 100'],...RUNDE.tafel(STUFEN),RUNDE.hinweis()],rangKnopf('schuss'))});
