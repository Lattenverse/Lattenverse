// Buch der Latten: Regeln ohne Grafik, auch in Node prüfbar.
// 5 Walzen, 3 Reihen, 10 Linien. Das Buch ist Joker und löst Freispiele aus, dort füllt ein ausgelostes Zeichen ganze Walzen.
const BUCH=(()=>{
  'use strict';
  const Z=['buch','pharao','katze','becher','skarab','rose','schelle','schilte','eichel','banner'];
  // Gewinn je Linie in Linieneinsätzen für 2, 3, 4, 5 gleiche von links. Jeder Treffer bringt mindestens den ganzen Einsatz (10 Linien) zurück:
  // Früher zahlten die meisten Treffer weniger als den Einsatz, das fühlte sich wie verlieren an. Quote 98 %, ein Drittel aller Drehs endet im Plus.
  const GEW={pharao:[15,100,1000,5000],katze:[12,60,400,2000],becher:[10,30,150,750],skarab:[10,30,100,500],rose:[0,11,25,70],schelle:[0,11,25,70],schilte:[0,11,20,60],eichel:[0,11,20,60],banner:[0,11,20,60]};
  // Freispiele: so viel zahlt das ausgeloste Zeichen je Linie, wenn es 2, 3, 4, 5 Walzen füllt (immer alle 10 Linien)
  const FUELL={pharao:[6,60,500,5000],katze:[5,40,250,2000],becher:[3,15,90,600],skarab:[3,12,60,400],rose:[0,2,6,25],schelle:[0,2,6,25],schilte:[0,2,7,30],eichel:[0,2,6,25],banner:[0,2,6,25]};
  // Bücher irgendwo, in Gesamteinsätzen für 3, 4, 5
  const STREU=[2,20,200],FREI=10,MAXFREI=100;
  const LINIEN=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[1,2,2,2,1],[1,0,0,0,1],[2,2,1,0,0],[0,0,1,2,2],[2,1,1,1,0]];
  const EINSAETZE=[10,20,50,100,200,300,500,1000,1500,2000,3000,5000,8000,10000,15000,20000,30000,50000];
  // Walzen als Text: ein Buchstabe je Zeichen
  const K={B:'buch',P:'pharao',K:'katze',L:'becher',S:'skarab',r:'rose',c:'schelle',s:'schilte',e:'eichel',b:'banner'};
  const WALZEN=[
    'SersercbsrecLPercsBrbcescbecKec',
    'LbsLrbcLbsrebSscPebKrbBesrbKecr',
    'SsbLscrsSKrcBbersLbcPscreSsebsce',
    'bPrbecrbsBrSbrescrScbLSrbsKber',
    'escLsebcPrcerSsecbeKLbSscercbBc'
  ].map(w=>[...w].map(k=>K[k]));
  const zufall=n=>{try{const a=new Uint32Array(1),m=Math.floor(4294967296/n)*n;do crypto.getRandomValues(a);while(a[0]>=m);return a[0]%n}catch{return Math.floor(Math.random()*n)}};
  const feld=st=>WALZEN.map((w,i)=>[0,1,2].map(r=>w[(st[i]+r)%w.length]));
  const dreh=(rnd=zufall)=>WALZEN.map(w=>rnd(w.length));
  // Eine Linie: das beste Zeichen von links, Bücher ersetzen alles
  function linie(z){
    let best=null;const erst=z.find(s=>s!=='buch');
    for(const s of erst?[erst]:['pharao']){let n=0;while(n<5&&(z[n]===s||z[n]==='buch'))n++;const g=n>1?GEW[s][n-2]:0;if(g)best={s,n,g}}
    // Bücher am Anfang können für sich selbst mehr wert sein, sie zählen dann als Pharao
    let b=0;while(b<5&&z[b]==='buch')b++;if(b>1){const g=GEW.pharao[b-2];if(g>(best?.g||0))best={s:'pharao',n:b,g}}
    return best;
  }
  // Ergebnis in Zehnteln des Einsatzes (Linieneinsätze)
  function werte(f,extra=null){
    const treffer=[];let summe=0;
    LINIEN.forEach((l,i)=>{const t=linie(l.map((r,w)=>f[w][r]));if(t){treffer.push({l:i,s:t.s,n:t.n,g:t.g});summe+=t.g}});
    const buecher=f.flat().filter(s=>s==='buch').length;let streu=0;if(buecher>=3){streu=STREU[Math.min(5,buecher)-3]*10;summe+=streu}
    let fuell=null;
    if(extra){const walzen=[0,1,2,3,4].filter(w=>f[w].includes(extra)),g=walzen.length>1?FUELL[extra][walzen.length-2]:0;if(g){fuell={s:extra,walzen,n:walzen.length,g:g*LINIEN.length};summe+=fuell.g}}
    return{treffer,buecher,streu,fuell,summe,frei:buecher>=3?FREI:0};
  }
  const lose=(rnd=zufall)=>Z[1+rnd(Z.length-1)];
  // Höchster Einsatz nach Stufe des Casinos
  const hoechst=stufe=>EINSAETZE[Math.min(EINSAETZE.length-1,stufe+2)];
  return{Z,GEW,FUELL,STREU,FREI,MAXFREI,LINIEN,EINSAETZE,WALZEN,zufall,feld,dreh,werte,lose,hoechst};
})();
if(typeof module!=='undefined')module.exports=BUCH;
