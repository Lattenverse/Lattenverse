// Regeln der Tische ohne Grafik, auch in Node prüfbar. Zufall und Einsätze kommen aus buch.js.
const REGELN=(()=>{
  'use strict';
  const B=typeof BUCH!=='undefined'?BUCH:require('./buch.js'),z=B.zufall;
  // ===== Karten: rang 2 bis 14 (Bube 11, Dame 12, König 13, Ass 14), farbe 0 Rose, 1 Schelle, 2 Schilte, 3 Eichel. Zahl = farbe * 13 + rang - 2 =====
  const rang=k=>k%13+2,farbe=k=>Math.floor(k/13);
  const stapel=(n=1,rnd=z)=>{const l=[];for(let i=0;i<n*52;i++)l.push(i%52);for(let i=l.length-1;i>0;i--){const j=rnd(i+1);[l[i],l[j]]=[l[j],l[i]]}return l};
  // ===== Blackjack: sechs Decks, Bank steht ab 17, Blackjack zahlt 3 zu 2 =====
  const bj={
    wert:k=>{let s=0,a=0;for(const q of k){const r=rang(q);if(r===14){a++;s+=11}else s+=Math.min(10,r)}while(s>21&&a){s-=10;a--}return{s,weich:a>0}},
    black:k=>k.length===2&&bj.wert(k).s===21,
    paar:k=>k.length===2&&Math.min(10,rang(k[0]))===Math.min(10,rang(k[1]))&&(rang(k[0])===14)===(rang(k[1])===14),
    bank:(k,schuh)=>{const l=[...k];while(bj.wert(l).s<17)l.push(schuh.shift());return l},
    // Auszahlung je Hand inklusive Einsatz
    zahlt:(h,bank,geteilt)=>{const a=bj.wert(h.k).s,b=bj.wert(bank).s,bb=bj.black(bank);if(!geteilt&&bj.black(h.k))return bb?h.e:h.e*2.5;if(a>21||bb)return 0;return b>21||a>b?h.e*2:a===b?h.e:0}
  };
  // ===== Roulette: eine Null =====
  const ro={
    RAD:[0,32,15,19,4,21,2,25,17,34,6,27,13,36,11,30,8,23,10,5,24,16,33,1,20,14,31,9,22,18,29,7,28,12,35,3,26],
    ROT:new Set([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36]),
    // Ein Feld zahlt 36 / Anzahl Zahlen inklusive Einsatz
    zahlt:(wetten,n)=>wetten.reduce((a,w)=>a+(w.z.includes(n)?w.b*36/w.z.length:0),0)
  };
  // ===== Poker: Paar ab Buben, eine Karte wird höchstens einmal getauscht =====
  const po={
    PLAN:[['Royal Flush',800],['Straight Flush',50],['Vierling',25],['Full House',9],['Flush',6],['Strasse',4],['Drilling',3],['Zwei Paare',2],['Paar ab Bube',1]],
    // Index in PLAN oder -1
    blatt:k=>{const r=k.map(rang).sort((a,b)=>a-b),n={};for(const x of r)n[x]=(n[x]||0)+1;const v=Object.values(n).sort((a,b)=>b-a),fl=k.every(q=>farbe(q)===farbe(k[0])),st=v.length===5&&(r[4]-r[0]===4||r.join()==='2,3,4,5,14');
      return fl&&st?(r[0]===10?0:1):v[0]===4?2:v[0]===3&&v[1]===2?3:fl?4:st?5:v[0]===3?6:v[0]===2&&v[1]===2?7:v[0]===2&&Object.keys(n).some(x=>n[x]===2&&x>10)?8:-1},
    // Vorschlag: was schon zählt, wird gehalten
    halten:k=>{const b=po.blatt(k),n={};for(const q of k)n[rang(q)]=(n[rang(q)]||0)+1;if([0,1,3,4,5].includes(b))return k.map(()=>true);const g=k.map(q=>n[rang(q)]>1);if(g.some(x=>x))return g;
      const f=[0,1,2,3].find(x=>k.filter(q=>farbe(q)===x).length===4);if(f!==undefined)return k.map(q=>farbe(q)===f);return k.map(q=>rang(q)>10)}
  };
  // ===== Plinko: zwölf Reihen, drei Risiken =====
  const pl={
    REIHEN:12,
    FAKTOR:[[9,3,1.6,1.3,1.1,1,.5,1,1.1,1.3,1.6,3,9],[30,10,4,2,1.1,.6,.3,.6,1.1,2,4,10,30],[150,24,8,2,.7,.2,.2,.2,.7,2,8,24,150]],
    wurf:(rnd=z)=>Array.from({length:12},()=>rnd(2))
  };
  // ===== Drachenflug: P(Flug erreicht x) = 0.97 / x =====
  const dr={ende:(rnd=z)=>{const u=(rnd(1e9)+1)/1e9;return Math.min(5000,Math.max(1,Math.floor(97/u)/100))}};
  return{rang,farbe,stapel,bj,ro,po,pl,dr};
})();
if(typeof module!=='undefined')module.exports=REGELN;
