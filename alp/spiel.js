(()=>{
'use strict';
const $=k=>document.getElementById(k);
const karte=$('panorama'),dlg=$('fenster'),box=$('inhalt');
const kaese='<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M3 16 21 4q10 2 12 12L22 29 3 31Z" fill="#ffe586"/><path d="M3 16h30v12L3 31Z" fill="#ffb930"/><g fill="#c46a20" stroke="none"><circle cx="17" cy="11" r="2.5"/><circle cx="9" cy="22" r="3"/><circle cx="19" cy="26" r="2.5"/><circle cx="27" cy="21" r="3.2"/></g></svg>';
const orte=['Stall','Käserei','Alpbahn','Chalet'];
// Aufträge im Dorf: wer, was, wie oft
const dorf=[['Yara','Tiere in den Stall treiben',20],['Lio','Level mit drei Sternen',2],['Noa','Gebäude ausbauen',2],['Juna','Fünf Tiere am Stück',2]];
const ID='wirz-alp',maxStufe=15;
const zahl=n=>n.toLocaleString('de-CH'),preis=(i,l)=>Math.round((18+i*3)*1.46**(l-1));
const markt=n=>'<span class="kaese">'+zahl(n)+kaese+'</span>';
const neu=()=>({v:1,k:28,l:[1,1,1,1],kuh:[0,0,0],zeit:Date.now(),rest:0,ziele:[0,0,0,0],erledigt:[0,0,0,0],st:[],pk:[],z2:0});
const normal=(n,v=0)=>Number.isSafeInteger(n)&&n>=0?n:v;
function laden(){
 const s=neu();try{
   const q=JSON.parse(localStorage.getItem(ID));if(q?.v!==1)return s;
   for(const k of ['k','zeit'])s[k]=normal(q[k],s[k]);
   for(const k of ['l','kuh','ziele','erledigt'])s[k]=s[k].map((v,i)=>normal(q[k]?.[i],v));
   for(const k of ['st','pk'])if(Array.isArray(q[k]))s[k]=q[k].slice(0,Trieb.MAX).map(n=>normal(n));
   s.st=s.st.map(n=>Math.min(n,3));s.l=s.l.map(l=>Math.max(1,Math.min(l,maxStufe)));
   // Die Aufträge sind seit dem Alpabzug andere, alte Zähler gelten nicht mehr
   s.z2=1;if(!q.z2)s.ziele=[0,0,0,0];
   if(Number.isFinite(q.rest)&&q.rest>=0&&q.rest<1)s.rest=q.rest;
 }catch{}return s
}
let S=laden(),hinweis=0,ort='',seite=null,letzte=0,hudText='';
const sum=()=>S.l.reduce((a,b)=>a+b)-4,bonus=(i,l=S.l[i])=>[2+l,4+l*2,18+l*9,20+l*8][i];
const rate=()=>bonus(2),bereit=()=>S.ziele.map((n,i)=>n>=dorf[i][2]),summe=l=>l.reduce((a,b)=>a+(b||0),0);
const naechstes=()=>{let n=1;while(n<Trieb.MAX&&S.st[n-1])n++;return n};
function meld(s){const m=$('meldung');m.innerHTML=s;m.classList.add('an');clearTimeout(hinweis);hinweis=setTimeout(()=>m.classList.remove('an'),2600)}
function sichern(){try{localStorage.setItem(ID,JSON.stringify(S))}catch{meld('Speichern nicht möglich')}kopf()}
function reifen(){
 const n=Date.now(),d=Math.min(8*3600000,Math.max(0,n-S.zeit)),t=S.rest+rate()*d/3600000;
 if(t<1)return 0;
 const plus=Math.floor(t);S.k+=plus;S.rest=t-plus;S.zeit=n;sichern();return plus
}
function kopf(){
 const anzeige=zahl(S.k);
 if(hudText!==anzeige){hudText=anzeige;$('vorrat').innerHTML=kaese+anzeige;$('vorrat').setAttribute('aria-label',anzeige+' Käse')}
 $('bauen').classList.toggle('neu',S.l.some((l,i)=>l<maxStufe&&S.k>=preis(i,l)));$('treff').classList.toggle('neu',bereit().some(Boolean))
}
function ein(t,h,name,n=null){
 ort=name;seite=n;$('titel').textContent=t;box.innerHTML=h;
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;
 for(const b of box.querySelectorAll('canvas[data-art]'))AlpBild.bild(b,b.dataset.art,+b.dataset.i,+b.dataset.l)
}
function aus(){ort='';seite=null;dlg.close()}
function aktion(s,f,cl='aktion',gesperrt=false){
 const b=document.createElement('button');b.className=cl;b.innerHTML=s;b.disabled=gesperrt;box.append(b);for(const k of b.querySelectorAll('canvas[data-art]'))AlpBild.bild(k,k.dataset.art,+k.dataset.i,+k.dataset.l);
 b.onclick=()=>{if(!b.isConnected||b.disabled)return;f()};return b
}
const bild=(a,i,l=1,b=false)=>'<canvas width="'+(b?540:156)+'" height="'+(b?310:140)+'" data-art="'+a+'" data-i="'+i+'" data-l="'+l+'"></canvas>';
// ----- Alpabzug -----
const sterne=n=>'<i class="st">'+[1,2,3].map(k=>'<b class="'+(k<=n?'an':'')+'">★</b>').join('')+'</i>';
function levels(){
 const n=naechstes();if(n===1)return spiel(1);
 ein('Alpabzug','<div class="lv">'+Array.from({length:n},(_,i)=>'<button data-n="'+(i+1)+'" class="'+(i+1===n?'jetzt':'')+'">'+(i+1)+(S.st[i]?sterne(S.st[i]):'')+'</button>').join('')+'</div>','levels');
 for(const b of box.querySelectorAll('[data-n]'))b.onclick=()=>spiel(+b.dataset.n);
 const a=aktion('Level '+n,()=>spiel(n));box.prepend(a);
 aktion('Rangliste',rang,'neben');
 const j=box.querySelector('.jetzt');if(j&&n>25)j.scrollIntoView({block:'center'})
}
function rang(){ein('Rangliste','<div id="lb"></div>','rang');window.BOARD?.panel($('lb'),'alp','endless');aktion('Zurück',levels,'neben')}
function spiel(n){if(dlg.open)aus();Zug.start(n,{tempo:1+(S.l[3]-1)*.022,stall:S.l[0]},ergebnis)}
function ergebnis(E){
 const n=E.n,ok=E.ende==='geschafft',alt=S.st[n-1]||0,tiere=Math.max(0,E.punkte-(E.zeitPunkte||0)-E.verjagt*150)/100;
 const lohn=Math.round((tiere*bonus(0)*.35+(ok?E.rest*bonus(1)*.12:0))*(alt===3?.6:1));
 S.k+=lohn;S.ziele[0]+=E.drin;if(E.besteKombo>=5)S.ziele[3]++;
 if(ok){if(E.sterne===3)S.ziele[1]++;for(let i=0;i<n;i++){S.st[i]??=0;S.pk[i]??=0}S.st[n-1]=Math.max(alt,E.sterne);S.pk[n-1]=Math.max(S.pk[n-1]||0,E.punkte)}
 sichern();
 ein(ok?'Alle im Stall':'Zu spät',(ok?'<div class="gross">'+sterne(E.sterne)+'</div>':'<p class="stand">'+E.drin+' / '+E.w.zahl+'</p>')+'<p class="lohn">+'+markt(lohn)+'</p><div id="lb"></div>','resultat');
 if(ok&&n<Trieb.MAX)aktion('Level '+(n+1),()=>spiel(n+1));
 aktion('Nochmals',()=>spiel(n),ok?'neben':'aktion');
 if(ok&&window.BOARD){BOARD.result($('lb'),'alp','endless',summe(S.pk));BOARD.result(document.createElement('div'),'alp','level',summe(S.st))}
}
// ----- Ausbau -----
const wirkung=['Käse je Tier','Käse für Restzeit','Käse pro Stunde','Käse je Auftrag, Hund schneller'];
function liste(){
 ein('Ausbau','','liste');
 orte.forEach((n,i)=>{const l=S.l[i],p=preis(i,l);
   aktion(bild('bau',i,l)+'<span>'+n+'<small>Stufe '+l+'</small></span>'+(l===maxStufe?'✓':markt(p)),()=>bau(i),'zeile'+(l<maxStufe&&S.k>=p?' ja':''))})
}
function bau(i){
 const l=S.l[i],p=preis(i,l);
 ein(orte[i],'<div class="himmel">'+bild('bau',i,l,true)+'</div><p class="stufe">Stufe '+l+'</p><p>'+bonus(i)+(l<maxStufe?' → '+bonus(i,l+1):'')+' '+wirkung[i]+'</p>','bau',i);
 if(l<maxStufe)aktion('Ausbauen '+markt(p),()=>{
   if(S.k<p||S.l[i]!==l)return bau(i);
   reifen();
   // Die alte Rate gilt bis zum Ausbau, auch für den angebrochenen Laib.
   if(i===2){const j=Date.now();S.rest=(S.rest+rate()*Math.max(0,j-S.zeit)/3600000)%1;S.zeit=j}
   S.k-=p;S.l[i]++;S.ziele[2]++;sichern();aus();meld(orte[i]+' · Stufe '+S.l[i])
 },'aktion',S.k<p)
}
// ----- Aufträge -----
function treff(){
 ein('Aufträge','','treff');
 dorf.forEach(([n,a,z],i)=>{const ok=S.ziele[i]>=z;aktion(bild('gast',i)+'<span>'+n+'<small>'+a+'</small></span>'+(ok?markt(bonus(3)):'<em>'+S.ziele[i]+' / '+z+'</em>'),()=>{
   if(S.ziele[i]<z)return [levels,levels,liste,levels][i]();
   S.ziele[i]-=z;S.erledigt[i]++;S.k+=bonus(3);sichern();treff()
 },'zeile'+(ok?' ja':''))})
}
function rahmen(t){
 if(!document.hidden&&t-letzte>=32){if(!dlg.open&&!Zug.laeuft())AlpBild.zeichne(S,t/1000);letzte=t}
 requestAnimationFrame(rahmen)
}
$('zu').onclick=aus;dlg.addEventListener('cancel',()=>{ort=''});
dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)aus()}});
$('bauen').onclick=liste;$('trieb-los').onclick=levels;$('treff').onclick=treff;$('vorrat').onclick=liste;
$('abbruch').onclick=()=>{Zug.schluss();if(naechstes()>1)levels()};
karte.addEventListener('click',e=>{
 if(dlg.open||Zug.laeuft())return;
 const k=AlpBild.getroffen(e.clientX,e.clientY);if(k)({kuh:levels,gast:treff,bau})[k[0]](k[1])
});
addEventListener('resize',()=>AlpBild.aufbau(orte));
function neuLesen(){if(Zug.laeuft())return;S=laden();reifen();kopf();if(ort==='bau')bau(seite);if(ort==='liste')liste();if(ort==='treff')treff()}
addEventListener('pageshow',e=>{if(e.persisted)neuLesen()});
addEventListener('storage',e=>{if(e.key===ID||e.key===null)neuLesen()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)neuLesen()});
const start=reifen();sichern();AlpBild.aufbau(orte);requestAnimationFrame(rahmen);
if(start)meld('+'+markt(start));
setInterval(()=>{if(!document.hidden&&!Zug.laeuft()&&reifen()){if(ort==='bau')bau(seite);else if(ort==='liste')liste()}},1000);
})();
