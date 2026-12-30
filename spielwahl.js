// Einheitliche Navigation für die eigenständigen Spiele. Das laufende Spiel behält seine eigene Steuerung.
(()=>{
  'use strict';
  // Nur für Leute mit Zutritt (siehe index.html der Stadt), alle anderen landen beim Schloss.
  try{const l=localStorage;if(!l.getItem('stadt')&&l.getItem('latte-zugang')!=='1'&&!Object.keys(l).some(k=>k.startsWith('latte-best'))){location.replace('../');return}}catch{}
  const spiele=[
    ['longboard','Longboard'],['ausbruch','Ausbruch'],['angry','Angry Latten'],
    ['jump','Latten Jump'],['ninja','Latten Ninja'],['jade','Iced Out'],
    ['jadefall','Jadefall'],['gaggi','Uhrenpalast'],['rohr','Gaggi-Leitung'],
    ['kanzlei','Kanzlei aufbauen'],['anwalt','Blaufahrt'],['knast','Knast-Ausbruch'],
    ['spray','Sprayen und abhauen'],['sevderus','Fünf Prüfungen'],['michelle','Akte Hufspur'],['casino','Casino'],['doener','Taube Döner'],['freistoss','Freistoss'],['show','Latte or No Latte'],['muenz','Münzschieber'],['kran','Greifautomat'],['western','Western-Revolver'],['box','Boxautomat'],['putsch','Putschiauto'],['wirzqueerli','Latte, bitte!'],['alp','Alpabzug']
  ];
  const home=document.getElementById('home'),hier=location.pathname.split('/').filter(k=>k&&k!=='index.html').pop();
  const css=document.createElement('style');
  css.textContent=`
    #worlds,#worlds.on{display:none!important}
    .lm-start{--lm-oben:max(8px,env(safe-area-inset-top));--lm-rechts:max(8px,env(safe-area-inset-right))}
    .lm-start #top,.lm-start #tools{top:var(--lm-oben);right:var(--lm-rechts);gap:5px;z-index:4}
    .lm-start #record,.lm-start #top button,.lm-start #tools button{
      color:#fff8db;background:linear-gradient(#243f59,#11263e);box-shadow:0 3px #081526;
      border:2px solid #fff2cd;border-radius:16px;width:44px;min-height:44px;height:44px;padding:0;
      text-shadow:none;font:900 24px/1 Arial,sans-serif
    }
    .lm-start #record{z-index:4;top:var(--lm-oben);left:auto;right:calc(98px + var(--lm-rechts));justify-content:center;width:auto;min-width:44px;
      max-width:calc(100vw - 304px);font:800 13px/1.1 system-ui,sans-serif;gap:4px;padding:0 7px;overflow:hidden}
    .lm-start #record svg{width:22px;min-width:20px}
    .lm-start #record span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
    .lm-start #home .lm-weg{display:none!important}
    .lm-start #home .row{width:min(320px,84vw)!important;grid-template-columns:repeat(var(--anzahl),minmax(0,1fr))!important;gap:9px}
    .lm-start #home .row button,.lm-start #home .modes button{
      height:auto;min-height:49px;padding:7px 3px;border-radius:15px;letter-spacing:.1px;line-height:1.1;
      color:#fffbef;background:linear-gradient(#23415d,#142940);border:2px solid #ffefc8;
      box-shadow:0 4px #07182a;font-family:system-ui,sans-serif;font-weight:850;font-size:clamp(12px,3.65vw,15px)
    }
    .lm-start #home .row small,.lm-start #home .modes span{color:#ffdc86;opacity:1}
    .lm-start #home #go{border-radius:19px;box-shadow:0 4px #0a1326,0 8px 16px #050c2045}
    .lm-start #home .modes{width:min(320px,86vw)}
    .lm-start #home #rank:only-child{justify-self:center;width:min(100%,248px)}
    .lm-start #home button:active,.lm-start #tools button:active,.lm-start #top button:active{transform:translateY(2px)}
    @media(max-width:384px){.lm-start #record{width:44px;gap:0}.lm-start #record span{display:none}}
    @media(max-height:540px) and (orientation:landscape){
      .lm-start #home .modes,.lm-start #home .row{width:min(300px,46vw)!important}
      .lm-start #home #go{max-width:42vw}
      .lm-start #home .row button,.lm-start #home .modes button{min-height:44px;font-size:12px}
    }
    @media(orientation:portrait){
      .lm-start #game{top:calc(var(--lm-versatz,26px) + var(--lm-puffer,0px))!important;bottom:auto;height:calc(100% - var(--lm-versatz,26px) - var(--lm-puffer,0px))!important}
      .lm-start{background:#102239}
    }
    .lm-start #home.lm-solo .row{width:min(261px,72vw)!important}
    .lm-start #home.lm-solo #rank{min-height:46px}
    @media(orientation:portrait) and (max-height:660px){
      .lm-start{--lm-puffer:16px}
    }
    .lm-start #home.lm-fahren{gap:10px}
    .lm-start #home.lm-fahren #go{margin-top:0}
    .lm-start::after{content:"";position:fixed;inset:0 0 auto;height:calc(var(--lm-oben) + 56px);background:linear-gradient(#10223980,#10223900);pointer-events:none}
    @media(orientation:landscape) and (max-height:530px){.lm-start:has(#home.lm-fahren) #game{top:31px;height:calc(100% - 31px)}}
    .lm-start:has(#scene)::after{display:none}
  `;
  document.head.append(css);
  const host=document.createElement('div');
  host.id='spielBar';
  const root=host.attachShadow({mode:'open'});
  const pfeil='<svg viewBox="0 0 24 24"><path d="M21 12H4m7-8-8 8 8 8"/></svg>';
  const pad='<svg viewBox="0 0 24 24"><path d="M7 5h10q4 0 5 8l.5 4q-.5 6-7-1H8.5q-6.5 7-7 1L2 13Q3 5 7 5Z"/><path d="M5.5 10.7h5m-2.5-2.5v5M15 12h.15M18 9.5h.15"/></svg>';
  root.innerHTML=`<style>
    :host{color:#152c43;font:800 14px/1.18 system-ui,-apple-system,sans-serif;position:fixed;z-index:5;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));touch-action:manipulation}
    *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
    a,button{font:inherit;cursor:pointer;color:inherit;text-decoration:none;display:flex;align-items:center;justify-content:center;gap:5px;min-height:44px;border:0}
    button:active,a:active{transform:translateY(2px)}
    a:focus-visible,button:focus-visible{outline:3px solid #14c69b;outline-offset:1px}
    nav{display:flex;gap:6px}
    nav a,nav button{border-radius:16px;border:2px solid #fff3ce;box-shadow:0 3px #07182a;color:#fff;background:linear-gradient(#243f59,#11263e);padding:0 10px}
    nav button{color:#432707;background:linear-gradient(#ffdc73,#ffb331)}
    svg{width:20px;height:20px;stroke:currentColor;stroke-width:2.5;fill:none;stroke-linecap:round;stroke-linejoin:round}
    @media(max-width:370px){nav a,nav button{padding:0 7px;gap:3px;font-size:13px}}
    @media(max-width:334px){nav a,nav button{padding:0 5px;gap:2px;font-size:12px}nav svg{width:17px}}
    dialog{padding:0 12px 14px;color:#11283d;background:#fff9eb;width:min(485px,calc(100vw - 20px));margin:auto;
      max-height:calc(100dvh - max(12px,env(safe-area-inset-top)) - max(14px,env(safe-area-inset-bottom)));
      border:2px solid #132b45;border-radius:24px;box-shadow:0 5px #0b1c30,0 16px 50px #020a1d55;
      overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
    dialog::backdrop{background:#071d36aa;backdrop-filter:blur(5px)}
    header{position:sticky;top:0;background:#fff9eb;display:flex;align-items:center;justify-content:space-between;z-index:1;padding:9px 0 11px}
    header button{background:#e6ede8;border-radius:14px;padding:0 12px}
    h2{font-size:21px;letter-spacing:-.65px;margin:0 5px}
    section{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
    section a{border-radius:12px;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) 30px;gap:0;height:clamp(66px,calc((100dvh - 154px)/7),118px);
      background:#142b43;color:#fff;overflow:hidden;text-align:center;border:2px solid #142b43;box-shadow:0 2px #061a30;font-size:clamp(11px,3.05vw,13px);text-wrap:balance}
    section img{width:100%;height:100%;min-height:0;object-fit:cover;object-position:50% 60%}
    section b{padding:0 2px;line-height:1.08;overflow-wrap:anywhere}
    section a[aria-current],section a:hover,section a:focus-visible{background:#ffc854;color:#362513;border-color:#ffc854}
    @media(min-width:650px) and (orientation:landscape){
      dialog{width:min(1100px,calc(100vw - 24px))}
      section{grid-template-columns:repeat(7,minmax(0,1fr))}
      section a{height:clamp(66px,calc((100dvh - 128px)/3),210px);font-size:clamp(11px,1.4vw,13px)}}
section img[src$="jade.jpg"],section img[src$="jadefall.jpg"],section img[src$="kanzlei.jpg"]{object-position:50% 69%}
section img[src$="gaggi.jpg"],section img[src$="rohr.jpg"],section img[src$="michelle.jpg"],section img[src$="show.jpg"]{object-position:50% 45%}
section img[src$="knast.jpg"],section img[src$="angry.jpg"],section img[src$="casino.jpg"],section img[src$="doener.jpg"]{object-position:50% 61%}
section img[src$="freistoss.jpg"]{object-position:50% 78%}
section img[src$="wirzqueerli.jpg"],section img[src$="sevderus.jpg"]{object-position:50% 39%}
  </style>
  <nav aria-label="Spielnavigation"><a href="../" aria-label="Zurück zur Stadt">${pfeil}Zurück</a><button aria-haspopup="dialog">${pad}Spiele</button></nav>
  <dialog aria-labelledby="lm-titel"><header><h2 id="lm-titel">Spielhalle</h2><button>${pfeil}Zurück</button></header><section></section></dialog>`;
  if(hier==='wirzqueerli'&&new URLSearchParams(location.search).get('von')==='alp'){
    const heim=root.querySelector('nav a');
    heim.href='../alp/';
    heim.setAttribute('aria-label','Zurück nach Wirzqueerli');
  }
  document.body.append(host);
  const dlg=root.querySelector('dialog'),liste=root.querySelector('section');
  function schliessen(){
    dlg.close();
    if(history.state?.lmWahl)history.back();
  }
  function oeffnen(){
    if(!liste.children.length){
      liste.innerHTML=spiele.map(([id,name])=>`<a href="../${id}/"${hier===id?' aria-current="page"':''}><img alt="" src="../${id}.jpg"><b>${name.replace('Uhrenpalast','Uhren&shy;palast')}</b></a>`).join('');
    }
    dlg.showModal();dlg.scrollTop=0;
    if(!history.state?.lmWahl)history.pushState({lmWahl:true},'');
  }
  function wechsel(e){
    const a=e.target.closest('a');
    if(!a||e.button||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)return;
    e.preventDefault();
    if(a.hasAttribute('aria-current'))return schliessen();
    const href=a.href;
    if(history.state?.lmWahl){
      dlg.close();window.addEventListener('popstate',()=>location.replace(href),{once:true});history.back();
    }else location.replace(href);
  }
  root.querySelector('nav button').onclick=oeffnen;
  root.querySelector('header button').onclick=schliessen;
  root.addEventListener('click',wechsel);
  dlg.oncancel=e=>{e.preventDefault();schliessen()};
  dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)schliessen()}};
  window.addEventListener('popstate',()=>{if(!history.state?.lmWahl)dlg.close();else if(!dlg.open&&!host.hidden)oeffnen()});
  window.addEventListener('keydown',e=>{if(dlg.open)e.stopImmediatePropagation()},true);
  if(home){
    // Entfernt die verschachtelten Spiele-Links, alle Spielmodi bleiben erhalten.
    for(const b of home.querySelectorAll('.row a,.row button[onclick*="location.href"],#games'))b.classList.add('lm-weg');
    const row=home.querySelector('.row');
    if(row){
      const n=row.querySelectorAll(':scope > :not(.lm-weg)').length;
      row.style.setProperty('--anzahl',n);
      home.classList.toggle('lm-solo',n===1);
    }
    if(hier==='anwalt')home.classList.add('lm-fahren');
    const versatz=['longboard','ausbruch','angry','jump','ninja','knast'].includes(hier)?0:24;
    document.body.style.setProperty('--lm-versatz',`calc(${versatz}px + env(safe-area-inset-top))`);
  }else document.body.style.setProperty('--lm-versatz','calc(42px + env(safe-area-inset-top))');
  function einblenden(){
    const aktiv=!home||!home.hidden&&getComputedStyle(home).display!=='none';
    host.hidden=!aktiv;document.body.classList.toggle('lm-start',aktiv);
    if(!aktiv&&dlg.open)schliessen();
  }
  if(home)new MutationObserver(einblenden).observe(home,{attributes:true,attributeFilter:['class','style','hidden']});
  einblenden();
  if(history.state?.lmWahl&&!host.hidden)oeffnen();
})();
// Meldet, dass hier gerade gespielt wird, damit Freunde es in der Stadt sehen
if(window.BOARD?.NETZ){const s=document.createElement('script');s.src='../live/live.js';document.head.append(s)}
