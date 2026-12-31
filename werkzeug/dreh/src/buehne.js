// Kulissen: Geometrie mit gebackenem Licht in drei Gruppen, die zur Musik gefärbt und gemischt werden
import * as T from 'three';
export const GRUPPEN={value:[new T.Color(),new T.Color(),new T.Color()]};// Farbe und Stärke je Lichtgruppe
export const KEGEL={value:Array.from({length:4},()=>new T.Vector4())};
export const SPIEGEL={bild:{value:null},an:{value:0},groesse:{value:new T.Vector2(1,1)}};export const FUSS={value:Array.from({length:14},()=>new T.Vector4(0,0,0,0))};export const DUNST={value:new T.Vector4(.02,.025,.04,.018)};export const ZEIT={value:0};export const LED={value:1};
// Kachelbares Rauschen: R fein, G Flecken, B Risse, A grob
export function rauschTextur(n=512){const c=(p)=>{const a=new Float32Array(p*p);for(let i=0;i<p*p;i++)a[i]=Math.random();return(x,y)=>{x*=p;y*=p;const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const q=(i,j)=>a[((i%p+p)%p)+((j%p+p)%p)*p];return (q(i,j)*(1-u)+q(i+1,j)*u)*(1-v)+(q(i,j+1)*(1-u)+q(i+1,j+1)*u)*v}};
  const L=[4,8,16,32,64,128,256].map(c),d=new Uint8Array(n*n*4),fb=(x,y,a,b)=>{let s=0,g=0;for(let k=a;k<b;k++){const w=.55**(k-a);s+=L[k](x,y)*w;g+=w}return s/g};for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/n,v=y/n,i=(y*n+x)*4;d[i]=255*fb(u,v,4,7);d[i+1]=255*fb(u,v,2,6);const r=Math.abs(fb(u+.02*L[4](u,v),v,1,5)-.5)*2;d[i+2]=255*Math.min(1,r*7);d[i+3]=255*fb(u,v,0,3)}
  const t=new T.DataTexture(d,n,n);t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
