// Figuren: gemeinsames Skelett, Einzelteile aus teile.bin, ein Material für Haut, Stoff, Leder, Metall, Glas und Augen
import * as T from 'three';
const UVS=1/4096;
export let K=null,D=null,C=null,CD=null,KI={};
export async function ladeFiguren(weg,fort,entpacke){
  const hol=async(n,a)=>{const r=await fetch(weg+n);if(!r.ok)throw new Error(n);let x=a?await r.arrayBuffer():await r.json();if(a&&n.endsWith('.gz')){const y=entpacke(new Uint8Array(x));x=y.buffer.slice(y.byteOffset,y.byteOffset+y.byteLength)};fort?.(n);return x};
  [K,D,C,CD]=await Promise.all([hol('teile.json'),hol(entpacke?'teile.bin.gz':'teile.bin',1),hol('clips.json'),hol(entpacke?'clips.bin.gz':'clips.bin',1)]);K.knochen.forEach((n,i)=>KI[n]=i);{const [k,d]=await Promise.all([hol('frau.json'),hol(entpacke?'frau.bin.gz':'frau.bin',1)]);for(const n in k.teile)K.teile[n]={...k.teile[n],D:d};const L=(g,a,b)=>Math.hypot(...[0,1,2].map(i=>g[KI[a]][i]-g[KI[b]][i])),bl=g=>L(g,'LeftUpLeg','LeftLeg')+L(g,'LeftLeg','LeftFoot'),r=bl(k.gelenk)/bl(K.gelenk);K.frau={gelenk:k.gelenk,ende:k.ende,schritt:r,hub:k.gelenk[KI.LeftToeBase][1]-K.gelenk[KI.LeftToeBase][1]*r}}
  for(const c of Object.values(C.c)){c.Q=new Int16Array(CD,c.q,c.n*C.k.length*4);c.X=new Int16Array(CD,c.x,c.n*3);c.d=(c.n-1)/C.fps}
}
const sicht_=t=>(A,o,n)=>new A(t.D||D,o,n);
// ---- Licht für alle Materialien: Umgebungslicht je Lichtgruppe als SH, wird pro Bild neu gemischt
export const LICHT={sh:{value:Array.from({length:9},()=>new T.Vector3())},spiegel:{value:1},nass:{value:0},zeit:{value:0}};
const KOPF_V=`uniform float zeit;attribute vec4 fa;attribute vec4 pa;attribute vec2 uw;varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;
#ifdef PELZ
attribute vec4 pz;attribute vec4 pd;varying vec2 vPz;
#endif
`;
const KOPF_F=`varying vec3 vR;varying vec4 vFa;flat varying vec4 vPa;varying vec2 vUw;varying float vAo;varying vec3 vNr;uniform vec3 pal[8];uniform sampler2D hautT;uniform sampler2D druckT;uniform vec2 druck;uniform vec3 auge;uniform vec2 blick;uniform float zeit;uniform vec3 sh[9];uniform float hautD;uniform vec3 iris;uniform float gold;uniform vec3 lampe;uniform vec3 lampF;uniform float eis;vec3 gId=vec3(0.);float gNah=0.;float gSt=0.;float gBu=0.;
#ifdef PELZ
varying vec2 vPz;
#endif
float h1(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float rau(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return rau(p)*.55+rau(p*2.13)*.28+rau(p*4.31)*.17;}
// Höhe des Materials in Metern
float hoehe(float t,vec3 p){
  if(t<.5)return 0.;
  if(t<1.5)return (rau(p*900.)*.6+rau(p*330.)*.8)*.00022;
  if(t<2.5){float a=abs(p.x)>.31?atan(p.z-.1,p.y-.32)*9.:atan(p.x,p.z)*26.;return (sin(a*6.2831)*.5+.5)*.0011;}
  if(t<3.5)return (sin((p.x+p.y*.6+p.z)*4200.)*.00006+rau(p*420.)*.00016+rau(p*70.)*.0005);
  if(t<4.5)return fbm(p*vec3(130.,95.,130.))*.0011;
  if(t<5.5)return rau(p*520.)*.00012+rau(p*60.)*.0003;
  if(t<6.5){vec2 q=vUw*vec2(17.,34.);float s=fract(q.x)-.5,r=fract(q.y+abs(s)*1.1);return ((1.-abs(s)*1.7)*.0010+sin(r*3.1416)*.0007);}
  if(t>25.5)return rau(p*620.)*.00010+fbm(p*vec3(40.,26.,40.))*.0035;
  if(t<7.5)return rau(p*1300.)*.00007+rau(p*560.)*.00007;
  return 0.;}
`;
function einbau(sh,u,pelz){
  Object.assign(sh.uniforms,u);
  sh.vertexShader=(pelz?'#define PELZ\n':'')+KOPF_V+sh.vertexShader.replace('#include <begin_vertex>',`vR=position;vec3 transformed=vec3(position);
#ifndef PELZ
if(pa.x==22.&&position.z>.025&&position.y>.32&&abs(position.x)<.115){
  float frei=1.-smoothstep(.37,.68,position.y);
  transformed.x+=.007*frei*sin(zeit*4.974+position.y*3.);
  transformed.z+=.004*frei*(1.+sin(zeit*9.948-3.*position.y));
}
if(pa.y==1.&&(pa.x==1.||pa.x==4.)&&abs(position.x)<.24){
  float saum=1.-smoothstep(-.09,.16,position.y);
  transformed.z+=saum*.005*sin(position.x*17.+zeit*4.974+sin(zeit*1.3));
}
#endif
#ifdef PELZ
transformed+=pz.xyz;vPz=pd.xy;
#endif
`).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvNr=normal;').replace('#include <skinning_vertex>','#include <skinning_vertex>\nvFa=fa;vPa=pa;vUw=uw*'+UVS.toFixed(9)+';vAo=pa.z/255.;');
  sh.fragmentShader=(pelz?'#define PELZ\n':'')+KOPF_F+sh.fragmentShader
  .replace('#include <color_fragment>',`
  float borte=0.;float typ=vPa.x;int zone=int(vPa.y+.5);vec3 gr=zone==0?vec3(1.):pal[zone];vec3 tf=vFa.rgb*gr;float feucht=0.;float haarA=1.;float aoF=vAo;float px=length(fwidth(vR));
#ifdef PELZ
  {float d=vPz.x;float ko=h1(floor(vR*2400.));float al=smoothstep(.04,.8,d);al*=mix(mix(smoothstep(-.1,.25,d-ko*.8),1.,smoothstep(.5,.9,d)),.35+.65*d,clamp(px*2400.*.6-.3,0.,1.));haarA=al*vPz.y;tf=gr*(.16+.12*ko);aoF=.45*vAo;}
#else
  if(typ>6.5&&typ<7.5){
    vec3 h=texture2D(hautT,vUw).rgb;
    vec3 v=vec3(abs(vR.x),vR.yz);
    vec2 orbit=(v.xy-auge.xy)/vec2(.022,.014);
    vec2 lip=(v.xy-vec2(.002,.744))/vec2(.034,.010);
    float front=smoothstep(.086,.126,v.z);
    float lid=exp(-dot(orbit,orbit)) * front;
    float lippe=exp(-dot(lip,lip))*front;
    float fleck=rau(vR*122.)-.5;
    float pore=(rau(vR*620.)-.5)*(1.-smoothstep(.0007,.0025,px));
    tf=h*h*gr*vec3(.95,.94,.945)*(1.+.14*fleck+.10*pore);
    tf*=mix(vec3(1.),vec3(.72,.64,.63),lid);
    tf*=mix(vec3(1.),vec3(1.04,.65,.66),lippe);
    feucht=lippe*.8+.24*front*(1.-smoothstep(.0,.024,v.x));
  }
  else if(typ>7.5&&typ<8.5){
    vec3 m=auge*vec3(sign(vR.x),1.,1.);
    vec3 d=normalize(vR-m);
    vec2 q=d.xy-blick+vec2(.036*sign(vR.x),.025);
    float r=length(q),a=atan(q.y,q.x);
    float w=clamp(px*19.,.012,.085);
    float str=.68+.6*rau(vec3(a*12.,r*8.,1.));
    vec3 iq=iris*str*(.75+.65*smoothstep(.14,.32,r));
    iq*=1.-.75*smoothstep(.315,.42,r);
    iq=mix(vec3(.003),iq,smoothstep(.155-w,.155+w,r));
    tf=mix(iq,vec3(.65,.63,.615),smoothstep(.43-w,.43+w,r));
    tf*=1.-.72*smoothstep(.08,.56,d.y);
    tf*=1.-.48*smoothstep(.4,.97,abs(d.x));
    float glanz=length((q-vec2(-.14,.11))*vec2(.87,1.2));
    gSt=(1.-smoothstep(.055,.113+w,glanz))*(1.-smoothstep(.002,.007,px));
  }
  else if(typ>8.5&&typ<9.5){tf=mix(tf,vec3(1.,.70,.22),gold*step(.0,vR.z));if(gold>.5){vec3 q=vR*760.;gId=vec3(h1(floor(q)),h1(floor(q)+3.7),h1(floor(q)+9.1))-.5;gNah=.9;gSt=step(.35,h1(floor(q)+1.3))*(1.-smoothstep(.001,.005,px));tf=mix(tf,vec3(.92,.95,1.),gSt*.55);}}
  // Auf dem unverformten Schnittmuster bleiben Borten und Einsätze beim Tanz fest.

  if(druck.y>.5 && (zone==1||zone==3||zone==4)){
    float x=abs(vR.x), y=vR.y, aa=clamp(px,.001,.018);
    vec3 navy=vec3(.008,.032,.096), goldrand=vec3(1.,.60,.115);
    float panel;
    vec3 farbe;
    if(druck.y<1.5){
      panel=max(x-.121, .19+.76*x-y);
      farbe=vec3(.013,.235,.52);
    }else if(druck.y<2.5){
      panel=abs(y+.92*vR.x-.08)-.118;
      farbe=vec3(.83,.013,.235);
    }else{
      panel=.046-abs(x-.13-.032*cos(y*17.));
      farbe=mix(vec3(.033,.55,.61),vec3(.36,.064,.68),smoothstep(-.4,.39,y));
    }
    if(zone==4)panel=.105-x;
    if(zone==3)panel=abs(y+.57)-.035;
    float rand=min(abs(panel),abs(abs(y-.028)-.031));
    borte=1.-smoothstep(.006,.009+aa,rand);
    float stoff=smoothstep(-aa,aa,panel);
    tf=mix(navy,farbe,stoff);
    float naht=1.-smoothstep(.002,.004+aa,abs(rand-.018));
    tf=mix(tf,goldrand,max(borte,naht*.65));
    float stein=1.-smoothstep(.003,.006+aa,length(mod(vR.xy,.033)-.0165));
    tf+=stein*stoff*.26*(1.-smoothstep(.004,.013,px));
  }
  if(typ<1.5||typ>3.5&&typ<4.5||typ>25.5&&typ<26.5){if(druck.x>=0.&&abs(vUw.x)<.24&&vUw.y>.1&&vUw.y<.70&&zone==1){vec2 q=vec2(vUw.x/.48+.5,(vUw.y-.08)/.62);if(vFa.a<.5)q.x=1.-q.x;q=clamp(q,.004,.996);vec4 b=texture2D(druckT,vec2((druck.x+q.x)/9.,(1.-step(.5,vFa.a)+q.y)/2.));tf=mix(tf,b.rgb*b.rgb,b.a);}tf*=.9+.2*rau(vR*300.);}
  else if(typ>2.5&&typ<3.5){float n=fbm(vR*vec3(30.,14.,30.));float tw=sin((vR.x+vR.y*.6+vR.z)*4200.)*.5+.5;tw=mix(.5,tw,clamp(1.6-px*9000.,0.,1.));tf*=mix(.62,1.32,n)*(.88+.24*tw);float na=smoothstep(.006,.0,abs(abs(vR.x)-.0)-.002)*step(vR.y,.2);tf*=1.-.3*na;tf=mix(tf,tf*1.5+.02,smoothstep(.5,.75,n)*smoothstep(-.6,-.1,vR.y)*.5);}
  else if(typ>5.5&&typ<6.5){vec2 q=vUw*vec2(17.,34.);float s=abs(fract(q.x)-.5);tf*=mix(.75,1.12-s*.9,clamp(1.5-px*900.,0.,1.));}
  if(typ>20.5&&typ<21.5){vec3 q=vR*300.;q.y*=1.15;vec3 ci=floor(q+vec3(.5*mod(floor(q.y),2.),0.,0.));gId=vec3(h1(ci),h1(ci+3.7),h1(ci+9.1))-.5;gNah=clamp(1.7-px*300.*.9,0.,1.);tf*=mix(1.,.45+1.1*(gId.x+.5),.8*gNah);}
  else if(typ>21.5&&typ<22.5){vec3 q=vR*430.;vec3 ci=floor(q);vec3 cf=fract(q)-.5;gId=vec3(h1(ci),h1(ci+3.7),h1(ci+9.1))-.5;gNah=clamp(1.8-px*430.*.8,0.,1.);float st=smoothstep(.62,.50,length(cf))*eis;gSt=st;vec3 di=mix(vec3(.93,.96,1.),.6+.45*cos(6.2831*(gId.y*2.+vec3(0.,.33,.67))),.30);tf=mix(tf,di,mix(.40*eis,st*.80,gNah));}
  else if(typ>22.5&&typ<23.5){float n=fbm(vR*vec3(46.,60.,46.));tf*=.90+.22*n;}
  else if(typ>23.5&&typ<24.5){float a=atan(vR.x,vR.z),ho=vR.y;float n=fbm(vec3(a*2.4,ho*3.2,1.))*.75+.35*sin(ho*11.+a*1.3+sin(a*3.)*.8)*.5+.12;float fr=lampe.x;gBu=smoothstep(.0,.05,fr*1.25-n-.12*(1.-smoothstep(.15,1.0,ho)))*step(.105,ho);tf=mix(tf,vec3(.94,.70,.22)*(.86+.3*n),gBu*.96);}
#endif
  diffuseColor.rgb=tf;
#ifdef PELZ
diffuseColor.a=haarA;if(haarA<.01)discard;
#endif
`)
  .replace('#include <roughnessmap_fragment>',`float roughnessFactor=typ<.5?.55:typ<1.5?.92:typ<2.5?.9:typ<3.5?.86:typ<4.5?.46:typ<5.5?.42:typ<6.5?.95:typ<7.5?.47+.14*rau(vR*160.)-.15*feucht:typ<8.5?.06:typ<9.5?mix(.2,.16,gold):typ<10.5?.17:typ<11.5?.05:typ<12.5?.25:typ<13.5?.6:typ<20.5?.22:typ<21.5?mix(.42,.20,gNah):typ<22.5?mix(.24,mix(.16,.06,gSt),gNah):typ<23.5?.30:typ<24.5?mix(.40,.20,gBu):typ<25.5?.10:.24+.10*rau(vR*90.);
#ifdef PELZ
  roughnessFactor=.62;
#endif
`)
  .replace('#include <metalnessmap_fragment>',`float metalnessFactor=typ>9.5&&typ<10.5?1.:typ>8.5&&typ<9.5?gold*.95:typ>20.5&&typ<21.5?.88:typ>21.5&&typ<22.5?.96:0.;if(typ>17.5&&typ<18.5){roughnessFactor=.24;metalnessFactor=.55;}metalnessFactor=mix(metalnessFactor,.77,borte);roughnessFactor=mix(roughnessFactor,.23,borte);`)
  .replace('#include <emissivemap_fragment>',`if(typ>7.5&&typ<8.5)totalEmissiveRadiance+=vec3(1.5,1.6,1.85)*gSt;else if(typ>15.5&&typ<16.5)totalEmissiveRadiance+=tf*lampe.z*2.5;else if(typ>16.5&&typ<17.5)totalEmissiveRadiance+=lampF;else if(typ>18.5&&typ<19.5)totalEmissiveRadiance+=tf*lampe.x;else if(typ>19.5&&typ<20.5)totalEmissiveRadiance+=tf*lampe.y;else if(typ>24.5&&typ<25.5)totalEmissiveRadiance+=tf*.10;`)
  .replace('#include <normal_fragment_maps>',`
#ifndef PELZ
  {float hh=hoehe(typ,vR);float nah=clamp(2.2-px*(typ>1.5&&typ<2.5?400.:typ>3.5&&typ<4.5?260.:typ>5.5&&typ<6.5?500.:1500.),0.,1.);vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);vec2 dh=vec2(dFdx(hh),dFdy(hh))*nah;vec3 r1=cross(sy,normal),r2=cross(normal,sx);float de=dot(sx,r1)*faceDirection;vec3 g=sign(de)*(dh.x*r1+dh.y*r2);vec3 nn=abs(de)*normal-g;normal=dot(nn,nn)>1e-20?normalize(nn):normal;}
#endif
`)
  .replace('#include <lights_fragment_begin>',`
#ifndef PELZ
  if(typ>20.5&&typ<22.5||typ>8.5&&typ<9.5&&gold>.5){vec3 ti=(typ<21.5&&typ>20.5?.42:1.15)*gId*(typ>21.5?max(gSt,.12):1.);normal=normalize(normal+mat3(viewMatrix)*ti*max(gNah,.35));}
  if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;vec3 b=vec3(fbm(vR*38.),fbm(vR*38.+7.),fbm(vR*38.+13.))-.5;normal=normalize(normal+mat3(viewMatrix)*b*.55*k);}
#endif
#include <lights_fragment_begin>`)
  .replace('#include <aomap_fragment>',`
  {vec3 wn=inverseTransformDirection(normal,viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));float ao=aoF;reflectedLight.indirectDiffuse+=e*material.diffuseColor*.31831*ao;reflectedLight.indirectSpecular*=mix(ao,1.,.25)*smoothstep(.0,.5,aoF);reflectedLight.directSpecular*=smoothstep(.0,.45,aoF);
  float rand=pow(1.-saturate(dot(normal,geometryViewDir)),3.5);
  if(typ>6.5&&typ<7.5){// Warmes Streulicht am Rand, Glanz nur auf feuchten Stellen.
    reflectedLight.indirectDiffuse+=e*vec3(.029,.011,.007)*ao*(.65+rand);
    // Weicher Aufheller nahe der Kamera. Streulicht fällt seitlich warm aus.
    float weich=smoothstep(-.25,.88,dot(normal,normalize(vec3(.38,.28,.92))));
    reflectedLight.indirectDiffuse+=material.diffuseColor*ao*(vec3(.115,.126,.163)*weich+vec3(.17,.052,.022)*rand);
    reflectedLight.directDiffuse*=vec3(.97,.968,.97);
    reflectedLight.directSpecular*=.68+.38*feucht;
    reflectedLight.indirectSpecular*=.62+.48*feucht;}
  else if(typ>.5&&typ<3.5||typ>5.5&&typ<6.5){reflectedLight.indirectDiffuse+=e*rand*.10*ao*(.3+tf);}
#ifndef PELZ
  else if(typ>20.5&&typ<22.5){float fl=dot(geometryViewDir,normalize(gId+1e-3))*9.+gId.x*31.+zeit*.55;float bl=pow(max(0.,sin(fl*6.2831)),typ<21.5?70.:46.)*step(.35,gId.z+.5);reflectedLight.directSpecular+=(typ<21.5?tf*3.+1.2:vec3(2.4))*bl*(typ<21.5?1.:max(gSt,1.-gNah))*(e*.8+vec3(.18));reflectedLight.indirectDiffuse+=e*tf*.19*ao;}
  else if(typ>22.5&&typ<24.5){float k=typ<23.5?1.:gBu;reflectedLight.indirectDiffuse+=e*tf*.16*k;reflectedLight.directDiffuse+=reflectedLight.directDiffuse*vec3(.12,.05,.0)*k;}
#endif
}
`);
}
// Haut-Licht: weicher Schattenverlauf mit rotem Saum
const HAUTLICHT=s=>s.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );',`float dRoh=dot(geometryNormal,directLight.direction);float dotNL=saturate(dRoh);`);
export const mats=new Set();
export function stoffMaterial(o,pelz){
  const m=new T.MeshPhysicalMaterial({roughness:.8,metalness:0,envMapIntensity:1,side:T.FrontSide,specularIntensity:.8});if(pelz){m.transparent=true;m.depthWrite=false;m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2}
  const u={blick:{value:new T.Vector2()},pal:{value:o.pal},hautT:{value:o.haut},druckT:{value:o.druckT},druck:{value:new T.Vector2(o.druck??-1,0)},auge:{value:o.auge||new T.Vector3(.029,.8225,.13)},zeit:LICHT.zeit,sh:LICHT.sh,hautD:{value:0},iris:{value:o.iris||new T.Color(.12,.055,.02)},gold:{value:o.gold||0},eis:{value:o.eis??1},lampe:{value:o.lampe||new T.Vector3(6,3,1)},lampF:{value:o.lampF||new T.Color(8,7.6,7)}};
  m.onBeforeCompile=s=>einbau(s,u,pelz);m.customProgramCacheKey=()=>pelz?'pelz':'stoff';m.userData.u=u;mats.add(m);return m}
