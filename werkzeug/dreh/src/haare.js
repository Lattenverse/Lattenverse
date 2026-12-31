// Einzelne Haarsträhnen: Bänder zur Kamera, mindestens einen Bildpunkt breit, Licht nach Marschner (Karis-Näherung)
import * as T from 'three';
import{K,KI,LICHT}from'./figur.js';
let H=null,D=null;
export async function ladeHaare(weg,fort,entpacke,name='haare'){const [j,b]=await Promise.all([fetch(weg+name+'.json').then(r=>r.json()),fetch(weg+name+(entpacke?'.bin.gz':'.bin')).then(r=>r.arrayBuffer())]);let d=b;if(entpacke){const y=entpacke(new Uint8Array(b));d=y.buffer.slice(y.byteOffset,y.byteOffset+y.byteLength)}H??={};for(const k in j)H[k]={...j[k],D:d};fort?.(name)}
const zz=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const cache=new Map();
function straehnen(name,teil){const key=name+teil;if(cache.has(key))return cache.get(key);const e=H[name],D=e.D,K_=e.K,n=Math.floor(e.n*teil),r=zz(name.length*977+e.n),m=e.m,
  P=new Int16Array(D,e.p,e.n*3),L=new Uint8Array(D,e.l,e.n),Q=new Int16Array(D,e.q,e.g*3),O=new Int16Array(D,e.o,e.g*(K_-1)*3),J=e.j!==undefined?new Uint8Array(D,e.j,e.n):null,MO=e.mo!==undefined?new Int8Array(D,e.mo,e.n*18):null;
  const B=2048,tx=(z,t=T.FloatType)=>{const h=Math.ceil(z/B),a=new Float32Array(B*h*4),q=new T.DataTexture(a,B,h,T.RGBAFormat,t);q.needsUpdate=true;q.magFilter=q.minFilter=T.NearestFilter;return[a,q]},[a,tp]=tx(n*K_),[mo,tm]=MO?tx(n*6):[null,null];
  // Leitsträhnen in ein Gitter legen, damit die Nachbarsuche schnell bleibt
  const kq=.25/32767,ko=.6/32767,gz=.016,git=new Map(),gp=new Float32Array(e.g*3);for(let i=0;i<e.g;i++){for(let k=0;k<3;k++)gp[i*3+k]=Q[i*3+k]*kq+m[k];const s=`${Math.floor(gp[i*3]/gz)},${Math.floor(gp[i*3+1]/gz)},${Math.floor(gp[i*3+2]/gz)}`;(git.get(s)||git.set(s,[]).get(s)).push(i)}
  const kl=1-e.b,zw=new Float32Array(3);
  for(let i=0;i<n;i++){const x=P[i*3]*kq+m[0],y=P[i*3+1]*kq+m[1],z=P[i*3+2]*kq+m[2],l=L[i]/255;let b=[[-1,9],[-1,9],[-1,9]];const X=Math.floor(x/gz),Y=Math.floor(y/gz),Z=Math.floor(z/gz);
    for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let w=-1;w<2;w++){const q=git.get(`${X+u},${Y+v},${Z+w}`);if(q)for(const g of q){const d=(gp[g*3]-x)**2+(gp[g*3+1]-y)**2+(gp[g*3+2]-z)**2;if(d<b[0][1]){b=[[g,d],b[0],b[1]]}else if(d<b[1][1]){b=[b[0],[g,d],b[1]]}else if(d<b[2][1])b[2]=[g,d]}}
    if(b[0][0]<0)b[0][0]=0;b=b.filter(q=>q[0]>=0);let sw=0;const w=b.map(q=>{const u=1/(q[1]+4e-6);sw+=u;return u}),g0=b[0][0],hs=((g0*7919)%997)/997,rn=r(),j1=r()-.5,j2=r()-.5,j3=r()-.5,frei=r()<(e.f??.05);
    for(let k=0;k<K_;k++){const o=(i*K_+k)*4,t=k/(K_-1);let ox=0,oy=0,oz=0;if(k){for(let q=0;q<b.length;q++){const s=(b[q][0]*(K_-1)+k-1)*3,u=w[q]/sw*ko;ox+=O[s]*u;oy+=O[s+1]*u;oz+=O[s+2]*u}
        const s=(g0*(K_-1)+k-1)*3,le=Math.hypot(ox,oy,oz),q_=Math.min(1,t/.4),c=frei?0:kl*q_*q_*(3-2*q_),jt=(frei?.5:.30*e.b+.03)*le*t,en=e.r??.28;ox=ox*l+j1*jt;oy=oy*l+j2*jt;oz=oz*l+j3*jt;ox+=(gp[g0*3]+O[s]*ko*l+(x-gp[g0*3])*en-x-ox)*c;oy+=(gp[g0*3+1]+O[s+1]*ko*l+(y-gp[g0*3+1])*en-y-oy)*c;oz+=(gp[g0*3+2]+O[s+2]*ko*l+(z-gp[g0*3+2])*en-z-oz)*c}
      a[o]=x+ox;a[o+1]=y+oy;a[o+2]=z+oz;a[o+3]=k===0?rn:k===1?(J?J[i]/255:0):k===2?hs:l}
    if(mo)for(let k=0;k<6;k++)for(let c=0;c<3;c++)mo[(i*6+k)*4+c]=MO[(k*e.n+i)*3+c]/127*.03}
  const s=Math.max(4,Math.min(14,Math.round((K_-1)*2+(e.locke[1]||0)*3))),g=new T.InstancedBufferGeometry(),p=new Float32Array((s+1)*2*3),ix=[];for(let k=0;k<=s;k++){p.set([k/s,-1,0,k/s,1,0],k*6);if(k<s)ix.push(k*2,k*2+1,k*2+2,k*2+1,k*2+3,k*2+2)}g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(p.length).fill(.577),3));g.setIndex(ix);g.instanceCount=n;g.boundingSphere=new T.Sphere(new T.Vector3(),1e4);
  const q={g,tp,tm,n,e};cache.set(key,q);return q}