async function lichtkarte(weg,n,N){const cv=document.createElement('canvas');cv.width=cv.height=N;const g=cv.getContext('2d',{willReadFrequently:true}),o=new Uint8Array(N*N*4);for(let k=0;k<3;k++){const b=await createImageBitmap(await(await fetch(weg+'licht_'+n+k+'.webp')).blob());g.drawImage(b,0,0,N,N);b.close();const d=g.getImageData(0,0,N,N).data;for(let y=0;y<N;y++){const s=(N-1-y)*N*4,z=y*N*4;for(let x=0;x<N;x++)o[z+x*4+k]=d[s+x*4]}}
  const t=new T.DataTexture(o,N,N);t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
const VK=`attribute vec2 au;attribute vec2 al;attribute vec4 ac;attribute vec2 am;varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;`;
const FK=`varying vec2 vAu;varying vec2 vAl;varying vec4 vAc;flat varying vec2 vAm;varying vec3 vW;varying vec3 vWn;uniform sampler2D lk;uniform vec3 lkM;uniform vec3 gr[3];uniform sampler2D ra;uniform sampler2D at;uniform sampler2D sp;uniform float spAn;uniform vec2 spG;uniform vec4 fuss[14];uniform vec4 kegel[4];uniform vec4 dunst;uniform float zeit;uniform float led;uniform float naess;
vec4 R(vec2 p){return texture2D(ra,p);}
vec2 wuv(){vec3 a=abs(vWn);return a.y>.6?vW.xz:a.x>a.z?vec2(vW.z,vW.y):vW.xy;}
`;
export async function ladeSatz(weg,name,info,o){const {gunzipSync}=o;const d=gunzipSync(new Uint8Array(await(await fetch(weg+'satz_'+name+'.bin.gz')).arrayBuffer())).buffer,k=info[name],n=k.n,g=new T.BufferGeometry(),q=new Int16Array(d,k.p,n*4),p=new Float32Array(n*3);for(let i=0;i<n;i++)for(let a=0;a<3;a++)p[i*3+a]=q[i*4+a]*k.s;
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(d,k.nr,n*4),4,true));g.setAttribute('au',new T.BufferAttribute(new Float32Array(d,k.u,n*2),2));g.setAttribute('al',new T.BufferAttribute(new Uint16Array(d,k.l,n*2),2,true));g.setAttribute('ac',new T.BufferAttribute(new Uint8Array(d,k.c,n*4),4,true));g.setAttribute('am',new T.BufferAttribute(new Uint8Array(d,k.m,n*2),2));g.setIndex(new T.BufferAttribute(new Uint32Array(d,k.i,k.f*3),1));
  const m=new T.MeshStandardMaterial({roughness:.8,metalness:0,envMapIntensity:.8}),u={lk:{value:await lichtkarte(weg,name,o.N)},lkM:{value:new T.Vector3(...k.M)},gr:GRUPPEN,ra:{value:o.ra},at:{value:o.at},sp:SPIEGEL.bild,spAn:SPIEGEL.an,spG:SPIEGEL.groesse,fuss:FUSS,kegel:KEGEL,dunst:DUNST,zeit:ZEIT,led:LED,naess:{value:o.naess??1}};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=VK+"\n"+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvAu=au;vAl=al;vAc=ac;vAm=am;vW=(modelMatrix*vec4(transformed,1.)).xyz;vWn=normal;');
    s.fragmentShader=FK+"\n"+s.fragmentShader.replace('#include <color_fragment>',`
  int M=int(vAm.x+.5),G=int(vAm.y+.5);vec2 w=wuv();vec3 f=vAc.rgb;float hell=1.+vAc.a*3.;float ro=.8,me=0.,ho=0.;vec3 em=vec3(0.);float nass=0.,spi=0.;vec4 r1=R(w*.37),r2=R(w*.071+.31),r3=R(w*1.9);
  if(M==1){float k=r3.r*.6+r1.r*.4;f=vec3(.050,.050,.054)*(.55+.95*k)*(.7+.6*r2.g);f=mix(f,f*.45,smoothstep(.18,.04,r1.b)*.7);nass=smoothstep(.40,.60,r2.a*.65+r1.a*.35)*naess;ho=(k-.5)*.006*(1.-nass);ro=mix(.78,.06,nass);f*=mix(1.,.45,nass);spi=mix(.12,1.,nass);}
  else if(M==2){f*=vec3(.46,.455,.45)*(.62+.5*r1.g+.22*(r3.r-.5));f*=1.-.35*smoothstep(.2,.0,r2.b);float s=smoothstep(.55,.8,R(vec2(w.x*.5,w.y*.05)).g)*step(.3,abs(1.-abs(vWn.y)));f*=1.-.4*s;ho=(r3.r-.5)*.002;ro=.86;}
  else if(M==3){f*=.62*(.86+.22*r1.g);f=mix(f,vec3(.16,.08,.04),smoothstep(.74,.86,r1.g*.6+r2.g*.4)*.6);ro=.36+.2*r1.g;me=.15;}
  else if(M==4){vec2 q=w/vec2(.30,.15);float ze=floor(q.y);q.x+=.5*mod(ze,2.);vec2 c=fract(q),id=floor(q);float fu=smoothstep(.0,.035,min(c.x*2.,c.y)*.5)*smoothstep(.0,.035,min((1.-c.x)*2.,1.-c.y)*.5);float z=fract(sin(dot(id,vec2(12.98,78.23)))*43758.5);f*=.74*mix(.32,.88+.16*z,fu)*(.75+.35*r1.g);f*=1.-.5*smoothstep(1.1,.1,vW.y)*r2.g;float ab=step(.988,z)*fu;f=mix(f,vec3(.22,.2,.18),ab);ho=fu*.003+z*.0009;ro=mix(.8,.12+.10*r1.r,fu*(1.-ab));}
  else if(M==5){f=vec3(.012,.014,.018);ro=.05;}
  else if(M==6){vec2 q=vAu/vec2(1.05,.52);float ze=floor(q.y);q.x+=.5*mod(ze,2.);vec2 c=fract(q);float fu=smoothstep(0.,.03,min(min(c.x*2.,(1.-c.x)*2.),min(c.y,1.-c.y)));float z=fract(sin(dot(floor(q),vec2(12.98,78.23)))*43758.5);f*=vec3(.52,.44,.34)*(.62+.45*r1.g+.2*(r3.r-.5))*(.86+.2*z)*mix(.5,1.,fu);f*=1.-.45*smoothstep(.45,.75,R(vec2(w.x*.35,w.y*.04)).g);ho=fu*.006+(r3.r-.5)*.004;ro=.88;}
  else if(M==7){f*=.55*(.85+.25*r1.g);ro=.28+.2*r1.r;me=.85;}
  else if(M==8){vec4 a=texture2D(at,vAu);if(vAu.x>.9985)a=vec4(vec3(.92),1.-.55*smoothstep(.45,.75,r1.g));if(a.a<.02)discard;f=a.rgb*a.rgb*f;diffuseColor.a=a.a;f*=.75+.35*r1.g;ro=.5;em=a.rgb*a.rgb*(hell-1.)*1.3*led;}
  else if(M==9){vec2 q=w/vec2(.8,.8),c=fract(q);float fu=smoothstep(.0,.014,min(min(c.x,1.-c.x),min(c.y,1.-c.y)));float z=fract(sin(dot(floor(q),vec2(12.98,78.23)))*43758.5);f*=vec3(.30,.30,.31)*mix(.35,.84+.2*z,fu)*(.62+.5*r1.g+.3*(r3.r-.5));f=mix(f,vec3(.42,.32,.02)*(.6+.5*r1.g),0.);nass=smoothstep(.42,.62,r2.a*.6+r1.a*.4)*naess;ho=(r3.r*.0025+fu*.003)*(1.-nass);ro=mix(.62,.05,nass);f*=mix(1.,.5,nass);spi=mix(.22,1.,nass);}
  else if(M==10){f=vec3(.018);ro=.35;}
  else if(M==11){vec3 V=normalize(vW-cameraPosition);vec2 q=w*vec2(.9,.55)+V.xy*.35;float in_=.35+.65*R(q*.22).g;float vor=smoothstep(.45,.5,R(q*vec2(.31,.02)+.4).g);em=vAc.rgb*in_*mix(1.,.45,vor)*1.15*led;f=vec3(.01);ro=.06;}
  else if(M==12){float k=R(w*1.3).r;f=vec3(.17,.155,.14)*(.25+1.2*k)*(.7+.5*r2.g);ho=k*.05;ro=.95;}
  else if(M==13){float k=R(vec2(w.x*.2,w.y*3.)).g;f*=vec3(.34,.20,.10)*(.6+.7*k);ro=.55;}
  else if(M==0){em=vec3(7.);f=vec3(.8);}
  if(M==1||M==9){
    // Wasser bleibt in Poren und Fugen stehen. Hohe Stellen trocknen schneller.
    float mulde=smoothstep(.46,.60,r1.a*.52+r2.a*.38+r3.g*.10);
    nass=mix(nass,mulde*naess,.38);
    float kies=(r3.r-.50)*(1.-.85*nass);
    f*=1.+.26*kies;ro=clamp(ro+.09*kies,.065,.88);
    spi=mix(spi,.055+.91*nass,.45);
    if(M==9){
      float rand=abs(vW.x);
      float fuge=smoothstep(2.5,3.35,rand);
      f*=1.-.45*fuge*r2.g;
      if(naess<.83){
        float leit=1.-smoothstep(.09,.107,abs(rand-2.57));
        float steg=1.-smoothstep(.018,.035,abs(fract((rand-2.57)*18.)-.5)*.075);
        f=mix(f,vec3(.59,.55,.43)*(.66+.3*r3.r),leit*(.53+.44*steg));
        ho+=leit*steg*.0025;spi*=1.-leit*.65;
      }
    }
  }
  if(M==6){
    float kante=fract(vW.y*1.76);
    float ritze=1.-smoothstep(.003,.025,min(kante,1.-kante));
    float abrieb=1.-smoothstep(0.,1.5,vW.y);
    f*=1.-.42*ritze-.40*abrieb*r1.g;
    ho-=.003*ritze;
  }
  if(M==4){
    float kalk=smoothstep(.55,.82,R(vW.zy*vec2(.8,.06)).g);
    f*=1.-kalk*.21;ro+=kalk*.15;
  }
  diffuseColor.rgb=f;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=ro;').replace('#include <metalnessmap_fragment>','float metalnessFactor=me;')
    .replace('#include <normal_fragment_maps>',`{vec3 vp=-vViewPosition;vec3 sx=dFdx(vp),sy=dFdy(vp);float na=clamp(1.4-length(sx)*60.,0.,1.);vec2 dh=vec2(dFdx(ho),dFdy(ho))*na;vec3 r1_=cross(sy,normal),r2_=cross(normal,sx);float de=dot(sx,r1_)*faceDirection;vec3 g_=sign(de)*(dh.x*r1_+dh.y*r2_);vec3 nn=abs(de)*normal-g_;normal=dot(nn,nn)>1e-20?normalize(nn):normal;}`)
    .replace('#include <emissivemap_fragment>',`totalEmissiveRadiance+=M==8?em:em*(G==0?gr[0]:G==1?gr[1]:gr[2]);`)
    .replace('#include <aomap_fragment>',`{vec3 l=texture2D(lk,vAl).rgb;l=l*l*lkM;vec3 E=l.r*gr[0]+l.g*gr[1]+l.b*gr[2];float sch=1.;if(vWn.y>.5)for(int i=0;i<14;i++){vec4 b=fuss[i];if(b.w>0.){vec2 dd=vW.xz-b.xy;float r=dot(dd,dd)/(b.z*b.z);
    sch*=1.-b.w*(.62*exp(-r)+.38*exp(-.29*r));}}
  if((M==1||M==9)&&vWn.y>.65){
    for(int j=0;j<4;j++){
      vec4 spot=kegel[j];
      vec2 delta=vW.xz-spot.xy;
      float d2=dot(delta,delta)*spot.z;
      vec3 licht=gr[1+(j%2)]*spot.w;
      E+=licht*(.62*exp(-d2*1.84)+.11*exp(-d2*.4));
    }
  }
  reflectedLight.directDiffuse*=sch;
  reflectedLight.directSpecular*=sch;
  reflectedLight.indirectDiffuse+=E*material.diffuseColor*sch;reflectedLight.indirectSpecular*=min(1.,dot(E,vec3(.5))+.05)*sch;
  if(spi>0.&&spAn>.5){vec2 s=gl_FragCoord.xy/spG;s.x=1.-s.x;vec2 vz=(vec2(r1.g,r1.r)-.5)*.018+(vec2(R(w*.9).g,R(w*.9+.5).g)-.5)*.012;float ra_=.48+ro*4.6;vec3 sb=textureLod(sp,s+vz*vec2(.6,1.6),ra_).rgb*.6+textureLod(sp,s+vz*vec2(.6,1.6)+vec2(0.,.012),ra_+1.).rgb*.4;float co=saturate(dot(geometryNormal,geometryViewDir));float fr=.035+.965*pow(1.-co,4.2);reflectedLight.indirectSpecular=mix(reflectedLight.indirectSpecular,vec3(0.),spi);totalEmissiveRadiance+=sb*fr*spi*sch*mix(.78,1.32,nass);}}`)
    .replace('#include <opaque_fragment>',`#include <opaque_fragment>
  {float de=length(vW-cameraPosition);float a=1.-exp(-de*dunst.w*(.7+.6*R(vW.xz*.03+zeit*.01).a));gl_FragColor.rgb=mix(gl_FragColor.rgb,dunst.rgb,a);}`)};
  m.customProgramCacheKey=()=>'satz';m.transparent=false;m.polygonOffset=false;
  const s=new T.Mesh(g,m);s.receiveShadow=true;s.matrixAutoUpdate=false;s.name=name;return s}

// Einmal pro Kulisse. Schilder und Zifferblatt sind kleine lokale Texturen.
export function bahnhof(sa){
  function schild(parent,w,h,x,y,z,zeichnen,n=512){
    const cv=document.createElement('canvas');cv.width=n;cv.height=Math.ceil(n*h/w);
    zeichnen(cv.getContext('2d'),n,cv.height);
    const karte=new T.CanvasTexture(cv);karte.colorSpace=T.SRGBColorSpace;
    const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:karte,alphaTest:.45}));
    a.position.set(x,y,z);parent.add(a);return a;
  }
  function rahmen(g,w,h,grund,rand){
    g.fillStyle=grund;g.fillRect(0,0,w,h);
    g.strokeStyle=rand;g.lineWidth=2;g.strokeRect(4,4,w-8,h-8);
    g.textBaseline='middle';g.textAlign='center';
  }
  schild(sa.v,8.45,1.24,0,10.05,-13.53,(g,w,h)=>{
    const gold=g.createLinearGradient(0,0,0,h);
    gold.addColorStop(0,'#977042');gold.addColorStop(.42,'#ffeab0');gold.addColorStop(1,'#bf8338');
    rahmen(g,w,h,'#191923','#916539');g.fillStyle=gold;g.font='bold 76px serif';
    for(const [i,l] of [...'LUZERN'].entries())g.fillText(l,w/2+(i-2.5)*110,h*.55);
    for(const x of [90,w-90]){g.beginPath();g.arc(x,h/2,9,0,Math.PI*2);g.fill()}
  },768);
  schild(sa.u,2.46,.41,0,2.49,-8.4,(g,w,h)=>{
    rahmen(g,w,h,'#06132c','#748595');g.fillStyle='#fefbdf';g.font='bold 34px sans-serif';
    g.fillText('↑   Gleise   1 – 7',w*.35,h/2+2);
    g.fillStyle='#ffcf70';g.fillText('See  →',w*.81,h/2+2);
    g.fillStyle='#8192ab';g.fillRect(w*.63,10,2,h-20);
  });
  const metall=new T.MeshStandardMaterial({metalness:.36,roughness:.43,color:0x40526a});
  function halter(parent,x,y,z,h){
    const m=new T.Mesh(new T.BoxGeometry(.033,h,.055),metall);
    m.position.set(x,y,z);parent.add(m);
  }
  halter(sa.u,-.91,2.805,-8.4,.25);halter(sa.u,.91,2.805,-8.4,.25);
  halter(sa.p,-1.48,3.93,-5.68,1.02);
  const uhr=schild(sa.p,.91,.91,-1.48,3.04,-5.68,(g,w)=>{
    const kreis=(r,farbe)=>{g.fillStyle=farbe;g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.fill()};
    g.translate(w/2,w/2);kreis(125,'#091021');kreis(119,'#807f75');kreis(113,'#f2e7c8');
    for(let i=0;i<60;i++){
      g.fillStyle='#122033';g.fillRect(-1.5,-105,3,i%5?7:17);g.rotate(Math.PI/30);
    }
    g.font='bold 26px sans-serif';g.textAlign='center';g.textBaseline='middle';
    for(let i=1;i<=12;i++)g.fillText(i,72*Math.sin(i*Math.PI/6),-72*Math.cos(i*Math.PI/6));
    for(const [winkel,l] of [[-.86,54],[.85,85]]){
      g.save();g.rotate(winkel);g.fillRect(-4,-l,8,l+9);g.restore();
    }
    kreis(8,'#122033');
  },256);
  const zeiger=new T.Mesh(new T.PlaneGeometry(.009,.41).translate(0,.14,.004),new T.MeshBasicMaterial({color:0x8e532a}));
  uhr.add(zeiger);
  return t=>{zeiger.rotation.z=-t*Math.PI/30};
}

// Schatten unter dem Wagen und unmittelbar unter jedem Reifen.
export function wagenSchatten(auto){
  const sch=new T.Mesh(new T.PlaneGeometry(3.8,6.8),new T.ShaderMaterial({
    depthWrite:false,transparent:true,
    vertexShader:'varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:`varying vec2 st;
      void main(){
        vec2 a=abs(st);
        float kern=length(max(a-vec2(.77,1.85),0.));
        vec2 d=vec2(a.x-.86,abs(st.y+.05)-1.47);
        float reifen=exp(-dot(d,d)*34.);
        float w=.70*(1.-smoothstep(.0,.85,kern))+.39*reifen;
        gl_FragColor=vec4(.002,.002,.007,min(w,.96));
      }`
  }));
  sch.position.y=.008;sch.rotation.x=-Math.PI/2;sch.renderOrder=2;auto.add(sch);
}
