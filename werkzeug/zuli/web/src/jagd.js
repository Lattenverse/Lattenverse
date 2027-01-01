// Regeln der Fahrt zum Zuli, ohne Grafik (läuft auch in Node, siehe werkzeug/zuli/probe_jagd.mjs).
// Meter und Sekunden. s = Weg des Spielers (Auge), Fahrzeuge: S = Heck, l = Länge, x = quer, rechts positiv.
const {sin,abs,min,max,floor,exp,sign}=Math,kl=(x,a=0,b=1)=>x<a?a:x>b?b:x;
export const SPUR=[-3.75,0,3.75];
export const KURS={
 ab:[0,860,1750,2440,2930],            // Abschnitte: Autobahn, Verfolgung, Tunnel, Strassensperre, Ausfahrt
 radar:805,film:848,tunnel:[1810,2380],sperre:2800,
 aus0:3520,ausWeit:500,                // erste Ausfahrt, danach alle 500 m nochmals eine
 bruecken:[390,1290,2620,3260,4260],
 tafeln:[[300,'3200 m'],[1520,'2000 m'],[2520,'1000 m'],[3070,'450 m']]};
export const ausfahrt=k=>KURS.aus0+k*KURS.ausWeit;
// Mitte der Ausfahrtsspur, d = Weg ab Beginn der Ausfahrt
export const rampe=d=>7.6+(d>165?(d-165)**2/470:0);
const VORN=2,HINT=2.6,BR=.92;          // eigener Wagen: vor und hinter dem Auge, halbe Breite
const TEMPO=[36,51,53,50,55],Z_V=[25,24,24,24,25]; // eigenes Tempo und Tempo des Verkehrs je Abschnitt
export class Jagd{
 /** fz: {name:{l,b}}, saat: Zahl, melde(name,daten) */
 constructor(fz,saat=1,melde=()=>{}){this.fz=fz;this.z=saat*7919%2147483647||7;this.melde=melde;this.t=0;this.nr=0;this.mild=0;this.abschnitt(0)}
 R(){this.z=(this.z*16807)%2147483647;return this.z/2147483647}
 aus(l){return l[floor(this.R()*l.length)]}
 /** Nach «Erwischt»: derselbe Abschnitt nochmals, jedes Mal etwas milder, damit niemand hängen bleibt */
 wieder(){const i=this.i;this.mild=this.mi===i?this.mild+1:1;this.mi=i;this.abschnitt(i)}
 /** Abschnitt von vorne beginnen */
 abschnitt(i){this.i=i;this.s=KURS.ab[i];this.ziel=this.von=1;this.x=SPUR[1];this.vx=0;this.v=TEMPO[i]-(i?6:9);this.vor=1;this.autos=[];this.art='fahrt';this.not=0;this.sperrzeit=0;this.k=0;this.ta=0;this.stand=false;this.weg=new Set();this.jagt=i>0;this.plan=[];this.frei=-1;this.sperre=null;this.kurz=0;
  while(ausfahrt(this.k)+110<this.s)this.k++;
  this.reiheS=this.s+(i?150:62);this.letzte=-1;
  if(i)for(let q=0;q<3;q++)this.autos.push(this.neu('dea',(q+1)%3,this.s-26-q*9,this.v,{art:'dea',i:q,z:'folgt',t:0,merk:0}));
  // Drehbuch: ab welcher Stelle welcher Angriff kommt
  const s=this.s;if(this.mi!==i)this.mild=0;if(i===1)this.plan=[[s+150,'vorbei',0],[s+560,'draengen',0]];if(i===2)this.plan=[[s+110,'vorbei',1],[s+420,'draengen',0]];if(i===4)this.plan=[[s+20,'michelle'],[s+90,'vorbei',1],[s+350,'riegel']];
  this.verkehr();this.melde('abschnitt',i)}
 neu(k,sp,S,v,o={}){const f=this.fz[k]||{l:4.8,b:1.95};return{id:++this.nr,k,spur:sp,S,v,l:f.l,b:f.b,x:SPUR[sp],vx:0,art:'zivil',ph:this.R()*6,brems:0,kick:0,...o}}
 /** Spurwechsel: -1 links, 1 rechts. Gibt zurück, ob er geht */
 wechsel(d){if(this.art!=='fahrt'||this.stand)return false;
  const a=ausfahrt(this.k);if(d>0&&this.ziel===2&&this.i===4&&this.s>a-10&&this.s<a+110){this.raus();return true}
  const z=kl(this.ziel+d,0,2);if(z===this.ziel)return false;this.von=this.ziel;this.ziel=z;this.melde('spur',d);return true}
 raus(){if(this.art!=='fahrt')return;this.art='raus';this.ta=0;this.melde('raus')}
 // ---- Verkehr: Reihen, die alle gleich schnell fahren. So bleibt immer eine Spur offen
 wahl(sp){const h=l=>l.filter(k=>this.fz[k]);return this.aus(sp===2?h(['laster','laster','car','mobil','kombi','liefer']):sp===1?h(['kombi','klein','liefer','mobil','car']):h(['klein','kombi','klein','liefer']))||Object.keys(this.fz)[0]}
 verkehr(){const i=this.i,v0=Z_V[i],vp=TEMPO[i];while(this.reiheS<this.s+760){const S=this.reiheS;this.reiheS+=i?100+this.R()*34:46+this.R()*18;
   const tr=this.s+(S-this.s)*vp/(vp-v0),a=ausfahrt(this.k);   // hier holt man die Reihe ein
   if(!i&&tr>KURS.radar-70)continue;if(i>0&&i<4&&tr>KURS.tunnel[1]-90)continue;if(i===4&&tr>a-330)continue;
   // Muster: welche Spuren besetzt sind; nicht zweimal dieselbe Lücke
   let m;do m=this.aus(i?[[2],[1,2],[0,2],[1],[0,1],[1,2]]:[[2],[2],[1,2],[1],[0,2]]);while(m.length>1&&m.join()===this.letzte);this.letzte=m.join();
   let o=0;for(const sp of m){const k=this.wahl(sp);this.autos.push(this.neu(k,sp,S+o,v0,{farbe:floor(this.R()*5)}));o+=6+this.R()*9}}}
 /** Ist die Spur im Bereich S0..S1 frei? */
 leer(sp,S0,S1,ohne){for(const a of this.autos)if(a!==ohne&&a.spur===sp&&a.S<S1&&a.S+a.l>S0)return false;return!(this.sperre&&sp!==this.frei&&S1>KURS.sperre-30&&S0<KURS.sperre+3)}
 // ---- Regie der Verfolger
 regie(){const s=this.s,D=this.autos.filter(a=>a.art==='dea');
  if(this.i===1&&s>KURS.ab[2])this.weiter(2);if(this.i===2&&s>KURS.ab[3])this.weiter(3);if(this.i===3&&s>KURS.ab[4])this.weiter(4);
  // Noch im Tunnel: die Strecke dahinter wird leer, damit vor der Sperre niemand steht
  if(this.i===2&&s>KURS.tunnel[1]-150&&!this.weg.has('leer')){this.weg.add('leer');this.autos=this.autos.filter(a=>a.art!=='zivil'||a.S<KURS.tunnel[1]+10)}
  // Strassensperre: Lücke nie auf der eigenen Spur
  if(this.i===3&&!this.sperre&&s>KURS.sperre-400){this.frei=this.mild>2?this.ziel:this.aus([0,1,2].filter(q=>q!==this.ziel));this.sperre=[0,1,2].filter(q=>q!==this.frei).map((q,j)=>this.neu('dea',q,KURS.sperre,0,{art:'steht',quer:j?1:-1,l:1.94,b:4.8}));this.autos.push(...this.sperre);this.melde('sperre',this.frei)}
  while(this.plan.length&&s>this.plan[0][0]){const [,a,n]=this.plan[0];if(a==='michelle'){this.plan.shift();if(this.fz.michelle){this.autos.push(this.neu('michelle',0,s-34,this.v+12,{art:'michelle',t:0,x:this.x-2.7}));this.melde('michelle')}continue}
   const d=D.filter(q=>q.z==='folgt').sort((p,q)=>q.S-p.S)[0];if(!d||D.some(q=>q.z!=='folgt'&&q.z!=='zurueck'))break;this.plan.shift();d.t=0;d.n=n||0;
   if(a==='draengen'&&this.ziel===1)d.z='neben',d.spur=this.leer(0,s-12,s+45,d)?0:2;else if(a==='riegel'&&this.ziel!==2)d.z='riegel',d.spur=2;else d.z='vorbei',d.spur=-1}}
 weiter(i){this.i=i;const s=this.s;if(i===2)this.plan.push([s+110,'vorbei',1],[s+420,'draengen',0]);if(i===4)this.plan.push([s+20,'michelle'],[s+90,'vorbei',1],[s+350,'riegel']);if(i===3)this.plan=[];if(i===4)this.reiheS=max(this.reiheS,s+230);this.melde('abschnitt',i)}
 dea(d,dt){const s=this.s,v=this.v;d.t+=dt;d.brems=0;let vz=v,a=14;const mein=this.ziel,naechste=()=>{let b=-1,w=-1;for(const q of[mein-1,mein+1])if(q>=0&&q<=2){let f=0;for(f=0;f<60;f+=6)if(!this.leer(q,d.S-2,s+f,d))break;if(f>w)w=f,b=q}return b};
  const vorn=()=>{let g=999;for(const o of this.autos)if(o!==d&&o.S>d.S&&abs(o.x-d.x)<2.1)g=min(g,o.S-d.S-d.l);return g};
  if(d.z==='folgt'){const ab=8+this.vor*44+d.i*7.5+(this.i===3?16:0);vz=kl(v+(s-HINT-ab-d.l-d.S)*.7,v-15,v+15);if((d.merk-=dt)<0){d.merk=.5+this.R()*.5;const w=[(mein+[0,1,2][d.i])%3,mein,0,1,2];d.spur=w.find(q=>this.leer(q,d.S-3,d.S+d.l+26,d))??d.spur}
   // knapper Vorsprung: der vorderste schubst von hinten
   if(d.i===0&&this.vor<.38&&this.i!==3&&d.spur===mein&&d.t>3.2&&abs(d.x-this.x)<1){d.z='schubst';d.t=0}}
  else if(d.z==='schubst'){vz=v+7;if(d.S+d.l>s-HINT-.25){this.vor-=.025;this.v+=1.5;this.melde('schubs');d.z='folgt';d.t=0;d.v=v-5}else if(d.t>3||d.spur!==mein){d.z='folgt';d.t=0}}
  else if(d.z==='vorbei'){if(d.spur<0||d.spur===mein)d.spur=naechste();vz=v+14;if(d.S>s+VORN+8){d.z='schneidet';d.t=0;d.spur=mein;this.melde('schneidet',d)}else if(d.t>8)d.z='zurueck'}
  else if(d.z==='schneidet'){vz=v+2.5;if(d.t>.95){d.z='bremst';d.t=0;this.melde('bremst',d)}}
  else if(d.z==='bremst'){d.brems=1;a=15;vz=max(v-15,27);if(d.spur!==mein&&d.n>0&&d.t>.45&&d.S>s+9){d.n--;d.z='schneidet';d.t=.25;d.spur=mein}else if(d.t>1.8){d.z='zurueck';d.t=0}}
  else if(d.z==='neben'){if(mein!==1){d.z='vorbei';d.t=0;d.spur=-1}else{const z=s-1.9-d.S;vz=v+kl(z*1.3,-10,13);if(abs(z)<1.6&&abs(d.x-SPUR[d.spur])<.5){d.z='holtaus';d.t=0;this.melde('draengt',sign(d.x-this.x))}else if(d.t>8)d.z='zurueck'}}
  else if(d.z==='holtaus'){vz=v+(s-1.9-d.S)*2;d.kick=sign(d.spur-1)*.45;if(d.t>.95){d.z='rammt';d.t=0;d.kick=0;d.spur=1}}
  else if(d.z==='rammt'){vz=v+(s-1.6-d.S)*1.5;if(d.t>.85){d.z='zurueck';d.t=0}}
  else if(d.z==='riegel'){const z=s-1.6-d.S;vz=v+kl(z*1.3,-10,13);if(s>ausfahrt(this.k)-165||mein===2&&d.t>1.5){d.z='zurueck';d.t=0}}
  else if(d.z==='zurueck'){d.brems=d.t<.6?1:0;vz=v-12;if(d.spur===mein&&d.S>s){d.brems=0;vz=44;if(d.t>.5){d.t=0;const q=[mein-1,mein+1].find(q=>q>=0&&q<=2&&this.leer(q,d.S-5,d.S+d.l+5,d));if(q!==undefined)d.spur=q}}if(d.S+d.l<s-HINT-5){d.z='folgt';d.merk=0}}
  // nicht durch andere hindurch
  const g=vorn();if(g<30&&d.z!=='zurueck'&&d.z!=='bremst'){const o=this.autos.find(o=>o!==d&&o.S>d.S&&abs(o.x-d.x)<2.1&&o.S-d.S-d.l===g);if(o&&o.v<vz)vz=min(vz,o.v+max(0,g-3)*.8);if(o&&o.art==='zivil'&&g<30&&(d.z==='vorbei'||d.z==='folgt')&&d.S<s-9){const q=[0,1,2].find(q=>q!==d.spur&&abs(q-d.spur)<2&&this.leer(q,d.S-2,d.S+d.l+26,d));if(q!==undefined&&(q!==mein||d.z==='folgt'||d.S<s-22))d.spur=q}}
  if(this.sperre&&d.S<KURS.sperre+3&&d.S>KURS.sperre-190)d.spur=this.frei;
  d.v+=kl(vz-d.v,-(d.z==='bremst'||g<12?26:16)*dt,a*dt);d.S+=d.v*dt;
  const zx=SPUR[max(0,d.spur)]+d.kick;d.vx+=(kl((zx-d.x)*3.2,-6.8,6.8)-d.vx)*(1-exp(-dt*8));d.x+=d.vx*dt}
 stoss(a,st,art){if(this.sperrzeit>0)return;this.sperrzeit=.75;if(this.jagt)this.vor-=st/(1+this.mild*.4);this.melde('stoss',{a,art,seite:sign(a.x-this.x)})}
 kontakt(){const s=this.s;for(const a of this.autos){if(a.art==='michelle')continue;if(a.S<s+VORN&&a.S+a.l>s-HINT&&abs(a.x-this.x)<BR+a.b/2){const q=sign(this.x-a.x)||1;if(this.sperrzeit>0)continue;
    if(a.art==='steht'){this.fang('sperre');return}
    const ich=this.vx*q<-1&&abs(this.vx)>=abs(a.vx);this.stoss(a,ich?.15:.20,ich?'ich':'ramme');a.vx=-q*3.2;if(a.art==='zivil')a.kick=-q*.5;
    // zurück oder hinüber geschoben, wenn dort Platz ist
    let z=ich?this.von:min(2,max(0,this.ziel+q));if(!ich&&z!==this.ziel&&!this.leer(z,s-8,s+14))z=this.ziel;this.ziel=z;this.vx=q*4.2;if(a.art==='dea'){a.spur=kl(a.spur===z?a.spur-q:a.spur,0,2);if(a.z==='rammt'||a.z==='neben'||a.z==='riegel'||a.z==='holtaus')a.z='zurueck',a.t=0}}}}
 fang(w){if(this.art!=='fahrt')return;this.art='erwischt';this.ta=0;this.vor=0;this.melde('erwischt',w);const s=this.s;let n=0;for(const d of this.autos)if(d.art==='dea'){d.z='stellt';d.t=0;d.n=n++}}
 schritt(dt){this.t+=dt;if(this.stand)return;this.sperrzeit-=dt;this.not-=dt;const s0=this.s,i=this.i;
  if(this.art==='fahrt'){this.verkehr();if(this.jagt)this.regie()}
  // quer
  const a=ausfahrt(this.k);let zx=SPUR[this.ziel];if(this.art==='raus')zx=rampe(this.s-a);const vz=this.art==='raus'?(rampe(this.s+8-a)-rampe(this.s-a))/8*this.v+(zx-this.x)*2.2:kl((zx-this.x)*3.1,-6.6,6.6);this.vx+=(vz-this.vx)*(1-exp(-dt*(this.art==='raus'?9:8)));this.x+=this.vx*dt;
  // längs
  let v=TEMPO[i],ab=0,va=null,g=999;for(const o of this.autos)if(o.art!=='michelle'&&abs(o.x-this.x)<BR+o.b/2-.2&&o.S+o.l*.5>this.s){const q=o.S-this.s-VORN;if(q<g)g=q,va=o}
  this.voraus=va;this.luecke=g;
  if(this.art==='fahrt'){if(va){const c=this.v-va.v;if(va.art==='steht'){if(g<20){this.fang('sperre')}}else if(c>3&&g<c*.38+2.4&&this.not<-.35){this.not=.55;if(this.jagt)this.vor-=(va.art==='dea'?.22:.17)/(1+this.mild*.4);this.melde('auffahren',va)}if(va.art!=='steht'&&(this.not>0||g<16))v=min(v,va.v-(g<4?2.5:0)+max(0,g-5)*.75)}
   ab=this.not>0?75:v<this.v?22:this.jagt?9:5.5}
  else if(this.art==='raus'){v=27;ab=v<this.v?11:4}
  else{v=0;ab=va&&va.art==='steht'?max(30,this.v*this.v/2/max(1.2,g-1)):24}
  this.v+=kl(v-this.v,-ab*dt,ab*dt);if(this.v<.05)this.v=0;this.s+=this.v*dt;
  // andere
  for(const o of this.autos){if(o.art==='dea'){if(o.z==='stellt'){this.stellen(o,dt)}else if(this.art==='raus'){o.v+=kl(42-o.v,-14*dt,14*dt);o.S+=o.v*dt;o.brems=1}else this.dea(o,dt)}
   else if(o.art==='michelle'){o.t+=dt;const da=o.t<8.5,z=this.s+10.5-o.S;const v1=da?this.v+kl(z*1.1,-8,15):this.v+17;o.v+=kl(v1-o.v,-14*dt,16*dt);o.S+=o.v*dt;const x0=this.x-(o.S<this.s+4?2.75:2.35),x1=da&&!this.autos.some(a=>a!==o&&a.art!=='michelle'&&a.S-o.S<26&&a.S+a.l-o.S>-7&&abs(a.x-x0)<a.b/2+.75)?x0:-6.6;o.vx+=(kl((x1-o.x)*2.6,-5,5)-o.vx)*(1-exp(-dt*6));o.x+=o.vx*dt}
   else if(o.art==='zivil'){
    // wer neben oder hinter einem langsam gewordenen Spieler fährt, bremst: so ist man nie eingeklemmt
    const v2=this.v<Z_V[i]+7&&o.S<this.s+5?Z_V[i]*.55:Z_V[i];o.v+=kl(v2-o.v,-9*dt,4*dt);o.S+=o.v*dt;if(this.sperre&&o.S<KURS.sperre&&o.S>KURS.sperre-140)o.spur=this.frei;o.kick*=exp(-dt*1.2);const x1=SPUR[o.spur]+o.kick+sin(this.t*.5+o.ph)*.10;o.vx+=(kl((x1-o.x)*1.8,-3,3)-o.vx)*(1-exp(-dt*5));o.x+=o.vx*dt;o.brems=0}}
  this.autos=this.autos.filter(o=>o.S>this.s-(o.art==='zivil'?150:400)&&o.S<this.s+1100);
  if(this.art==='fahrt'){this.kontakt();
   if(this.jagt){if(this.v<TEMPO[i]-6)this.vor-=.055*dt/(1+this.mild*.5);else this.vor=min(1,this.vor+.026*dt);if(this.vor<=0)this.fang('eng')}
   // Marken an der Strecke
   const ueber=(m,n)=>{if(s0<m&&this.s>=m&&!this.weg.has(n+m)){this.weg.add(n+m);this.melde(n,m)}};
   if(i===0){ueber(KURS.radar-150,'radarnah');ueber(KURS.radar,'radar');if(this.s>KURS.film){this.stand=true;this.melde('film')}}
   ueber(KURS.tunnel[0],'tunnel');ueber(KURS.tunnel[1],'tunnelende');ueber(KURS.sperre+4,'durch');for(const[m]of KURS.tafeln)ueber(m-70,'tafel');
   if(i===4){ueber(a-260,'ausfahrtnah');if(this.ziel===2&&abs(this.x-SPUR[2])<1.2&&this.s>a+45&&this.s<a+110)this.raus();else if(this.s>=a+110){this.k++;this.vor-=.10;this.plan.push([this.s+90,'vorbei',1]);this.melde('verpasst')}}}
  else{this.ta+=dt;if(this.art==='raus'&&this.s>a+268&&!this.stand){this.stand=true;this.melde('ende')}if(this.art==='erwischt'&&this.ta>4.1&&!this.stand){this.stand=true;this.melde('erwischtEnde')}}}
 /** Einkreisen: einer stellt sich vorne quer, zwei daneben */
 stellen(d,dt){const Z=[[this.s+11.6,0],[this.s+3.6,-3.25],[this.s+4.5,3.3]][d.n%3],q=max(0,Z[0]-d.S);if(this.i===3&&this.sperre&&d.n===0)Z[0]=this.s-9;d.brems=q<8?1:0;const v=this.v+kl((Z[0]-d.S)*2.1,-30,34);d.v+=kl(v-d.v,-60*dt,60*dt);d.S+=d.v*dt;const zx=d.n%3===0&&d.S<this.s+3?this.x+(this.x>0?-3.4:3.4):this.x+Z[1];d.x+=kl(zx-d.x,-5*dt,5*dt)}
}
export const TEMPOTAFEL=TEMPO;