const PF=`uniform highp sampler2D tP;uniform highp sampler2D tM;uniform float mo[6];uniform int K_;uniform mat4 HK;uniform mat4 HJ;uniform mat4 HB;uniform vec4 stil;uniform vec2 pxh;uniform vec4 sway;uniform float lang;uniform vec3 mit;varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;
vec4 pk(int i,int k){int j=i*K_+k;return texelFetch(tP,ivec2(j%2048,j/2048),0);}
vec3 kurve(int i,float t,out vec3 ta){float u=t*float(K_-1);int k=min(int(u),K_-2);float f=u-float(k);vec3 b=pk(i,k).xyz,c=pk(i,k+1).xyz,a=k>0?pk(i,k-1).xyz:b*2.-c,d=k<K_-2?pk(i,k+2).xyz:c*2.-b;ta=.5*((c-a)+2.*(2.*a-5.*b+4.*c-d)*f+3.*(3.*b-3.*c+d-a)*f*f);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-3.*c+d-a)*f*f*f);}
`;
const BEL=`varying vec3 vT;varying vec4 vH;varying vec3 vAus;varying float vW;uniform vec3 farbe;uniform float dunkel;uniform float dichte;uniform vec3 sh[9];
float gau(float b,float x){return exp(-.5*x*x/(b*b))/(sqrt(6.2831853)*b);}
vec3 hF;float hAo;
vec3 haarS(vec3 L,vec3 V,vec3 T,vec3 C,float schat){float tl=clamp(dot(T,L),-1.,1.),tv=clamp(dot(T,V),-1.,1.),lv=dot(L,V);float cd=cos(.5*abs(asin(tv)-asin(tl)));vec3 Lp=L-tl*T,Vp=V-tv*T;float cp=dot(Lp,Vp)*inversesqrt(dot(Lp,Lp)*dot(Vp,Vp)+1e-4),ch=sqrt(clamp(.5+.5*cp,0.,1.)),su=tl+tv;vec3 S=vec3(0.);float b=.20;
 S+=gau(b*1.0,su+.07)*.25*ch*(.046+.954*pow(1.-sqrt(clamp(.5+.5*lv,0.,1.)),5.))*1.6;
 float n_=1.19/cd+.36*cd;float a=1./n_;float h=ch*(1.+a*(.6-.8*cp));float f=.046+.954*pow(1.-cd*sqrt(clamp(1.-h*h,0.,1.)),5.);vec3 Tp=pow(C,vec3(.5*sqrt(max(1.-(h*a)*(h*a),0.))/cd));S+=gau(b*.5,su-.035)*exp(-3.65*cp-3.98)*(1.-f)*(1.-f)*Tp*schat;
 f=.046+.954*pow(1.-cd*.5,5.);Tp=pow(C,vec3(.8/cd));S+=gau(b*2.,su-.14)*exp(17.*cp-16.78)*(1.-f)*(1.-f)*f*Tp*2.2;
 vec3 n=normalize(V-T*tv);float w=(dot(normalize(mix(n,vAus,.55)),L)+1.)/(4.*3.14159);w*=w*6.;float lu=dot(C,vec3(.3,.59,.11));S+=sqrt(C)*w*pow(C/max(lu,1e-3),vec3(1.-schat*.5))*.40;return S;}
`;
export function haarNetz(name,f,farbe,o={}){const q=straehnen(name,o.teil??1),e=q.e;const m=new T.MeshPhysicalMaterial({side:T.DoubleSide,roughness:.5,metalness:0,envMapIntensity:0});
  const u={tP:{value:q.tp},tM:{value:q.tm||q.tp},mo:{value:[0,0,0,0,0,0]},K_:{value:e.K},HK:{value:new T.Matrix4()},HJ:{value:new T.Matrix4()},HB:{value:new T.Matrix4()},stil:{value:new T.Vector4(e.w/1000,e.locke[0],e.locke[1],e.b)},pxh:{value:new T.Vector2(1,1)},sway:{value:new T.Vector4()},lang:{value:e.brust||0},mit:{value:new T.Vector3(e.m[0],e.m[1]-.02,e.m[2]-.02)},farbe:{value:farbe},dunkel:{value:e.d},dichte:{value:e.s??1.5},sh:LICHT.sh};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const mor=q.tm?'for(int k=0;k<6;k++)if(abs(mo[k])>.003){int j=i_*6+k;p0+=mo[k]*texelFetch(tM,ivec2(j%2048,j/2048),0).xyz;}':'';
    s.vertexShader=PF+s.vertexShader.replace('#include <beginnormal_vertex>',`int i_=gl_InstanceID;float t_=position.x;vec3 ta;vec3 wu=pk(i_,0).xyz;vec3 p0=kurve(i_,t_,ta);float rn=pk(i_,0).w,ki=pk(i_,1).w,hs=pk(i_,2).w;
 if(stil.y>0.){vec3 ac=normalize(pk(i_,K_-1).xyz-wu+vec3(1e-5)),qa=normalize(cross(ac,vec3(.31,.2,.93))),qb=cross(ac,qa);float ph=6.2831*(hs*7.+rn*.035+t_*stil.z*(.8+.4*fract(hs*13.)))*(fract(hs*31.)>.5?1.:-1.),am=stil.y*smoothstep(0.,.30,t_)*(.7+.6*fract(hs*17.))*(.86+.28*rn);p0+=am*(cos(ph)*qa+sin(ph)*qb);ta+=am*6.2831*stil.z*(-sin(ph)*qa+cos(ph)*qb);}
 ${mor}
 mat4 M=HK*(1.-ki)+HJ*ki;if(lang>0.){float w=smoothstep(.12,.62,t_)*lang;M=M*(1.-w)+HB*w;}vec4 wp=M*vec4(p0,1.);vec3 wt=mat3(M)*ta;if(lang>0.){float s=t_*t_;wp.xyz+=sway.xyz*s;wt+=2.*t_*sway.xyz;}vec3 aus=normalize(mat3(HK)*(wu-mit));vec3 ob=wp.xyz;vec4 vp=viewMatrix*wp;vec3 vt=normalize(mat3(viewMatrix)*wt+vec3(1e-6));vec3 se=cross(vt,normalize(vp.xyz));se=normalize(se+vec3(1e-6));float pp=-vp.z*pxh.x,wb=stil.x*(1.-.65*t_*t_)*(.8+.4*rn),br=max(wb,pp*pxh.y);vW=wb/br;vT=vt;vH=vec4(t_,rn,hs,1.);vAus=mat3(viewMatrix)*aus;vec3 objectNormal=aus;`)
    .replace('#include <begin_vertex>','vec3 transformed=ob;').replace('#include <project_vertex>','vec4 mvPosition=vp;mvPosition.xyz+=se*position.y*br*.5;gl_Position=projectionMatrix*mvPosition;');
    s.fragmentShader=BEL+s.fragmentShader.replace('#include <color_fragment>',`hF=farbe*(.79+.35*vH.y+.26*(vH.z-.5))*dunkel;hF=clamp(mix(hF,hF*vec3(1.28,1.02,.84),vH.x*vH.x*.5),vec3(.0016),vec3(.93));hAo=mix(.16,1.,smoothstep(.0,.85,vH.x));diffuseColor.rgb=hF;`).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vAus);vec3 nonPerturbedNormal=normal;float faceDirection=1.;').replace('#include <normal_fragment_maps>','')
    .replace('#include <lights_physical_pars_fragment>',`#include <lights_physical_pars_fragment>
void RE_Direct_Haar(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){vec3 L=directLight.direction;float no=dot(normalize(vAus),L),vor=smoothstep(-.6,.30,no),tief=exp(-(1.-vH.x)*dichte/max(.30,no*.8+.25))*vor;reflectedLight.directDiffuse+=directLight.color*haarS(L,geometryViewDir,normalize(vT),hF,tief)*tief;}
#undef RE_Direct
#define RE_Direct RE_Direct_Haar
`).replace('#include <aomap_fragment>',`{vec3 wn=inverseTransformDirection(normalize(vAus),viewMatrix);vec3 e=max(vec3(0.),sh[0]*.886227+2.*.511664*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x)+2.*.429043*(sh[4]*wn.x*wn.y+sh[5]*wn.y*wn.z+sh[7]*wn.x*wn.z)+sh[6]*(.743125*wn.z*wn.z-.247708)+.429043*sh[8]*(wn.x*wn.x-wn.y*wn.y));vec3 vd=normalize(vViewPosition);float gl=sqrt(max(0.,1.-pow(dot(normalize(vT),vd),2.)));reflectedLight.indirectDiffuse=e*(sqrt(hF)*hF*.55+hF*.25+.010*gl)*hAo;reflectedLight.indirectSpecular=vec3(0.);}`)};
  m.customProgramCacheKey=()=>'haar'+(q.tm?1:0);
  const s=new T.Mesh(q.g.clone(),m);s.geometry.instanceCount=q.n;s.frustumCulled=false;s.receiveShadow=true;s.castShadow=false;s.matrixAutoUpdate=false;s.renderOrder=1;s.userData={u,q};return s}
