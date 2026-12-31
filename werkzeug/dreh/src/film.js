import {lichtbau} from './licht.js';
// Videodreh am Bahnhof: Echtzeitfilm über den ganzen Song. Zeitachse in Takten (95 BPM), Einstellungen in SZ, Kulissen in buehne.js, Figuren in figur.js
import * as T from 'three';import {gunzipSync} from 'three/examples/jsm/libs/fflate.module.js';
import * as F from './figur.js';import * as B from './buehne.js';import {Post} from './post.js';import * as HA from './haare.js';import {extra} from './extra.js';
const SCHLAG=60/95,TAKT=SCHLAG*4,V0=.15,ENDE=68;const sin=Math.sin,cos=Math.cos,PI=Math.PI,abs=Math.abs,min=Math.min,max=Math.max,floor=Math.floor,kl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=kl((x-a)/(b-a));return x*x*(3-2*x)},hs=n=>{const s=sin(n*127.1+311.7)*43758.5453;return s-floor(s)};
const rs=(t,s=0)=>(sin(t*1.7+s)*.5+sin(t*2.9+s*2.3)*.3+sin(t*5.3+s*4.1)*.2);
const lin=(r,g,b)=>new T.Color().setRGB(r,g,b,T.LinearSRGBColorSpace),hex=h=>new T.Color(h);
export const HAUT=['#f8d6b4','#efc096','#d89e6e','#a86e46','#7c4c2e'],HF=['#1a1a24','#2a1c18','#4a2c1a','#7a4a22','#c88a3a','#f0cc6a','#b84a1e','#9a9aa8','#ff7ab8','#4ab4f0'],KF=['#f4f6fc','#1f2433','#8a94ac','#e0143c','#ff8a2a','#ffd24a','#3ab86a','#0f5a4a','#22b8b0','#3a8af0','#2c4482','#7a4af0','#ff7ab8','#8a5a30'];
export async function film(o){
  const weg=o.weg||'./',stufe=o.stufe??2;// 0 sparsam, 1 mittel, 2 hoch
  const r=new T.WebGLRenderer({canvas:o.leinwand,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!o.fest});r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.toneMapping=T.NoToneMapping;r.outputColorSpace=T.LinearSRGBColorSpace;r.info.autoReset=false;
  const post=new Post(r,{msaa:stufe>1?4:stufe?2:0,dof:stufe>1?22:stufe?12:0});
  const sz=new T.Scene();sz.background=new T.Color(0,0,0);const cam=new T.PerspectiveCamera(35,1,.06,140);
  let geladen=0;const fort=()=>o.fort?.(min(1,++geladen/21));
  const bild=(u,f={})=>new Promise((ok,no)=>new T.TextureLoader().load(weg+u,t=>{t.anisotropy=8;Object.assign(t,f);fort();ok(t)},null,no));
  await Promise.all([F.ladeFiguren(weg,fort,gunzipSync),HA.ladeHaare(weg,fort,gunzipSync),HA.ladeHaare(weg,fort,gunzipSync,'haare_f')]);
  const info=await(await fetch(weg+'saetze.json')).json();const [frauT,hell,dunkel,druckT,at,lipB]=await Promise.all([bild('haut_f.webp'),bild('haut_h.webp'),bild('haut_d.webp'),bild('druck.webp'),bild('graffiti.webp'),fetch(weg+'lippen.bin').then(x=>x.arrayBuffer())]);const LIP=new Uint8Array(lipB);
  const ra=B.rauschTextur(stufe?512:256),SA={};for(const [k,n,na] of [['p','perron',.75],['u','unterfuehrung',.9],['v','vorplatz',1.]]){SA[k]=await B.ladeSatz(weg,n,info,{gunzipSync,ra,at,N:stufe?2048:1024,naess:na});SA[k].visible=false;sz.add(SA[k]);fort()}
  const uhr=B.bahnhof(SA);
  // Seebecken mit Pilatus hinter der Kamera (gerenderte Rundsicht vom Feuerwerk)
  const PAN=await Promise.all([bild('../fest/nacht.webp'),bild('../fest/stadt.webp')]).then(([a,b])=>{const g=new T.CylinderGeometry(72,72,43,48,1,true,-2.0,4.0),m=new T.Mesh(g,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{a:{value:a},b:{value:b},h:{value:sz.background}},vertexShader:'varying vec2 u;void main(){u=vec2(1.-uv.x,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform sampler2D a;uniform sampler2D b;uniform vec3 h;void main(){vec3 c=texture2D(a,u).rgb,d=texture2D(b,u).rgb;float r=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);gl_FragColor=vec4(h+(c*c*1.5+d*d*1.6)*r,1.);}'}));m.position.set(0,19.5,-4);m.renderOrder=-5;m.visible=false;sz.add(m);return m}).catch(()=>null);
  // ---- Echtlicht für die Figuren: Führungslicht mit Schatten, zwei Kantenlichter
  const spot=(sch)=>{const l=new T.SpotLight(0xffffff,0,26,.55,.75,2);sz.add(l,l.target);if(sch){l.castShadow=true;l.shadow.mapSize.set(stufe>1?2048:1024,stufe>1?2048:1024);l.shadow.camera.near=.8;l.shadow.camera.far=18;l.shadow.bias=-.0006;l.shadow.normalBias=.012;l.shadow.radius=3}return l},KEY=spot(1),RA=spot(),RB=spot();
  // ---- Umgebungslicht je Kulisse und Lichtgruppe als Kugelfunktionen
  const G=B.GRUPPEN.value,SH={},licht=lichtbau(sz,G);let klein,kk;
  const kugel=(satz,y=1.35,z=0)=>{klein??=new T.WebGLCubeRenderTarget(24,{type:T.FloatType});kk??=new T.CubeCamera(.1,120,klein);const aus=[];for(let g=0;g<3;g++){G.forEach((c,i)=>c.setScalar(i===g?1:0));B.LED.value=g?0:.4;kk.position.set(0,y,z);kk.update(r,sz);const n=24,s=Array.from({length:9},()=>[0,0,0]),b=new Float32Array(n*n*4);let gw=0;for(let f=0;f<6;f++){r.readRenderTargetPixels(klein,0,0,n,n,b,f);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=(x+.5)/n*2-1,v=(y+.5)/n*2-1,d=[[-1,-v,u],[1,-v,-u],[-u,1,v],[-u,-1,-v],[-u,-v,1],[u,-v,-1]][f],l=Math.hypot(...d),[X,Y,Z]=d.map(q=>q/l),w=4/(l*l*l*n*n);gw+=w;const Q=[.282095,.488603*Y,.488603*Z,.488603*X,1.092548*X*Y,1.092548*Y*Z,.315392*(3*Z*Z-1),1.092548*X*Z,.546274*(X*X-Y*Y)],i=(y*n+x)*4;for(let k=0;k<9;k++)for(let c=0;c<3;c++)s[k][c]+=min(b[i+c],40)*Q[k]*w}}aus.push(s)}return aus};
  const nurSatz=k=>{for(const q in SA)SA[q].visible=q===k;if(PAN)PAN.visible=k==='v'};
  // ---- Besetzung
  const W=lin(1,1,1),P=(ob,ho,sc,hu,ha,hau)=>[W,ob,ho,sc,hu,ha,hau,W],grund={haut:hell,druckT};
  const M=[F.figur({...grund,kopf:'mamba',morph:1,pal:P(lin(.014,.014,.016),lin(.011,.012,.015),lin(.75,.75,.73),lin(.02,.024,.032),lin(.018,.013,.010),lin(.70,.52,.41)),gold:1,druck:-1,teile:['haende','dekollete','hoodie','kapuze','kordel','tasche','trainer','streifen','schuh','senkel','muetze_m','bommel','brille_m','kette_m','panzer_m','schmuck'],pelze:['bart_m','braue_m']}),
   F.figur({...grund,kopf:'jeko',morph:1,druck:1,pal:P(lin(.13,.045,.42),lin(.10,.105,.12),lin(.75,.18,.02),lin(.55,.012,.03),lin(.055,.028,.013),lin(.86,.72,.64)),teile:['haende','dekollete','hoodie','kapuze','kordel','tasche','shorts','beine','schuh','senkel','hoerer_j','kette_m','panzer_m','schmuck'],gold:1,pelze:['haar_j','bart_sj','braue_j'],groesse:1.05}),
   F.figur({...grund,kopf:'maho',morph:1,druck:0,pal:P(lin(.42,.012,.022),lin(.035,.065,.17),lin(.75,.75,.73),lin(.48,.012,.022),lin(.02,.012,.008),lin(.66,.48,.36)),teile:['haende','arme','dekollete','trikot','kragen_t','jeans','schuh','senkel','kappe_m','kette_t','kette_h','panzer_t','schmuck'],gold:1,pelze:['haar_h','bart_sh','bart_z','braue_h'],groesse:.98})];
  const ex=(kopf,teile,pal,druck=-1,gr=1,pelze)=>F.figur({...grund,haut:kopf==='afro'?dunkel:hell,kopf:kopf+(stufe>1&&0?'':'_g'),druck,pal,teile:['haende_g','schuh_g',...teile],pelze,groesse:gr}),dk=lin(.03,.03,.034),we=lin(.72,.72,.7),h1=lin(.78,.62,.52),h2=lin(1,1,1),h3=lin(.55,.38,.27);
  const X=[ex('afro',['puffer_g','kragen_p','trainer_g','muetze_a','kette_p'],P(lin(.55,.17,.01),dk,we,dk,dk,h2)),ex('neutral',['hoodie_g','kapuze','jeans_g','muetze_n','brille_n'],P(lin(.02,.09,.055),lin(.04,.06,.13),we,lin(.02,.09,.055),dk,h3),3),
   ex('afro',['trikot_g','arme_g','shorts_g','beine_g','kappe_a'],P(we,dk,lin(.5,.01,.02),dk,dk,h2),6,1.03),ex('neutral',['puffer_g','kragen_p','jeans_g','kappe_n'],P(lin(.02,.05,.28),dk,we,we,dk,h1),-1,.96),
   ex('neutral',['hoodie_g','kapuze','trainer_g','hoerer_n','brille_n'],P(lin(.35,.33,.30),dk,lin(.4,.02,.02),lin(.02,.02,.02),lin(.05,.03,.01),h1),4,1.01,['haar_n']),
   // Filmcrew: Kamera, Regie, Ton
   ex('neutral',['trikot_g','arme_g','jeans_g','kappe_n','bart_n'.slice(0,0)||'brille_n'],P(dk,dk,dk,dk,dk,h3),5,1.02),ex('neutral',['puffer_g','kragen_p','trainer_g','brille_n','hoerer_n'],P(lin(.05,.05,.055),lin(.06,.055,.05),we,dk,lin(.25,.24,.22),h1),7,.99,['haar_n']),ex('afro',['trikot_g','arme_g','jeans_g','hoerer_n'.replace('_n','_n')],P(dk,lin(.05,.05,.06),we,dk,dk,h2),5,1.)];
  // ---- Michelle: DEA im blauen Lederanzug
  const MI=F.figur({frau:1,haut:frauT,druckT,druck:8,kopf:'michelle',morph:1,iris:lin(.05,.13,.05),pal:P(lin(.012,.045,.26),W,lin(.012,.012,.016),lin(.014,.03,.13),lin(.115,.030,.010),lin(.96,.90,.86)),teile:['haende_f','dekollete_f','anzug_f','zip_f','stiefel_f','sohle_f','creolen_f','reifen_f','guertel_f','kappe_f','brille_f'],pelze:['braue_f','haar_f'],groesse:1.02});
  // ---- Spieler aus seiner Figur
  const ich=o.figur||[1,3,2,0,0,2,3,1,5,1,10,0,0,0],hi=ich[0],dkl=hi>2,hb=hex(HAUT[hi]),bez=dkl?lin(.105,.045,.022):lin(.66,.42,.30),hut=ich[5],kop=hut===2?['muetze_n']:hut===6?['hoerer_n']:hut?['kappe_n']:[],obt=[['hoodie','kapuze','kordel','tasche'],['trikot','kragen_t','arme','dekollete'],['puffer','kragen_p']][ich[7]%3],hot=[['jeans'],['trainer'],['shorts','beine']][ich[9]%3];
  const S=F.figur({...grund,haut:dkl?dunkel:hell,kopf:'neutral',morph:1,druck:ich[7]%3===2?-1:2,pal:P(hex(KF[ich[8]%14]),hex(KF[ich[10]%14]),hex(KF[ich[11]%14]),hex(KF[ich[6]%14]),hex(HF[ich[2]%10]),lin(kl(hb.r/bez.r,.2,1.5),kl(hb.g/bez.g,.2,1.5),kl(hb.b/bez.b,.2,1.6))),teile:['haende','schuh','senkel',...obt,...hot,...kop,...(ich[3]?['brille_n']:[]),...(ich[16]===3?['kette_t']:[])],pelze:['braue_n',...(ich[1]&&hut!==2&&(!hut||hut===6)?['haar_n']:ich[1]?['haar_u']:[]),...(ich[4]?['bart_n']:[])]});if(!S.o.pelze.length){}
  const ALLE=[...M,...X,S,MI];if(stufe<2)X.forEach(f=>f.fern.castShadow=false);
  ALLE.forEach(f=>{f.g.visible=false;f.boden=(f.o.frau?.856:.8347)*(f.o.groesse||1);sz.add(f.g);f.pelz=f.netze.find(n=>n!==f.fern&&!f.nah.includes(n));f.haare=[...(f.o.pelze||[]),...(f===MI?['wimper_f']:[])].map(n=>HA.haarNetz(n,f,f.o.pal[5],{teil:(f===S||f===MI||M.includes(f)?1:.4)*(stufe>1?1:stufe?.6:.3)}));f.haare.forEach(h=>sz.add(h))});
  // ---- Requisiten
  const D={},ding=(n,k=n,q={})=>{const m=F.ding(n,{haut:hell,druckT,...q});m.visible=false;sz.add(m);D[k]=m;return m};
  const LK=P(lin(.10,.010,.22),W,W,W,W,W),AU=new T.Group();sz.add(AU);AU.visible=false;const ka=ding('auto','auto',{pal:LK,lack:1});AU.add(ka);ka.visible=true;const lampe=ka.material.userData.u.lampe.value,RAD=[[.86,1.52],[-.86,1.52],[.86,-1.42],[-.86,-1.42]].map(([x,z],i)=>{const q=ding('rad','rad'+i);q.visible=true;q.position.set(x,.34,z);AU.add(q);return q});
  {const c=document.createElement('canvas');c.width=600;c.height=400;const g=c.getContext('2d');g.fillStyle='#e8e8e4';g.font='400 74px Dreh,Impact,sans-serif';g.textAlign='center';g.fillText('ULTIMATES',300,96);g.font='700 40px Inter,sans-serif';g.fillText('SZENE 7   TAKE 99',300,196);g.fillText('REGIE  M. FUCHS',300,276);g.fillText('BAHNHOF LUZERN',300,352);for(const y of [126,222,300])g.fillRect(24,y,552,4);const t=new T.CanvasTexture(c);const m=new T.Mesh(new T.PlaneGeometry(.29,.193),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.9}));m.visible=false;m.position.set(.0204,1.42,.4668);m.rotation.y=.06;sz.add(m);D.schrift=m}
  const LF={value:new T.Color(9,8.6,8)};for(const k of ['kamera','megafon','klappe','klappe_arm','blaster','stuhl','stange'])ding(k);ding('kamera','kamera2');ding('stange','stange2');ding('stange','stabSpiel');for(let i=0;i<3;i++)ding('softbox','sb'+i,{lampF:LF.value});for(let i=0;i<4;i++)ding('fresnel','fr'+i,{lampF:LF.value});for(let i=0;i<6;i++)ding('taube','ta'+i);
  // Unterbodenlicht am Auto
  const ub=new T.Mesh(new T.PlaneGeometry(3.6,6.6),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{f:{value:new T.Color()}},vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform vec3 f;void main(){vec2 q=abs(u)-vec2(.42,.62);float d=length(max(q,0.))+min(max(q.x,q.y),0.);float a=exp(-abs(d)*7.);gl_FragColor=vec4(f*a*(1.-smoothstep(.75,1.,max(abs(u.x),abs(u.y)))),1.);}'}));ub.rotation.x=-PI/2;ub.position.y=.015;AU.add(ub);B.wagenSchatten(AU);
  // ---- Fahnen
  const flT=(()=>{const c=document.createElement('canvas');c.width=1536;c.height=512;const g=c.getContext('2d'),z=(i,f)=>{g.save();g.translate(i%3*512,floor(i/3)*256);g.beginPath();g.rect(0,0,512,256);g.clip();f();g.restore()};z(0,()=>{g.fillStyle='#d5121e';g.fillRect(0,0,512,256);g.fillStyle='#fff';g.fillRect(226,48,60,160);g.fillRect(176,98,160,60)});z(1,()=>{g.fillStyle='#1f6fd0';g.fillRect(0,0,256,256);g.fillStyle='#f6f7fa';g.fillRect(256,0,256,256)});
    const becher=(x,y,s)=>{g.fillStyle='#fff';g.beginPath();g.moveTo(x-s*.42,y-s*.5);g.lineTo(x+s*.42,y-s*.5);g.lineTo(x+s*.3,y+s*.6);g.lineTo(x-s*.3,y+s*.6);g.fill();g.beginPath();g.roundRect(x-s*.5,y-s*.68,s,s*.2,s*.05);g.fill();g.fillStyle='#b4141e';g.fillRect(x-s*.38,y-s*.12,s*.76,s*.34)};z(2,()=>{g.fillStyle='#b4141e';g.fillRect(0,0,512,256);becher(256,130,150)});
    const blatt=(x,y,r,f)=>{g.fillStyle=f;for(const [a,l] of [[-90,1],[-50,.9],[-130,.9],[-12,.7],[-168,.7],[22,.42],[158,.42]]){const w=a*PI/180,p=[],q=[];for(let k=0;k<13;k++){const u=k/12,b=sin(PI*u**.8)*.13*l*r*(1+.25*(k%2)),X=x+cos(w)*u*l*r,Y=y+sin(w)*u*l*r;p.push([X-sin(w)*b,Y+cos(w)*b]);q.push([X+sin(w)*b,Y-cos(w)*b])}g.beginPath();[...p,...q.reverse()].forEach((e,i)=>i?g.lineTo(...e):g.moveTo(...e));g.fill()}g.fillRect(x-4,y,8,r*.42)};z(3,()=>{const l=g.createLinearGradient(0,0,512,0);l.addColorStop(0,'#0d8a3c');l.addColorStop(.5,'#f2c410');l.addColorStop(1,'#d0141e');g.fillStyle=l;g.fillRect(0,0,512,256);blatt(256,160,120,'#0a2814')});
    z(4,()=>{g.fillStyle='#0d0d10';g.fillRect(0,0,512,256);g.fillStyle='#f4f2ea';g.beginPath();g.arc(256,104,70,0,7);g.fill();g.beginPath();g.roundRect(214,140,84,62,12);g.fill();g.fillStyle='#0d0d10';for(const s of [-1,1]){g.beginPath();g.ellipse(256+s*28,108,19,22,s*.2,0,7);g.fill();}g.beginPath();g.moveTo(256,128);g.lineTo(246,148);g.lineTo(266,148);g.fill();for(let i=0;i<5;i++)g.fillRect(224+i*15,168,4,34)});z(5,()=>{g.fillStyle='#3a12a0';g.fillRect(0,0,512,256);g.fillStyle='#ffd24a';g.font='900 92px "Dela Gothic One",Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('ULTIS',256,134)});
    const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t})();
  const fahne=(i)=>{const g=new T.PlaneGeometry(1.35,.82,26,12);g.translate(.675+.012,1.3,0);const u={ze:{value:0},wu:{value:1}};const m=new T.MeshStandardMaterial({map:flT.clone(),side:T.DoubleSide,roughness:.75});m.map.repeat.set(1/3,1/2);m.map.offset.set((i%3)/3,i<3?.5:0);m.map.needsUpdate=true;m.emissive=new T.Color(.10,.10,.10);m.emissiveMap=m.map;m.onBeforeCompile=s=>{Object.assign(s.uniforms,u,{sh:F.LICHT.sh});s.vertexShader='uniform float ze;uniform float wu;\n'+s.vertexShader.replace('#include <beginnormal_vertex>',`float fx=position.x/1.35;float ph=position.x*5.2-ze*7.5;float am=.115*fx*wu;vec3 objectNormal=normalize(vec3(-am*5.2*cos(ph+position.y*1.6),-am*1.6*cos(ph+position.y*1.6),1.));`).replace('#include <begin_vertex>','vec3 transformed=position+vec3(-.06*fx*fx*wu*(1.+.5*sin(ze*3.)),-.10*fx*fx+.03*fx*sin(ph*.7),am*sin(ph+position.y*1.6)+am*.4*sin(ph*2.1+position.y*4.));');s.fragmentShader='uniform vec3 sh[9];\n'+s.fragmentShader.replace('#include <aomap_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.55;}`)};m.customProgramCacheKey=()=>'fahne';const s=new T.Mesh(g,m);s.castShadow=true;s.frustumCulled=false;s.visible=false;s.userData.u=u;sz.add(s);return s};const FL=[0,1,2,3,4,5,0,1,2,5,1,3,4,2].map(fahne);const eigeneFahne=fahne(0);
  // ---- Schlange um Mambas Schultern
  const schl=(()=>{const n=56,m=10,g=new T.BufferGeometry(),p=new Float32Array(n*m*3),nr=new Float32Array(n*m*3),uv=new Float32Array(n*m*2),ix=[];for(let i=0;i<n-1;i++)for(let k=0;k<m;k++){const a=i*m+k,b=i*m+(k+1)%m;ix.push(a,b,a+m,b,b+m,a+m)}for(let i=0;i<n;i++)for(let k=0;k<m;k++)uv.set([i/n,k/m],(i*m+k)*2);g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setIndex(ix);
    const mt=new T.MeshPhysicalMaterial({color:lin(.012,.013,.016),roughness:.28,clearcoat:.6,clearcoatRoughness:.25});mt.onBeforeCompile=s=>{Object.assign(s.uniforms,{sh:F.LICHT.sh});s.fragmentShader='uniform vec3 sh[9];varying vec2 sU;\n'+s.fragmentShader.replace('#include <normal_fragment_maps>',`{vec2 q=sU*vec2(230.,14.);q.x+=.5*mod(floor(q.y),2.);vec2 c=fract(q)-.5;normal=normalize(normal+.35*vec3(c.x,c.y,0.)*smoothstep(.1,.5,length(c)));diffuseColor.rgb*=.6+.8*(1.-smoothstep(.2,.55,length(c)));}`).replace('#include <aomap_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}`);s.vertexShader='varying vec2 sU;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsU=uv;')};mt.customProgramCacheKey=()=>'schlange';
    const s=new T.Mesh(g,mt);s.castShadow=true;s.frustumCulled=false;s.visible=false;sz.add(s);const au=[0,1].map(()=>{const e=new T.Mesh(new T.SphereGeometry(.0034,8,6),new T.MeshBasicMaterial({color:lin(.9,.5,.02)}));s.add(e);return e}),zu=new T.Mesh(new T.BoxGeometry(.004,.0015,.05),new T.MeshBasicMaterial({color:lin(1.2,.02,.03)}));s.add(zu);
    return{s,neu(f,t){const b=f.b,w=(k,x,y,z)=>new T.Vector3(x,y,z).applyMatrix4(b[F.KI[k]].matrixWorld),q=sin(t*1.3),kf=[w('LeftArm',.10,-.16+.02*q,.04),w('LeftArm',.05,-.02,.085),w('LeftShoulder',.13,.085,.045),w('Neck',.085,.03,-.045),w('Neck',-.015,.035,-.125),w('Neck',-.115,.02,-.05),w('RightShoulder',-.13,.095,.075),w('RightShoulder',-.15,.0,.17),w('RightShoulder',-.14+.02*q,-.10,.19),w('RightShoulder',-.09+.03*q,-.15+.02*sin(t*2),.225),w('RightShoulder',-.05+.05*q,-.10+.02*sin(t*2),.29),w('RightShoulder',-.04+.08*q,-.05+.03*sin(t*2),.36)],kv=new T.CatmullRomCurve3(kf,false,'centripetal');let u=new T.Vector3(0,1,0);const P=new T.Vector3(),Ta=new T.Vector3(),R=new T.Vector3(),U=new T.Vector3();
      for(let i=0;i<n;i++){const e=i/(n-1);kv.getPointAt(e,P);kv.getTangentAt(e,Ta);R.crossVectors(Ta,u).normalize();U.crossVectors(R,Ta).normalize();u.copy(U);const ra=(.021*sm(0,.35,e)+.004)*(e>.9?mix(1,1.32,sin((e-.9)*10*PI)):1)*(e>.985?.45:1)*(e>.86&&e<.92?.86:1),fl=e>.9?.72:1;for(let k=0;k<m;k++){const a=k/m*2*PI,c=cos(a),d=sin(a),j=(i*m+k)*3;for(const [z,x,y] of [[0,R.x,U.x],[1,R.y,U.y],[2,R.z,U.z]]){p[j+z]=P.getComponent(z)+(x*c+y*d*fl)*ra;nr[j+z]=x*c+y*d}}if(i===n-3){au[0].position.copy(P).addScaledVector(R,.021).addScaledVector(U,.010);au[1].position.copy(P).addScaledVector(R,-.021).addScaledVector(U,.010)}if(i===n-1){zu.position.copy(P).addScaledVector(Ta,.02);zu.lookAt(P.clone().add(Ta));zu.visible=(t*1.6%1)<.28}}
      g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}})();
  // ---- Rauch, Lichtkegel, Feuer, Funken, Konfetti
  const rauchT=(()=>{const n=128,d=new Uint8Array(n*n*4),q=[...Array(4)].map((_,k)=>{const p=4<<k,a=Array.from({length:p*p},Math.random);return(x,y)=>{x*=p;y*=p;const i=floor(x),j=floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const e=(i,j)=>a[(i%p)+(j%p)*p];return mix(mix(e(i,j),e(i+1,j),u),mix(e(i,j+1),e(i+1,j+1),u),v)}});for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,e=1-min(1,Math.hypot(u-.5,v-.5)*2),w=q[0](u,v)*.5+q[1](u,v)*.25+q[2](u,v)*.15+q[3](u,v)*.1,i=(y*n+x)*4;d[i]=d[i+1]=d[i+2]=255;d[i+3]=255*kl(sm(0,.7,e)*(w*1.9-.45))}const t=new T.DataTexture(d,n,n);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true;return t})();
  const NR=stufe?26:12,rauch=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:rauchT},f1:{value:new T.Color()},f2:{value:new T.Color()},f3:{value:new T.Color()},st:{value:1}},vertexShader:'attribute vec4 d;varying vec2 u;varying float a;varying float m;varying vec3 w;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);vec2 p=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.25,1.6,-c.z);m=d.w;c.xy+=p;w=vec3(uv-.5,0.);gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying float a;varying float m;uniform sampler2D t;uniform vec3 f1;uniform vec3 f2;uniform vec3 f3;uniform float st;void main(){float k=texture2D(t,u).a*a*st;vec3 c=mix(f1,f2,m)*(.6+.8*u.y)+f3*.5;gl_FragColor=vec4(c,k);}'}),NR);rauch.geometry.setAttribute('d',new T.InstancedBufferAttribute(new Float32Array(NR*4),4));rauch.frustumCulled=false;rauch.renderOrder=5;sz.add(rauch);
  const kegelM=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{ra:{value:ra},ze:B.ZEIT},vertexShader:'attribute vec3 f;varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;void main(){u=uv;vF=instanceColor;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vec3 n=normalize(mat3(instanceMatrix)*normal);k=abs(dot(n,normalize(cameraPosition-w.xyz)));vp=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:'varying vec3 vF;varying vec2 u;varying float k;varying vec3 vp;uniform sampler2D ra;uniform float ze;void main(){float n=texture2D(ra,vec2(vp.x+vp.z,vp.y)*.09+vec2(ze*.02,-ze*.012)).a*.7+.55*texture2D(ra,vec2(vp.x-vp.z,vp.y)*.21+ze*.03).g;gl_FragColor=vec4(vF*pow(max(k,0.),2.2)*pow(max(u.y,0.),1.6)*n*.55,1.);}'}),kegG=new T.CylinderGeometry(.06,1,1,28,1,true);kegG.translate(0,-.5,0);const NK=10,kegel=new T.InstancedMesh(kegG,kegelM,NK);kegel.instanceColor=new T.InstancedBufferAttribute(new Float32Array(NK*3),3);kegel.frustumCulled=false;kegel.renderOrder=6;sz.add(kegel);
  const stern=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{},vertexShader:'varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.12;gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying vec3 f;void main(){float d=length(u);float a=exp(-d*7.)*1.2+exp(-d*2.6)*.10*(1.-smoothstep(.7,1.,d));gl_FragColor=vec4(f*a,1.);}'}),NK);stern.instanceColor=new T.InstancedBufferAttribute(new Float32Array(NK*3),3);stern.frustumCulled=false;stern.renderOrder=7;sz.add(stern);
  const teil=(n,mt,g,ro)=>{const m=new T.InstancedMesh(g,mt,n);m.geometry.setAttribute('s',new T.InstancedBufferAttribute(new Float32Array(Array.from({length:n*4},(_,i)=>hs(i+53*n))),4));m.frustumCulled=false;m.renderOrder=ro;m.visible=false;sz.add(m);return m};
  const feuer=teil(150,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{t:{value:rauchT},ze:{value:0},an:{value:0},x:{value:[new T.Vector3(),new T.Vector3(),new T.Vector3(),new T.Vector3()]}},vertexShader:'attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[4];varying vec2 u;varying float l;varying float a;void main(){u=uv;l=fract(s.x+ze*(1.5+s.y*.6));int k=int(s.z*3.999);vec3 p=x[k];float h=l*4.4*an;p.y+=h;p.x+=(s.w-.5)*(.12+l*.9)*an;p.z+=(s.y-.5)*(.12+l*.7)*an;vec4 c=viewMatrix*vec4(p,1.);float q=s.w*6.28+ze*3.*(s.y-.5);c.xy+=mat2(cos(q),sin(q),-sin(q),cos(q))*position.xy*(.35+l*1.7)*an;a=smoothstep(0.,.08,l)*(1.-l)*an;gl_Position=projectionMatrix*c;}',fragmentShader:'uniform sampler2D t;varying vec2 u;varying float l;varying float a;void main(){float k=texture2D(t,u).a;k=k*k*a;vec3 f=mix(vec3(9.,4.6,1.3),vec3(3.4,.55,.05),smoothstep(.1,.7,l));gl_FragColor=vec4(f*k,1.);}'}),new T.PlaneGeometry(1,1),8);
  const funken=teil(420,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{ze:{value:0},an:{value:0},x:{value:[new T.Vector3(),new T.Vector3()]}},vertexShader:'attribute vec4 s;uniform float ze;uniform float an;uniform vec3 x[2];varying float a;varying vec2 u;vec3 ort(float l){vec3 p=x[s.z>.5?1:0];vec3 v=vec3((s.x-.5)*3.4,4.6+s.y*3.6,(s.w-.5)*3.4);float t=l*1.35;return p+v*t-vec3(0.,4.9*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*.75);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.018),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.012;c.xy+=r*position.y*L*1.4+vec2(-r.y,r.x)*position.x*.012;a=(1.-l*l)*an*step(s.y,an);gl_Position=projectionMatrix*c;}',fragmentShader:'varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,5.2,2.)*a*(1.-abs(u.x*2.-1.)),1.);}'}),new T.PlaneGeometry(1,1),9);
  const konf=teil(520,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{ze:{value:0},an:{value:0},li:{value:new T.Color(1,1,1)},m:{value:new T.Vector3()}},vertexShader:'attribute vec4 s;uniform float ze;uniform vec3 m;varying vec3 f;varying float n;void main(){float l=ze*(.55+s.y*.35);vec3 p=m+vec3((s.x-.5)*13.+sin(ze*1.3+s.w*20.)*.35,8.5-mod(l+s.z*8.5,8.5),(s.w-.5)*11.+cos(ze*1.1+s.x*20.)*.35);float a=ze*(3.+s.x*5.)+s.y*9.,b=ze*(2.+s.w*4.)+s.z*9.;vec3 q=vec3(position.xy*vec2(.045,.028),0.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));f=s.z<.3?vec3(1.,.72,.12):s.z<.5?vec3(.9,.03,.08):s.z<.7?vec3(.1,.75,.25):s.z<.85?vec3(.1,.35,1.):vec3(.95);gl_Position=projectionMatrix*viewMatrix*vec4(p+q,1.);}',fragmentShader:'varying vec3 f;varying float n;uniform vec3 li;void main(){gl_FragColor=vec4(f*li*(.25+1.1*pow(max(n,0.),3.)),1.);}'}),new T.PlaneGeometry(1,1),2);
  // ---- Hilfen für die Regie
  const Z={t:0,b:0,s:0,sp:0,k:0,breit:1},puls=(q=0,h=5)=>{const u=((Z.s+q)%1+1)%1;return Math.exp(-u*h)},puls2=(q=0,h=4)=>{const u=(((Z.s+q)/2)%1+1)%1;return Math.exp(-u*2*h)};
  const v1=new T.Vector3(),v2=new T.Vector3(),v4=new T.Vector3(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),vor=new T.Vector3(0,0,1);
  const welt=(f,n)=>{const m=f.b[F.KI[n]];m.updateWorldMatrix(true,false);return m};
  function dreh(b,delta){b.parent.getWorldQuaternion(q3);q4.copy(q3).invert();b.quaternion.premultiply(q4.multiply(delta).multiply(q3))}
  function blick(f,ziel,w=.8){const h=welt(f,'Head');h.getWorldPosition(v1);h.getWorldQuaternion(q1);v2.copy(vor).applyQuaternion(q1);v4.copy(ziel).sub(v1).normalize();const wi=v2.angleTo(v4);q2.setFromUnitVectors(v2,v4);if(wi>1.15)w*=max(0,1-(wi-1.15)/.8);w*=min(1,.95/max(wi,.01));const id=new T.Quaternion();dreh(f.b[F.KI.Neck],id.clone().slerp(q2,w*.42));welt(f,'Head').getWorldQuaternion(q1);v2.copy(vor).applyQuaternion(q1);q2.setFromUnitVectors(v2,v4);dreh(f.b[F.KI.Head],id.clone().slerp(q2,w*.75))}
  const OFF={};function armIK(f,s,ziel,pol,w=1,hq){const A=welt(f,s+'Arm'),U=f.b[F.KI[s+'ForeArm']],H=f.b[F.KI[s+'Hand']],g=f.o.groesse||1;const a=U.position,b=H.position,la=a.length()*g,lb=b.length()*g,S0=new T.Vector3().setFromMatrixPosition(A.matrixWorld),d=ziel.clone().sub(S0);let L=kl(d.length(),abs(la-lb)+.003,(la+lb)*.978);d.normalize();const ca=kl((la*la+L*L-lb*lb)/(2*la*L),-1,1),p=pol.clone().addScaledVector(d,-pol.dot(d)).normalize(),E=S0.clone().addScaledVector(d,la*ca).addScaledVector(p,la*Math.sqrt(max(0,1-ca*ca))),Z_=S0.clone().addScaledVector(d,L);
    const setz=(kn,rest,ri)=>{kn.parent.updateWorldMatrix(true,false);kn.parent.getWorldQuaternion(q1);const e=rest.clone().normalize().applyQuaternion(q1);q2.setFromUnitVectors(e,ri);const q=q1.clone().invert().multiply(q2).multiply(q1);kn.quaternion.slerp(q,w);kn.updateMatrixWorld(true)};setz(f.b[F.KI[s+'Arm']],a,E.clone().sub(S0).normalize());setz(U,b,Z_.clone().sub(E).normalize());if(hq){U.getWorldQuaternion(q1);H.quaternion.slerp(q1.invert().multiply(hq),w)}else H.quaternion.slerp(new T.Quaternion(),w*.7);H.updateMatrixWorld(true)}
  const lipI=(i,k)=>LIP[kl(i,0,LIP.length/2-1)*2+k]/255;
  let nfuss=0;
  // Gespeicherte lokale Pose vor der Hand-IK. Keine Überblendung über Filmschnitte.
  function bewegung(f,p,t){
    const c=p.c||'steh',zeit=Z.sp,j=f.b,K=F.KI;
    const a=f.lauf??={zeit:-9,pose:j.map(b=>b.quaternion.clone()),start:j.map(b=>b.quaternion.clone()),
      ort:new T.Vector3(),von:new T.Vector3(),anker:new T.Vector3()};
    const dt=zeit-a.zeit,weiter=a.sz===Z.schnitt&&dt>=0&&dt<.23;
    if(!weiter){a.wechsel=-9;a.seite=null}
    else if(c!==a.c||Math.floor(t/a.dauer)!==a.loop){
      a.wechsel=zeit;a.von.copy(a.ort);
      j.forEach((b,i)=>a.start[i].copy(a.pose[i]));
    }
    a.dauer=F.clipAuf(f,c,t,1,!!p.weg);a.loop=Math.floor(t/a.dauer);
    const id=ALLE.indexOf(f),ph=hs(id+23)*6.28;
    const gang=c.startsWith('gang'),takt=Z.s*PI,ruhe=c==='steh';
    const last=sin(takt*(ruhe?.25:1)+ph);
    const e=new T.Euler();
    if(!p.ik&&!p.arm){
      j[K.Spine1].quaternion.multiply(q2.setFromEuler(e.set(.011*sin(zeit*2.4+ph),.026*last,-.017*last)));
      j[K.Neck].quaternion.multiply(q2.setFromEuler(e.set(.012*cos(takt+ph),.085*rs(zeit*.67,id),.018*last)));
      // Impuls wandert vom Becken über die Schulter zum Kopf.
      const schritt=gang?.024:ruhe?.010:.019;
      j[0].position.x+=schritt*last;
      const atem=.014*sin(zeit*(2.1+hs(id)*.3)+ph);
      j[K.Spine].quaternion.multiply(q2.setFromEuler(e.set(atem,-.023*last,.015*last)));
      if(p.rap||ruhe){
        const spannung=.032*sin(takt*.5+ph-.42)+atem;
        j[K.LeftShoulder].quaternion.multiply(q2.setFromEuler(e.set(0,spannung,atem)));
        j[K.RightShoulder].quaternion.multiply(q2.setFromEuler(e.set(0,spannung,-atem)));
      }
    }
    if(f===MI&&c!=='steh'){
      // Drei Akzente zur Hüftbewegung der Tanzclips, mit versetzter Schulter.
      const variant=look(),w=sin(takt*.5),u=sin(takt-.35);
      j[K.Spine].quaternion.multiply(q2.setFromEuler(e.set(.04*u,.11*w,variant===2?.09*w:.035*u)));
      for(const [k,seite] of [[K.LeftArm,1],[K.RightArm,-1]]){
        const hub=variant===1?.28*(1+seite*w):variant===2?.14*(1+u):.26*(1+w);
        j[k].quaternion.multiply(q2.setFromEuler(e.set(.08*u,.08*w,seite*hub)));
      }
    }
    const w=sm(0,.19,zeit-a.wechsel);
    if(w<1)j[0].position.lerp(a.von,1-w);
    j.forEach((b,i)=>{
      if(w<1)b.quaternion.slerp(a.start[i],1-w);
      a.pose[i].copy(b.quaternion);
    });
    a.ort.copy(j[0].position);a.c=c;a.sz=Z.schnitt;a.zeit=zeit;
  }
  const look=()=>Z.b<20?1:Z.b<44?2:3;
  // Eine Figur aufstellen: c Clip, ab Versatz in Schlägen, h Handformen, rap Lippen, bl Blick zur Kamera
  function stell(f,p){if(!p){f.g.visible=false;return}if(p.rap&&!Z.star)Z.star=f;const g=f.g;g.visible=true;g.position.set((p.x||0),f.boden+(p.y||0),p.z||0);g.rotation.set(0,p.r||0,0);const tz=(Z.s+(p.ab||0))*SCHLAG*(p.te||1);bewegung(f,p,tz);if(f===MI)f.mat.userData.u.druck.value.y=look();const b=f.b,K=F.KI,wi=p.wi??1,n=.5+.5*cos((Z.s+(p.n0||0)-.055)*PI*2);

    const e=new T.Euler();b[K.Spine].quaternion.multiply(q1.setFromEuler(e.set(.046*wi*n,.061*wi*sin(Z.s*PI/2+(p.ab||0)),.03*wi*sin(Z.s*PI)))) ;b[K.Head].quaternion.multiply(q1.setFromEuler(e.set(.081*wi*n-.034,.024*sin(tz*2.7),.025*wi*sin(Z.s*PI/2))));
    if(p.arm)p.arm(f);const hh=p.h||['locker','locker'],i=floor(Z.s/2+(p.ab||0)),fo=(q)=>Array.isArray(q)?q[((i%q.length)+q.length)%q.length]:q;const phase=Z.s/2+(p.ab||0)-i;
    for(const [seite,form] of [['L',hh[0]],['R',hh[1]]]){
      if(Array.isArray(form)&&phase<.15){
        F.hand(f,seite,form[(i+form.length-1)%form.length]);
        F.hand(f,seite,fo(form),sm(0,.15,phase));
      }else F.hand(f,seite,fo(form));
    }g.updateMatrixWorld(true);if(p.ik)p.ik(f);if(p.bl!==0)blick(f,p.ziel||cam.position,p.bl??.8);
    if(f.kopf){
      // Leicht vorgezogener Lippenansatz, gedämpfter Kiefer und eigener Blick je Figur.
      const m=f.kopf.morphTargetInfluences,fr=Z.sp*30,l=floor(fr),u=fr-l;
      const kanal=(delta,k)=>mix(lipI(l+delta,k),lipI(l+delta+1,k),u);
      const stimme=p.rap?kanal(0,0):0;
      const laut=p.rap?sm(.06,.96,stimme*.58+kanal(1,0)*.28+kanal(-1,0)*.14):0;
      const hell=kanal(0,1)*.56+kanal(1,1)*.28+kanal(2,1)*.16;
      const id=ALLE.indexOf(f)+1,sek=Z.t+hs(id)*13,zyklus=sek/(2.8+.9*hs(id+4));
      const lid=zyklus%1,zu=sm(0,.018,lid)*(1-sm(.018,.052,lid));
      const atem=sin(sek*2.05+sin(sek*.86)*.7);
      m[0]=.014+.010*atem+laut*(.68-.21*hell);
      m[1]=laut*(1-hell)*.46;
      m[2]=min(.9,laut*hell*.48+(p.froh||0)*(.62+.10*sin(sek*3.4)));
      m[3]=Z.b>=58&&Z.b<60?0:zu;m[4]=p.boese??(p.rap?.29+.14*laut:.10);
      m[5]=p.hoch??(.055+.045*atem+(p.rap?.20*laut+.08*puls(0,3):0));
      if(p.mund)p.mund(m);
      const kopf=welt(f,'Head'),ziel=v4.copy(cam.position);
      kopf.worldToLocal(ziel).normalize();
      const schritt=sek*1.3,ix=floor(schritt),a=sm(.03,.15,schritt-ix);
      const sprung=n=>mix(hs(ix+n+id*19),hs(ix+n+id*19+1),a)-.5;
      const folge=p.bl===0?0:.81;
      f.mat.userData.u.blick.value.set(kl(ziel.x*folge,-.28,.28)+.064*sprung(9),kl(ziel.y*folge,-.16,.16)+.039*sprung(31));
    }
    if(f.pelz)f.pelz.visible=!p.fern;
    // Bodenhöhe folgt der tieferen Schuhsohle. Sprünge behalten ihre Flugphase.
    if(!p.y&&!p.ik){
      const tief=['Left','Right'].map(seite=>{
        const fuss=welt(f,seite+'Foot').matrixWorld.elements[13];
        const zehe=welt(f,seite+'ToeBase').matrixWorld.elements[13];
        return min(fuss-.093,zehe-.045);
      });
      const a=f.lauf,y=min(...tief),hub=kl(-y,-.044,.062)*(1-sm(.03,.085,y));
      g.position.y+=hub;
      // Standfuss bis zum Abrollen halten. Begrenzte Korrektur gegen Gleiten.
      const seite=a.seite!=null&&tief[a.seite]<y+.016?a.seite:+(tief[1]<tief[0]);
      const ballen=v1.setFromMatrixPosition(f.b[K[seite?'RightToeBase':'LeftToeBase']].matrixWorld);
      if(a.seite!==seite||y>.045)a.anker.copy(ballen);
      a.seite=y>.045?null:seite;
      const delta=v2.subVectors(a.anker,ballen).setY(0).clampLength(0,.082);
      g.position.addScaledVector(delta,1-sm(.004,.045,y));g.updateMatrixWorld(true);
    }
    // Schatten an den Füssen
    for(const s of ['Left','Right'])if(nfuss<14){v1.setFromMatrixPosition(welt(f,s+'Foot').matrixWorld);v2.setFromMatrixPosition(welt(f,s+'ToeBase').matrixWorld);B.FUSS.value[nfuss++].set(mix(v1.x,v2.x,.46),mix(v1.z,v2.z,.46),.155,.86*kl(1.05-(min(v1.y-.095,v2.y-.045))*6))}
    if(f===M[0]&&p.schlange!==0){schl.s.visible=true;schl.neu(f,Z.t)}return f}
  const requ=(k,x,y,z,ry=0,rx=0,rz=0)=>{const q=D[k];q.visible=true;q.position.set(x,y,z);q.rotation.set(rx,ry,rz,'YXZ');return q};
  const anHand=(k,f,s,pos=[0,0,0],rot=[0,0,0])=>{const q=D[k],h=welt(f,s+'Hand');h.getWorldQuaternion(q1);h.getWorldPosition(v1);const m=v2.set(...pos).applyQuaternion(q1);q.visible=true;q.position.copy(v1).add(m);q.quaternion.copy(q1).multiply(q2.setFromEuler(new T.Euler(...rot,'YXZ')));return q};
  const auto=(x,z,r_,an=1,hop=1)=>{AU.visible=true;AU.position.set(x,0,z);AU.rotation.y=r_;const a=hop*.043*sin(Z.s*PI)**2,k=hop*.016*sin(Z.s*PI/2-.38);ka.position.y=a;ka.rotation.set(k,0,hop*.021*sin(Z.s*PI-.34));lampe.set(an*26,2.4+an*2.5*puls(0,3),1);const u=ub.material.uniforms.f.value;u.copy(G[1]).multiplyScalar(.36*(.45+.8*puls(0,3)));};
  // Fahne schwenken: Stange in der rechten Hand
  const schwenk=(f,flg,st='stange',q=0,amp=.75)=>{f.g.updateMatrixWorld(true);const ph=sin(Z.s*PI/2+q),ry=f.g.rotation.y,ba=v4.setFromMatrixPosition(welt(f,'Neck').matrixWorld).clone(),z=new T.Vector3(-.26+ph*.20,.10+.10*cos(Z.s*PI+q),.26).applyAxisAngle(T.Object3D.DEFAULT_UP,ry).add(ba);armIK(f,'Right',z,new T.Vector3(-.8,-.6,-.1).applyAxisAngle(T.Object3D.DEFAULT_UP,ry));F.hand(f,'R','griff');const h=F.griff(f,'R',v1),s=D[st];s.visible=true;s.position.copy(h);s.rotation.set(-.12,ry,-ph*amp,'YXZ');flg.visible=true;flg.position.copy(s.position);flg.quaternion.copy(s.quaternion);flg.scale.x=1;flg.userData.u.ze.value=Z.t;flg.userData.u.wu.value=1};
  const kameramann=(x,z,r_,ziel)=>{const f=X[5];stell(f,{x,z,r:r_,c:'steh',ab:3,wi:.2,bl:0,eng:1});const ry=r_,ko=new T.Vector3().setFromMatrixPosition(welt(f,'Head').matrixWorld),k=D.kamera;k.visible=true;k.position.copy(ko).add(v1.set(-.17,-.02,.20).applyAxisAngle(T.Object3D.DEFAULT_UP,ry));k.rotation.set(0,ry,0);if(ziel){k.lookAt(ziel)}const l=v1.set(.15,-.12,.16).applyQuaternion(k.quaternion).add(k.position).clone(),r2=v1.set(-.15,-.12,.16).applyQuaternion(k.quaternion).add(k.position).clone();armIK(f,'Left',l,new T.Vector3(.5,-1,0).applyAxisAngle(T.Object3D.DEFAULT_UP,ry));armIK(f,'Right',r2,new T.Vector3(-.5,-1,0).applyAxisAngle(T.Object3D.DEFAULT_UP,ry));F.hand(f,'L','griff');F.hand(f,'R','griff')};
  const regie=(x,z,r_,ruf=1)=>{const f=X[6];stell(f,{x,z,r:r_,c:'rap3',ab:9,wi:.6,bl:0,eng:1});const ry=r_,ko=new T.Vector3().setFromMatrixPosition(welt(f,'Head').matrixWorld),m=D.megafon;const p=v1.set(.02,-.06,.24).applyAxisAngle(T.Object3D.DEFAULT_UP,ry).add(ko).clone();if(ruf){armIK(f,'Right',p,new T.Vector3(-.8,-.8,0).applyAxisAngle(T.Object3D.DEFAULT_UP,ry));F.hand(f,'R','griff');m.visible=true;m.position.copy(p).add(v1.set(0,-.02,0));m.rotation.set(0,ry,0)}};
  const tauben=(l)=>l.forEach(([x,z,r_],i)=>{const q=requ('ta'+i,x,0,z,r_+.4*sin(Z.t*.7+i*2),sm(.55,.8,sin(Z.t*2.3+i*1.7)*.5+.5)*.55);q.position.y=0});
  const film=()=>{requ('sb0',-3.6,0,1.2,2.2);requ('sb1',3.8,0,.6,-2.3)};
  const E=extra({sz,D,ding,cam,Z,G,puls,puls2,welt,armIK,stell,X,M,MI,FL,stufe,rauchT,schwenk,requ,lin,W,P,hell,druckT,auto,AU}),A=E.A;
  // ---- Einstellungen
  const R0=o.parts||[2,0,1];let A_=M[R0[0]],B_=M[R0[1]],C_=M[R0[2]];const rest=f=>M.filter(q=>q!==f);
  const ZE=['zeig','hoernli','peace','offen'],ZF=['shaka','zeig','drei','hoernli'],LO=['locker','offen','faust'];
  const rap1=(p={})=>({c:'rap1',h:[ZE,ZF],rap:1,...p}),rap2=(p={})=>({c:'rap2',h:[ZF,ZE],rap:1,...p}),rap3=(p={})=>({c:'rap3',h:[ZE,['offen','zeig']],rap:1,...p}),rap4=(p={})=>({c:'rap4',h:[['zeig','offen'],ZE],rap:1,...p});
  const nahe=(p={})=>({c:'steh',wi:2.1,rap:1,bl:1,h:[ZE,ZF],arm:f=>{const n=puls(0,5),e=new T.Euler();f.b[F.KI.LeftShoulder].quaternion.multiply(q1.setFromEuler(e.set(0,0,.10*n)));f.b[F.KI.RightShoulder].quaternion.multiply(q1.setFromEuler(e.set(0,0,-.10*n)))},...p});
  const FARBE={blau:[[1.1,.75,.42],[.25,.75,3.6],[3.4,.22,1.5]],pink:[[.9,.55,.4],[3.6,.28,1.7],[.35,.55,3.6]],gruen:[[.5,.75,.4],[.35,2.9,.75],[.25,.9,2.8]],rot:[[1.,.45,.25],[3.8,.24,.12],[.9,.24,3.]],gold:[[1.5,.95,.45],[3.4,1.7,.45],[.7,.9,2.6]],kalt:[[.55,.75,1.1],[.6,1.5,3.],[1.1,1.7,2.6]],violett:[[.8,.5,.6],[1.5,.28,3.8],[.2,1.6,2.9]]};
  // Lila eingiessen: Doppelbecher steht auf dem Geld
  const giess=()=>{const v=E.v,q=D.lila0,y=.143+.0525;A.berg(0,-2.0,.35);q.visible=true;q.position.set(0,y,-2.0);q.rotation.set(0,.4,0);const l=D.lila1;l.visible=true;l.position.set(-.20,y-.0285,-2.12);l.rotation.set(0,1.4,.03);const o=v(-.023+.004*sin(Z.t*3),y+.232,-2.0),n=D.flasche;
    n.visible=true;n.rotation.set(0,.08,-2.02-.07*sin(Z.s*PI/2),'YXZ');
    n.position.copy(o).sub(v(0,.236,0).applyEuler(n.rotation));
    E.giessen(o,q);
  };
  // Michelle reibt den Riesenbecher mit einem Block Butter ein
  const butterBecher=(von,bis)=>{const v=E.v,x=-.12,z=-4.6,a=D.riese,b=D.teller,y=Z.t*.4;for(const q of [a,b]){q.visible=true;q.position.set(x,0,z);q.rotation.y=y}a.material.userData.u.lampe.value.x=mix(von,bis,Z.k);b.material.userData.u.lampe.value.z=3+3*puls(0,3);
    const f=MI,dx=.98,ro=-1.12;A.michelle(x+dx,z+.10,ro,'steh',2,{eng:1,wi:1.5,bl:.32,froh:.7,arm:g=>{const e=new T.Euler();g.b[F.KI.LowerBack].quaternion.multiply(q1.setFromEuler(e.set(.13,0,.05*sin(Z.s*PI/2))))}});const w=Z.s*PI,ho=1.02+.12*sin(w*.5),r=.335+(ho-.10)*.127,wi=.95+.34*sin(w),P_=(s,h,o)=>v(x+sin(s)*(r+o),h,z+cos(s)*(r+o));
    armIK(f,'Left',P_(wi+.02,ho-.005,.105),v(.4,-1,.6),1);F.hand(f,'L','latte');const l=.335+(1.09-.1)*.127;armIK(f,'Right',v(x+sin(1.95)*(l+.05),1.12,z+cos(1.95)*(l+.05)),v(1,-.8,-.5),1);F.hand(f,'R','offen');const u=D.butter;u.visible=true;u.position.copy(P_(wi,ho,.026));u.rotation.set(0,wi,.10*sin(w*.5),'YXZ')};
  // l: Farbwelt, h: Helligkeit, t: Takt-Stärke der beiden Neongruppen, key: Führungslicht, sp: [x,z,r] Platz des Spielers
  const gruppe=(l)=>l.forEach(([f,p])=>stell(f,p));
  const SZ=[
  {b:0,s:'u',l:'kalt',h:t=>[3.2,sm(1.3,1.35,Z.k*2)*(sin(Z.t*37)>-.2?1:.2)*1.,sm(1.6,1.7,Z.k*2)*(sin(Z.t*31)>-.3?1:.15)*1.],key:.12,rim:.6,nebel:2.4,sp:[0,-19,0],c:k=>[mix(.5,.1,k),mix(.34,.62,k),mix(-3.2,-5.6,k),0,1.1,-14,30],fo:9,f:()=>gruppe([[A_,{x:0,z:mix(-15.5,-10.6,Z.k),c:'gang1',h:LO,bl:.2}],[B_,{x:-1.05,z:mix(-16.6,-11.9,Z.k),c:'gang2',ab:3,h:LO,bl:.2}],[C_,{x:1.05,z:mix(-16.4,-11.6,Z.k),c:'gang3',ab:1,h:LO,bl:.2}],[X[0],{x:-2.1,z:mix(-19,-14.6,Z.k),c:'gang3',ab:3,bl:0}],[X[1],{x:2.1,z:mix(-19.2,-14.4,Z.k),c:'gang1',ab:7,bl:0}]])},
  {b:2,s:'u',l:'blau',h:()=>[1.6,.9,.9],key:.5,rim:.9,nebel:1.5,sp:[0,-10.9,0],c:k=>[mix(-.27,.21,k),.20,mix(-6.25,-3.75,k),0,.32,mix(-8.3,-5.8,k),34],fo:1.5,dof:1.1,f:()=>gruppe([[A_,{x:0,z:mix(-8.2,-5.7,Z.k),c:'gang3',bl:0}],[B_,{x:-.95,z:mix(-9.4,-7,Z.k),c:'gang1',ab:2,bl:0}],[C_,{x:.95,z:mix(-9.2,-6.8,Z.k),c:'gang2',ab:2,bl:0}]])},
  {b:3,s:'u',l:'pink',h:()=>[1.2,1.05,1.05],key:.9,rim:1,nebel:1,sp:[-1.98,-6.6,.26],c:k=>[2.75,1.35,mix(-7.4,-4.4,k),-.6,1.18,mix(-8.2,-5.2,k),40],fo:0,dof:.6,f:()=>gruppe([[A_,{x:.35,z:mix(-8.0,-5.1,Z.k),c:'gang2',h:LO,eng:1,bl:.3}],[B_,{x:-.7,z:mix(-9,-6.1,Z.k),c:'gang1',ab:2,h:LO,eng:1,bl:.3}],[C_,{x:-.3,z:mix(-7.1,-4.1,Z.k),c:'gang3',ab:1,h:LO,eng:1,bl:.3}]])},
  {b:4,s:'p',l:'blau',h:()=>[1.9,1.15,1.15],key:.8,rim:1,nebel:1.2,sp:[-1.6,-1.6,.4],c:k=>[mix(-2.4,-1.5,k),mix(3.3,1.5,k),mix(7.2,5.4,k),mix(1.2,.4,k),1.2,-6,46],fo:7,f:()=>{gruppe([[C_,{x:.9,z:.6,c:'rap3',ab:2,h:LO,r:.1}],[A_,{x:1.9,z:-1.2,c:'gang3',te:0,ab:1,h:['locker','griff'],r:-.2}],[B_,{x:-.4,z:-2.2,c:'froh',h:LO}],[X[0],{x:2.4,z:-3.4,c:'huhn',bl:.3}],[X[2],{x:-1.05,z:-4.6,c:'ta2',bl:.3}],[X[1],{x:1.29,z:-4.28,c:'rap4',ab:5,bl:.3}]]);requ('blaster',2.3,0,.9,-.5)}},
  {b:5,s:'p',l:'violett',h:()=>[1.9,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-0.38,-2.2,.4],c:k=>[mix(-.35,.25,k),1.62,mix(1.55,1.25,k),.95,1.60,-.35,31],fo:0,dof:1.2,f:()=>gruppe([[C_,{x:.95,z:-.3,c:'steh',ab:2,wi:2.2,h:LO,eng:1,bl:.55,froh:.2}],[X[3],{x:2.1,z:-2.6,c:'rap3',ab:6,bl:0}],[X[4],{x:-.6,z:-4,c:'maus1',bl:0}]])},
  {b:6,s:'v',l:'gold',h:()=>[1.2,.65,.65],key:.5,rim:1,nebel:1.6,sp:[1.3,-7.8,-.2],c:k=>[mix(1.8,.7,k),mix(.36,.55,k),mix(1.2,.6,k),-.5,.75,-4.2,Z.breit<1?50:34],fo:4.4,dof:.8,f:()=>{auto(-.7,-5.0,.32,sm(.2,.24,Z.k)*(Z.k>.3&&Z.k<.36?0:1),sm(.4,.6,Z.k)*1.3);gruppe([[B_,{x:1.7,z:-3.7,c:'rap2',ab:4,h:LO,eng:1}],[X[2],{x:-3.35,z:-7,c:'rap4',ab:2,eng:1}]])}},
  {b:7,s:'p',l:'rot',h:()=>[1.9,1.2,1.2],key:.9,rim:1,nebel:.6,sp:[.2,-3.4,.2],c:k=>[mix(1.1,1.5,k),mix(.34,.30,k),mix(1.75,1.55,k),1.75,.17,.8,30],fo:()=>1.02,dof:1.1,f:()=>{const q=requ('blaster',1.75,.012*puls(0,8),.8,-.12);q.scale.setScalar(1+.03*puls(0,7));gruppe([[C_,{x:2.55,z:-.2,c:'rap3',bl:0,eng:1}],[X[4],{x:.7,z:-1.6,c:'br2',ab:20,bl:0,eng:1}]])}},
  {b:7.5,s:'v',l:'kalt',h:()=>[1.1,.55*(1-Z.k*.8),.55*(1-Z.k*.8)],key:1.1,rim:.8,nebel:.8,sp:[-1.2,-6.4,0],c:k=>[0,1.5,1.4,0,1.48,-1,34],fo:k=>k<.72?.9:mix(.9,3.2,sm(.72,.95,k)),dof:1.2,kz:[0,0,.5],f:()=>{const w=Z.k<.62?.62:max(0,.62-(Z.k-.62)*9);requ('klappe',.02,1.42,.46,.06);D.schrift.visible=true;const a=requ('klappe_arm',.02-.145,1.555,.46,.06);a.rotation.set(0,.06,w,'YXZ');gruppe([[A_,{x:.1,z:-1.9,c:'steh',wi:.4,h:['faust','locker'],bl:1}],[X[7],{x:.52,z:.35,r:-2.6,c:'steh',ab:3,bl:0,eng:1,ik:f=>armIK(f,'Right',new T.Vector3(.2,1.36,.47),new T.Vector3(.5,-1,.2)),h:['locker','griff']}]])}},
  // A-Teil: Bahnhofplatz
  {b:8,s:'v',l:'blau',schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1.05,1,1],key:1.15,rim:1.3,nebel:1.3,sp:[0.68,-6.1,-.25],c:k=>[mix(2.8,.4,sm(0,1,k)),mix(3.6,1.15,sm(0,.8,k)),mix(3.4,1.6,k),mix(-.3,0,k),mix(2.6,1.35,sm(0,.8,k)),-4,mix(52,38,k)],fo:0,f:()=>{auto(-3.95,-6.85,.75);gruppe([[A_,rap1({x:.1,z:-2.6})],[B_,{x:1.9,z:-4.6,c:'rap4',ab:6,h:[ZE,LO]}],[C_,{x:-1.3,z:-4.4,c:'rap3',ab:3,h:[LO,ZE]}],[X[0],{x:3.6,z:-7.6,c:'huhn'}],[X[1],{x:-.3,z:-7.8,c:'froh',ab:1}],[X[2],{x:1.3,z:-8.6,c:'maus3'}],[X[3],{x:-6.4,z:-6.45,c:'rap4',ab:12}]])}},
  {b:10,s:'v',l:'blau',h:()=>[1,1,1],key:1.25,rim:1.3,nebel:.9,sp:[-0.45,-6.5,.3],c:k=>[mix(-.75,.5,k),mix(.72,.85,k),mix(-.4,-.7,k),.05,1.42,-2.9,36],fo:0,dof:1,f:()=>gruppe([[A_,rap1({x:.1,z:-2.8,ab:8})],[X[2],{x:1.7,z:-6.2,c:'rap3',ab:2}],[X[0],{x:3.1,z:-7,c:'froh'}]])},
  {b:11,s:'v',l:'pink',h:()=>[1,1.05,1.05],key:1.15,rim:1.2,nebel:1.1,sp:[1.55,-6.35,-.6],c:k=>{const a=mix(-.9,.55,k);return[-.9+sin(a)*6.2,mix(.62,1.05,k),-5.2+cos(a)*6.2,-.75,.95,-5.2,40]},fo:0,f:()=>{auto(-2.8,-6.3,.9,1,1.7);gruppe([[A_,rap2({x:.35,z:-4.2,ab:4,eng:1,r:.2})],[X[1],{x:-4.75,z:-4.8,c:'rap3',ab:9,eng:1}],[X[3],{x:-.85,z:-8.65,c:'maus2',eng:1}]])}},
  {b:12,s:'v',l:'gold',h:()=>[1.15,.95,.95],key:1.1,rim:1.4,nebel:2,sp:[0,-13.45,-.2],c:k=>[mix(.5,-.3,k),1.02,mix(-4.2,-1.9,k),0,1.45,mix(-9.4,-6.2,k),38],fo:0,f:()=>gruppe([[A_,{x:0,z:mix(-10.2,-5.1,Z.k),c:'gang1',h:[ZE,ZF],rap:1}],[B_,{x:1.35,z:mix(-11.6,-6.6,Z.k),c:'gang3',ab:1,h:LO}],[C_,{x:-1.35,z:mix(-11.5,-6.5,Z.k),c:'gang2',ab:2,h:LO}],[X[0],{x:-2.5,z:mix(-13,-8,Z.k),c:'gang3',ab:3}],[X[2],{x:2.4,z:mix(-13.2,-8.4,Z.k),c:'gang1',ab:5}]])},
  {b:13,s:'v',l:'pink',h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[.1,0,-4.2],sp:[-1.12,-5.3,.4],c:k=>{const a=mix(.5,-.35,k);return[.1+sin(a)*3.5,mix(.5,.95,k),-4.2+cos(a)*3.5,.1,1.0,-4.2,38]},fo:0,f:()=>{A.wald(WV);A.michelle(.1,-4.2,.5-Z.k*.9,'sal3',1,{eng:1,bl:.7,froh:.6});gruppe([[X[2],{x:-1.5,z:-6.6,c:'huhn'}],[X[4],{x:2.2,z:-6.9,c:'maus1',ab:4}]]);A.lila(X[2]);Z.star=MI}},
  {b:14,s:'v',l:'rot',h:()=>[.8,.95,.95],key:1.2,rim:1.5,nebel:.5,sp:[1,-5.2,-.2],c:k=>[mix(-.28,.22,k),1.63,mix(-1.55,-1.75,k),.0,1.62,-2.9,30],fo:0,dof:1.5,f:()=>gruppe([[A_,nahe({x:0,z:-2.9})],[X[1],{x:-1.6,z:-6,c:'huhn'}]])},
  {b:15,s:'v',l:'violett',h:()=>[1,1,1],key:1,rim:1.2,nebel:1.2,sp:[0.78,-2.65,-.2],c:k=>[mix(-1.6,-.6,k),mix(1.5,1.7,k),mix(2.6,2.2,k),.3,1.3,-4,46],fo:0,f:()=>{gruppe([[A_,rap4({x:-.4,z:-2.7})],[B_,{x:-1.9,z:-4.1,c:'rap3',ab:7,h:[ZF,LO]}],[C_,{x:.9,z:-4.5,c:'ta1',h:[LO,ZE]}],[X[0],{x:2.9,z:-5.4,c:'froh'}],[X[4],{x:-3.2,z:-5.6,c:'maus1'}]]);schwenk(X[0],FL[0],'stange',1);}},
  {b:16,s:'v',l:'blau',schlag:1,h:()=>[1,1,1],key:1.15,rim:1.4,nebel:1.2,sp:[-1.35,-6.55,.6],c:k=>{const a=k*4.4-.6;return[sin(a)*2.5,mix(1.25,1.6,k),-5+cos(a)*2.5,0,1.36,-5,42]},fo:0,f:()=>{gruppe([[A_,rap1({x:0,z:-5,r:Z.k*4.4-.6+.5,ab:12})],[B_,{x:-2.6,z:-3.4,r:2.1,c:'rap3',ab:3,h:[ZE,LO],eng:1}],[C_,{x:2.7,z:-3.6,r:-2.2,c:'rap4',h:[ZE,LO],eng:1}],[X[0],{x:2.9,z:-6.6,r:-1.,c:'huhn',eng:1}],[X[1],{x:.4,z:-8,r:0,c:'froh',eng:1}],[X[3],{x:-3.2,z:-7.4,r:.8,c:'maus3',eng:1}]])}},
  {b:18,s:'v',l:'pink',h:()=>[1,1,1],key:1.1,rim:1.3,nebel:.7,sp:[1.25,-5.45,-.4],c:k=>[mix(-2.9,-1.7,k),mix(.34,.5,k),mix(-1.0,-.8,k),mix(-1.1,-.2,k),mix(.62,.95,k),-4.4,40],fo:0,dof:1,f:()=>{auto(-2.5,-5.0,.42,.06,1.5);gruppe([[A_,rap2({x:.75,z:-3.9,eng:1,ab:9})],[X[2],{x:1.9,z:-6.8,c:'rap4',ab:3,eng:1}]])}},
  {b:19,s:'v',l:'rot',h:()=>[.8,1.1,1.1],key:1.1,rim:1.5,nebel:.7,sp:[-1.25,-4.8,.2],c:k=>[mix(.35,.05,k),mix(1.5,1.62,k),mix(-1.2,-1.75,k),.05,1.6,-2.9,33],fo:0,dof:1.4,f:()=>gruppe([[A_,nahe({x:.05,z:-2.9,ab:7})],[X[0],{x:1.5,z:-5.4,c:'froh'}]])},
  // Zwischenteil
  {b:20,s:'u',l:'violett',schlag:1,h:()=>[.55,1.25,1.25],key:1,rim:1.2,nebel:1,sp:[0.12,-3.97,-.3],c:k=>[0,mix(1.75,1.0,k),mix(3.6,.6,k),0,1.2,-5,mix(66,54,k)],fo:0,f:()=>gruppe([[A_,rap1({x:0,z:-2.3,ab:2})],[B_,rap4({x:-1.35,z:-2.9,ab:6})],[C_,rap3({x:1.35,z:-2.9,ab:4})],[X[0],{x:-2.3,z:-4.6,c:'maus3'}],[X[2],{x:.7,z:-5.2,c:'huhn'}],[X[3],{x:-.8,z:-5.4,c:'froh'}]])},
  {b:21,s:'u',l:'violett',h:()=>[.22,.55,.55],key:.62,rim:1.2,nebel:.5,kz:[0,0,-2.0],sp:[0.15,-5.2,-.2],c:k=>[mix(.24,.06,k),mix(.72,.64,k),mix(-1.40,-1.50,k),0,.250,-2.0,mix(29,25,k)],fo:k=>mix(.74,.62,k),dof:1.3,f:()=>{gruppe([[C_,{x:.05,z:-3.5,c:'rap3',h:LO,eng:1}],[A_,{x:-1.18,z:-3.8,c:'rap4',ab:3,h:LO,eng:1}],[B_,{x:1.28,z:-3.8,c:'rap2',ab:5,h:LO,eng:1}]]);giess()}},
  {b:22,s:'p',l:'gruen',h:()=>[1.9,1.2,1.2],key:1.1,rim:1.3,nebel:.9,sp:[-1.9,-3.2,.7],c:k=>{const a=mix(-.08,.5,k);return[1+sin(a)*4,mix(.55,1.1,k),-2.4+cos(a)*4,1,.75,-2.4,42]},fo:0,f:()=>gruppe([[X[4],{x:1,z:-2.4,c:'br1',ab:14,bl:0,eng:1}],[A_,{x:-.4,z:-3.9,r:.4,c:'rap4',ab:3,h:[ZE,LO],eng:1,ziel:v1.set(1,.8,-2.4).clone()}],[C_,{x:2.6,z:-3.4,r:-.7,c:'rap3',h:[LO,ZF],eng:1}],[B_,{x:.9,z:-4.6,c:'froh',h:LO,eng:1}],[X[0],{x:-1.4,z:-2.,r:1.,c:'huhn',eng:1}],[X[1],{x:2.7,z:-1.5,r:-1.3,c:'rap4',ab:8,eng:1}]])},
  {b:23,s:'u',l:'kalt',h:()=>[1.2,.12,.12],key:.5,rim:1.8,nebel:1.4,sp:[-1.1,-6.4,0],c:k=>[mix(.22,.05,k),1.6,mix(-1.35,-1.62,k),0,1.6,-2.8,28],fo:0,dof:1.7,f:()=>gruppe([[A_,{x:0,z:-2.8,c:'steh',wi:.6,rap:1,bl:1,h:LO}]])},
  {b:24,s:'p',l:'pink',schlag:1,h:()=>[1.9,1.25,1.25],key:1.1,rim:1.3,nebel:1.1,sp:[1.64,-2.34,-.1],c:k=>[mix(.75,1.9,k),mix(1.7,1.2,k),mix(3.6,3.0,k),mix(1.5,1.7,k),1.25,-3,48],fo:0,f:()=>{gruppe([[A_,rap2({x:1.65,z:-.8,ab:2,eng:1})],[B_,rap1({x:2.55,z:-1.5,ab:6,eng:1})],[C_,rap4({x:.75,z:-1.6,eng:1})],[X[0],{x:-1.2,z:-3.0,c:'froh',eng:1}],[X[1],{x:2.6,z:-3.4,c:'rap3',eng:1}],[X[2],{x:1.5,z:-3.6,c:'huhn',eng:1}],[X[3],{x:.12,z:-4.84,c:'maus1',eng:1}]]);schwenk(X[0],FL[1],'stange');schwenk(X[1],FL[5],'stange2',2)}},
  {b:26,s:'v',l:'gold',h:()=>[1.1,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[2.98,-2.8,-2.6],funken:[[-3.4,-7.4],[3.4,-7.4]],c:k=>{const a=k*.9;return[sin(a)*1.2,mix(7.6,6.2,k),-4.6+cos(a)*2.4,0,.4,-5,50]},fo:0,f:()=>{auto(0,-5.6,Z.k*.3+.3,1,1.6);gruppe([[A_,{x:-2,z:-4,r:2.1,c:'rap1',h:[ZE,ZF],eng:1,bl:.9}],[B_,{x:2.95,z:-4.6,r:-1.9,c:'rap4',h:[ZE,ZF],eng:1,bl:.9}],[C_,{x:0,z:-1.85,r:3.1,c:'rap3',h:[ZE,ZF],eng:1,bl:.9}],[X[0],{x:-2.95,z:-6.8,r:1,c:'huhn',eng:1}],[X[1],{x:2.3,z:-7.4,r:-1,c:'froh',eng:1}],[X[2],{x:.3,z:-9.2,c:'maus2',eng:1}],[X[3],{x:-1.4,z:-8.9,r:.4,c:'rap4',eng:1}]])}},
  {b:27,s:'v',l:'rot',h:()=>[1,1.1,1.1],key:1.2,rim:1.4,nebel:.9,sp:[0.35,-5.4,-.2],c:k=>[mix(-.5,.4,k),.55,mix(-.2,-.5,k),0,1.55,-3,46],fo:0,f:()=>gruppe([[B_,rap1({x:0,z:-2.8,ab:8})],[A_,{x:-1.4,z:-4,c:'froh',h:[ZE,ZF]}],[C_,{x:1.2,z:-4.8,c:'hampel',ab:8,h:[ZE,ZF]}]])},
  // B-Teil: Perron
  {b:28,s:'p',l:'blau',schlag:1,h:()=>[2.0,1.1,1.1],key:1.15,rim:1.3,nebel:1.2,sp:[-.89,-4.25,.3],c:k=>[mix(.8,1.2,k),1.25,mix(-2.1,1.3,k),mix(1.8,1.8,k),1.35,mix(-6,-3,k),42],fo:0,f:()=>gruppe([[B_,{x:1.9,z:mix(-6.4,-1.6,Z.k),c:'gang2',ab:0,h:[ZE,ZF],rap:1,eng:1}],[X[0],{x:.55,z:-7.4,c:'rap3',ab:5}],[X[4],{x:-.9,z:-9.2,c:'rap4',ab:11}],[A_,{x:2.65,z:mix(-8.6,-4.4,Z.k),c:'gang1',ab:2,h:LO,eng:1}]])},
  {b:30,s:'p',l:'blau',h:()=>[1.9,1,1],key:1.2,rim:1.4,nebel:.6,sp:[-1.3,-4.3,.3],c:k=>[mix(.35,.75,k),1.57,mix(.35,.1,k),1.2,1.55,-1.1,31],fo:0,dof:1.4,f:()=>gruppe([[B_,nahe({x:1.2,z:-1.1,eng:1})],[X[2],{x:2.3,z:-4.2,c:'huhn',bl:0}]])},
  {b:31,s:'p',l:'violett',h:()=>[1.9,1.15,1.15],key:1.15,rim:1.2,nebel:.8,sp:[.65,-4.04,-1.1],c:k=>[mix(-1.6,-1.0,k),1.05,mix(-1.5,-3.6,k),2.4,1.32,mix(-2.6,-3.4,k),42],fo:0,f:()=>gruppe([[B_,rap2({x:1.95,z:-2.7,r:-1.2,eng:1,ab:4})],[C_,{x:2.5,z:-4.1,r:-1.2,c:'rap3',h:[LO,ZE],eng:1}]])},
  {b:32,s:'p',l:'gold',schlag:1,h:()=>[2.0,1.15,1.15],key:1.15,rim:1.3,nebel:1,sp:[-1.46,-1.94,.3],c:k=>[mix(1.9,-.6,k),mix(.75,1.2,k),mix(3.4,2.6,k),mix(1.4,.6,k),1.3,-1.4,44],fo:0,f:()=>gruppe([[B_,rap1({x:.8,z:-.7,ab:4})],[A_,{x:2.1,z:-1.8,c:'rap3',ab:8,h:[ZF,LO]}],[X[1],{x:-1.9,z:-3.4,c:'ta2'}],[X[3],{x:2.4,z:-4,c:'maus3'}],[X[0],{x:.8,z:-4.6,c:'froh'}]])},
  {b:34,s:'p',l:'gold',h:()=>[2.0,1.15,1.15],key:1.25,rim:1.4,nebel:.7,sp:[-0.3,-3.2,.4],c:k=>[mix(.0,.42,k),1.60,mix(.55,.25,k),.95,1.60,-1.2,31],fo:0,dof:1.3,f:()=>{gruppe([[B_,{x:.95,z:-1.2,c:'steh',wi:1.6,rap:1,bl:1,h:['zeig','latte'],eng:1}]]);A.butterTelefon(B_);A.michelle(2.15,-3.6,-.35,'sal3',5,{eng:1})}},
  {b:35,s:'p',l:'rot',h:()=>[1.9,1.2,1.2],key:1.2,rim:1.4,nebel:.8,sp:[-1.35,-2.9,.3],c:k=>[mix(.2,.7,k),mix(.45,.6,k),mix(.9,.5,k),1,1.5,-1.2,46],fo:0,f:()=>gruppe([[B_,rap2({x:1,z:-1.2,ab:12,eng:1})],[X[2],{x:2.5,z:-3,c:'rap4'}]])},
  {b:36,s:'u',l:'gruen',schlag:1,h:()=>[.6,1.3,1.3],key:1.1,rim:1.3,nebel:1.3,sp:[-2.2,-5.4,.4],c:k=>{const d=mix(2.2,5.2,k);return[.15,1.35,-3+d,0,1.32,-3,2*Math.atan(1.35/d)*180/PI]},fo:0,f:()=>gruppe([[B_,rap4({x:0,z:-3,ab:12})],[X[0],{x:1.7,z:-6,c:'maus1'}],[X[1],{x:-1.1,z:-7,c:'rap3'}],[X[4],{x:.8,z:-8,c:'huhn'}]])},
  {b:37,s:'v',l:'gold',h:()=>[1.15,1.05,1.05],key:1.15,rim:1.5,nebel:1,kz:[.45,0,-4.5],sp:[-1.39,-4.8,.4],c:k=>{const a=mix(-.55,.35,k);return[sin(a)*3.4,mix(.75,1.25,k),-4.6+cos(a)*3.4,.18,.98,-4.6,40]},fo:0,f:()=>{A.wald(WV);butterBecher(0,.62)}},
  {b:38,s:'p',l:'pink',h:()=>[2.1,1.1,1.1],key:1.1,rim:1.2,nebel:.7,sp:[.7,-8.6,-.2],c:k=>[mix(.9,.2,k),1.35,mix(-3.4,-4.1,k),-.6,1.3,-6.9,42],fo:0,f:()=>gruppe([[B_,rap3({x:-1.45,z:-6.2,r:.4,ab:16,eng:1})]])},
  {b:39,s:'v',l:'blau',h:()=>[.9,1,1],key:1.2,rim:1.4,nebel:.8,sp:[-1.4,-5,.2],c:k=>[mix(.4,-.1,k),1.5,mix(-1.1,-1.4,k),0,1.55,-2.9,32],fo:0,dof:1.4,f:()=>gruppe([[B_,nahe({x:0,z:-2.9,ab:5})],[X[3],{x:1.6,z:-6,c:'froh'}]])},
  {b:40,s:'p',l:'violett',schlag:1,h:()=>[2.0,1.2,1.2],key:1.1,rim:1.4,nebel:1.2,sp:[-.6,-3.6,.4],c:k=>{const a=mix(.9,-.7,k);return[1+sin(a)*2.9,mix(1.1,1.5,k),-1.6+cos(a)*2.9,1,1.35,-1.6,44]},fo:0,f:()=>gruppe([[B_,rap2({x:1,z:-1.6,eng:1,ab:16})],[C_,{x:2.4,z:-3.2,c:'rap4',ab:2,h:LO,eng:1}],[X[0],{x:-.6,z:-5,c:'ta1',eng:1}],[X[2],{x:2.28,z:-5.45,c:'huhn',eng:1}]])},
  {b:41,s:'p',l:'gold',h:()=>[2.0,1.2,1.2],key:1.25,rim:1.5,nebel:.9,sp:[.97,-3.46,.3],c:k=>[mix(.45,.85,k),mix(1.18,1.32,k),mix(1.35,1.10,k),1,mix(1.38,1.48,k),-1.2,42],fo:0,f:()=>{gruppe([[B_,{x:1,z:-1.2,c:'steh',wi:1.8,rap:1,bl:.8,h:['offen','offen'],eng:1}],[C_,{x:2.3,z:-2.9,c:'rap4',ab:3,h:LO,eng:1}]]);A.butterRegen(B_);A.wald(WP);A.michelle(-.2,-3.6,.2,'sal1',9,{eng:1})}},
  {b:42,s:'p',l:'pink',h:()=>[2.0,1.25,1.25],key:1.1,rim:1.4,nebel:1.2,sp:[1.58,-2.66,-.2],c:k=>[mix(1.0,1.75,k),mix(1.9,1.2,k),mix(4.4,2.5,k),1.6,1.25,-2.4,mix(50,44,k)],fo:0,f:()=>{gruppe([[B_,rap1({x:1.65,z:-.7,eng:1})],[A_,rap4({x:.75,z:-1.5,rap:0,eng:1})],[C_,rap3({x:2.55,z:-1.4,rap:0,eng:1})],[X[0],{x:-1.1,z:-2.9,c:'froh',eng:1}],[X[1],{x:1.2,z:-3.8,c:'maus3',eng:1}],[X[2],{x:-.6,z:-4.6,c:'huhn',eng:1}],[X[4],{x:2.4,z:-4.4,c:'rap4',eng:1}]]);schwenk(X[0],FL[2],'stange')}},
  // C-Teil: Unterführung und Platz
  {b:44,s:'u',l:'violett',schlag:1,h:()=>[.5,1.3,1.3],key:1.1,rim:1.4,nebel:1.2,sp:[-.87,-5.62,.3],c:k=>[mix(-.6,.2,k),mix(.8,1.25,k),mix(1.8,.2,k),0,1.4,-2.8,46,mix(-.16,.06,k)],fo:0,f:()=>gruppe([[C_,rap2({x:0,z:-2.7})],[A_,{x:-1.5,z:-4.2,c:'rap3',h:LO}],[B_,{x:1.4,z:-4.1,c:'rap4',ab:9,h:LO}],[X[3],{x:.5,z:-6.4,c:'maus2'}]])},
  {b:45,s:'v',l:'pink',h:()=>[1.1,1.1,1.1],key:1.15,rim:1.5,nebel:.8,kz:[.7,0,-4.4],sp:[-1.45,-5.4,.3],c:k=>[mix(-1.05,-.45,k),mix(1.30,1.42,k),mix(-2.65,-2.9,k),mix(.30,.48,k),mix(1.12,1.22,k),-4.6,36],fo:()=>1.95,dof:.8,f:()=>{A.wald(WV);butterBecher(.5,1.05)}},
  {b:46,s:'u',l:'gruen',h:()=>[.5,1.1,1.1],key:1.2,rim:1.5,nebel:.7,sp:[1.2,-5.2,-.1],c:k=>[mix(-.3,.2,k),1.66,mix(-1.35,-1.55,k),0,1.66,-2.8,31],fo:0,dof:1.5,f:()=>gruppe([[C_,nahe({x:0,z:-2.8,ab:3})]])},
  {b:47,s:'u',l:'rot',h:()=>[.35,.10,.10],key:.42,rim:1.6,nebel:1.2,sp:[-1.3,-5.8,.2],c:k=>[mix(.35,.12,k),1.62,mix(-1.6,-1.95,k),0,1.68,-2.8,28],fo:0,dof:1.7,f:()=>gruppe([[C_,{x:0,z:-2.8,c:'steh',wi:.5,rap:1,bl:1,h:LO}]])},
  {b:48,s:'u',l:'pink',schlag:1,h:()=>[1,1.2,1.2],key:1.1,rim:1.3,nebel:1.4,sp:[0.2,-13.65,-.2],c:k=>[mix(.3,-.2,k),1.15,mix(-5.6,-1.0,k),0,1.35,mix(-10,-5.4,k),42],fo:0,f:()=>gruppe([[C_,{x:0,z:mix(-9.2,-4.3,Z.k),c:'gang1',h:[ZE,ZF],rap:1}],[A_,{x:-1.3,z:mix(-10.6,-5.7,Z.k),c:'gang2',ab:1,h:LO}],[B_,{x:1.3,z:mix(-10.5,-5.6,Z.k),c:'gang3',ab:3,h:LO}],[X[0],{x:-2.2,z:mix(-12.4,-7.6,Z.k),c:'gang1',ab:6}],[X[2],{x:.5,z:mix(-12.6,-7.9,Z.k),c:'gang3',ab:5}]])},
  {b:50,s:'u',l:'gold',h:()=>[.8,1.2,1.2],key:1.15,rim:1.3,nebel:.8,sp:[-1.9,-4.2,.4],c:k=>[mix(.9,.2,k),.42,mix(-.4,-.7,k),0,1.5,-3,48],fo:0,f:()=>gruppe([[C_,rap4({x:.1,z:-3,ab:4})],[X[4],{x:1.7,z:-5,c:'br2',ab:12,bl:0}]])},
  {b:51,s:'u',l:'blau',h:()=>[.7,1.2,1.2],key:1.1,rim:1.1,nebel:.6,sp:[-1.15,-6.3,1],c:k=>[2.5,1.4,mix(-1.4,-2.8,k),-1.7,1.35,mix(-3.8,-4.4,k),42],fo:0,f:()=>gruppe([[C_,rap3({x:-1.2,z:-3.9,r:1.1,eng:1,ab:8})],[B_,{x:-2.2,z:-5.0,r:1.2,c:'rap4',h:LO,eng:1}]])},
  {b:52,s:'v',l:'rot',schlag:1,feuer:[[-5.6,-9],[5.6,-9],[-4,-11.5],[4,-11.5]],h:()=>[1,1.1,1.1],key:1.15,rim:1.4,nebel:1.2,sp:[1.32,-3.65,-.5],c:k=>{const a=mix(-.55,.6,k);return[sin(a)*5,mix(.75,1.5,k),-4.6+cos(a)*5,0,1.15,-4.6,42]},fo:0,f:()=>{auto(0,-6.8,.05,1,1.6);gruppe([[C_,rap1({x:0,z:-3.4,ab:2,eng:1})],[A_,{x:-1.9,z:-5,c:'rap4',h:[ZE,LO],eng:1}],[B_,{x:1.9,z:-5.1,c:'rap3',h:[LO,ZE],eng:1}],[X[1],{x:-3.4,z:-7,c:'froh',eng:1}]])}},
  {b:53,s:'v',l:'gold',h:()=>[1.05,1.15,1.15],key:1.2,rim:1.6,nebel:1.1,kz:[0,0,-4.2],sp:[-1.15,-5.1,.4],c:k=>{const a=mix(-.5,.45,k);return[sin(a)*2.7,mix(1.55,1.42,k),-4.2+cos(a)*2.7,0,1.30,-4.2,34]},fo:0,f:()=>{A.wald(WV);A.michelle(0,-4.2,-.3+Z.k*.8,'sal1',5,{eng:1,bl:.7,froh:.6});gruppe([[X[2],{x:-1.5,z:-6.6,c:'huhn'}],[X[4],{x:2.2,z:-6.9,c:'maus1',ab:4}]]);A.lila(X[2]);Z.star=MI}},
  {b:54,s:'v',l:'violett',h:()=>[.9,1.1,1.1],key:1.2,rim:1.5,nebel:.6,sp:[1.2,-4.7,-.1],c:k=>[mix(.25,-.15,k),mix(1.6,1.68,k),mix(-1.35,-1.5,k),0,1.68,-2.8,31],fo:0,dof:1.5,f:()=>gruppe([[C_,nahe({x:0,z:-2.8,ab:9})],[X[0],{x:-1.7,z:-6,c:'huhn'}]])},
  {b:55,s:'v',l:'blau',stat:1,h:()=>[1,1.05,1.05],key:1.1,rim:1.3,nebel:.8,sp:[.95,-5.0,-.1],c:k=>[mix(-.7,.1,k),1.5,mix(-.9,-1.6,k),-.55,1.43,-2.7,40],fo:k=>mix(1.9,3.5,sm(.35,.65,k)),dof:1.6,f:()=>gruppe([[C_,rap4({x:-.55,z:-2.7,eng:1})],[X[3],{x:2.4,z:-7,c:'rap3',eng:1}]])},
  {b:56,s:'v',l:'pink',schlag:1,funken:[[-3.6,-6.8],[3.6,-6.8]],h:()=>[1.1,1.15,1.15],key:1.05,rim:1.3,nebel:1,sp:[0.18,-4.23,-.2],c:k=>[mix(-2.2,1.4,k),mix(.8,4.4,sm(.2,1,k)),mix(1.2,4.2,k),0,mix(1.3,2.4,k),-6,mix(46,52,k)],fo:0,f:()=>{gruppe([[C_,rap3({x:0,z:-2.6})],[A_,rap2({x:-1.5,z:-3.2,rap:0})],[B_,rap4({x:1.4,z:-3.1,rap:0})],[X[0],{x:-3,z:-4.6,c:'froh'}],[X[1],{x:3,z:-4.8,c:'rap4'}],[X[2],{x:-.8,z:-5.2,c:'huhn'}],[X[3],{x:.6,z:-6,c:'maus1'}],[X[4],{x:-2.2,z:-6.4,c:'maus3'}]]);schwenk(X[0],FL[3],'stange');schwenk(X[1],FL[0],'stange2',2)}},
  ...[[A_,'rot',1.62],[B_,'blau',1.56],[C_,'violett',1.7],[S,'gold',1.6]].map(([f,l,y],i)=>({b:58+i*.5,s:i%2?'u':'v',l,h:()=>i%2?[.6,1.2,1.2]:[1,1.1,1.1],key:1.0,rim:1.5,nebel:.5,sp:i===3?null:[1.3,-5,-.1],nah:i===3,c:k=>[mix(.3,-.1,k)*(i%2?-1:1),y,mix(-1.3,-1.6,k),0,y,-2.8,31],fo:0,dof:1.5,f:()=>i===3?null:gruppe([[f,{x:0,z:-2.8,c:'steh',wi:2,ab:3,h:[ZE,ZF],rap:i<3,bl:1,froh:i===3?.9:0,eng:1}]])})),
  // Schluss: Feuer, Konfetti, dann zieht die Kamera zurück und zeigt den Dreh
  {b:60,s:'v',l:'gold',schlag:1,konf:1,feuer:[[-5,-7.4],[5,-7.4],[-3.8,-10.5],[3.8,-10.5]],h:()=>[1.2,1.25,1.25],key:1.1,rim:1.4,nebel:.9,sp:[0.54,-4.18,-.1],c:k=>[mix(-1.6,1.2,k),mix(.5,.9,k),mix(1.4,1.0,k),0,1.5,-4,48],fo:0,f:()=>{gruppe([[A_,{x:-.4,z:-2.7,c:'hampel',ab:2,h:[ZE,ZF],rap:1}],[B_,{x:1.75,z:-3,c:'froh',h:[ZE,ZF],rap:1}],[C_,{x:-1.8,z:-3.1,c:'rap1',h:[ZF,ZE],rap:1}],[X[0],{x:-3,z:-4.7,c:'froh',ab:1}],[X[1],{x:3,z:-4.9,c:'huhn'}],[X[2],{x:-.6,z:-5.2,c:'maus2'}],[X[3],{x:1.6,z:-5.8,c:'rap4'}]]);schwenk(X[0],FL[2],'stange');schwenk(X[1],FL[4],'stange2',2)}},
  {b:62,s:'v',l:'gold',konf:1,h:()=>[1.3,1.1,1.1],key:1,rim:1.2,nebel:.8,sp:[-.2,-4.4,0],c:k=>{const u=sm(0,1,k);return[mix(.4,3.4,u),mix(1.5,3.2,u),mix(.6,9.0,u),mix(0,.2,u),mix(1.35,1.2,u),-3.4,mix(44,52,u)]},fo:0,f:()=>{gruppe([[A_,rap2({x:-.6,z:-2.6,eng:1,rap:0})],[B_,rap4({x:.7,z:-2.7,eng:1,rap:0})],[C_,rap3({x:-1.7,z:-3.3,eng:1,rap:0})],[X[0],{x:-2.7,z:-4.6,c:'froh',eng:1}],[X[1],{x:2.3,z:-4.2,c:'huhn',eng:1}],[X[2],{x:1.2,z:-5.2,c:'maus3',eng:1}]]);kameramann(.9,2.2,PI+.25,v1.set(0,1.3,-3).clone());regie(2.6,3.6,PI+.5);requ('stuhl',3.5,0,3.4,PI+.6);requ('sb0',-2.9,0,1.8,2.5);requ('sb1',3.7,0,.4,-2.2);requ('fr0',-4.4,0,-1.4,1.9);requ('fr1',4.6,0,-2.6,-1.8);requ('fr2',-3.9,0,4.0,2.6);tauben([[1.6,4.6,.5],[-1,5,2],[2.3,5.4,-1],[-.4,3.9,1]])}},
  {b:64,s:'v',l:'kalt',h:()=>[1.3,1,1],key:1,rim:1.1,nebel:.6,sp:[-0.57,-4.36,.2],c:k=>[mix(.3,1.5,k),mix(1.35,1.65,k),mix(4.6,4.2,k),mix(1.9,.4,k),1.4,0,40],fo:3.2,dof:.7,f:()=>{gruppe([[A_,{x:-.8,z:-2.9,c:'rap3',eng:1}],[B_,{x:.5,z:-3,c:'froh',eng:1}],[C_,{x:-1.9,z:-3.4,c:'rap4',eng:1}]]);kameramann(.2,1.6,PI+.1,v1.set(-.2,1.3,-3).clone());regie(1.92,Z.breit<1?1.2:1.7,PI-.15);requ('stuhl',2.9,0,1.2,PI+.4);requ('sb0',-2.7,0,.6,2.5);requ('sb1',3.5,0,-.8,-2.1);requ('fr0',-3.4,0,-2.6,1.7);tauben([[.9,2.6,.5],[1.4,2.9,2]])}},
  {b:66,s:'v',l:'blau',h:k=>[1.2*(1-sm(.75,.95,k)),.9*(1-sm(.35,.5,k)),.9*(1-sm(.5,.65,k))],key:.5,rim:1,nebel:1.8,nachher:1,sp:[0,-2.2,0],c:k=>[mix(0,.12,k),mix(1.1,.75,k),mix(1.9,1.4,k),0,mix(1.5,1.3,k),-9,40],fo:k=>mix(4.2,3.6,k),f:()=>{gruppe([[A_,{x:0,z:mix(-4.6,-10,Z.k),r:PI,c:'gang1',bl:0,h:LO}],[B_,{x:1.2,z:mix(-4.8,-10.2,Z.k),r:PI,c:'gang3',ab:1,bl:0,h:LO}],[C_,{x:-1.2,z:mix(-4.9,-10.1,Z.k),r:PI,c:'gang2',ab:2,bl:0,h:LO}]]);tauben([[.9,-1.6,.6],[-.8,-1.2,-.5],[1.3,-.8,2]])}}];
  // ---- Zusätze je Einstellung: Klischees, Fahnen, Michelle
  const WV=[[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2],[-6.1,-8.4,3],[6.2,-8.4,1]],WP=[[-1.9,-6.4,1],[-1.4,-8.4,5],[1.65,-8.55,2],[-2.1,-4.6,0]],WU=[[-2.2,-8.2,5],[2.2,-8.4,1],[-1.5,-9.6,2],[1.5,-9.8,0]];
  const ZU={
    1:0,4(){A.wald(WP);A.lila(C_)},5(){A.lila(C_,'Right',{x:.20,z:.30,y:-.06})},6(){A.qualm(sm(.5,.8,Z.k))},7(){A.lila(C_,'Left')},
    8(){A.wald(WV);A.michelle(3.15,-3.7,-.35,'sal1',2);A.lila(C_);A.qualm(.8)},10(){A.wald(WV);A.michelle(-1.35,-5.4,.2,'sal3',4)},11(){A.wald(WV);A.qualm(1);A.faecher(X[1])},12(){A.wald(WV.slice(4));A.michelle(2.65,-5.15,-.1,'sal2',0);A.lila(C_);A.faecher(B_)},14(){A.wald(WV);A.geld(.5)},
    15(){A.wald(WV);A.michelle(3.0,-4.3,-.35,'sal3',10);A.lila(C_,'Left');A.pumpe(X[4])},16(){A.wald(WV);A.michelle(-3.6,-6.4,1.1,'sal1',6,{eng:1});A.faecher(C_,'Left');A.pumpe(X[3])},18(){A.wald(WV);A.qualm(1.2);A.geld(.6)},19(){A.wald(WV);A.lila(A_,'Left',{x:.21,z:.28,y:-.05})},
    20(){A.wald(WU);A.michelle(2.58,-2.65,-.45,'sal1',0);A.lila(C_);A.faecher(B_);A.geld(1);A.champ(X[3]);A.pumpe(X[0],{schuss:1})},22(){A.wald(WP);A.faecher(X[1])},24(){A.wald(WP);A.geld(1,-2.6);A.lila(C_);A.michelle(-.48,-1.75,.3,'sal3',8,{eng:1});A.champ(X[2]);A.pumpe(X[3],{schuss:1})},26(){A.geld(1,-4.5);A.berg(-2.6,-2.9,.5);A.qualm(1)},27(){A.wald(WV);A.michelle(2.5,-4.2,-.3,'sal1',4)},
    28(){A.wald(WP);A.lila(X[0]);A.michelle(-.58,-5.65,.3,'sal2',4)},30(){A.butterTelefon(B_)},31(){A.lila(C_)},32(){A.wald(WP);A.michelle(-.55,-3.1,.25,'sal1',8);A.lila(A_);A.pumpe(X[1])},35(){A.wald(WP);A.butterFaecher(B_)},36(){A.wald(WU);A.michelle(-1.23,-4.20,.26,'sal2',2);A.pumpe(X[1])},38(){A.butterTelefon(B_)},39(){A.wald(WV);A.geld(.5)},40(){A.wald(WP);A.michelle(2.55,-1.9,-.6,'sal3',0,{eng:1});A.lila(C_,'Right')},
    42(){A.wald(WP);A.geld(1,-2.6);A.michelle(-.48,-1.6,.3,'sal1',2,{eng:1});A.champ(X[2]);A.lila(C_);A.pumpe(X[4],{schuss:1})},
    44(){A.wald(WU);A.lila(A_);A.michelle(1.95,-5.0,-.3,'sal3',6)},46(){A.wald(WU);A.lila(C_,'Left',{x:.22,z:.27,y:-.05})},48(){A.wald([[-1.6,-14,5],[1.6,-14,1]]);A.michelle(-2.32,-5.25,0,'sal2',8);A.lila(A_);A.pumpe(X[0])},50(){A.michelle(-.93,-4.92,.16,'sal3',5);A.geld(.8);A.faecher(C_)},51(){A.lila(B_)},
    52(){A.wald(WV);A.michelle(3.1,-4.6,-.5,'sal1',10,{eng:1});A.lila(A_);A.faecher(B_);A.qualm(1);A.berg(-1.5,-3.2,.3)},54(){A.wald(WV);A.geld(.6)},55(){A.wald(WV);A.michelle(.88,-3.65,-.22,'sal2',3)},56(){A.wald(WV);A.geld(1);A.michelle(-3.1,-3.5,.4,'sal3',12);A.lila(B_);A.champ(X[2]);A.champ(X[4]);A.pumpe(X[3],{schuss:1})},
    60(){A.wald(WV);A.geld(1);A.michelle(-3.1,-3.3,.4,'sal1',0);A.champ(X[2]);A.champ(X[3]);A.pumpe(B_,{schuss:1});A.lila(C_);A.berg(.6,-1.9,-.3)},62(){A.michelle(1.75,-3.3,-.3,'sal3',2,{eng:1});A.lila(A_);A.wald([[-4.6,-9.4,5],[-3.1,-10,1],[3.2,-10,0],[4.7,-9.4,2]]);A.berg(.6,-1.6,-.3)},64(){A.michelle(1.75,-3.2,-.25,'steh',0,{eng:1,h:['locker','latte']});A.lila(MI,'Left')}};
  SZ.forEach((q,i)=>q.e=SZ[i+1]?.b??ENDE);
  // ---- Mitspielen
  const SP={art:'',seit:-99,flg:0,zei:0,nah:0,pkt:0,tr:0,n:0,log:[]};const TANZ=['huhn','maus1','hippo','hampel','maus3','robo','maus2','br2'],ZEI=['hoernli','peace','shaka','drei','daumen','zeig'];
  const druck_=a=>{const s=Z.s,d=abs(s-Math.round(s)),gut=d<.13?2:d<.24?1:0;if(!SP.n){SP.pose=null;SP.flg=0;SP.tz=-1;SP.zei=0}SP.n++;SP.tr+=gut?1:0;SP.pkt+=[2,6,10][gut]*(a===SP.art&&Z.s-SP.seit<3?.4:1);// Kamera und Bühnenaktion laufen unabhängig. Nur ein bewusster zweiter
    // Fahnentipp wechselt das Motiv. Wiederholungen verlängern den Kameraschnitt.
    if(a==='nah'){
      if(SP.nahT===undefined||s>=SP.bis||s<SP.nahT)SP.nahT=s;
      SP.bis=s+6;
    }else{
      if(a==='flagge'&&SP.pose==='flagge'&&s-SP.beginn<8&&(s-SP.beginn)>.38)SP.flg=(SP.flg+1)%6;
      SP.pose=a;SP.beginn=s;
    }
    if(a==='zeichen')SP.zei=(SP.zei+1)%ZEI.length;if(a==='tanz')SP.tz=((SP.tz??-1)+1)%TANZ.length;SP.art=a;SP.seit=Z.s;return gut};
  let nahW=0,nahA=1;
  function spieler(q){
    nahW=0;
    if(!q.sp&&!q.nah)return;
    const [x,z,ry]=q.sp||[0,-2.8,0],d=Z.s-SP.beginn;
    const akt=SP.n&&d>=0&&d<8?SP.pose:'';
    const nah=SP.nahT!==undefined&&Z.s>=SP.nahT&&Z.s<SP.bis;
    // Die Kamera wechselt das Objektiv, die Füsse bleiben auf der Bühnenmarke.
    // Auch beim Drehen des Handys bleiben Position und Blickachse konstant.
    const p={x,z,r:ry,eng:1,c:'rap4',ab:5,h:LO,froh:.35,wi:1};
    if(akt==='tanz')Object.assign(p,{c:TANZ[SP.tz||0],ab:0,froh:.9,bl:.5});
    if(akt==='zeichen')Object.assign(p,{c:['rap3','rap1','rap4'][SP.zei%3],h:[ZEI[SP.zei],ZEI[SP.zei]],boese:.8,froh:0});
    if(akt==='flagge')Object.assign(p,{c:'froh',froh:.9});
    if(nah){
      const t=Z.s-SP.nahT;
      nahW=1;nahA=.93+.14*(1-sm(0,3,t));
      const a=ry+.116*sin(t*.85);
      cam.position.set(x+sin(a)*nahA,1.64,z+cos(a)*nahA);
      cam.up.set(0,1,0);cam.fov=2*Math.atan(max(.42,.29/cam.aspect))*180/PI;
      cam.updateProjectionMatrix();
      p.bl=.94;
    }
    if(q.nah&&!akt)Object.assign(p,{c:'steh',wi:2,ab:3,h:[ZE,ZF],bl:1,froh:.9});
    stell(S,p);
    if(q.nah&&!nah){
      const ziel=welt(S,'Head').getWorldPosition(v1),u=sm(0,1,Z.k);
      const a=mix(-.25,.14,u),d=mix(1.58,1.27,u);
      cam.position.set(ziel.x*.55+d*sin(a),ziel.y+.038,-2.8+d*cos(a));
      cam.fov=2*Math.atan(max(.395,.265/cam.aspect)/d)*180/PI;
      ziel.y-=.061;cam.lookAt(ziel);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    }
    if(akt==='flagge'){
      const i=SP.flg;
      eigeneFahne.material.map.offset.set((i%3)/3,i<3?.5:0);
      schwenk(S,eigeneFahne,'stabSpiel',0,.42);
    }
    if(nah){
      const ziel=welt(S,'Head').getWorldPosition(v1);
      ziel.y-=.075;
      cam.position.y=ziel.y+.145;
      cam.lookAt(ziel);cam.updateMatrixWorld(true);
      nahA=cam.position.distanceTo(ziel);Z.star=S;
    }
  }
  // ---- Spiegelung am Boden
  const spRT=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter}),sk=new T.PerspectiveCamera();
  function spiegeln(){sk.fov=cam.fov;sk.aspect=cam.aspect;sk.near=cam.near;sk.far=60;const m=cam.matrixWorld,p=v1.setFromMatrixPosition(m),d=v2.set(0,0,-1).transformDirection(m),u=v4.set(0,1,0).transformDirection(m);sk.position.set(p.x,-p.y,p.z);const zi=new T.Vector3(p.x+d.x,-(p.y+d.y),p.z+d.z);sk.up.set(u.x,-u.y,u.z);sk.lookAt(zi);sk.updateProjectionMatrix();sk.updateMatrixWorld();
    const pl=new T.Plane(new T.Vector3(0,1,0),-.004).applyMatrix4(sk.matrixWorldInverse),cl=new T.Vector4(pl.normal.x,pl.normal.y,pl.normal.z,pl.constant),pm=sk.projectionMatrix,q=new T.Vector4((Math.sign(cl.x)+pm.elements[8])/pm.elements[0],(Math.sign(cl.y)+pm.elements[9])/pm.elements[5],-1,(1+pm.elements[10])/pm.elements[14]);cl.multiplyScalar(2/cl.dot(q));pm.elements[2]=cl.x;pm.elements[6]=cl.y;pm.elements[10]=cl.z+1;pm.elements[14]=cl.w;sk.projectionMatrixInverse.copy(pm).invert();
    // Der Sampler darf nie das aktive Renderziel lesen, auch bei spAn=0.
    B.SPIEGEL.an.value=0;B.SPIEGEL.bild.value=null;const pe=ALLE.flatMap(f=>[f.pelz,...f.haare]).filter(q=>q?.visible);pe.forEach(q=>q.visible=false);nah(0);const ra_=rauch.visible;rauch.visible=false;r.shadowMap.autoUpdate=true;r.setRenderTarget(spRT);r.clear();r.render(sz,sk);r.shadowMap.autoUpdate=false;rauch.visible=ra_;pe.forEach(q=>q.visible=true);nah(1);B.SPIEGEL.an.value=1;B.SPIEGEL.bild.value=spRT.texture}
  // Volle Netze nur, wo man sie sieht. Schatten und Spiegelung nehmen immer die Fernfassung
  const nah=an=>{for(const f of ALLE)if(f.nah.length){const d=f.g.position.distanceTo(cam.position)*Math.tan(cam.fov*PI/360),v=an&&(d<(stufe>1?1.75:stufe?1.25:.85)||f===Z.star&&d<(stufe>1?2.2:1.5));f.nah.forEach(q=>q.visible=v);f.fern.visible=!v}};
  // ---- Umgebungsspiegelung je Einstellung
  const pm=new T.PMREMGenerator(r),wr=new T.WebGLCubeRenderTarget(stufe>1?128:64,{type:T.HalfFloatType}),wk=new T.CubeCamera(.1,120,wr);const spiegelCache=new Map();
  const versteck=f=>{const l=[];sz.traverse(q=>{if(q.isMesh&&q.visible&&!Object.values(SA).includes(q)&&q.parent){l.push(q);q.visible=false}});f();l.forEach(q=>q.visible=true)};
  // Höchstens drei vorberechnete Reflexionskarten. Direktlicht und Boden bleiben dynamisch.
  function umgebung(key){
    if(spiegelCache.has(key)){
      const treffer=spiegelCache.get(key);
      spiegelCache.delete(key);spiegelCache.set(key,treffer);
      sz.environment=treffer.texture;return;
    }
    versteck(()=>{B.SPIEGEL.an.value=0;wk.position.set(0,1.3,-3);wk.update(r,sz);const n=pm.fromCubemap(wr.texture);spiegelCache.set(key,n);sz.environment=n.texture});
    if(spiegelCache.size>3){
      const alt=spiegelCache.keys().next().value;
      spiegelCache.get(alt).dispose();spiegelCache.delete(alt);
    }
  }
  versteck(()=>{for(const k in SA){nurSatz(k);SH[k]=info.sh?.[k]||kugel(k,1.35,k==='v'?-3.5:-3)}});fort();B.LED.value=1;
  let groesse_=[0,0],skala=1;function groesse(w,h,d){groesse_=[w,h,d];r.setPixelRatio(1);const a=max(2,floor(w*d*skala)&~1),b=max(2,floor(h*d*skala)&~1);r.setSize(a,b,false);post.groesse(a,b);cam.aspect=w/h;const q=stufe>1?2:3;spRT.setSize(max(2,floor(a/q)),max(2,floor(b/q)));B.SPIEGEL.groesse.value.set(a,b);Z.zuletztNah=null;Z.breit=w/h<1?.62:w/h<1.4?.82:1}
  let letzte=-1,erste=true,nBild=0;const C0=new T.Color(),schw=new T.Color(),lich=new T.Color();
  // Ein Bild: sp = Sekunden im Song
  function male(sp,echt=sp){const b=kl((sp-V0)/TAKT,0,ENDE-.0001);Z.sp=sp;Z.t=echt;Z.b=b;Z.s=b*4;uhr(echt);B.ZEIT.value=F.LICHT.zeit.value=echt;let i=SZ.length-1;while(i>0&&SZ[i].b>b)i--;const q=SZ[i];Z.k=(b-q.b)/(q.e-q.b);const k=Z.k,neu=i!==letzte;letzte=i;Z.schnitt=q.b;nfuss=0;Z.star=null;
    if(neu){nurSatz(q.s)}
    // Farben und Takt
    const F_=FARBE[q.l],h=q.h(k),rh=b>=8&&b<60&&b!==23?1:b>=60&&b<66?1:.25;const stark=q.h===undefined?1:1;G[0].setRGB(...F_[0]).multiplyScalar(h[0]*(1+.08*rh*puls(0,3)));G[1].setRGB(...F_[1]).multiplyScalar(h[1]*mix(1,.42+1.15*puls2(0,2.4),rh*.85));G[2].setRGB(...F_[2]).multiplyScalar(h[2]*mix(1,.42+1.15*puls2(1,2.4),rh*.85));B.LED.value=q.nachher?1-sm(.7,.95,k):1;
    const sh=F.LICHT.sh.value,H=SH[q.s];for(let n=0;n<9;n++){let x=0,y=0,z=0;for(let g=0;g<3;g++){const c=H[g][n];x+=c[0]*G[g].r;y+=c[1]*G[g].g;z+=c[2]*G[g].b}sh[n].set(x,y,z)}
    // Alles ausblenden, dann stellt die Einstellung auf, was sie braucht
    ALLE.forEach(f=>{f.g.visible=false});for(const n in D)if(D[n].parent===sz)D[n].visible=false;FL.forEach(f=>f.visible=false);eigeneFahne.visible=false;AU.visible=false;schl.s.visible=false;B.FUSS.value.forEach(v=>v.w=0);E.vorher();
    // Kamera
    const c=q.c(k),wa=q.schlag?1:.6,ha=.007*(q.dof?.55:1),ti=echt*1.1;const px=c[0]*(Z.breit<1&&abs(c[0])>1.6?mix(1,Z.breit,.5):1);cam.position.set(px+rs(ti,1)*ha,c[1]+rs(ti,2)*ha*.8,c[2]+rs(ti,3)*ha);cam.up.set(sin(c[7]||0),cos(c[7]||0),0);const zielX=(q.b===5||q.b===7||q.b===35||q.b===55)?c[3]:c[3]*mix(1,Z.breit,.6);v1.set(zielX+rs(ti*.9,4)*ha*1.6,c[4]+rs(ti*.9,5)*ha*1.4,c[5]);cam.lookAt(v1);const hv=Math.tan(c[6]*PI/360),as=cam.aspect,fv=as>=1.5?hv:as<.8?hv*(q.dof>1.1?1.26:1.1):hv*1.06;cam.fov=min(88,2*Math.atan(fv)*180/PI*(1-.014*wa*rh*(.5+.5*cos(Z.s*PI*2))**3));cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    q.f(k);ZU[q.b]?.(k);
    // Solos auf der zweiten Takthälfte. Die Hauptkamera bleibt auf der anderen Achse.
    if((q.b===36||q.b===50||q.b===55)&&k>=.5){
      Z.star=MI;
      // Im Tunnel links der ausgestreckten Arme der vorderen Reihe bleiben.
      const u=sm(.5,1,k),a=q.b===36?.015-.36*u:q.b===50?-.41+.39*u:.14-.57*u;
      const d=q.b===55?2.02:2.55;
      cam.position.set(MI.g.position.x+d*sin(a),1.14+.22*u,MI.g.position.z+d*cos(a));
      cam.up.set(0,1,0);cam.lookAt(MI.g.position.x,1.12+.12*u,MI.g.position.z);
      cam.fov=cam.aspect<1?51:39;cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    }
    // Die vier Gesichter im Finale schneiden auf derselben Augenlinie.
    // Die Einzelporträts erhalten eine seitliche Fahrt statt statischem Zoom.
    const serie=q.b>=58&&q.b<60;
    const portrait=serie||[5,14,19,23,30,34,39,46,47,54].includes(q.b);
    const fokus=Z.star||(q.b===5?C_:null);
    if(portrait&&fokus){
      const kopf=welt(fokus,'Head').getWorldPosition(v1);
      const links=(i%2?1:-1),u=sm(0,1,k);
      if(serie){
        const a=links*mix(-.25,.14,u),d=mix(1.58,1.27,u);
        cam.position.set(kopf.x*.55+d*sin(a),kopf.y+.038,-2.8+d*cos(a));
      }
      const hoehe=serie?.395:q.b===34?.56:.47;
      const dist=max(.45,cam.position.distanceTo(kopf));
      cam.fov=2*Math.atan(max(hoehe,.265/as)/dist)*180/PI;
      v2.copy(kopf);v2.y-=serie?.061:.094;
      v2.x+=links*(serie?.013:.046)*sin(k*PI);
      cam.lookAt(v2);cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
    }
    // Hochformat: das Gesicht des Rappers bleibt im Bild
    if(!portrait&&cam.aspect<1&&Z.star&&!q.stat&&!q.nachher){const e=v1.setFromMatrixPosition(welt(Z.star,'Head').matrixWorld).applyMatrix4(cam.matrixWorldInverse),tx=e.x/max(.2,-e.z),gr=Math.tan(cam.fov*PI/360)*cam.aspect*(q.dof?.14:.5);if(e.z<-.3&&abs(tx)>gr){cam.rotateY(-(Math.atan(tx)-Math.atan(Math.sign(tx)*gr)));cam.updateMatrixWorld(true)}}
    // Im Hochformat Platz neben dem Hauptmotiv lassen, ohne die Gruppe zu stauchen.
    if(cam.aspect<1&&q.sp&&!q.stat&&!q.dof&&!q.nachher&&Z.star!==MI){
      const punkt=v1.set(q.sp[0],1.52,q.sp[1]).applyMatrix4(cam.matrixWorldInverse);
      if(punkt.z<-.5){
        const halb=Math.tan(cam.fov*PI/360),seite=punkt.x/-punkt.z;
        const plus=kl(abs(seite)/cam.aspect+.08-halb,0,.32);
        const rand=cam.aspect*(halb+plus)*.78;
        const versatz=kl(seite-kl(seite,-rand,rand),-.105,.105);
        cam.rotateY(-Math.atan(versatz));
        cam.fov=2*Math.atan(halb+plus)*180/PI;
        cam.updateProjectionMatrix();cam.updateMatrixWorld(true);
      }
    }
    spieler(q);E.nachher();ALLE.forEach(f=>HA.haarBild(f,cam,post.h,stufe>1?1:.7,Z));
    // Führungslicht und Kanten um die Hauptfigur
    const ha_=[...M,MI,S].filter(f=>f.g.visible)[0],mi=q.nah?S:Z.star||[A_,B_,C_].find(f=>f.g.visible)||ha_,z0=nahW?S.g.position:q.kz?v1.set(...q.kz):mi?mi.g.position:v1.set(0,.8,-3),ri=v2.copy(cam.position).sub(z0).setY(0).normalize(),se=v4.set(ri.z,0,-ri.x),ks=q.s==='p'?-1:1;
    KEY.target.position.set(z0.x,1.15,z0.z);KEY.position.copy(KEY.target.position).addScaledVector(ri,2.7).addScaledVector(se,1.9*ks).setY(2.75);KEY.intensity=(nahW?43:61)*(q.key??1)*(q.dof>1?.87:1);KEY.color.setRGB(1,.86,.72);KEY.angle=.62;
    RA.target.position.set(z0.x,1.3,z0.z);RA.position.copy(RA.target.position).addScaledVector(ri,-2.9).addScaledVector(se,2.5*ks).setY(2.7);RA.color.copy(G[1]).multiplyScalar(1/max(.001,max(G[1].r,G[1].g,G[1].b)));RA.intensity=85*(q.rim??1)*mix(.75,1.25,puls2(0,2.4)*rh)*min(1,h[1]+.15);RB.target.position.copy(RA.target.position);RB.position.copy(RB.target.position).addScaledVector(ri,-2.7).addScaledVector(se,-2.6*ks).setY(2.4);RB.color.copy(G[2]).multiplyScalar(1/max(.001,max(G[2].r,G[2].g,G[2].b)));RB.intensity=85*(q.rim??1)*mix(.75,1.25,puls2(1,2.4)*rh)*min(1,h[2]+.15);
    if(q.nachher){const e=1-sm(.7,.95,k);KEY.intensity*=e;RA.intensity*=e;RB.intensity*=e}
    sz.environmentIntensity=.54;
    const solo=nahW||Z.star===MI||q.dof>1.1;
    licht(q,Z.s,B.LED.value*(solo?.78:1)*sm(.15,.95,b));
    // Bei Porträts dem Gesicht folgen. Farbige Kanten vom neutralen Hauptlicht trennen.
    if(solo&&mi){
      const kopf=welt(mi,'Head').getWorldPosition(v1);
      KEY.target.position.lerp(kopf,.82);
      KEY.position.copy(KEY.target.position).addScaledVector(ri,2.36).addScaledVector(se,1.42*ks).setY(kopf.y+1.04);
      KEY.angle=.73;KEY.intensity=38*(q.key??1);
      KEY.color.setRGB(1,.90,.80);
      RA.intensity*=1.27;RB.intensity*=1.22;
    }
    // Dunst, Rauch, Kegel
    const du=q.nebel??1,mf=C0.copy(G[0]).multiplyScalar(.30).add(schw.copy(G[1]).multiplyScalar(.13)).add(lich.copy(G[2]).multiplyScalar(.13)),hf=q.s==='v'?.045:q.s==='p'?.055:.075;B.DUNST.value.set(mf.r*hf*1.4,mf.g*hf*1.4,mf.b*hf*1.5,.012+.010*du);sz.background.setRGB(mf.r*hf*.55+.0006,mf.g*hf*.55+.0008,mf.b*hf*.6+.0018);
    const ru=rauch.material.uniforms;ru.f1.value.copy(G[1]).multiplyScalar(.055);ru.f2.value.copy(G[2]).multiplyScalar(.055);ru.f3.value.copy(G[0]).multiplyScalar(.018);ru.st.value=min(1,.34*du);const mm=new T.Matrix4(),da=rauch.geometry.attributes.d;const by=q.s==='v'?9:3;for(let n=0;n<NR;n++){const u=(hs(n+1)+echt*.011*(1+hs(n+9)))%1;mm.makeTranslation((u-.5)*by*2.2,hs(n+5)*(q.s==='v'?1.5:1.1)+.15,-1.5-hs(n+3)*(q.s==='v'?12:11));rauch.setMatrixAt(n,mm);da.setXYZW(n,hs(n+7)*6+echt*.05*(hs(n+2)-.5),2.4+hs(n+4)*2.6,sin(u*PI)*(.5+.5*hs(n+6)),hs(n+8))}da.needsUpdate=rauch.instanceMatrix.needsUpdate=true;
    const KL=q.s==='v'?[[-7,9,-13,0],[7,9,-13,1],[-3.5,10.4,-13.2,1],[3.5,10.4,-13.2,0],[-11,7,-9,0],[11,7,-9,1]]:q.s==='p'?[[-1.9,4.2,-3,0],[1.9,4.2,-3,1],[-1.9,4.2,-8.6,1],[1.9,4.2,-8.6,0]]:[[-1.35,2.85,-2.8,0],[1.35,2.85,-2.8,1],[-1.35,2.85,-6.5,1],[1.35,2.85,-6.5,0]];const di=new T.Object3D();for(let n=0;n<NK;n++){const e=KL[n];if(!e){kegel.setMatrixAt(n,mm.makeScale(0,0,0));stern.setMatrixAt(n,mm);continue}const g=G[1+e[3]],sw=q.s==='v'?1:.35;di.position.set(e[0],e[1],e[2]);di.rotation.set((q.s==='v'?-.75:-.12)+.28*sw*sin(Z.s*PI/4+n),0,.45*sw*sin(Z.s*PI/4*1.5+n*1.9)-(e[0]>0?.25:-.25)*(q.s==='v'?1:.2));// Schnittpunkt der Achse mit dem Boden auch für den reflektierten Lichtfleck.
      const strahl=v1.set(0,-1,0).applyQuaternion(di.quaternion);
      const L=e[1]/max(.35,-strahl.y);
      if(n<4)B.KEGEL.value[n].set(e[0]+L*strahl.x,e[2]+L*strahl.z,1/(.11+L*L*.024),du*h[1+e[3]]);
      di.scale.set(L*.16,L,L*.16);di.updateMatrix();kegel.setMatrixAt(n,di.matrix);kegel.setColorAt(n,C0.copy(g).multiplyScalar((q.s==='v'?.39:.155)*du));di.scale.setScalar(q.s==='v'?1.5:.001);di.updateMatrix();stern.setMatrixAt(n,di.matrix);stern.setColorAt(n,C0.copy(g).multiplyScalar(2.6))}for(const m of [kegel,stern]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}
    // Feuer auf den Schlag, Funken, Konfetti
    const fa=q.feuer?max(Math.exp(-((b-q.b)*4)%4*1.1),0)*(b-q.b<4?1:0):0;feuer.visible=fa>.02;if(feuer.visible){const u=feuer.material.uniforms;u.ze.value=echt;u.an.value=fa;q.feuer.forEach(([x,z],n)=>u.x.value[n].set(x*mix(1,Z.breit,.5),0,z));RA.intensity+=fa*60}
    funken.visible=!!q.funken||q.b===62;if(funken.visible){const u=funken.material.uniforms;u.ze.value=echt;u.an.value=q.b===62?1-sm(.1,.3,k):1;(q.funken||[[-4,-7],[4,-7]]).forEach(([x,z],n)=>u.x.value[n].set(x*mix(1,Z.breit,.5),0,z))}
    konf.visible=!!q.konf;if(konf.visible){konf.material.uniforms.ze.value=(b-60)*TAKT;konf.material.uniforms.li.value.copy(G[1]).add(G[2]).multiplyScalar(.10).add(C0.setRGB(.5,.45,.4));konf.material.uniforms.m.value.set(0,0,-3.2)}
    LF.value.setRGB(9,8.4,7.6);
    if(neu){
      // Die aufwendige Umgebungsaufnahme nur bei einem Licht- oder Ortswechsel erneuern.
      const umfeld=stufe>1?q.s+q.l:q.s;
      if(umfeld!==Z.umfeld){umgebung(umfeld);Z.umfeld=umfeld}
    }
    // Bei einem Kameraschnitt nie die Reflexion der alten Perspektive zeigen.
    if(stufe>1||neu||Z.zuletztNah!==nahW||Z.zuletztSolo!==solo||!(nBild++&1))spiegeln();else nah(1);
    Z.zuletztNah=nahW;Z.zuletztSolo=solo;
    const an=b<.6?1-sm(.02,.5,b):b>67.2?sm(67.25,67.95,b):0,fz=Z.star===MI?cam.position.distanceTo(welt(MI,"Head").getWorldPosition(v1)):typeof q.fo==='function'?q.fo(k):q.fo||(mi?max(.4,v1.setFromMatrixPosition(welt(mi,'Head').matrixWorld).sub(cam.position).dot(v2.set(0,0,-1).transformDirection(cam.matrixWorld))-.07):4);schw.setRGB(...F_[2]).multiplyScalar(.10);lich.setRGB(1.03,1,.955);
    const fk=nahW?nahA-.05:fz;post.male(sz,cam,{zeit:echt,fokus:fk,dof:solo?1.24:(q.dof??.28)*.76,belich:solo?1.04:1.08,schatten:schw,lichter:lich,schwarz:an,weiss:0,bloom:.079,streif:.14,rand:.59,satt:.99,ab:0,balken:o.balken?o.balken():0});return i}
  return{SH,male,groesse,setzSkala(s){if(abs(s-skala)>.01){skala=s;groesse(...groesse_)}},skala:()=>skala,druck:druck_,SP,Z,SZ,ENDE:V0+ENDE*TAKT,TAKT,V0,r,cam,sz,teile:(a)=>{A_=M[a[0]];B_=M[a[1]];C_=M[a[2]]},ALLE,D}}