// ---- Geometrie eines oder mehrerer Teile zusammenfügen
function geo(namen,o={}){
  let n=0,f=0;for(const k of namen){n+=K.teile[k].n;f+=K.teile[k].f}
  const p=new Float32Array(n*3),nr=new Int8Array(n*4),bi=new Uint8Array(n*4),bg=new Uint8Array(n*4),fa=new Uint8Array(n*4),pa=new Uint8Array(n*4),uv=new Int16Array(n*2),ix=n>65535?new Uint32Array(f*3):new Uint16Array(f*3);let a=0,b=0;const pz=o.pelz&&new Int16Array(n*4),pd=o.pelz&&new Uint8Array(n*4);
  for(const k of namen){const t=K.teile[k],sicht=sicht_(t);{const s=sicht(Int16Array,t.p,t.n*4);for(let i=0;i<t.n;i++)for(let k=0;k<3;k++)p[(a+i)*3+k]=s[i*4+k]*t.s}nr.set(sicht(Int8Array,t.nr,t.n*4),a*4);bi.set(sicht(Uint8Array,t.bi,t.n*4),a*4);bg.set(sicht(Uint8Array,t.bg,t.n*4),a*4);fa.set(sicht(Uint8Array,t.fa,t.n*4),a*4);pa.set(sicht(Uint8Array,t.pa,t.n*4),a*4);uv.set(sicht(Int16Array,t.uv,t.n*2),a*2);if(pz){pz.set(sicht(Int16Array,t.pz,t.n*4),a*4);pd.set(sicht(Uint8Array,t.pd,t.n*4),a*4)}
    if(k.startsWith('kappe_')){
      for(let j=3*a;j<3*(a+t.n);j+=3){
        const vorne=T.MathUtils.smoothstep(p[j+2],.055,.19);
        p[j+1]+=.007+.022*vorne;
        if(k!=='kappe_f'){
          p[j]*=1.05;
          p[j+2]=.05+1.095*(p[j+2]-.05);
        }
      }
    }
    if(/^(kette_|panzer_)/.test(k)){
      for(let j=3*a;j<3*(a+t.n);j+=3){
        const vorn=T.MathUtils.smoothstep(p[j+2],.015,.105);
        p[j+2]+=vorn*(k.startsWith('panzer')?.017:.013);
        const kragen=T.MathUtils.smoothstep(p[j+1],.6,.655);
        p[j+2]+=.027*kragen*T.MathUtils.smoothstep(p[j+2],0,.062);
        p[j]*=1.045+kragen*.06;
      }
    }
    const q=t.n<65536?sicht(Uint16Array,t.i,t.f*3):sicht(Uint32Array,t.i,t.f*3);for(let i=0;i<q.length;i++)ix[b+i]=q[i]+a;a+=t.n;b+=q.length}
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(nr,4,true));g.setAttribute('skinIndex',new T.BufferAttribute(bi,4));g.setAttribute('skinWeight',new T.BufferAttribute(bg,4,true));g.setAttribute('fa',new T.BufferAttribute(fa,4,true));g.setAttribute('pa',new T.BufferAttribute(pa,4));g.setAttribute('uw',new T.BufferAttribute(uv,2));g.setIndex(new T.BufferAttribute(ix,1));
  if(pz){const q=new Float32Array(n*4);for(let i=0;i<n*4;i++)q[i]=i%4===3?pz[i]/32767:pz[i]/32767*.06;g.setAttribute('pz',new T.BufferAttribute(q,4));g.setAttribute('pd',new T.BufferAttribute(pd,4,true))}
  if(o.morph){const P=[],N=[];for(let w=0;w<6;w++){const d=new Float32Array(n*3),e=new Float32Array(n*3);let a=0;for(const nm of namen){const t=K.teile[nm],sicht=sicht_(t);if(t.mo){const [x,y]=Object.values(t.mo)[w],s=sicht(Int16Array,x,t.n*4),r=sicht(Int8Array,y,t.n*4);for(let i=0;i<t.n;i++)for(let k=0;k<3;k++){d[(a+i)*3+k]=s[i*4+k]/32767*.06;e[(a+i)*3+k]=r[i*4+k]/127}}a+=t.n}P.push(new T.BufferAttribute(d,3));N.push(new T.BufferAttribute(e,3))}g.morphAttributes.position=P;g.morphAttributes.normal=N;g.morphTargetsRelative=true}
  g.boundingSphere=new T.Sphere(new T.Vector3(0,.05,0),1.3);return g}
