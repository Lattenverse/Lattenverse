// Taube Döner: alle Regeln ohne Grafik, in Node testbar.
const R=(()=>{
'use strict';
// Zutaten mit dem Tag, ab dem es sie gibt
const ZUT={brot:1,fleisch:1,salat:1,joghurt:1,tomate:2,zwiebel:3,scharf:4,duerum:5,kraut:7,cocktail:9,latte:10,box:12,falafel:14,feta:17,pommes:20};
const BROTE=['brot','duerum','box'],GEMUESE=['salat','tomate','zwiebel','kraut','feta'],SAUCEN=['joghurt','cocktail'],NEBEN=['latte','pommes'];
const PREIS={brot:10,duerum:12,box:13,fleisch:5,falafel:5,latte:4,pommes:6,feta:2};
// Stammkundschaft: ab = erster Tag, ged = Geduld, tg = Trinkgeld, w = Häufigkeit
const LEUTE={
 npc0:{ab:1,w:3},npc1:{ab:1,w:3},npc2:{ab:1,w:3},npc3:{ab:2,w:3},npc4:{ab:3,w:3},npc5:{ab:4,w:3},
 latte:{ab:2,w:2,tg:1.500,immer:'latte',s:['Extra Latte!','Läuft.']},
 pilot:{ab:4,w:1.500,ged:.8,tg:1.400,s:['Boarding in zehn.','Zum Abheben.']},
 gaggi:{ab:6,w:1.500,ged:1.500,tg:.6,genau:1,s:['Korrekt belegt.','Quittung bitte.']},
 sevderus:{ab:8,w:1.500,doppel:1,sauber:1,brot:'box',tg:1.300,s:['Protein!','Kein Brot. Nie.']},
 jade:{ab:9,w:1.500,ged:.75,tg:2.600,doppel:1,s:['Iced out.','Behalt den Rest.']},
 michelle:{ab:14,w:1.500,falafel:1,tg:1.300,s:['Für mich und das Pferd.','Vegi, danke.']},
 sozi:{ab:11,w:1.200,ged:1.700,tg:0,wankt:1,s:['Wie fühlt sich das an?','Ich spüre jetzt eher Dürüm.']},
 anwalt:{ab:13,w:1.300,tg:2,blau:1,s:['Ich bin *hicks* nüchtern.','Einspruch! Mehr Sauce.']},
 samshel:{ab:10,w:1.300,flitzt:.45,tg:1,s:['Bis dann!','Anschreiben, ja?']},
 benno:{ab:15,w:1.300,flitzt:.45,tg:1,s:['Renn!','Zahlt mein Kollege.']},
 becher:{ab:16,w:1.200,ged:.5,tg:1.200,s:['SCHNELLER!','NA ENDLICH!']},
 hai:{ab:18,w:1,ged:.7,tg:4,doppel:1,s:['Ich nehm den Laden.','Lage gut. Döner besser.']}
};
const LICHT={regen:'Regen: niemand wartet gern',tauben:'Taubenplage: antippen!',feier:'Casino-Feierabend',strom:'Stromausfall',match:'Matchtag: Grossandrang',kontrolle:'Kontrolle: Fehler kosten Busse'};
const EREIGNIS={6:'regen',8:'tauben',11:'feier',13:'match',16:'strom',18:'tauben',19:'kontrolle',21:'feier',23:'regen',24:'match',26:'strom',27:'tauben',28:'kontrolle',29:'feier',30:'match'};
const TAGE=30;
// Ausbau: je fünf Stufen, bezahlt aus der Ladenkasse
const AUSBAU={
 messer:{n:'Messer',k:90,g:2.300,m:4,t:l=>(1+[0,.35,.7,1,1.500][l]).toString().replace('.',',')+' Portionen je Schnitt'},
 grill:{n:'Grill',k:70,g:2,m:5,t:l=>'+'+l*18+' % schneller gar'},
 schale:{n:'Fleischschale',k:60,g:2.100,m:4,t:l=>(3+l)+' Portionen Platz'},
 radio:{n:'Radio',k:80,g:2,m:5,t:l=>'+'+l*9+' % Geduld'},
 charme:{n:'Taubencharme',k:75,g:2,m:5,t:l=>'+'+l*20+' % Trinkgeld'},
 schild:{n:'Leuchtschild',k:110,g:2.100,m:5,t:l=>'+'+l*6+' % Preise'}
};
const kosten=(a,k)=>{const q=AUSBAU[k],l=a[k]||0;return l>=q.m?0:Math.round(q.k*q.g**l/5)*5};
const werte=(a={},haus=1)=>({schnitt:1+[0,.35,.7,1,1.500][a.messer||0],tempo:1+(a.grill||0)*.18,platz:3+(a.schale||0),geduld:1+(a.radio||0)*.09,tg:1+(a.charme||0)*.2,preis:(1+(a.schild||0)*.06)*(1+.04*(haus-1))});
// Tagesplan
function tag(n){const e=EREIGNIS[n]||'',q=Math.min(1,(n-1)/(TAGE-1));return{n,e,dauer:Math.round(62+q*30),takt:(8.200-q*4.100)*(e==='match'?.72:1),geduld:(34-q*12)*(e==='regen'?.8:1),plaetze:n<3?2:3,leute:Object.keys(LEUTE).filter(k=>LEUTE[k].ab<=n),zut:Object.keys(ZUT).filter(k=>ZUT[k]<=n),neu:Object.keys(ZUT).filter(k=>ZUT[k]===n&&n>1)}}
// Nachtschicht: wird stetig schneller, ausser Zutaten nichts vom Tagesplan
function nacht(sek,frei){const q=Math.min(1,sek/300),n=Math.max(frei,4);return{n,e:'',dauer:Infinity,takt:7.500-q*4.700,geduld:30-q*14,plaetze:3,leute:Object.keys(LEUTE).filter(k=>LEUTE[k].ab<=n),zut:Object.keys(ZUT).filter(k=>ZUT[k]<=n),neu:[]}}
const waehl=(l,z)=>l[Math.floor(z()*l.length)];
function werKommt(T,z,letzte=[]){let l=T.leute.filter(k=>!letzte.includes(k));if(T.e==='feier')l=l.filter(k=>['anwalt','hai','jade','latte','pilot'].includes(k)||z()<.25);if(!l.length)l=T.leute;const s=l.reduce((a,k)=>a+LEUTE[k].w,0);let r=z()*s;for(const k of l)if((r-=LEUTE[k].w)<0)return k;return l[0]}
// Bestellung: {brot, fl: Portionen, fa: Falafel, drin:[Gemüse, Saucen], sch: 0…3, neben:[…], alles}
function bestellung(T,wer,z){const L=LEUTE[wer]||{},hat=k=>T.zut.includes(k),b=BROTE.filter(hat),o={brot:L.brot&&hat(L.brot)?L.brot:waehl(b,z),fl:1,fa:0,drin:[],sch:0,neben:[],alles:0};
 if(hat('falafel')&&(L.falafel||z()<.12)){o.fl=0;o.fa=1}if(o.fl&&(L.doppel||T.n>6&&z()<.13))o.fl=2;
 const gem=GEMUESE.filter(hat),sau=SAUCEN.filter(hat);if(gem.length>2&&z()<.3&&!L.sauber){o.alles=1;o.drin=[...gem];if(z()<.45){const w=waehl(gem,z);o.drin=o.drin.filter(k=>k!==w);o.ohne=w}}
 else for(const k of gem)if(z()<(L.sauber?.35:Math.min(.75,.5+T.n*.01)))o.drin.push(k);
 if(!L.sauber){const s=waehl(sau,z);if(z()<.85)o.drin.push(s);if(sau.length>1&&z()<.12)for(const k of sau)if(!o.drin.includes(k))o.drin.push(k)}
 if(hat('scharf')&&z()<(wer==='jade'?.8:.42))o.sch=1+Math.floor(z()*(T.n<8?1.500:2.990));
 if(!o.drin.length)o.drin.push(waehl(gem,z));
 if(hat('latte')&&(L.immer==='latte'||z()<.2))o.neben.push('latte');if(hat('pommes')&&z()<.2)o.neben.push('pommes');return o}
const wert=o=>PREIS[o.brot]+Math.max(0,o.fl-1)*PREIS.fleisch+(o.drin.includes('feta')?PREIS.feta:0)+o.neben.reduce((a,k)=>a+PREIS[k],0);
const neuer=()=>({brot:null,fl:[],fa:0,drin:[],sch:0,neben:[]});
// Güte einer Portion nach Garpunkt: roh, gut, kross, verbrannt
const guete=g=>g<.42?0:g<.68?.6:g<=1.120?1:g<1.350?.7:.25,garWort=g=>g<.42?'ROH':g<.68?'GUT':g<=1.120?'KROSS':g<1.350?'DUNKEL':'VERBRANNT';
// Vergleich: Fehlerliste
function pruefe(o,d){const f=[];if(d.brot!==o.brot)f.push(['brot',o.brot]);if(d.fl.length<o.fl||d.fl.length>o.fl+1)f.push(['fleisch',d.fl.length<o.fl?1:-1]);if((d.fa?1:0)!==(o.fa?1:0))f.push(['falafel',o.fa?1:-1]);for(const k of [...GEMUESE,...SAUCEN]){const a=o.drin.includes(k),b=d.drin.includes(k);if(a!==b)f.push([k,a?1:-1])}if(d.sch!==o.sch)f.push(['scharf',d.sch<o.sch?1:-1]);for(const k of NEBEN){const a=o.neben.includes(k),b=d.neben.includes(k);if(a!==b)f.push([k,a?1:-1])}if(d.fl.some(q=>q===0))f.push(['roh',-1]);return f}
// Bezahlung: geduld 0…1
function bezahlt(o,d,geduld,wer,W){const f=pruefe(o,d),L=LEUTE[wer]||{},falsch=f.some(q=>q[0]==='brot'||q[0]==='roh')||f.length>(L.genau?0:1);if(falsch)return{ok:0,f,geld:0,tg:0};
 const q=d.fl.length?d.fl.reduce((a,b)=>a+b,0)/d.fl.length:1,basis=wert(o)*W.preis*(f.length?.6:1),tg=f.length?0:basis*.45*geduld*q*(L.tg??1)*W.tg;return{ok:1,f,geld:Math.round(basis),tg:Math.round(tg),q,perfekt:!f.length&&q>.95&&geduld>.45}}
// Sterne: Richtwerte aus Probeläufen des echten Spiels mit drei verschieden flinken Bots (langsam 0,85 s, mittel 0,55 s, gut 0,36 s je Griff)
const ANKER=[[1,60,95,118],[5,105,170,215],[10,135,245,335],[15,165,300,410],[20,190,360,530],[25,205,400,610],[30,230,445,720]],FAK={match:1.100,feier:1.080,strom:.95,tauben:.97,regen:.95};
const ziel=n=>{let i=ANKER.findIndex(a=>a[0]>=n);i=Math.max(1,i);const a=ANKER[i-1],b=ANKER[i],u=(n-a[0])/(b[0]-a[0]);return[1,2,3].map(k=>Math.round((a[k]+(b[k]-a[k])*u)*(FAK[EREIGNIS[n]]||1)/5)*5)};
return{ZUT,BROTE,GEMUESE,SAUCEN,NEBEN,PREIS,LEUTE,EREIGNIS,LICHT,TAGE,AUSBAU,kosten,werte,tag,nacht,werKommt,bestellung,wert,neuer,guete,garWort,pruefe,bezahlt,ziel}})();
if(typeof module!=='undefined')module.exports=R;
