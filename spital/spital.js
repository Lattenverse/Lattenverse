// Spital: eigenes Gebäude am Reussufer. Die Lattenschwester behandelt alles mit Caffè Latte.
// Visite: drei Patienten aus der Stadt, je drei Antworten, eine heilt. Einmal am Tag gibt es dafür Blüten (S.vis = Tag). Infusion beendet den Rausch wie das Bett im Gütsch.
window.SPITAL=(()=>{
'use strict';
const WEISS='#f6f9fb',SCHATTEN='#bccad6',MINT='#3fb8a8',ROT='#e0243a';
VOR.schwester=voll([0,10,3,0,0,0,0,9,0,4,0,3,0,0,0]);STIMME.HOEHE.schwester=246;
Object.assign(REDE,{schwester:['Sie sehen blass aus. Latte?','Bitte nicht im Gang sterben.','Ich komme gleich. Das sage ich seit Montag.','Puls ist auch nur ein Rhythmus.','Die Besuchszeit ist vorbei. Setzen Sie sich.']});
leute.push(neuL({k:'schwester',d:VOR.schwester,name:'Lattenschwester',heim:nahe(-1430,975)},nahe(-1430,975),41));
// ===== Lattenschwester: Häubchen, Stethoskop, Becher. Figurmasse: Boden 0, Schultern -38, Kopf -58 =====
function haube(){pa('M-13.500,-67 Q0,-73 13.500,-67 L11.500,-78.500 Q0,-84 -11.500,-78.500Z','#fff',INK,1.700);pa('M-12.300,-75 Q0,-80.500 12.300,-75 L11.900,-77.200 Q0,-82.500 -11.900,-77.200Z',MINT);becherli(0,-70.500,.62)}
const becherli=(x,y,s)=>at(x,y,s,()=>{pa('M-4.600,-8 L4.600,-8 L3.400,3 L-3.400,3Z',ROT,INK,1.500);rr(-5.600,-10.300,11.200,2.900,1,INK);rr(-4.900,-9.700,9.800,1.700,.6,'#fff6e6')});
function figur(T,ph,m,o={}){c.save();c.translate(0,0);kerl(VOR.schwester,ph,{m:m||'da',sr:1});const a=ph==null?0:sin(ph*TAU);pa('M-6.500,-39 Q-7.500,-29 -2.500,-25.500 Q3.500,-23.500 5.500,-28 Q7,-33 6,-39',null,INK,2.600);pa('M-6.500,-39 Q-7.500,-29 -2.500,-25.500 Q3.500,-23.500 5.500,-28 Q7,-33 6,-39',null,'#4a5a72',1.200);el(-2.500,-25,2.400,2.400,INK);el(-2.500,-25,1.500,1.500,'#c8d2e4');haube();c.restore();if(!o.leer){const x=14.500+a*8,y=-19-abs(a)*2;becherli(x+1,y,1);for(let i=0;i<2&&!RM;i++){const u=(T*.5+i*.5)%1;c.globalAlpha=(1-u)*.6;pa(`M${x+i*3-1},${y-12-u*9} q2,-2.500 0,-5 q-2,-2.500 0,-5`,null,'#fff',1.300);c.globalAlpha=1}}}
function zeichne(q,x,y,r,lauf){el(x,y,11,4,'#0a103038');at(x,y,KS,()=>{c.scale(r,1);const ph=lauf?(q.weg*3.400%8)/8:null;figur(t,ph,'da')})}
// ===== Gebäude =====
const H=L=>58+L*10;
function krankenwagen(u,v,licht){quader(u,v,u+.98,v+.46,3,7,'#2a2f3a');quader(u,v,u+.70,v+.46,6,25,WEISS,{r:'#c6d0dc'});quader(u+.70,v+.02,u+.98,v+.44,6,18,WEISS,{r:'#a9c9de',t:'#fff'});
 wandL(u,v+.46,25,()=>{rr(0,9,31,3.200,0,ROT);rr(0,13,31,1.200,0,MINT);rr(23.500,2.500,7,5.500,.8,INK);rr(24.300,3.200,5.400,4.200,.6,'#8fc8ea');herz(9,4.800,.36)});wandR(u+.98,v+.44,18,()=>{rr(1.500,1.500,10.500,6,.8,INK);rr(2.300,2.200,9,4.600,.6,'#9fd4f2')});
 for(const a of [.18,.78]){const [x,y]=P3(u+a,v+.48,3);el(x,y,4,4.400,INK);el(x,y,1.700,1.900,'#aab4c4')}{const [x,y]=P3(u+.60,v+.24,25);rr(x-6,y-4.500,12,4.500,1.500,INK);rr(x-5,y-3.700,5,3,1,licht?'#7ad0ff':'#2a62d8');rr(x+.2,y-3.700,5,3,1,licht?'#2a62d8':'#7ad0ff')}}
const herz=(x,y,s)=>at(x,y,s,()=>{pa('M0,8 C-15,-3 -9,-14 0,-6 C9,-14 15,-3 0,8Z',ROT,INK,1.800);pa('M-8,-1 L-3.500,-1 L-1.500,-5 L1.500,3.500 L3.500,-1 L8,-1',null,'#fff',1.900)});
function band(b,h,n,D,L){const et=Math.floor((h-30)/17);for(let e=0;e<et;e++){const y=10+e*17;rr(3,y,b-6,11.500,1.500,INK);const w=(b-8)/n;for(let i=0;i<n;i++){const x=4+i*w,q=hash(i*7+e*5+(D?3:0));rr(x+.4,y+1,w-1.200,9.500,.7,q>.72?'#ffe9a8':D?'#7fb4cc':'#a8dcee');if(q<.34){rr(x+.4,y+1,(w-1.200)*(.45+q),9.500,.5,D?'#8fd0c6':'#bfeee6');for(let j=1.500;j<(w-1.200)*(.45+q);j+=2.200)rr(x+.4+j,y+1,.6,9.500,0,'#2a8a7c40')}else if(q>.86){ln('#5a6a82',.9,x+w*.7,y+2,x+w*.7,y+10);rr(x+w*.7-3,y+2.300,2.600,3.600,.8,'#b8784a')}else if(q>.60&&q<.66){el(x+w*.4,y+5.800,2,2,HAUT[1]);rr(x+w*.4-2.600,y+7.400,5.200,3,.8,'#fff')}}rr(2,y+12,b-4,1.700,.4,D?'#2f9a8c':MINT)}}
function haus(L){const h=H(L),a=[-1.50,-1.45,1.10,.35],B=(a[2]-a[0])*32,T=(a[3]-a[1])*32;
 quader(-1.900,-1.900,1.900,1.900,0,4,'#8a909a',{t:winter()?'#eaf1f6':'#c9ced4'});for(const [u,v] of [[-1.650,-1.7],[1.650,-1.650],[1.700,.2]])palmeKlein(u,v);
 // Bettenhaus dahinter ab Stufe 4
 if(L>=4){const h2=h+26+(L-4)*13;quader(-1.35,-1.62,.1,-.72,4,h2,WEISS,{r:SCHATTEN});wandL(-1.35,-.72,h2,()=>band(46,h2-h+40,5,0,L));wandR(.1,-.72,h2,()=>band(29,h2-h+40,3,1,L));dach(-1.35,-1.62,.1,-.72,h2)}
 quader(...a,4,h,WEISS,{r:SCHATTEN});
 wandL(a[0],a[3],h,()=>{band(B,h,7,0,L);const y=h-25;
  // Notaufnahme mit Schiebetüre
  rr(B*.5-17,y-2,34,24,1.800,INK);for(const x of [B*.5-15.300,B*.5+.6]){rr(x,y-.3,14.700,22,.8,'#b4e4f2');rr(x+1.500,y+1.500,3.500,18,.6,'#ffffffa0')}rr(B*.5-.7,y-.3,1.400,22,0,INK);rr(4,y+3,B*.5-25,15,1,INK);rr(5.200,y+4.200,B*.5-27.400,12.600,.6,'#a8dcee');rr(B*.5+21,y+3,B*.5-25,15,1,INK);rr(B*.5+22.200,y+4.200,B*.5-27.400,12.600,.6,'#ffe9a8')});
 wandR(a[2],a[3],h,()=>{band(T,h,5,1,L);const y=h-24;rr(5,y,T-10,19,1.200,INK);rr(6.300,y+1.300,T-12.600,16.400,.7,'#8fbccf');for(let i=1;i<4;i++)rr(5+(T-10)*i/4-.6,y+1,1.200,17,0,INK)});
 dach(...a,h);
 // Vordach mit Schrift
 quader(-.72,a[3],.32,a[3]+.52,30,36,MINT,{r:'#2a8a7c',t:'#8fe0d4'});wandL(-.72,a[3]+.52,36,()=>txt('NOTFALL',16.600,3.100,passt('NOTFALL',30,5.600),'#fff'));for(const u of [-.68,.28]){const [x,y]=P3(u,a[3]+.48,4);ln(INK,3,x,y,x,y-26);ln('#dfe6f0',1.300,x,y,x,y-26)}
 // Schriftzug auf dem Dach
 {const [x,y]=P3(-.2,a[3]-.05,h+5);c.save();c.translate(x,y);c.transform(1,.5,0,1,0,0);for(const d of [-26,26])ln(INK,2.200,d,0,d,-6);rr(-37,-21,74,17,3.500,INK);rr(-35.500,-19.500,71,14,2.500,ROT);txt('SPITAL',6,-12,passt('SPITAL',46,12),'#fff');c.restore();at(x-26,y-26,1,()=>{c.transform(1,.5,0,1,0,0);herz(0,0,.62)})}
 // Der Becher am Tropf: Infusion für die ganze Stadt
 {const [x,y]=P3(.62,-.85,h+4),s=.62+min(6,L)*.085;at(x,y,s,()=>{ln(INK,5,24,2,24,-66);ln('#dfe6f0',2.600,24,2,24,-66);pa('M24,-66 Q24,-73 15,-73 L4,-73',null,INK,5);pa('M24,-66 Q24,-73 15,-73 L4,-73',null,'#dfe6f0',2.600);glow(0,-40,40,'#ff6a5a',.22);pa('M-13,-62 L13,-62 L9.500,-24 L-9.500,-24Z',lin(-13,0,13,0,'#ff5a62',ROT,'#8a0c1c'),INK,2);rr(-15.500,-68.500,31,7.500,2.500,INK);rr(-14,-67.200,28,5,1.800,'#fff6e6');txt('LATTE',0,-45,passt('LATTE',18,8),'#fff');pa('M0,-24 C0,-10 -14,-14 -14,0 C-14,8 -20,8 -22,10',null,INK,3.600);pa('M0,-24 C0,-10 -14,-14 -14,0 C-14,8 -20,8 -22,10',null,'#c89a6a',1.900)})}
 // Dachgarten mit verbundenem Bonsi
 if(L>=3){const [x,y]=P3(.78,.02,h+4);at(x,y,.9,()=>bonsi(1))}
 krankenwagen(.62,.92,0);
 // Bank und Rollstuhl
 if(L>=2){const [x,y]=P3(-1.42,1.02,4);el(x,y,7,6.600,INK);el(x,y,5.400,5,'#c8d2e0');el(x,y,1.500,1.500,INK);pa(`M${x-6},${y-6} L${x-6},${y-17} M${x-6},${y-8} L${x+6},${y-8} L${x+8},${y+3}`,null,INK,3.400);pa(`M${x-6},${y-6} L${x-6},${y-17} M${x-6},${y-8} L${x+6},${y-8} L${x+8},${y+3}`,null,MINT,1.700)}}
const palmeKlein=(u,v)=>{const [x,y]=P3(u,v,4);rr(x-4,y-6,8,7,1.500,INK);rr(x-2.800,y-5,5.600,5,1,'#fff');el(x,y-11,7,6.600,INK);el(x,y-11,5.700,5.300,'#3f9a5a');el(x-1.500,y-12.500,2.600,2.200,'#6ac47e')};
function dach(u0,v0,u1,v1,z){const s=winter();quader(u0-.05,v0-.05,u1+.05,v1+.05,z,z+4,'#ffffff',{r:'#c3ced9',t:s?'#f6fafd':'#dfe5ea'});quader(u0+.12,v0+.12,u1-.12,v1-.12,z+2,z+2.400,'#cfd6dd',{t:s?'#eaf1f7':'#c5ccd4'})}
// Bonsai im Topf, v: mit Verband
function bonsi(v){rr(-11,-6,22,7,2,INK);rr(-9.600,-4.900,19.200,4.700,1.300,'#b8562a');pa('M-1,-5 C-8,-12 6,-16 -2,-24',null,INK,6.500);pa('M-1,-5 C-8,-12 6,-16 -2,-24',null,'#8a5230',4);if(v)for(let i=0;i<3;i++)ln('#fff',2,-3.500+i*.8,-9.500-i*3.200,3.500+i*.4,-11-i*3.200);for(const [x,y,r] of [[-9,-22,6.500],[7,-20,6],[-1,-29,7.500]]){el(x,y,r+1.300,r*.62+1.300,INK);el(x,y,r,r*.62,'#2f8a4a');el(x-1.500,y-1.200,r*.55,r*.28,'#6ac47e')}}
function turm(Z,g,q,A,B,L){// Ab Stufe 7: Türme wie Infusionsbeutel, der Becher ganz oben
 const T=(u,v,r,h,f)=>{const [x,y]=P3(u*g,v*g,20);stumpf(x,y,r,r*1.080,h,['#ffffff','#e2f4f2','#8fb8b8']);reihen(x,y,r,r*1.080,h*.94,Math.floor(h/11),f,[4,3],3.200);ringL(x,y-h,r*1.080,A,2.400);return[x,y-h]};
 T(-.55,-.5,17,Z*.52,'#3fd8c4');T(.6,-.45,15,Z*.44,'#3fd8c4');if(q>.3)T(-.55,.45,13,Z*.30,'#ffe6a0');if(q>.6)T(.6,.45,12,Z*.24,'#ffe6a0');const [x,y]=T(0,-.05,26,Z*.60,'#ff8a92'),s=.9+q*.45;glow(x,y-34*s,56*s,'#ff5a62',.4);at(x,y,s,()=>{pa('M-20,-58 L20,-58 L15,0 L-15,0Z',lin(-20,0,20,0,'#ff6a72',ROT,'#8a0c1c'),INK,2);rr(-23,-66,46,9,3,INK);rr(-21.300,-64.600,42.600,6.200,2.200,'#fff6e6');herz(0,-28,1.050)})}
// Vor der Tür: Lattenschwester, Blaulicht, Dampf
function leben(L,Z){if(leute.find(l=>l.k==='schwester')?.da>0)Z(.1,1.150,()=>at(0,0,KS,()=>figur(t,null,sin(t*.6)>.4?'froh':'da')));if(L<7&&!RM&&t%14<4){const a=Math.floor(t*5)%2;Z(1.220,1.150,()=>glow(a?-5:6,-28,24,'#4aa8ff',.8))}}
// ===== Gespräch =====
const setzTon=n=>{for(const [i,k] of n.entries())tone(HZ_(k),.35,i*.11,'sine',.13)};
const wer={n:'Lattenschwester',st:'schwester',mal(m){c.fillStyle=lin(0,0,0,300,'#d6f2ee','#f7fbfb');c.fillRect(0,0,300,300);rr(18,24,96,112,8,'#fff');rr(26,32,80,96,5,'#a8dcee');rr(64,32,4,96,0,'#fff');rr(26,78,80,4,0,'#fff');rr(214,30,58,44,6,'#1f2c3a');pa('M220,54 L232,54 L238,40 L246,66 L252,54 L266,54',null,'#4aff7a',3);rr(0,214,300,6,0,MINT);at(150,356+(RM?0:sin(t*2)*2),3.450,()=>figur(t,null,m))}};
const P={jade:'Jademann',anwalt:'Anwaltmann',gaggi:'Gaggimann',sevderus:'Sevderus',benno:'Benno',samshel:'Samshel',michelle:'Michelle Fuchs',hai:'Immobilienhai',latte:'Lattenmann',pilot:'Kapitän Latte',becher:'Wütender Becher',maho:'Maho',sozi:'Sozialarbeiter',kraut:'Kräutermann'};
const patient=k=>({n:P[k],st:{benno:'benno',maho:'rap'}[k]||k,mal(m){c.fillStyle=lin(0,0,0,300,'#bfe6e0','#eaf6f4');c.fillRect(0,0,300,300);rr(20,110,260,200,26,INK);rr(26,116,248,190,22,'#fff');if(k==='hai'||k==='becher')at(150,k==='hai'?300:290,k==='hai'?2.500:3,()=>k==='hai'?hai?.():becherLauf(null));else at(150,372,3.500,()=>k==='kraut'&&window.KRAUT?KRAUT.figur(t,null,m):kerl(VOR[k],null,{m:m==='da'?'schlaf':m}));rr(0,236,300,64,0,INK);rr(0,241,300,60,0,'#eef7fb');for(let i=0;i<8;i++)rr(i*42-6,241,14,60,0,'#8fc8e4');
 // Fiebermesser
 c.save();c.translate(196,186);c.rotate(-.5);rr(0,-4,46,8,4,INK);rr(2,-2.300,42,4.600,2.300,'#fff');rr(2,-1,24,2,1,ROT);c.restore()}});
// Beschwerde, dann [Antwort, was der Patient sagt, 1 = geheilt]
const FAELLE=[
 ['jade','Mein Hals. Er fühlt sich plötzlich so leicht an.',[['Ihre Kette ist weg.','Das ist keine Krankheit. Das ist Armut. Holen Sie sie zurück!',1],['Das sind die Mandeln.','Aus Gold? Dann bleiben sie drin.'],['Sie bekommen eine Halskrause.','Nur mit Steinen. Grossen.']]],
 ['anwalt','Ich habe keine Stimme mehr. Das sage ich unter Protest.',[['Zwei Tage schweigen.','Schweigen? Wissen Sie, was das pro Stunde kostet?'],['Dann reden zuerst alle anderen.','Alle … anderen? … Oh. Es kommt zurück. EINSPRUCH!',1],['Inhalieren Sie.','Ich inhaliere nur Gesetze.']]],
 ['gaggi','Es kommt etwas auf mich zu. Ich weiss nur nicht wann und wie viel.',[['Das ist Angst.','Angst habe ich nicht budgetiert.'],['Das ist eine Rückstellung.','Endlich nimmt mich jemand ernst. Darf ich sie verbuchen?',1],['Das ist der Bus.','Der Bus war pünktlich. Das war der Moment, in dem es anfing.']]],
 ['sevderus','Ich spüre meinen Rücken nicht mehr.',[['Sie liegen darauf.','Er trägt mich. Er trägt mich immer.'],['Sie sollten sich schonen.','Schonen? Ist das eine Übung?'],['Er ist zu gross geworden. Er hat jetzt eine eigene Postleitzahl.','Ich wusste es. Darf ich weinen?',1]]],
 ['benno','Ich habe Farbe geschluckt.',[['Viel Wasser trinken.','Dann verlaufe ich.'],['Trocknen lassen, dann eine zweite Schicht.','Habe ich dir gesagt, Samshel. Zwei Schichten!',1],['Welche Farbe?','Offen. Es hiess «Offenweiss».']]],
 ['michelle','Ich bin nicht krank. Ich bin verdeckt hier.',[['Dann schliessen Sie hinten das Hemd.','… Das war Teil der Tarnung.',1],['In welchem Fall?','Das Dessert von Zimmer vier. Jeden Abend weg. Es schmeckt übrigens gut.'],['Ich messe den Blutdruck.','Mein Blutdruck ist unter Verschluss.']]],
 ['hai','Mir tut die Lage weh. Und die Lage. Und die Lage.',[['Alle drei Zahnreihen müssen raus.','Und wer mietet die Lücken?'],['Hier sind Sie nur Mieter. Zwei Nächte.','MIETER? Ich bin gesund! Ich gehe! Ich bin nie krank gewesen!',1],['Tief durchatmen.','Ist die Luft inklusive oder Nebenkosten?']]],
 ['latte','Mein Puls ist weg. Aber kein Stress.',[['Sie haben Puls vier. Das ist Ihr Bestwert.','Vier? Ich war vorhin auf der Treppe.',1],['Wir rufen den Notarzt.','Der soll sich Zeit lassen.'],['Haben Sie Stress?','Was ist das?']]],
 ['pilot','Bei mir dreht sich alles.',[['Sie sind seekrank. Wir schaukeln zurück.','Backbord! … Steuerbord! … Land in Sicht. Danke.',1],['Wie viele Finger sehen Sie?','Zwölf Knoten.'],['Setzen Sie sich.','Der Kapitän setzt sich zuletzt.']]],
 ['becher','MIR IST KALT!',[['Hier ist eine Decke.','DANN BIN ICH LAUWARM! WISSEN SIE, WAS MAN MIT LAUWARMEN MACHT?'],['Sie sind ein Caffè Latte. Das muss so.','ACH SO. … ACH SO! DANN IST MIR HERRLICH!',1],['Ich messe Fieber.','VIER GRAD! SEHEN SIE! VIER!']]],
 ['maho','Hallo? Test, Test. Schwester, ist das schlimm?',[['Der Test ist negativ.','Negativ? Das war mein bester Track!'],['Sie halten das Megafon verkehrt herum.','… Oh. Darum höre ich mich so gut.',1],['Machen Sie den Mund auf.','Der ist seit 2009 offen.']]],
 ['sozi','Mir geht es gut. Aber was macht das mit Ihnen, Schwester?',[['Ich stelle hier die Fragen.','Das klingt nach einer Grenze. Die feiern wir. Ich bin geheilt.',1],['Es macht mich müde.','Müde ist auch ein Gefühl. Ich hole den Kuchen.'],['Sie haben Linsen im Bart.','Die sind für Notfälle. Ist das einer?']]],
 ['kraut','Bonsi nicht mehr grabi.',[['Der Arm muss hoch.','Oben hat es auch Bonsis.'],['Zwei Wochen keine Steinbrüche.','Und ein Steinbruch?'],['Der Bonsi liegt in Zimmer zwei. Es geht ihm gut.','Bonsi! … Arm geht wieder. Schau. Autsch. Geht.',1]]]];
const tag=()=>new Date().toDateString(),lohn=n=>Math.max(3,Math.round(KR.std(S,LH)*.06*n*(1+.05*((S.geb.spital?.lv||1)-1))));
const auf=()=>{dialog('<div id="glB"></div>',[],'glred');return $('glB')};
let gruss=0;const GRUSS=['Grüezi. Haben Sie einen Termin, oder ist es ernst?','Setzen Sie sich. Nicht dort. Dort trocknet jemand.','Ich bin die Lattenschwester. Ich heile alles, was man kühl servieren kann.','Schon wieder Sie. Ihr Zimmer ist noch warm.'];
function treffen(){if(!S||mode!=='stadt'&&mode!=='dialog')return;audio();SND.hallo();const e=auf(),frei=S.vis!==tag(),b=[['Visite'+(frei?' · bis +'+fmt(lohn(3))+' '+bl:''),visite,'big']];if(GUETSCH.dran())b.push(['Infusion · '+fmt(GUETSCH.preis())+' '+bl,infusion]);b.push(['Mir geht es gut',()=>LADEN.schritt(e,wer,'Das sagen alle. Bis ich das Formular hole.',[['Tschüss',stadt,'big']])]);LADEN.schritt(e,wer,GRUSS[gruss++%GRUSS.length],b)}
function visite(){const l=FAELLE.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,3);let n=0,ok=0;const e=$('glB')||auf(),zeile=()=>'Patient '+(n+1)+' von 3';
 const fall=()=>{const [k,s,a]=FAELLE[l[n]],w=patient(k);LADEN.schritt(e,w,s,[...a].sort(()=>Math.random()-.5).map(([x,y,g])=>[x,()=>{if(g){ok++;SND.fertig()}else SND.nein();LADEN.schritt(e,w,y,[[n<2?'Nächstes Zimmer':'Fertig',()=>{n++;n<3?fall():ende()},'big']])}]))};
 const ende=()=>{const frei=S.vis!==tag(),w=frei?lohn(ok):0;if(frei){S.vis=tag();S.blu+=w;save();hud()}LADEN.schritt(e,wer,['Alle drei schlafen jetzt. Das zählt nicht als geheilt.','Einer geheilt, zwei beleidigt. Guter Schnitt für einen Montag.','Zwei geheilt. Der dritte klagt. Also der dritte ist der Anwalt.','Drei von drei. Sie sind eingestellt. Der Lohn ist Latte.'][ok],[[w?'+'+fmt(w)+' '+bl:'Gern geschehen',()=>{if(w)SND.geschenk();stadt()},'big']])};fall()}
function infusion(){const p=GUETSCH.preis(),e=$('glB')||auf();if(S.blu<p)return nichtGenug();LADEN.schritt(e,wer,'Ein halber Liter Caffè Latte, direkt in den Arm. Er ist kalt. Das ist die Therapie.',[['Aua',()=>{S.blu-=p;try{const a=JSON.parse(sessionStorage.abend||'null');if(a)sessionStorage.abend=JSON.stringify({...a,pg:0,kb:0,kk:0,zig:0,t:Date.now()})}catch{}save();hud();setzTon([0,4,7,12]);LADEN.schritt(e,wer,'So. Nüchtern und trotzdem wach. Das nennt man Frühschicht.',[['Danke',stadt,'big']])},'big']])}
const knopf=()=>'<button id="insSpital">Zur Lattenschwester</button>';
document.head.insertAdjacentHTML('beforeend','<style>#insSpital{display:block;width:100%;min-height:52px;margin:8px 0;border-radius:14px;border:1px solid #14213f;color:#fff;background:linear-gradient(130deg,#35b3a2,#14695e);font:850 16px/1.3 var(--ui);box-shadow:0 3px #0c3a34}</style>');
return{haus,turm,leben,knopf,treffen,visite,figur,zeichne,bonsi,FAELLE,H}})();
