// Klischees: lila Becher, Butter, Geldregen, Champagner, Pumpgun, Fahnenwald, Glitzern, Michelle
import * as T from 'three';import * as F from './figur.js';import * as B from './buehne.js';
const{sin,cos,PI,abs,min,max,floor}=Math,kl=(x,a=0,b=1)=>x<a?a:x>b?b:x,mix=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=kl((x-a)/(b-a));return x*x*(3-2*x)},hs=n=>{const s=sin(n*127.1+311.7)*43758.5453;return s-floor(s)},UP=new T.Vector3(0,1,0);
export function extra(h){const{sz,D,ding,cam,Z,G,puls,puls2,welt,armIK,stell,X,M,MI,FL,stufe,rauchT,schwenk,requ,lin,W,P,hell,druckT,auto,AU}=h;
  // ---- eigener Schein: 100 Latte
  const note=(()=>{const c=document.createElement('canvas');c.width=512;c.height=232;const g=c.getContext('2d');const l=g.createLinearGradient(0,0,512,232);l.addColorStop(0,'#cfe6d2');l.addColorStop(.5,'#e9efd8');l.addColorStop(1,'#bfdcc6');g.fillStyle=l;g.fillRect(0,0,512,232);g.strokeStyle='#3f8a5c';g.lineWidth=1;for(let k=0;k<26;k++){g.globalAlpha=.35;g.beginPath();for(let x=0;x<=512;x+=8){const y=116+sin(x*.03+k*.24)*(20+k*3.4);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.globalAlpha=1;g.lineWidth=8;g.strokeStyle='#22603c';g.strokeRect(12,12,488,208);g.lineWidth=2;g.strokeRect(22,22,468,188);g.fillStyle='#f3f6e8';g.beginPath();g.ellipse(256,116,74,84,0,0,7);g.fill();g.stroke();g.fillStyle='#22603c';const x=256,y=118,s=78;g.beginPath();g.moveTo(x-s*.42,y-s*.5);g.lineTo(x+s*.42,y-s*.5);g.lineTo(x+s*.3,y+s*.62);g.lineTo(x-s*.3,y+s*.62);g.fill();g.beginPath();g.roundRect(x-s*.5,y-s*.7,s,s*.2,4);g.fill();g.fillStyle='#e9efd8';g.fillRect(x-s*.38,y-s*.12,s*.76,s*.34);g.fillStyle='#22603c';g.font='900 60px "Dela Gothic One",Impact,sans-serif';g.textAlign='center';for(const q of [88,424])g.fillText('100',q,92);g.font='900 26px "Dela Gothic One",Impact,sans-serif';for(const q of [88,424])g.fillText('LATTE',q,186);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
  const zusatzlicht=(m,k='bild')=>{m.onBeforeCompile=s=>{s.uniforms.sh=F.LICHT.sh;s.fragmentShader='uniform vec3 sh[9];\n'+s.fragmentShader.replace('#include <aomap_fragment>',`{vec3 wn=inverseTransformDirection(normal,viewMatrix);reflectedLight.indirectDiffuse+=max(vec3(0.),sh[0]*.886+1.023*(sh[1]*wn.y+sh[2]*wn.z+sh[3]*wn.x))*material.diffuseColor*.32;}`)};m.customProgramCacheKey=()=>k;return m};
  const teil=(n,mt,g,ro)=>{const m=new T.InstancedMesh(g,mt,n);m.geometry.setAttribute('s',new T.InstancedBufferAttribute(new Float32Array(Array.from({length:n*4},(_,i)=>hs(i*1.37+n))),4));m.frustumCulled=false;m.renderOrder=ro;m.visible=false;sz.add(m);return m};
  // Geldregen
  const geld=teil(stufe?300:130,new T.ShaderMaterial({side:T.DoubleSide,uniforms:{ze:{value:0},t:{value:note},li:{value:new T.Color()},m:{value:new T.Vector3()},an:{value:1}},vertexShader:'attribute vec4 s;uniform float ze;uniform float an;uniform vec3 m;varying vec2 u;varying float n;varying float sh;void main(){u=uv;float l=ze*(.62+s.y*.36);vec3 p=m+vec3((s.x-.5)*11.+sin(ze*1.5+s.w*20.)*.32,5.2-mod(l+s.z*5.4,5.4),(s.w-.5)*9.+cos(ze*1.2+s.x*20.)*.32);float a=ze*(1.6+s.x*3.4)+s.y*9.,b=ze*(1.+s.w*2.4)+s.z*9.;vec3 q=vec3(position.xy*vec2(.235,.107),0.);q.z=.016*cos(position.x*3.1416*1.4+ze*6.*(s.y-.3)+s.x*6.);q=mat3(cos(b),0.,-sin(b),0.,1.,0.,sin(b),0.,cos(b))*(mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*q);n=abs(cos(a)*cos(b));sh=.6+.4*sin(position.x*5.+a);gl_Position=projectionMatrix*viewMatrix*vec4(p+q*step(s.z*.999,an),1.);}',fragmentShader:'varying vec2 u;varying float n;varying float sh;uniform sampler2D t;uniform vec3 li;void main(){vec3 c=texture2D(t,u).rgb;gl_FragColor=vec4(c*li*(.55+1.25*pow(max(n,0.),1.6))*sh,1.);}'}),new T.PlaneGeometry(1,1,5,1),2);
  const faecherG=(()=>{const p=[],u=[],ix=[];const n=9;for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*1.75,z=(i-n/2)*.0016;for(let k=0;k<=6;k++)for(const e of [-1,1]){const y=.012+k/6*.150,x=e*.0345,b=.010*sin(k/6*PI);const o=p.length/3;p.push(x*cos(a)+y*sin(a),y*cos(a)-x*sin(a),z+b);u.push(k/6,e*.5+.5);if(k<6&&e===-1){ix.push(o,o+1,o+2,o+1,o+3,o+2)}}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g})();
  const noteM=zusatzlicht(new T.MeshStandardMaterial({map:note,side:T.DoubleSide,roughness:.8}));const faecher=[0,1,2,3].map(()=>{const m=new T.Mesh(faecherG,noteM);m.castShadow=true;m.visible=false;sz.add(m);return m});
  // Bündel für die Geldberge
  const bG=new T.BoxGeometry(.165,.028,.075),bM=[1,1,0,0,1,1].map(k=>k?zusatzlicht(new T.MeshStandardMaterial({color:lin(.42,.50,.40),roughness:.9})):noteM),berg=new T.InstancedMesh(bG,bM,70);berg.castShadow=berg.receiveShadow=true;berg.frustumCulled=false;berg.visible=false;sz.add(berg);{const m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();let i=0;for(let y=0;y<5&&i<70;y++){const r=4-y;for(let a=-r;a<=r;a++)for(let b=-1;b<=1;b++){if(i>=70||abs(b)>1-(y>3))continue;q.setFromEuler(e.set(0,(hs(i)-.5)*.35,0));m.compose(new T.Vector3(a*.172+(hs(i+5)-.5)*.02,.014+y*.0285,b*.082+(hs(i+9)-.5)*.012),q,new T.Vector3(1,1,1));berg.setMatrixAt(i++,m)}}berg.count=i}
  // Butterscheiben fliegen
  const sch=ding('butterscheibe');const bs=new T.InstancedMesh(sch.geometry,sch.material,48);bs.castShadow=true;bs.frustumCulled=false;bs.visible=false;sz.add(bs);
  // Funken aus der Sprühkerze
  const spr=teil(stufe?320:140,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{ze:{value:0},x:{value:[new T.Vector3(0,-9,0),new T.Vector3(0,-9,0),new T.Vector3(0,-9,0)]}},vertexShader:'attribute vec4 s;uniform float ze;uniform vec3 x[3];varying float a;varying vec2 u;vec3 ort(float l){int k=int(s.z*2.999);vec3 v=vec3((s.x-.5)*.9,1.9+s.y*1.5,(s.w-.5)*.9);float t=l*.42;return x[k]+v*t-vec3(0.,3.4*t*t,0.);}void main(){u=uv;float l=fract(s.w*7.3+s.x+ze*2.3);vec4 c=viewMatrix*vec4(ort(l),1.),d=viewMatrix*vec4(ort(l+.03),1.);vec2 r=normalize(d.xy-c.xy+1e-5);float L=length(d.xy-c.xy)+.004;c.xy+=r*position.y*L*1.3+vec2(-r.y,r.x)*position.x*.0055;a=(1.-l*l);gl_Position=projectionMatrix*c;}',fragmentShader:'varying float a;varying vec2 u;void main(){gl_FragColor=vec4(vec3(9.,6.2,3.)*a*(1.-abs(u.x*2.-1.)),1.);}'}),new T.PlaneGeometry(1,1),9);
  // Funkeln auf dem Schmuck
  const NG=22,gl=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexShader:'varying vec2 u;varying vec3 f;void main(){u=uv*2.-1.;f=instanceColor;vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float s=length(instanceMatrix[0].xyz);c.xy+=position.xy*s;c.z+=.035;gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying vec3 f;void main(){float d=length(u);vec2 q=abs(u);float a=exp(-d*11.)*1.3+.55*exp(-q.x*46.)*exp(-q.y*4.5)+.55*exp(-q.y*46.)*exp(-q.x*4.5);a*=1.-smoothstep(.75,1.,d);gl_FragColor=vec4(f*a,1.);}'}),NG);gl.instanceColor=new T.InstancedBufferAttribute(new Float32Array(NG*3),3);gl.frustumCulled=false;gl.renderOrder=10;sz.add(gl);
  // Qualm vom Reifen
  const NQ=stufe?22:10,qu=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:rauchT},f:{value:new T.Color()}},vertexShader:'attribute vec4 d;varying vec2 u;varying float a;void main(){vec4 c=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);float q=cos(d.x),s=sin(d.x);c.xy+=mat2(q,s,-s,q)*position.xy*d.y;u=uv;a=d.z*smoothstep(.15,.9,-c.z);gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;varying float a;uniform sampler2D t;uniform vec3 f;void main(){float k=texture2D(t,u).a*a;gl_FragColor=vec4(f*(.55+.7*u.y),k);}'}),NQ);qu.geometry.setAttribute('d',new T.InstancedBufferAttribute(new Float32Array(NQ*4),4));qu.frustumCulled=false;qu.renderOrder=6;qu.visible=false;sz.add(qu);
  // ---- Requisiten in mehreren Stücken
  const lk={lampe:new T.Vector3(1,1,1)};for(let i=0;i<5;i++)ding('lila','lila'+i);for(let i=0;i<3;i++)ding('champ','champ'+i);for(const n of ['flasche','pumpe','pumpe_v','butter','butterstapel','butterfaecher','teller'])ding(n);ding('riese','riese',{lampe:new T.Vector3(0,1,1)});for(let i=3;i<=10;i++)ding('stange','stange'+i);
  // Makroaufnahme. Der Strahl beschleunigt, verjüngt sich und trifft neben den Eiswürfeln auf.
  const fluss=new T.Group(),saft=new T.MeshPhysicalMaterial({
    color:lin(.21,.012,.46),roughness:.13,metalness:.08,clearcoat:1,clearcoatRoughness:.08,
    emissive:lin(.026,.002,.07),side:T.DoubleSide});
  // Langgezogene Reflexe der Lichtleisten auf der gewölbten Oberfläche.
  saft.onBeforeCompile=sh=>{
    sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
      float fres=pow(1.-abs(dot(geometryNormal,geometryViewDir)),2.3);
      vec3 ref=reflect(-geometryViewDir,normal);
      float band=1.-smoothstep(.015,.16,abs(ref.x-.44));
      outgoingLight+=vec3(.19,.038,.29)*fres+vec3(.49,.36,.70)*band*band;
      #include <opaque_fragment>`);
  };
  const schatten=new T.Mesh(new T.PlaneGeometry(.128,.128),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{},
    vertexShader:'varying vec2 st;void main(){st=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec2 st;void main(){float d=length(st-vec2(.08,.0));gl_FragColor=vec4(.014,.004,.024,.79*(1.-smoothstep(.32,.96,d)));}'}));
  schatten.rotation.x=-PI/2;fluss.add(schatten);
  const strahl=new T.Mesh(new T.CylinderGeometry(1,1,1,12,26,true),saft);
  const tropfen=new T.InstancedMesh(new T.SphereGeometry(1,7,5),saft,16);
  const ringe=Array.from({length:2},()=>new T.Mesh(new T.TorusGeometry(1,.052,6,32),saft));
  fluss.add(strahl,tropfen,...ringe);fluss.visible=false;sz.add(fluss);
  strahl.frustumCulled=tropfen.frustumCulled=false;
  const pos=strahl.geometry.attributes.position,ruhen=pos.array.slice(),tmp=new T.Matrix4();
  let glas;
  function giessen(o,becher){
    if(!glas){
      const ge=becher.geometry=becher.geometry.clone(),a=ge.attributes;
      const eis=[],spiegel=[];
      for(let i=0;i<a.position.count;i++){
        const t=a.pa.getX(i);
        if(t===11)eis.push(i);
        if(t===25)spiegel.push(i);
      }
      glas={p:a.position,alt:a.position.array.slice(),eis,spiegel};
    }
    const {p,alt,eis,spiegel}=glas,t=Z.t,hub=.007*Z.k;
    for(const i of spiegel)p.setY(i,alt[i*3+1]+hub);
    for(const i of eis){
      const x=alt[i*3],a=t*9+x*180;
      p.setXYZ(i,x+.0018*sin(a),alt[i*3+1]+hub+.0016*sin(a+2),alt[i*3+2]+.001*cos(a));
    }
    p.needsUpdate=true;fluss.visible=true;schatten.position.copy(becher.position);schatten.position.y-=.051;
    const y=becher.position.y+.048+hub,fall=o.y-y,zeit=Math.sqrt(2*fall/9.81);
    const vx=(.022+.004*sin(7*t))/zeit;
    for(let i=0;i<pos.count;i++){
      const u=.5-ruhen[3*i+1],a=Math.sqrt(u+.012)-.10954;
      const w=t*20-9*a,r=.006*(1.-.50*a)*(1.+.095*sin(w)+.055*sin(1.8*w));
      pos.setXYZ(i,o.x+vx*zeit*a+r*ruhen[i*3],o.y-fall*u,o.z+r*ruhen[i*3+2]+.001*sin(w*.75));
    }
    pos.needsUpdate=true;strahl.geometry.computeVertexNormals();
    const x=o.x+vx*zeit;
    ringe.forEach((r,i)=>{
      const u=(t*3+i*.5)%1;
      r.rotation.x=-PI/2;r.position.set(x,y+.00055,o.z);
      r.scale.setScalar(.004+u*.022);r.scale.z*=1-u*.85;
    });
    for(let i=0;i<16;i++){
      const u=(hs(i+9)+t*(3+hs(i+3)))%1,a=i*2.4,d=.004+u*.018;
      const r=(.0007+.001*hs(i+1))*(1-u*.6);
      tmp.makeScale(r,1.45*r,r).setPosition(x+d*cos(a),y+u*(1-u)*(.028+.037*hs(i+2)),o.z+d*sin(a));
      tropfen.setMatrixAt(i,tmp);
    }
    tropfen.instanceMatrix.needsUpdate=true;
  }
  const schild=(()=>{const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');g.clearRect(0,0,512,256);g.fillStyle='#f6c012';g.font='400 210px Dreh,Impact,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('DEA',256,136);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t})();
  let kappe=null;if(MI){kappe=new T.Mesh(new T.CylinderGeometry(.0925,.0965,.044,20,1,true,-.42,.84),zusatzlicht(new T.MeshStandardMaterial({map:schild,transparent:true,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2})));const J=F.K.frau.gelenk[F.KI.Head];kappe.position.set(0-J[0],.728-J[1],.0135-J[2]);kappe.rotation.x=-.20;MI.b[F.KI.Head].add(kappe);kappe.frustumCulled=false}
  const v=(x,y,z)=>new T.Vector3(x,y,z),ry=f=>f.g.rotation.y,or=(f,n)=>v(0,0,0).setFromMatrixPosition(welt(f,n).matrixWorld),dr=(f,q)=>q.applyAxisAngle(UP,ry(f)),pol=(f,s,y=-1)=>dr(f,v(s==='Left'?.7:-.7,y,-.15));
  let nl=0,nc=0,nf=0,nb=0,ng=0,nfa=0;const m4=new T.Matrix4(),q0=new T.Quaternion(),nul=new T.Matrix4().makeScale(0,0,0);
  const A={
    // Becher in der Hand: vor der Brust, auf den Schlag anheben
    lila(f,s='Left',o={}){if(!f.g.visible||nl>4)return;const S=s==='Left'?1:-1,hoch=o.hoch?.20:0,p=or(f,'Neck').add(dr(f,v(S*(o.x??.23),-.17+hoch+.035*sin(Z.s*PI)+(o.y||0),o.z??.30)));armIK(f,s,p,pol(f,s),o.w??.96);F.hand(f,s[0],'latte');f.g.updateMatrixWorld(true);const q=D['lila'+nl++],g=F.griff(f,s[0],v(0,0,0));q.visible=true;q.position.copy(g).add(v(0,.012,0));q.rotation.set(.10*sin(Z.s*PI/2),ry(f),.10*sin(Z.s*PI)*S)},
    champ(f,s='Right',o={}){if(!f.g.visible||nc>2)return;const S=s==='Left'?1:-1,p=or(f,'Neck').add(dr(f,v(S*.27,.30+.05*sin(Z.s*PI),.20)));armIK(f,s,p,pol(f,s,-.3),.97);F.hand(f,s[0],'griff');f.g.updateMatrixWorld(true);const q=D['champ'+nc],g=F.griff(f,s[0],v(0,0,0));q.visible=true;q.rotation.set(.10,ry(f),-S*.12+.10*sin(Z.s*PI/2),'YXZ');q.position.copy(g).add(v(0,-.215,0).applyEuler(q.rotation));spr.visible=true;spr.material.uniforms.x.value[nc++].set(.004,.40,0).applyEuler(q.rotation).add(q.position)},
    faecher(f,s='Right',o={}){if(!f.g.visible||nf>3)return;const S=s==='Left'?1:-1,we=sin(Z.s*PI),p=or(f,'Neck').add(dr(f,v(S*(.20+.05*we),-.02+.03*we,.30)));armIK(f,s,p,pol(f,s),.96);F.hand(f,s[0],'griff');f.g.updateMatrixWorld(true);const q=faecher[nf++];q.visible=true;q.position.copy(F.griff(f,s[0],v(0,0,0)));q.rotation.set(-.15,ry(f)-S*.15,-S*.10+.28*we,'YXZ')},
    pumpe(f,o={}){if(!f.g.visible)return;const ph=sm(.0,.12,Z.s%2)*(1-sm(.12,.34,Z.s%2)),ri=dr(f,v(.42+.05*sin(Z.s*PI/2),1,.28)).normalize(),p=or(f,'Neck').add(dr(f,v(-.17,-.30,.27)));armIK(f,'Right',p,pol(f,'Right',-.4),1);F.hand(f,'R','griff');f.g.updateMatrixWorld(true);const g=F.griff(f,'R',v(0,0,0)),a=D.pumpe,b=D.pumpe_v;q0.setFromUnitVectors(v(0,0,1),ri);a.visible=b.visible=true;a.quaternion.copy(q0);b.quaternion.copy(q0);const off=v(0,-.030,-.075).applyQuaternion(q0);a.position.copy(g).sub(off);b.position.copy(a.position).addScaledVector(ri,-.075*ph);armIK(f,'Left',v(0,.0,.325).applyQuaternion(q0).add(b.position),pol(f,'Left'),1);F.hand(f,'L','griff');const bl=o.schuss&&Z.s%4<.35?1-(Z.s%4)/.35:0;if(bl>0&&ng<NG)A.funkel(v(0,.052,.72).applyQuaternion(q0).add(a.position),1.1*bl,lin(26*bl,15*bl,6*bl))},
    // Butter wie ein Bündel Cash: Telefon am Ohr
    butterTelefon(f){
      const h=or(f,'Head'),w=.006*sin(Z.s*PI);
      const b=D.butterstapel;b.visible=true;b.scale.setScalar(1.05);
      b.position.copy(h).add(dr(f,v(-.17,.028+w,.016)));
      b.rotation.set(0,ry(f)+.31,PI/2+.17+.035*sin(Z.s*PI),'YXZ');
      const palm=new T.Quaternion().setFromEuler(new T.Euler(-.05,ry(f)+1.36,.1,'YXZ'));
      armIK(f,'Right',h.add(dr(f,v(-.237,-.064+w,.047))),pol(f,'Right',-.74),1,F.handLage('R',palm));
      F.hand(f,'R',[.3,.23,.24,.25,.31]);f.g.updateMatrixWorld(true);
    },
    butterFaecher(f,s='Left'){const S=s==='Left'?1:-1,w=sin(Z.s*PI),p=or(f,'Neck').add(dr(f,v(S*(.21+.05*w),-.08+.04*w,.33)));armIK(f,s,p,pol(f,s),1);F.hand(f,s[0],'griff');f.g.updateMatrixWorld(true);const b=D.butterfaecher;b.visible=true;b.position.copy(F.griff(f,s[0],v(0,0,0)));b.rotation.set(-.12,ry(f)-S*.15,-S*.1+.25*w,'YXZ')},
    // Scheibe um Scheibe vom Stapel in die Luft schnippen
    butterRegen(f){const t=(Z.s*2)%1,sw=sm(0,.5,t)*(1-sm(.55,1,t)),n0=or(f,'Neck'),l=n0.clone().add(dr(f,v(.05,-.30,.38))),b=D.butterstapel;armIK(f,'Left',l.clone().add(dr(f,v(.055,-.045,-.02))),pol(f,'Left'),1);F.hand(f,'L','offen');b.visible=true;b.scale.setScalar(1.22);b.position.copy(l);b.rotation.set(.12,ry(f)+.15,0,'YXZ');const r=l.clone().add(dr(f,v(-.06+.03*sw,.125+.05*sw,-.02+.17*sw)));armIK(f,'Right',r,pol(f,'Right',-.5),1);F.hand(f,'R','offen');bs.visible=true;const N=bs.count,st=Z.s*4;for(let i=0;i<N;i++){const n=floor(st)-i,u=(st-n)*.25*60/95;if(n<0||u<0){bs.setMatrixAt(i,nul);continue}const w=v((hs(n)-.5)*2.0,2.0+hs(n+3)*1.7,.25+hs(n+7)*1.0).applyAxisAngle(UP,ry(f));const p=l.clone().add(v(0,.08,0)).addScaledVector(w,u);p.y-=4.9*u*u;if(p.y<.01){p.y=.008}q0.setFromEuler(new T.Euler(p.y<.012?0:u*(7+hs(n+1)*6),hs(n+2)*6,p.y<.012?0:u*(4+hs(n+5)*5)));m4.compose(p,q0,v(1,1,1));bs.setMatrixAt(i,m4)}bs.instanceMatrix.needsUpdate=true},
    geld(an=1,z=-3.4){geld.visible=true;geld.material.uniforms.m.value.set(0,0,z);geld.material.uniforms.an.value=an},
    berg(x,z,r=0){berg.visible=true;berg.position.set(x,0,z);berg.rotation.y=r},
    qualm(st=1){if(!AU.visible)return;qu.visible=true;const d=qu.geometry.attributes.d,p=v(0,0,0);for(let i=0;i<NQ;i++){const u=(hs(i+.5)+Z.t*(.55+.3*hs(i+2)))%1,s=i%2?1:-1;p.set(s*(.86+u*.5*hs(i+4)),.18+u*(.55+hs(i+6)*.7),-1.42-u*(1.4+hs(i+8)*1.6)).applyAxisAngle(UP,AU.rotation.y).add(AU.position);qu.setMatrixAt(i,m4.makeTranslation(p.x,p.y,p.z));d.setXYZW(i,hs(i+3)*6+Z.t*(hs(i)-.5),.5+u*2.3,sin(PI*Math.pow(u,.6))*.55*st,0)}d.needsUpdate=qu.instanceMatrix.needsUpdate=true;qu.material.uniforms.f.value.copy(G[1]).multiplyScalar(.10).add(new T.Color().copy(G[2]).multiplyScalar(.08)).add(new T.Color().copy(G[0]).multiplyScalar(.10))},
    // Fahnen stehen in Reihen hinter der Crew
    wald(l){for(const [x,z,i,hoch] of l){if(nfa>=FL.length-6)break;const s=D['stange'+(3+nfa)],f=FL[6+nfa++];if(!s||!f)break;const e=x*mix(1,Z.breit,.75);s.visible=f.visible=true;s.position.set(e,(hoch||0)+.54,z);s.scale.set(1.1,1.55,1.1);s.rotation.set(-.08,.12*sin(e*3),.10*sin(Z.s*PI/4+x*2),'YXZ');f.quaternion.copy(s.quaternion);f.position.set(0,.78,0).applyQuaternion(s.quaternion).add(s.position);f.scale.set(x>0?-1.12:1.12,1.12,1);f.userData.u.ze.value=Z.t+x;f.userData.u.wu.value=1;f.material.map.offset.set((i%3)/3,i<3?.5:0)}},
    funkel(p,g,c){if(ng>=NG)return;gl.setMatrixAt(ng,m4.makeScale(g,g,g).setPosition(p));gl.setColorAt(ng++,c)},
    eis(){for(const [i,f] of [...M,MI].entries()){if(!f||!f.g.visible)continue;const d=f.g.position.distanceTo(cam.position),g0=kl(d*.036,.022,.22)*(cam.fov/38);const O=f===MI?[['Head',.075,-.045,.03],['Hips',.02,.07,.13],['LeftForeArm',.0,-.0,.0,'LeftHand']]:[['Spine1',.004,i===1?-.02:.03,.215],['Spine1',.055,.09,.17],['Spine1',-.05,.05,.19],['LeftHand',0,.02,.0],['RightHand',0,.02,.0]];O.forEach(([k,x,y,z],n)=>{const s=(Z.t*(1.1+.5*hs(n+i*7))+hs(n*3+i))%1,b=s<.22?sin(s/.22*PI):0;if(b<.05)return;const p=v(x,y,z).applyMatrix4(welt(f,k).matrixWorld);A.funkel(p,g0*(.6+.6*b),lin(5*b,5*b,5.6*b))})}},
    // Michelle: Tanz im Hintergrund oder Butter am Riesenbecher
    michelle(x,z,r,c='sal1',ab=0,o={}){if(!MI)return;return stell(MI,{x,z,r,c,ab,h:[['offen','locker','zeig'],['offen','hoernli','locker']],froh:.45,wi:1.1,bl:.55,hoch:.3,...o})},
    becher(x,z,von,bis,r=-1.35){const a=D.riese,b=D.teller;a.visible=b.visible=true;const y=Z.t*.35;for(const q of [a,b]){q.position.set(x,0,z);q.rotation.y=y}a.material.userData.u.lampe.value.x=mix(von,bis,Z.k);b.material.userData.u.lampe.value.z=3+3*puls(0,3);const w=Z.s*PI,ho=.88+.13*sin(w*.5),ra=.335+(ho-.10)*.127+.030,wi=r+PI+.42*sin(w)+.05,ab_=.86;const f=A.michelle(x-sin(r)*-ab_*-1,z+cos(r)*-ab_*-1,r,'steh',2,{eng:1,wi:1.5,bl:.35,froh:.6});return{ho,ra,w}}};
  const vorher=()=>{nl=nc=nf=nb=ng=nfa=0;for(const q of faecher)q.visible=false;geld.visible=berg.visible=bs.visible=spr.visible=qu.visible=fluss.visible=false;spr.material.uniforms.x.value.forEach(q=>q.set(0,-9,0))},nachher=()=>{A.eis();for(let i=ng;i<NG;i++)gl.setMatrixAt(i,nul);gl.instanceMatrix.needsUpdate=gl.instanceColor.needsUpdate=true;gl.count=NG;if(geld.visible){const u=geld.material.uniforms;u.ze.value=Z.t;u.li.value.copy(G[1]).add(G[2]).multiplyScalar(.10).add(new T.Color(.62,.58,.52))}spr.material.uniforms.ze.value=Z.t};
  return{A,vorher,nachher,giessen,v,or,dr,pol,D}}