const tmp=new T.Vector3(),sicht=new T.Vector3();
// je Bild: Knochen übernehmen, Anzahl nach Abstand
// Die Spitzen folgen dem Kopf verzögert. Ein impliziter Feder-Dämpfer bleibt
// auch bei unregelmässigen Bildzeiten stabil. Beim Schnitt keine Altlasten.
function nachlauf(s,u,zeit,kopf){
  const a=s.userData.feder??={punkt:new T.Vector3(),weg:new T.Vector3(),v:new T.Vector3(),t:-1};
  const dt=zeit.sp-a.t;
  const p=tmp.set(.0,.075,-.075).applyMatrix4(kopf.matrixWorld);
  if(a.sz!==zeit.schnitt||dt<0||dt>.16){
    a.weg.setScalar(0);a.v.setScalar(0);
  }else if(dt>0){
    a.weg.x+=.66*(a.punkt.x-p.x);
    a.weg.z+=.45*(a.punkt.z-p.z);
    a.v.addScaledVector(a.weg,-dt*115).multiplyScalar(1/(1+dt*12+115*dt*dt));
    a.weg.addScaledVector(a.v,dt).clampLength(0,.071);
  }
  a.punkt.copy(p);a.t=zeit.sp;a.sz=zeit.schnitt;
  u.sway.value.set(a.weg.x,a.weg.lengthSq()*1.1,a.weg.z,0);
}
export function haarBild(f,cam,h,guete=1,zeit){for(const s of f.haare||[]){s.visible=f.g.visible;if(!s.visible)continue;const{u,q}=s.userData,b=f.b;
  sicht.setFromMatrixPosition(b[KI.Head].matrixWorld).applyMatrix4(cam.matrixWorldInverse);
  const halb=-sicht.z/cam.projectionMatrix.elements[5],rand=u.lang.value?.75:.32;
  if(sicht.z>rand||Math.abs(sicht.x)>halb*cam.aspect+rand||Math.abs(sicht.y)>halb+rand){
    s.visible=false;continue;
  }
  const setz=(m,k)=>{b[k].updateWorldMatrix(true,false);m.multiplyMatrices(b[k].matrixWorld,f.INV[k])};setz(u.HK.value,KI.Head);setz(u.HJ.value,KI.jaw);if(u.lang.value){setz(u.HB.value,KI.Spine1);if(zeit)nachlauf(s,u,zeit,b[KI.Head])}if(f.kopf)for(let i=0;i<6;i++)u.mo.value[i]=f.kopf.morphTargetInfluences[i];
  tmp.setFromMatrixPosition(b[KI.Head].matrixWorld);const d=Math.max(.15,tmp.distanceTo(cam.position)),px=2*Math.tan(cam.fov*Math.PI/360)/h;u.pxh.value.set(px,u.lang.value?.93:.80);const wp=u.stil.value.x/(px*d);s.geometry.instanceCount=Math.max(60,Math.floor(q.n*Math.min(1,Math.max(.035,wp*3.6*guete))))}}
