// Zuli, Teil in der Stadt: Gaggimann fragt beim ersten Mal von selbst, danach kann man ihn antippen. Dann geht es auf die Seite zuli/ (Auto stehlen, Autobahn, Halle).
// Stand: S.zu = gekaufte Bonsi (Nummern aus arten.js, sortiert), S.zz = Fahrten. Die Seite schreibt localStorage.zuli = {v:1,k:[Nummern],z:Fahrten}, hier wird gebucht. Drei davon stehen im Garten (S.garten, Stellen 8 bis 10, Nummer + 1).
// Sichtbar erst, wenn frei('zuli') stimmt. Ansehen ohne Stand: ?probe=zuli.
window.ZULI=(()=>{
'use strict';
const A=window.ZULIARTEN||[],V='?v=2',PROBE=new URLSearchParams(location.search).get('probe')==='zuli',da=()=>PROBE||frei('zuli'),mann=()=>leute.find(q=>q.k==='gaggi');
if(da())REDE.gaggi.push('Im Zuli riecht es nach Erde. Gratis.','Ich fahre nicht. Ich begleite.','Bonsi: ein Baum mit Budgetkürzung.','Eine halbe Million. Für Holz.','Zuli? Ich trage nichts.');
let seit=0,gefragt=0,voll_=0;
const hat=()=>Array.isArray(S?.zu)?S.zu.filter(i=>A[i]):[],wert=(x,k)=>(Array.isArray(x?.zu)?x.zu:[]).reduce((a,i)=>a+(A[i]?.[k]||0),0);
// ===== Einkauf buchen =====
const lies=()=>{try{const q=JSON.parse(lsG('zuli')||'null');return q?.v===1?{k:Array.isArray(q.k)?[...new Set(q.k)].filter(i=>Number.isInteger(i)&&A[i]):[],z:Number.isInteger(q.z)&&q.z>0?q.z:0}:null}catch{return null}};
function buchen(){const q=lies();if(voll_||!q||!q.k.length&&q.z<=(S.zz||0))return;let neu,fahrt;
 if(!eingang('zuli',JSON.stringify({v:1,k:[],z:q.z}),()=>{const l=new Set(hat());neu=[];for(const i of q.k){const a=A[i];if(l.has(i)||S.blu<a.p||S.gem<a.e)continue;S.blu-=a.p;S.gem-=a.e;l.add(i);neu.push(i)}if(l.size)S.zu=[...l].sort((a,b)=>a-b);fahrt=q.z>(S.zz||0);if(fahrt)S.zz=q.z})){voll_=1;return}
 hud();setTimeout(()=>{if(mode!=='stadt')return;if(!neu.length)return fahrt&&melde('Nichts gekauft. Gaggimann nickt.');SND.geschenk();heim(neu)},900)}
function heim(neu){dialog('<div id="glB"></div>',[],'glred');LADEN.schritt($('glB'),wer,neu.length>1?neu.length+' Bäume. Und wer giesst? Ich nicht.':A[neu[0]].n+'. Und wer giesst? Ich nicht.',[['In den Garten',()=>gartenEditor(9),'big'],['Später',stadt]])}
// ===== Wann er kommt: erst nach dem Steinbruch (im Testzugang sofort), bis man einmal im Zuli war =====
const kann=()=>!!S&&S.haus>0&&(PROBE||frei('zuli')&&(S.kr>=1||VORAB)),offen=()=>kann()&&(PROBE?!gefragt:!S.zz),
 ruhe=()=>{try{return !PROBE&&Date.now()-(+sessionStorage.zuT||0)<18e4}catch{return false}},jagt=()=>offen()&&!KRAUT.nacht()&&!ruhe(),
 lass=q=>{if(!q.jagt)return;q.jagt=0;q.ruf=0;q.zeit=30;q.m=undefined};
function holen(q){const i=ichL(),[a,b]=wo(i),[d,f]=wo(q);if(q.da>0||Math.hypot(a-d,b-f)>9){let e=1e9,k=q.von;KNO.forEach((p,j)=>{const w=abs(Math.hypot(p[0]-a,p[1]-b)-7.500);if(w<e&&KANT[j]?.length){e=w;k=j}});q.von=k;q.nach=KANT[k][0];q.p=0}q.da=q.w=0;q.zeit=1e6;q.jagt=1;q.ruf=0;q.m='froh'}
function takt(){if(!S||!S.haus||!da())return;buchen();const q=mann();if(!q)return;
 if(!jagt()){lass(q);seit=0;return}
 if(mode!=='stadt')return;seit++;
 if(!q.jagt){if(seit>(PROBE?2:14)&&t-titleT>(PROBE?2:14)&&ichL()&&!leute.some(l=>l.jagt))holen(q);return}
 const i=ichL();if(!i)return;const [a,b]=wo(q),[d,e]=wo(i),l=Math.hypot(a-d,b-e);if(l<7&&!q.ruf){q.ruf=1;q.red=4;q.satz='He!';SND.hallo()}if(l<1.300&&!finger.size&&!ziel)treffen()}
// ===== Gespräch =====
const wer={n:'Gaggimann',st:'gaggi',mal(m){c.fillStyle=lin(0,0,0,300,'#dff0ec','#a9cdb4');c.fillRect(0,0,300,300);for(const r of [250,196,142]){c.beginPath();c.ellipse(150,262,r,r*.92,0,Math.PI,TAU);c.strokeStyle='#b98a52';c.lineWidth=6;c.stroke();c.strokeStyle='#e2bd84';c.lineWidth=2;c.stroke()}for(let i=0;i<7;i++)ln('#ffffff90',2,i*50,0,i*50,232);for(let i=0;i<9;i++)el(i*38,236+hash(i)*14,30,26+hash(i+4)*16,['#3f8a4e','#56a55c','#2f7443'][i%3]);for(let i=0;i<12;i++)el(12+i*26,226+hash(i+9)*26,4,4,['#e0486a','#f2b63c','#fff'][i%3]);at(150,352+(RM?0:sin(t*2)*2),3.250,()=>kerl(VOR.gaggi,null,{m}))}};
function treffen(tipp){if(!S||mode!=='stadt')return;const q=mann();audio();lass(q);q.w=6;gefragt=1;dialog('<div id="glB"></div>',[],'glred');const e=$('glB'),erst=PROBE||!S.zz;SND.hallo();
 LADEN.schritt(e,wer,'He, kommst mit in den Zuli?',[['Ja',los_,'big'],erst?['Nein',()=>LADEN.schritt(e,wer,'Nein? Gut. Dann fährst du.',[['Also gut',los_,'big']])]:['Heute nicht',stadt],...(tipp?[['Plaudern',()=>{stadt();spricht(q)}]]:[])])}
function los_(){if(!PROBE)save();try{sessionStorage.zuT=Date.now()}catch{}location.href='zuli/'}
// Sitzt er daheim auf dem Klo oder vor dem Turm, kann man ihn dort antippen
function tippen(x,y){if(!kann()||!(mann()?.da>0))return false;const L=stufe('gaggi'),g=GROSS.gaggi,[u,v]=ORT.gaggi,[a,b]=L>6?P3(u-.2*g,v+.92*g,6+zSchwebt(L)):P3(u+1.1,v+2.5);if(abs(x-a)>max(18,13/cam.z)||y<b-52||y>b+8)return false;treffen(1);return true}
// ===== Garten =====
let bild=null,fertig=0,nachher=null;const kleb={};
const bogen=f=>{if(f&&!fertig)nachher=f;if(!bild){bild=new Image;bild.onload=()=>{fertig=1;for(const k in cache)if(k.startsWith('ghaus'))delete cache[k];nachher?.();nachher=null};bild.src='zuli/klein.webp'+V}return fertig};
// Der Freisteller bekommt den dunklen Rand der Stadt, damit er neben den gezeichneten Figuren nicht verloren aussieht
function kleber(i,rand){const k=i+'_'+rand;return kleb[k]??=(()=>{const n=288,g=n/256,b=document.createElement('canvas'),s=document.createElement('canvas');b.width=b.height=s.width=s.height=n;const x=b.getContext('2d'),y=s.getContext('2d'),m=16;y.drawImage(bild,i%5*256,Math.floor(i/5)*256,256,256,m,m,n-2*m,n-2*m);for(let a=0;a<16;a++)x.drawImage(s,cos(a*TAU/16)*rand*g,sin(a*TAU/16)*rand*g);x.globalCompositeOperation='source-in';x.fillStyle=INK;x.fillRect(0,0,n,n);x.globalCompositeOperation='source-over';x.drawImage(s,0,0);return b})()}
// h = gewünschte Höhe in Stadtmassen. Topfboden bei 92 %, Pflanze füllt rund 88 % der Zelle
function baum(i,h){if(!A[i]||!bogen())return;const z=h/.88,s=z*288/256;el(0,.5,z*.30,z*.10,'#15363750');c.drawImage(kleber(i,Math.round(clamp(290/z,2,9)*2)/2),-s/2,-z*.92-z/16,s,s)}
const gross=i=>5+A[i].h*.39,PLATZ_=[[-52,14],[55,14],[13,33]];
// Jeder steht auf einem Sockel wie in der Halle, kleine höher, damit sie über den Zaun schauen. Der grösste links, der kleinste vorne
function garten(l){const o=l.map(q=>q-1).filter(i=>A[i]).sort((a,b)=>A[b].h-A[a].h);o.map((i,n)=>[i,...PLATZ_[n]]).sort((a,b)=>a[2]-b[2]).forEach(([i,x,y])=>at(x,y,1,()=>{const h=gross(i),g=clamp(h/62*.37,.13,.37),z=clamp(12-h*.17,3,10);quader(-g,-g,g,g,0,z-2,'#c79a62');quader(-g-.03,-g-.03,g+.03,g+.03,z-2,z,'#4a525c',{t:'#66707c'});c.translate(0,g*9-z);baum(i,h)}))}
// Reiter «Bonsi» in Haus & Garten: antippen stellt hin oder räumt weg, höchstens drei
function regal(liste,status,l,setz){const h=hat();
 liste.innerHTML=h.map(i=>'<button data-bonsi="'+i+'" aria-pressed="'+l.includes(i+1)+'"><canvas width="104" height="86"></canvas><small>'+A[i].n+'</small></button>').join('');status.textContent=h.length?l.length+' von 3 im Garten':'Noch keiner. Frag Gaggimann.';
 for(const b of liste.children){const i=+b.dataset.bonsi,o=c;try{c=b.firstChild.getContext('2d');c.setTransform(1.65,0,0,1.65,52,80);baum(i,20+min(26,A[i].h*.36))}finally{c=o}b.onclick=()=>{const v=i+1;SND.ui();setz(l.includes(v)?l.filter(q=>q!==v):[...l,v].slice(-3));liste.querySelector('[data-bonsi="'+i+'"]')?.focus({preventScroll:true})}}}
return{takt,treffen,jagt,kann,tippen,garten,regal,bogen,wert,hat,da,get q(){return mann()}}})();
