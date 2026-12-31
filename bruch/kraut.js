// Kräutermann: kommt beim ersten Mal von selbst zu dir und fragt, ob du mit in den Steinbruch kommst. Dann läuft bruch/index.html (Weg, Bonsai ausreissen, Bergsturz, Spital).
// Danach spaziert er normal durch die Stadt. Wer ihn findet und antippt, kann jedes Mal wählen.
// Stand: S.kr = wie oft man geheilt zurückgekommen ist. Der Film zählt dafür localStorage.bruch hoch. Ansehen ohne Stand: ?probe=steinbruch. Sichtbar erst, wenn frei('steinbruch') stimmt (FREI in index.html oder Gerät mit ?vorab=1).
window.KRAUT=(()=>{
'use strict';
Object.assign(REDE,{kraut:['Bonsi.','Grabi?','Der war hier schon gestern.','Riecht nach Föhre.']});
const PROBE=new URLSearchParams(location.search).get('probe')==='steinbruch';
VOR.kraut=voll([1,0,7,0,0,0,13,0,7,0,13,13,0,0,0]);HAUT.length>1&&(STIMME.HOEHE.kraut=106);
let q0=null,seit=0,geholt=0;
const HOLZ='#8a5a2c',HELLH='#c89a5a',STROH=['#f0cf7a','#c89a3c'],GR=['#3ab04a','#6ad05a','#1f7a34'];
// Zubehör in Figurmassen: Boden 0, Schultern um -38, Kopf um -58
function hutte(T){const w=RM?0:sin(T*2.4)*.8;for(const [x,y,r,i] of [[-9,-55,6.500,0],[9,-56,6,1],[0,-61,7.500,2],[-4,-66,5,1],[5,-65,4.500,0]])el(x+w,y,r+1.600,r+1.300,INK);for(const [x,y,r,i] of [[-9,-55,6.500,0],[9,-56,6,1],[0,-61,7.500,2],[-4,-66,5,1],[5,-65,4.500,0]])el(x+w,y,r,r-.4,GR[i]);
 pa('M-17,-52 L17,-52 L13,-20 Q0,-15 -13,-20Z',lin(-16,0,16,0,HELLH,HOLZ),INK,2);c.save();c.beginPath();c.moveTo(-17,-52);c.lineTo(17,-52);c.lineTo(13,-20);c.quadraticCurveTo(0,-15,-13,-20);c.closePath();c.clip();for(let y=0;y<7;y++)for(let x=-4;x<5;x++)rr(x*4.600+(y%2)*2.300,-50+y*4.700,3,2.600,1,y%2?'#6a4220':'#e0b878');c.restore();rr(-19,-54,38,4.500,2,INK);rr(-17.600,-53,35.200,2.500,1.200,HELLH)}
function bart(T){const w=RM?0:sin(T*2)*.8;pa(`M-12.500,-54 C-14,-44 -11,-33 ${-3+w},-25 Q${w},-22.500 ${3+w},-25 C11,-33 14,-44 12.500,-54 C9,-49 5,-49.500 0,-50 C-5,-49.500 -9,-49 -12.500,-54Z`,lin(0,-54,0,-24,'#d6d6dc','#8e8e9a'),INK,1.600);for(const x of [-6,-2,2,6])ln('#77778480',1,x,-45,x*.45+w,-31);pa('M-7.500,-49.500 Q-3,-53 0,-51 Q3,-53 7.500,-49.500 Q3,-47.500 0,-49 Q-3,-47.500 -7.500,-49.500Z','#e6e6ec',INK,1)}
function strohhut(){el(0,-65,23,6.600,INK);el(0,-65.400,21.400,5.200,lin(-20,0,20,0,...STROH));for(const r of [17,12.500]){c.beginPath();c.ellipse(0,-65.300,r,r*.24,0,0,TAU);c.strokeStyle='#a87a2c80';c.lineWidth=.9;c.stroke()}pa('M-12.500,-65 C-13,-78 -8,-82 0,-82 C8,-82 13,-78 12.500,-65 Q0,-61.500 -12.500,-65Z',lin(-12,0,12,0,...STROH),INK,1.800);pa('M-12.700,-69 Q0,-65 12.700,-69 L12.600,-65 Q0,-61.500 -12.600,-65Z','#3a2014',null,0);ln('#a87a2c80',.9,-9,-75,9,-75)}
function figur(T,ph,m){hutte(T);kerl(VOR.kraut,ph,{m:m||'da'});bart(T);strohhut()}
function zeichne(q,x,y,r,lauf){el(x,y,12,4.500,'#0a103038');at(x,y,KS,()=>{c.scale(r,1);const ph=lauf?(q.weg*3.400%8)/8:null;if(lauf&&!RM)c.translate(0,-abs(sin((ph||0)*TAU))*1.200);figur(t,ph,q.jagt?'froh':'da')})}
// ===== Wann er kommt =====
const offen=()=>!PROBE&&!frei('steinbruch')?false:PROBE?seit!==-1:!!S&&!S.kr&&S.haus>0,
 // Wer im Film umkehrt, hat kurz Ruhe. Solange er unterwegs ist, warten Rap-Crew und Sozialarbeiter
 ruhe=()=>{try{return Date.now()-(+sessionStorage.krT||0)<18e4}catch{return false}},jagt=()=>!!S&&offen()&&!nacht()&&!ruhe();
// Rund um Mitternacht gehört die Stadt dem Feuerwerk
const nacht=()=>{const d=new Date(Date.now()+36e5),m=d.getUTCMonth(),g=d.getUTCDate(),z=d.getUTCHours()*60+d.getUTCMinutes();return m===11&&g===31&&z>=1410||m===0&&g===1&&z<20||!!window.SILV?.laeuft?.()};
const war=()=>max(0,+lsG('bruch')||0);
// Er steht immer irgendwo in der Stadt. Beim ersten Mal taucht er in der Nähe auf und kommt auf dich zu
function holen(nah){let k=nahe(420,560);if(nah){const i=ichL(),[a,b]=wo(i);let e=1e9;KNO.forEach((p,j)=>{const d=abs(Math.hypot(p[0]-a,p[1]-b)-7.500);if(d<e&&KANT[j]?.length){e=d;k=j}})}if(!q0){q0=neuL({k:'kraut',d:VOR.kraut,name:'Kräutermann',heim:k},k,31);leute.push(q0)}else if(nah){q0.von=k;q0.nach=KANT[k][0];q0.p=0}if(nah){q0.w=0;q0.jagt=1;q0.ruf=0}}
function takt(){if(!S||!S.haus||!PROBE&&!frei('steinbruch'))return;if(!q0)holen();
 if(!PROBE&&war()>(S.kr||0)){S.kr=war();save();q0.jagt=0;setTimeout(()=>{if(mode==='stadt'){melde('Wieder gesund.');SND.geschenk?.()}},900);return}
 if(!offen()||nacht()||!PROBE&&ruhe()){q0.jagt=0;seit=seit===-1?-1:0;return}
 if(mode!=='stadt')return;seit++;
 if(!q0.jagt){if(seit>(PROBE?2:14)&&t-titleT>(PROBE?2:14)&&ichL()&&!leute.some(q=>q.jagt))holen(1);return}
 const i=ichL();if(!i)return;const [a,b]=wo(q0),[d,e]=wo(i),l=Math.hypot(a-d,b-e);if(l<7&&!q0.ruf){q0.ruf=1;q0.red=4;q0.satz='He!';SND.hallo()}if(l<1.300&&!finger.size&&!ziel)treffen()}
// ===== Gespräch =====
const wer={n:'Kräutermann',st:'kraut',mal(m){c.fillStyle=lin(0,0,0,300,'#a8d4ea','#e6ecd2');c.fillRect(0,0,300,300);pa('M0,232 L0,150 L46,118 L92,140 L150,96 L214,132 L262,104 L300,138 L300,232Z','#c4b292',null,0);for(const [x,y,b] of [[20,168,70],[118,150,92],[214,168,60],[60,196,80],[176,196,96]])rr(x,y,b,3,1,'#8a7a5c70');at(150,352+(RM?0:sin(t*2)*2),3.250,()=>figur(t,null,m))}};
function treffen(){if(!S||mode!=='stadt')return;audio();if(q0){q0.jagt=0;q0.w=6}dialog('<div id="glB"></div>',[],'glred');const e=$('glB');SND.hallo();if(!geholt){geholt=1;for(const u of ['a.mp4','zug.bin','klang.m4a','b.mp4'])fetch('bruch/'+u+'?v=1').catch(()=>{})}
 LADEN.schritt(e,wer,'He, ich gehe zum Steinbruch! Kommst mit Bonsi grabi?',[['Ja',los_,'big'],S.kr&&!PROBE?['Heute nicht',stadt]:['Nein',()=>LADEN.schritt(e,wer,'Super! Bonsi grabi!',[['Also gut',los_,'big']])]])}
function los_(){if(!PROBE)save();try{sessionStorage.krT=Date.now()}catch{}location.href='bruch/'}
return{takt,zeichne,treffen,jagt,nacht,figur,get q(){return q0}}})();