const cache=new Map(),geoC=(l,o)=>{const k=l.join()+JSON.stringify(o||0);if(!cache.has(k))cache.set(k,geo(l,o));return cache.get(k)};
export function skelett(GE=K.gelenk){const b=K.knochen.map((n,i)=>{const q=new T.Bone();q.name=n;const e=K.eltern[i],p=GE[i],v=e<0?[0,0,0]:GE[e];q.position.set(p[0]-v[0],p[1]-v[1],p[2]-v[2]);return q});b.forEach((q,i)=>{const e=K.eltern[i];if(e>=0)b[e].add(q)});return b}
const INVS=new Map();
// o: kopf, teile[], pelze[], pal(8 Farben: -,oben,hose,schuh,hut,haar,haut), haut(Textur), druck, iris, gold, morph, groesse
export function figur(o){
  const g=new T.Group(),GE=o.frau?K.frau.gelenk:K.gelenk,bones=skelett(GE);g.add(bones[0]);bones[0].updateMatrixWorld(true);if(!INVS.has(GE))INVS.set(GE,bones.map(b=>b.matrixWorld.clone().invert()));const INV_=INVS.get(GE),sk=new T.Skeleton(bones,INV_);
  const mat=stoffMaterial(o),netze=[],mach=(ge,m,sch=true)=>{const s=new T.SkinnedMesh(ge,m);s.bindMode='attached';s.bind(sk,new T.Matrix4());s.frustumCulled=false;s.castShadow=sch;s.receiveShadow=true;g.add(s);netze.push(s);return s};
  let kopf=null,nah=[];const g_=t=>K.teile[t+'_g']?t+'_g':t;if(o.morph){kopf=mach(geoC(['kopf_'+o.kopf],{morph:1}),mat,false);kopf.morphTargetInfluences=[0,0,0,0,0,0];nah=[kopf,mach(geoC(o.teile),mat,false)]}
  const fern=mach(geoC([g_('kopf_'+o.kopf),...o.teile.map(g_)]),mat);
  if(o.pelze?.length){const pm=stoffMaterial(o,1);const h=mach(geoC(o.pelze,{pelz:1,morph:o.morph}),pm,false);if(kopf)h.morphTargetInfluences=kopf.morphTargetInfluences}
  g.scale.setScalar(o.groesse||1);return{g,b:bones,INV:INV_,nah,fern,schritt:o.frau?K.frau.schritt:1,hub:o.frau?K.frau.hub:0,kopf,sk,netze,mat,o,KI,basis:bones.map(b=>b.position.clone())}}
