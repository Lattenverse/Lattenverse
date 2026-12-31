// Lichtarchitektur. Alle Röhren einer Kulisse teilen sich ein Netz.
// Auch die Spiegelkamera sieht die Quellen am selben Ort.
import * as T from 'three';

export function lichtbau(sz,farben){
  const u={takt:{value:0},warm:{value:new T.Color()},kalt:{value:new T.Color()},pegel:{value:0}};
  const material=new T.ShaderMaterial({
    uniforms:u,transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`
    attribute vec3 ende;
    attribute vec4 stil;
    varying vec4 lampe;
    varying vec2 ko;
    void main(){
      vec3 a=(modelViewMatrix*vec4(position,1.)).xyz;
      vec3 b=(modelViewMatrix*vec4(ende,1.)).xyz;
      vec3 p=mix(a,b,uv.y);
      vec3 seite=normalize(cross(b-a,a)+vec3(1.e-6));
      p+=seite*uv.x*stil.x;
      lampe=vec4(stil.yzw,-p.z);
      ko=uv;
      gl_Position=projectionMatrix*vec4(p,1.);
    }`,
    fragmentShader:`
    uniform vec3 warm,kalt;
    uniform float takt,pegel;
    varying vec4 lampe;
    varying vec2 ko;
    void main(){
      float d=abs(ko.x),w=max(.026,.55*fwidth(ko.x));
      float kern=(1.-smoothstep(.067-w,.067+w,d))*min(1.,.10/w);
      float lauf=.5+.5*cos(6.283185*(lampe.y+.26*ko.y-takt*.25));
      float reihe=ko.y*lampe.z;
      float raster=1.-.63*(1.-smoothstep(.0,.085,abs(fract(reihe)-.5)))*(1.-smoothstep(.06,.44,fwidth(reihe)));
      vec3 farbe=mix(kalt,warm,lampe.x);
      vec3 led=(farbe+vec3(.16,.11,.07))*kern*raster*4.6;
      vec3 hof=farbe*exp2(-d*6.8)*.29*(1.-d);
      gl_FragColor=vec4((led+hof)*pegel*(.24+lauf*lauf*.86)*smoothstep(.4,1.7,lampe.w),1.);
    }`
  });
  const bauen=plan=>{
    const a=[],b=[],uv=[],stil=[],ix=[];
    const rohr=(von,bis,r,f,versatz,zahl=1)=>{
      const i=a.length/3;
      for(let k=0;k<4;k++){
        a.push(...von);b.push(...bis);uv.push(k%2?1:-1,k>>1);
        stil.push(r,f,versatz,zahl);
      }
      ix.push(i,i+1,i+2,i+1,i+3,i+2);
    };
    plan(rohr);
    const g=new T.BufferGeometry();
    for(const [key,d,n] of [['position',a,3],['ende',b,3],['uv',uv,2],['stil',stil,4]])g.setAttribute(key,new T.Float32BufferAttribute(d,n));
    g.setIndex(ix);
    const mesh=new T.Mesh(g,material);
    mesh.frustumCulled=false;mesh.visible=false;mesh.renderOrder=2;sz.add(mesh);
    return mesh;
  };
  const saetze={
    u:bauen(line=>{
      for(let i=0;i<11;i++)for(const s of [-1,1]){
        const z=1.6-i*2.45,f=s>0?1:0;
        line([s*3.29,.18,z],[s*3.29,2.47,z],.18,f,i*.17,16);
        line([s*3.29,2.47,z],[s*2.78,2.86,z],.18,f,i*.17+.26);
        line([s*2.78,2.86,z],[s*.54,2.86,z],.16,f,i*.17+.52,18);
        line([s*3.24,.06,z],[s*3.24,.06,z-2.31],.16,1-f,i*.17);
      }
    }),
    p:bauen(line=>{
      for(let i=0;i<12;i++){
        const z=3.8-i*1.62;
        line([-3.12,.038,z],[-3.12,.038,z-1.48],.14,1,i*.09,10);
        line([3.2,.038,z],[3.2,.038,z-1.48],.14,0,i*.09,10);
        for(const s of [-1,1])line([s*2.75,4.03,z],[s*2.75,4.03,z-1.36],.25,s>0?0:1,i*.16);
      }
    }),
    v:bauen(line=>{
      for(let i=0;i<23;i++){
        const x=(i-11)*.67,h=1.45+2.25*Math.abs(Math.sin(i*.48))+.85*Math.cos(i*2.3);
        const z=-12.42+.025*x*x;
        if(Math.abs(x)<1.5)continue;
        line([x,.08,z],[x,h,z],.37,x<0?1:0,Math.abs(i-11)*.083,Math.ceil(6*h));
        line([x+.14,.08,z],[x+.14,h*.63,z],.134,x<0?0:1,i*.07,9);
      }
      for(const s of [-1,1])for(let i=0;i<7;i++){
        const z=-9.9+i*1.4;
        line([s*7.08,.04,z],[s*7.08,.04,z+1.26],.32,s>0?1:0,i*.13,8);
      }
    })
  };
  // Rückwand im Torbogen. Analytische LED-Matrix mit gefiltertem Raster, ohne Video-Textur.
  const wand=new T.Mesh(new T.PlaneGeometry(6.94,5.14),new T.ShaderMaterial({
    uniforms:u,
    vertexShader:`
      varying vec2 uv0;
      void main(){
        uv0=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec2 uv0;
      uniform float takt,pegel;
      uniform vec3 warm,kalt;
      float gipfel(float x){
        return .21+.24*abs(sin(4.3*x+.3))+.072*sin(19.*x)
             +.04*abs(sin(57.*x))+.016*sin(110.*x+.4);
      }
      void main(){
        vec2 uv=uv0, pixel=uv*vec2(212.,156.);
        float fokus=1.-smoothstep(.19,1.04,max(fwidth(pixel.x),fwidth(pixel.y)));
        vec2 p=mix(uv,(floor(pixel)+.5)/vec2(212.,156.),fokus);
        float x=p.x+.032*sin(takt*.14);
        float horizon=gipfel(x);
        float puls=.5+.5*cos(takt*3.14159);
        float sonne=length((p-vec2(.5+.14*sin(takt*.105),.55+.04*sin(takt*.13)))*vec2(1.35,1.));
        vec3 himmel=mix(kalt*.39,vec3(.003,.008,.021),smoothstep(.29,1.05,p.y));
        vec3 schein=mix(vec3(1.,.31,.045),warm,.61);
        himmel+=schein*(.31+.14*puls)*exp(-6.*max(0.,sonne-.19));
        float band=smoothstep(.0,.05,abs(fract(p.y*22.-takt*.05)-.5));
        himmel+=mix(schein,vec3(1.,.70,.4),.5*p.y)*1.96*(1.-smoothstep(.201,.208,sonne))*band;
        float tal=p.y-horizon;
        vec3 stein=kalt*(.036+.19*exp(-abs(tal)*12.));
        vec3 bild=mix(stein,himmel,smoothstep(-.004,.006,tal));
        bild+=vec3(.76,.9,1.)*exp(-110.*abs(tal))*.75;
        float grat=gipfel(x*1.44+.26+.025*sin(takt*.19))*.69;
        bild=mix(.03*warm+vec3(.007,.003,.011),bild,smoothstep(grat-.003,grat+.004,p.y));
        bild+=warm*.65*exp(-90.*abs(p.y-grat));
        vec2 punkt=fract(pixel)-.5;
        float raster=1.-smoothstep(.31,.49,length(punkt));
        float fugen=min(abs(fract(uv.x*8.)-.5),abs(fract(uv.y*6.)-.5));
        bild*=mix(1.,.12+1.62*raster,fokus)*mix(.72,1.,smoothstep(.0,.019,fugen));
        gl_FragColor=vec4(bild*pegel+vec3(.005,.007,.013),1.);
      }`
  }));
  wand.position.set(0,2.61,-13.32);
  wand.visible=false;
  sz.add(wand);
  return (q,zeit,st)=>{
    wand.visible=q.s==="v";
    for(const [k,m] of Object.entries(saetze))m.visible=k===q.s;
    u.takt.value=zeit;
    u.pegel.value=(q.s==='v'?1.22:.63)*st;
    for(const [j,c] of [[1,u.warm.value],[2,u.kalt.value]]){
      c.copy(farben[j]);c.multiplyScalar(1/Math.max(1,c.r,c.g,c.b));
    }
  };
}
