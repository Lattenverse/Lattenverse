(()=>{
'use strict';
const $=k=>document.getElementById(k);
const karte=$('panorama'),dlg=$('fenster'),box=$('inhalt');
const kaese='<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 16 21 4q10 2 12 12L22 29 3 31Z" fill="#ffe586"/><path d="M3 16h30v12L3 31Z" fill="#ffb930"/><g fill="#c46a20" stroke="none"><circle cx="17" cy="11" r="2.5"/><circle cx="9" cy="22" r="3"/><circle cx="19" cy="26" r="2.5"/><circle cx="27" cy="21" r="3.2"/></g></svg>';
const orte=['Stall','Käserei','Alpbahn','Chalet'];
const beschr=['Mehr Käse für jede versorgte Kuh.','Mehr Käse aus jedem Chessi.','Mehr Käse pro Stunde im Keller.','Mehr Käse für erledigte Dorfaufträge.'];
const dorf=[
 ['Yara','Sennin','Meine Freundin näht den Kühen die schönsten Glockenriemen.', 'Kühe versorgen',3],
 ['Lio','Käser','Mein Mann meint, im Takt vom Schwyzerörgeli gelinge der Käse besser.', 'Chessi leeren',2],
 ['Noa','Bahndienst','Heute fahre ich den letzten Kurs. Danach feiern wir die Berg-Pride.', 'Gebäude ausbauen',2],
 ['Juna','Gastgeberin','Auf unserer queeren Alp haben wir immer einen Platz am Tisch frei.', 'Treffer beim Käsen',4]
];
const kuhNamen=['Flöckli','Bärti','Zimt'];
const ID='wirz-alp',maxStufe=15;
const zahl=n=>n.toLocaleString('de-CH'),preis=(i,l)=>Math.round((18+i*3)*1.46**(l-1));
const markt=n=>'<span class="kaese">'+zahl(n)+kaese+'</span>';
const neu=()=>({v:1,k:28,l:[1,1,1,1],kuh:[0,0,0],zeit:Date.now(),rest:0,ziele:[0,0,0,0],erledigt:[0,0,0,0]});
const normal=(n,v=0)=>Number.isSafeInteger(n)&&n>=0?n:v;
function laden(){
 const s=neu();try{
   const q=JSON.parse(localStorage.getItem(ID));if(q?.v!==1)return s;
   for(const k of ['k','zeit'])s[k]=normal(q[k],s[k]);
   for(const k of ['l','kuh','ziele','erledigt'])s[k]=s[k].map((v,i)=>normal(q[k]?.[i],v));
   s.l=s.l.map(l=>Math.max(1,Math.min(l,maxStufe)));
   if(Number.isFinite(q.rest)&&q.rest>=0&&q.rest<1)s.rest=q.rest;
 }catch{}return s
}
let S=laden(),hinweis=0,runde=null,ort='',seite=null,letzte=0,hudText='';
const sum=()=>S.l.reduce((a,b)=>a+b)-4,bonus=(i,l=S.l[i])=>[2+l,4+l*2,18+l*9,10+l*4][i];
const rate=()=>bonus(2),sammeln=()=>S.ziele.map((n,i)=>n>=dorf[i][4]);
function meld(s){const m=$('meldung');m.textContent=s;m.classList.add('an');clearTimeout(hinweis);hinweis=setTimeout(()=>m.classList.remove('an'),3000)}
function sichern(){
 try{localStorage.setItem(ID,JSON.stringify(S))}catch{meld('Speichern auf diesem Gerät nicht möglich.')}
 kopf()
}
function reifen(){
 const n=Date.now(),d=Math.min(8*3600000,Math.max(0,n-S.zeit)),t=S.rest+rate()*d/3600000;
 if(t<1)return 0;
 const plus=Math.floor(t);S.k+=plus;S.rest=t-plus;S.zeit=n;
 sichern();return plus
}
function kopf(){
 const rang=['Alpweide','Alpdorf','Bergdorf','Sonnenalp','Hochalp','Kristallalp','Sternenalp'][Math.min(6,Math.floor(sum()/9))];
 $('rang').textContent=rang+' · '+(1+sum());
 const anzeige=zahl(S.k);
 if(hudText!==anzeige){
   hudText=anzeige;$('vorrat').innerHTML=kaese+'<div>'+anzeige+'<small>Käse</small></div>';
   $('vorrat').setAttribute('aria-label','Käsevorrat · '+anzeige+' Käse')
 }
 const moeglich=S.l.filter((l,i)=>l<maxStufe&&S.k>=preis(i,l)).length;
 for(const [id,n] of [['bauen',moeglich],['treff',sammeln().filter(Boolean).length]]){
  const b=$(id).querySelector('i');b.hidden=!n;b.textContent=n
 }
}
function ein(t,h,name,n=null){
 ort=name;seite=n;runde=null;$('titel').textContent=t;box.innerHTML=h;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 for(const b of box.querySelectorAll('canvas[data-art]'))AlpBild.bild(b,b.dataset.art,+b.dataset.i,+b.dataset.l)
}
function aus(){runde=null;ort='';seite=null;dlg.close()}
function aktion(s,f,cl='aktion',gesperrt=false){
 const b=document.createElement('button');b.className=cl;b.innerHTML=s;b.disabled=gesperrt;box.append(b);
 b.onclick=()=>{if(!b.isConnected||b.disabled)return;f()};return b
}
const bild=(a,i,l=1,b=false)=>'<canvas width="'+(b?540:156)+'" height="'+(b?310:140)+'" data-art="'+a+'" data-i="'+i+'" data-l="'+l+'"></canvas>';
const vis=(a,i,l)=>'<div class="himmel">'+bild(a,i,l,true)+'</div>';
function liste(){
 ein('Deine Alp','<p>Jedes Haus hat 15 Stufen. Die erste Zukunftsstufe beginnt bei 7.</p>','liste');
 orte.forEach((n,i)=>{
   const l=S.l[i],p=preis(i,l);
   aktion(bild('bau',i,l)+'<span>'+n+'<small>Stufe '+l+' / 15</small></span>'+(l===15?'✓':markt(p))+' ›',()=>bau(i),'zeile'+(l<15&&S.k>=p?' ja':''))
 })
 aktion('Zurück',aus,'neben')
}
const wirkung=['je Kuh','je Chessi','pro Stunde','je Auftrag'];
function bau(i){
 const l=S.l[i],p=preis(i,l);
 ein(orte[i],vis('bau',i,l)+'<p class="stufe">Stufe '+l+' von 15 · '+zahl(S.k)+' Käse</p><p>'+beschr[i]+'</p><p>'+bonus(i)+(l<15?' → '+bonus(i,l+1):'')+' Käse '+wirkung[i]+'</p>','bau',i);
 if(l<15)aktion(S.k<p?'Es fehlen '+(p-S.k)+' Käse':'Ausbauen '+markt(p),()=>{
   if(S.k<p||S.l[i]!==l)return bau(i);
   reifen();
   // Die alte Rate gilt bis zum Ausbau, auch für den angebrochenen Laib.
   if(i===2){const j=Date.now();S.rest=(S.rest+rate()*Math.max(0,j-S.zeit)/3600000)%1;S.zeit=j}
   S.k-=p;S.l[i]++;S.ziele[2]++;sichern();aus();meld(orte[i]+' · Stufe '+S.l[i]+' erreicht')
 },'aktion',S.k<p);
 else box.insertAdjacentHTML('beforeend','<p>Höchste Stufe erreicht</p>');
 aktion(['Zur Herde','Jetzt käsen','Zum Käsekeller','Zum Dorftreff'][i],[herde,kaesen,keller,treff][i],'neben');
 aktion('Alle Gebäude',liste,'neben')
}
function keller(){
 ein('Käsekeller','<p>Du hast '+markt(S.k)+'</p><p>Die Alpbahn bringt '+rate()+' Käse pro Stunde. Auch wenn du weg bist, reift dein Käse bis zu 8 Stunden weiter.</p><p>Auf der Alp zahlst du nur mit Käse. Deine Blüten bleiben in Luzern.</p>','keller');
 aktion('Kühe versorgen',herde);aktion('Alp ausbauen',liste,'neben');aktion('Zurück',aus,'neben')
}
function versorgen(i){
 if(S.kuh[i]>Date.now()){if(!dlg.open)meld(kuhNamen[i]+' grast noch · '+Math.ceil((S.kuh[i]-Date.now())/1000)+' s');return}
 const n=bonus(0);S.k+=n;S.kuh[i]=Date.now()+60000;S.ziele[0]++;sichern();
 if(dlg.open)herde(kuhNamen[i]+' versorgt · +'+n+' Käse');else meld(kuhNamen[i]+' versorgt · +'+n+' Käse')
}
function herde(info='Tippe auf eine Kuh mit Herz.'){
 ein('Auf der Weide','<p>'+info+'</p>','herde');
 kuhNamen.forEach((n,i)=>aktion(bild('kuh',i)+'<span>'+n+'</span><small data-kuh="'+i+'"></small>',()=>versorgen(i),'zeile'));
 weide();aktion('Zurück',aus,'neben')
}
function weide(){for(const a of box.querySelectorAll('[data-kuh]')){
 const sek=Math.ceil((S.kuh[a.dataset.kuh]-Date.now())/1000);
 a.textContent=sek>0?'Grast · '+sek+' s':'+'+bonus(0)+' Käse';
 a.parentNode.disabled=sek>0
}}
function treff(){
 ein('Dorftreff','<p>Vier Menschen, eine queere Alp. Hol dir einen Auftrag.</p>','treff');
 dorf.forEach(([n,rolle,s,a,z],i)=>aktion(bild('gast',i)+'<span>'+n+'<small>'+a+'</small></span>'+(S.ziele[i]>=z?markt(bonus(3)):S.ziele[i]+' / '+z)+' ›',()=>gast(i),'zeile'+(S.ziele[i]>=z?' ja':'')));
 aktion('Zurück',aus,'neben')
}
function gast(i){
 const [n,rolle,s,a,z]=dorf[i],ok=S.ziele[i]>=z;
 ein(n,vis('gast',i,1)+'<p class="stufe">'+rolle+'</p><p>«'+s+'»</p><p>'+a+' · '+Math.min(S.ziele[i],z)+' / '+z+'</p>','gast',i);
 if(ok)aktion('Abholen '+markt(bonus(3)),()=>{
   if(S.ziele[i]<z)return;
   S.ziele[i]-=z;S.erledigt[i]++;S.k+=bonus(3);sichern();aus();meld(n+' bedankt sich · +'+bonus(3)+' Käse')
 });
 else aktion(['Zur Herde','Zur Käserei','Zum Ausbau','Zur Käserei'][i],[herde,kaesen,liste,kaesen][i]);
 aktion('Alle Aufträge',treff,'neben')
}
function kaesen(){
 ein('Am Chessi','<canvas id="topf" width="520" height="282"></canvas><p>Tippe dreimal auf «Rühren», wenn der Zeiger im grünen Feld ist. Jeder Treffer gibt extra Käse.</p><div id="takt"><i></i><b></b></div><button id="hit" class="aktion">Rühren · 0 / 3</button><p id="erfolg" role="status">Grundlohn · '+bonus(1)+' Käse</p>','runde');
 runde={anfang:performance.now(),n:0,gut:0,sperre:0,p:0};takt(runde.anfang);
 $('hit').onclick=()=>{
   const z=performance.now(),r=runde;if(!r||z<r.sperre)return;
   const gut=r.p>=.33&&r.p<=.67;
   if(gut)r.gut++;r.n++;r.sperre=z+320;
   if(r.n===3){
     const n=bonus(1)+r.gut*2;runde=null;S.k+=n;S.ziele[1]++;S.ziele[3]+=r.gut;sichern();
     ein('Frischer Alpkäse','<p>'+r.gut+' von 3 Treffern</p><h2>+'+n+' Käse</h2><p>Im Keller liegen jetzt '+zahl(S.k)+' Laibe.</p>','resultat');
     aktion('Noch ein Chessi',kaesen);aktion('Zur Alp',aus,'neben');return
   }
   $('erfolg').textContent=gut?'Treffer · +2 Käse':'Knapp vorbei!';
   $('hit').textContent='Rühren · '+r.n+' / 3'
 }
}
function takt(t){
 const r=runde;if(!r)return;
 r.p=.5-.485*Math.cos((t-r.anfang)*.0029);$('takt').lastElementChild.style.left=r.p*100+'%';AlpBild.bild($('topf'),'topf',r.p)
}
function rahmen(t){
 if(!document.hidden&&t-letzte>=32){
  if(!dlg.open)AlpBild.zeichne(S,t/1000);else if(runde)takt(t);
  letzte=t
 }
 requestAnimationFrame(rahmen)
}
$('zu').onclick=aus;dlg.addEventListener('cancel',()=>{runde=null;ort=''});
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)aus()}});
$('bauen').onclick=liste;$('kaesen').onclick=kaesen;$('treff').onclick=treff;$('vorrat').onclick=keller;
karte.addEventListener('click',e=>{
 if(dlg.open)return;
 const k=AlpBild.getroffen(e.clientX,e.clientY);if(k)({kuh:versorgen,gast,bau})[k[0]](k[1])
});
addEventListener('resize',()=>AlpBild.aufbau(orte));
function neuLesen(){
 S=laden();reifen();kopf();
 if(ort==='bau')bau(seite);if(ort==='liste')liste();if(ort==='treff')treff();if(ort==='herde')weide()
}
addEventListener('pageshow',e=>{if(e.persisted)neuLesen()});
addEventListener('storage',e=>{if(e.key===ID||e.key===null)neuLesen()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)neuLesen()});
const start=reifen();sichern();AlpBild.aufbau(orte);requestAnimationFrame(rahmen);
if(start)meld('Im Keller gereift · +'+zahl(start)+' Käse');
else if(!S.ziele[0]&&!sum())meld('Tippe auf eine Kuh mit Herz!');
setInterval(()=>{if(!document.hidden){
 const n=reifen();if(ort==='herde')weide();
 if(n&&ort==='bau')bau(seite);else if(n&&ort==='liste')liste();else if(n&&ort==='keller')keller()
}},1000);
})();