export function ding(name,o={}){const m=o.mat||stoffMaterial({pal:o.pal||Array.from({length:8},()=>new T.Color(1,1,1)),haut:o.haut,druckT:o.druckT,druck:-1,...o});if(o.lack){m.clearcoat=1;m.clearcoatRoughness=.03}const s=new T.Mesh(geoC([name]),m);s.castShadow=s.receiveShadow=true;return s}
// ---- Bewegung
const qa=new T.Quaternion(),qb=new T.Quaternion(),v3=new T.Vector3();
export function clipAuf(f,name,t,w=1,fuss=true){const c=C.c[name],m=C.k.length;let u=t*C.fps;u=((u%(c.n-1))+(c.n-1))%(c.n-1);const i=Math.floor(u),r=u-i;
  for(let k=0;k<m;k++){const a=(i*m+k)*4,b=((i+1)*m+k)*4;qa.set(c.Q[a],c.Q[a+1],c.Q[a+2],c.Q[a+3]).normalize();qb.set(c.Q[b],c.Q[b+1],c.Q[b+2],c.Q[b+3]).normalize();qa.slerp(qb,r);const q=f.b[k].quaternion;if(w>=1)q.copy(qa);else q.slerp(qa,w)}
  const X=c.X,e=8/32767;v3.set((X[i*3]*(1-r)+X[i*3+3]*r)*e,(X[i*3+1]*(1-r)+X[i*3+4]*r)*e,(X[i*3+2]*(1-r)+X[i*3+5]*r)*e);if(!fuss){v3.x=v3.z=0}v3.multiplyScalar(f.schritt);v3.y+=f.hub;const p=f.b[0].position;if(w>=1)p.copy(v3);else p.lerp(v3,w);return c.d}
// Hände: Beugung je Finger [Daumen, Zeige, Mittel, Ring, Klein], 0 gestreckt, 1 Faust
// Handfläche und Finger im lokalen Ruheskelett ausrichten.
const basisHand={};
export function handLage(s,richtung){
  if(!basisHand[s]){
    const ursprung=new T.Vector3(...K.gelenk[KI[s==='L'?'LeftHand':'RightHand']]);
    const finger=k=>new T.Vector3(...K.gelenk[KI[k+'.'+s]]).sub(ursprung);
    const y=finger('finger3-3').normalize(),x=finger('finger1-3').multiplyScalar(s==='L'?-1:1);
    const z=new T.Vector3().crossVectors(x,y).normalize();
    basisHand[s]=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x.crossVectors(y,z),y,z)).invert();
  }
  return richtung.multiply(basisHand[s]);
}
const HAND={faust:[.75,1,1,1,1],offen:[.05,.06,.06,.08,.1],locker:[.3,.35,.42,.5,.55],zeig:[.7,.02,1,1,1],hoernli:[.8,.03,1,1,.03],drei:[.9,.03,.03,.03,1],peace:[.9,.03,.03,1,1],griff:[.55,.72,.75,.78,.8],shaka:[.0,1,1,1,.02],daumen:[-.15,1,1,1,1],latte:[.35,.55,.58,.6,.65]};export const HAENDE=Object.keys(HAND);
const achsen={};
function achse(s){if(achsen[s])return achsen[s];const P=n=>new T.Vector3(...K.gelenk[KI[n]]),E=n=>new T.Vector3(...K.ende[KI[n]]),h=P(s==='L'?'LeftHand':'RightHand'),z=P('finger2-1.'+s).sub(h),k=P('finger5-1.'+s).sub(h),n=new T.Vector3().crossVectors(z,k).normalize();if(s==='L')n.negate();/* Handrücken */const o={};for(let f=1;f<6;f++)for(let g=1;g<4;g++){const nm='finger'+f+'-'+g+'.'+s,d=E(nm).sub(P(nm)).normalize();const a=new T.Vector3().crossVectors(d,n).normalize();if(f===1){const q=z.clone().add(k).normalize();a.crossVectors(d,q.clone().addScaledVector(n,-.35)).normalize().negate()}o[f+'-'+g]=a}return achsen[s]=o}
export function hand(f,s,form,w=1){const h=typeof form==='string'?HAND[form]:form,A=achse(s);for(let i=1;i<6;i++)for(let g=1;g<4;g++){const b=f.b[KI['finger'+i+'-'+g+'.'+s]],x=h[i-1]*(i===1?[.5,.7,.8][g-1]:[1.35,1.75,1.15][g-1]);qa.setFromAxisAngle(A[i+'-'+g],-x);if(i>1&&g===1&&(form==='peace'||form==='offen'||form==='drei')){qb.setFromAxisAngle(new T.Vector3(0,s==='L'?1:-1,0),(3-i)*.08);qa.premultiply(qb)}b.quaternion.slerp(qa,w)}}

// Punkt in der geschlossenen Faust, dort sitzen Stangen und Griffe
const gp={},gv=new T.Vector3();
export function griff(f,s,ziel=new T.Vector3()){if(!gp[s]){const P=n=>new T.Vector3(...K.gelenk[KI[n]]),h=P(s==='L'?'LeftHand':'RightHand'),z=P('finger2-1.'+s).sub(h),k=P('finger5-1.'+s).sub(h),n=new T.Vector3().crossVectors(z,k).normalize();if(s==='L')n.negate();gp[s]=z.add(k).multiplyScalar(.5*.92).addScaledVector(n,-.030)}const b=f.b[KI[s==='L'?'LeftHand':'RightHand']];b.updateWorldMatrix(true,false);return ziel.copy(gp[s]).applyMatrix4(b.matrixWorld)}
