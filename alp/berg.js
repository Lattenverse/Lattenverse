// Wirzqueerli. Panorama und Spielobjekte werden in derselben Perspektive gezeichnet.
const AlpBild=(()=>{
  const cv=document.getElementById('panorama'),bg=document.createElement('canvas');
  let c=cv.getContext('2d'),W,H,D,Z,hoch,feld,orte,pfade,herde,treff,treffer=[],zeit=0,ortDaten;
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const {sin,cos,min,max,PI}=Math,tau=2*PI,rand=i=>(Math.sin(i*41.35+2.28)*29474%1+1)%1;
  const kontur='#20303b',holz='#4e2b24',milch='#fff7dd',gold='#ffd45c';
  const stolz=['#ee4059','#ff8b38','#ffdf4c','#43c486','#399cf5','#ad60ef'];
  const faden=['#cc3456','#16796a','#395cb1','#9a4bb2'];
  const haare=['#ed4985','#39d3bd','#a771fe','#41b3fb'];
  function ort(x,y,z,f){c.save();c.translate(x,y);c.scale(z,z);f();c.restore()}
  function verl(y,h,...farben){const k=c.createLinearGradient(0,y,0,y+h);farben.forEach((f,i)=>k.addColorStop(i/(farben.length-1),f));return k}
  function ende(f,s,w){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}}
  function kreis(x,y,r,h,f,s,w=1.5){c.beginPath();c.ellipse(x,y,r,h,0,0,tau);ende(f,s,w)}
  function rect(x,y,b,h,f,r=0,s,w=1.5){c.beginPath();c.roundRect(x,y,b,h,r);ende(f,s,w)}
  function form(f,p,s,w=1.5){c.beginPath();c.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)c.lineTo(p[j],p[j+1]);if(f)c.closePath();ende(f,s,w)}
  const lin=(f,w,...p)=>form(null,p,f,w);
  function pfad(p,f,s,w=1.5){const a=new Path2D(p);if(f){c.fillStyle=f;c.fill(a)}if(s){c.lineWidth=w;c.strokeStyle=s;c.stroke(a)}}
  function text(t,x,y,n,f,b=200){c.fillStyle=f;c.font='900 '+n+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,x,y,b)}
  function blume(x,y,r,k){for(let i=0;i<5;i++)kreis(x+cos(i*tau/5)*r*.62,y+sin(i*tau/5)*r*.62,r*.51,r*.51,k);kreis(x,y,r*.4,r*.4,'#ffbc31')}
  function tanne(x,y,z,fern=false){ort(x,y,z,()=>{
    if(!fern){kreis(4,1,13,3,'#243c3944');rect(-2,-14,4,15,'#653329')}
    const a=fern?'#40856e':'#174e46',b=fern?'#5b9880':'#30855d';
    for(let i=0;i<3;i++){const h=-5-i*11,r=15-i*3;
      form(a,[-r,h,0,h-26,r,h,r*.25,h-1,0,h+3,-r*.5,h]);form(b,[-r,h,0,h-26,3,h-6,-3,h-9,-4,h-4]);
      if(!fern)form('#65b568',[-r+1,h-2,0,h-26,-4,h-12,-3,h-10,-8,h-8])
    }
  })}
  function berge(){
    const y=feld(.29),basis=feld(.39);
    rect(0,0,W,H,verl(0,y,'#49a6ed','#90dfff','#fff0b5'));
    const a=W*.73,b=feld(.078),r=Z*26;
    const sonn=c.createRadialGradient(a,b,r*.4,a,b,r*3.3);
    sonn.addColorStop(0,'#fff7c2ef');sonn.addColorStop(1,'#ffffc000');kreis(a,b,r*3.3,r*3.3,sonn);kreis(a,b,r,r,'#fff6bf');
    for(let i=0;i<14;i++){
      const x=rand(i+4)*W,y=rand(i+45)*feld(.19);
      for(let j=0;j<5;j++)kreis(x+j*17*Z,y-5*sin(j)*Z,(13+rand(j)*15)*Z,(6+rand(i+j)*7)*Z,'#fffcf3a0')
    }
    for(const [u,v,w,col] of [[.96,.115,.29,0],[.15,.10,.3,0],[.58,.08,.245,0],[.35,.024,.36,1],[-.03,.14,.25,1],[.81,.15,.26,1]]){
      const x=W*u,top=feld(v),d=basis-top,R=min(W*w,d*1.27);
      c.save();c.translate(x,top);c.scale(R/100,d/100);
      const p=[-105,102,-64,53,-46,42,-40,28,-26,31,-19,19,-15,20,0,0,12,15,17,15,32,34,40,35,65,66,108,101];
      form(verl(4,98,col?'#7a8fb0':'#a5b7cb','#bbd5e4','#e3f2ef'),p);
      form(col?'#586d92':'#8dabc6',[0,0,12,15,17,15,32,34,40,35,65,66,80,88,44,68,39,72,24,51,22,66,1,23,-7,46,-20,57,-10,27]);
      form('#fffcf1',[...p.slice(2,24),23,30,32,51,15,28,13,36,0,6,-14,40,-14,30,-30,49,-26,36,-40,31,-45,52,-48,42]);
      form('#cfebfa',[0,4,10,15,17,15,29,33,17,23,21,35,11,20,12,25]);
      for(let i=0;i<7;i++){const x=-36+i*11,h=31+rand(i+u)*16+abs2(x)*.3;form('#ffffff60',[x,h,x+3,h+14,x-1,h+6,x-5,h+19])}
      c.restore()
    }
    for(let i=0;i<3;i++){
      const q=[0,basis+70];for(let x=0;x<=W+6;x+=6)q.push(x,feld(.253+i*.042+sin(x/W*6+i)*.048+rand(x+i)*.015));
      q.push(W,basis+72);form(['#659a99','#408879','#328264'][i],q)
    }
    for(let i=0;i<110;i++){const x=W*rand(i+5),y=feld(.32+.038*cos(x/W*8)+rand(i+34)*.05);tanne(x,y,Z*(.2+.23*rand(31+i)),true)}
    rect(0,feld(.36),W,H,verl(feld(.36),feld(.19),'#6ccfc6','#27abc3'));
    for(let i=0;i<75;i++){const j=100+rand(i)*120;rect(rand(i+8)*W,feld(.36+rand(i+3)*.09),j*.09*Z,1.3,'#d4ffff90',1)}
    for(let i=0;i<3;i++){
      const y0=[.408,.53,.73][i],d=i?1:0;
      const pts=[-5,H+5];
      for(let x=-5;x<=W+6;x+=5)pts.push(x,feld(y0+.053*sin(x/W*5+1.15+i*3)+.017*cos(x/W*8)));
      pts.push(W+6,H+3);form(verl(feld(y0-.04),H*.36,...[['#c3dc65','#7ab545','#4b9a55'],['#d9e87b','#8ec652','#579d47'],['#aace51','#81bb45','#4f923a']][i]),pts,'#b7dc78',2)
    }
  }
  const abs2=Math.abs;
  function flur(){
    c.lineJoin='round';c.lineCap='round';berge();
    for(let i=0;i<3200;i++){
      const x=rand(i)*W,v=.477+rand(i+9)*.64,y=feld(v);
      const k=['#f8f78683','#567f403d','#255d442a','#ebf5a457'][i%4];
      kreis(x,y,(.8+rand(i+22)*2.8)*Z,rand(i+49)*Z+0.34,k);
      if(i%12===0)blume(x,y,(.7+rand(i+15)*1.5)*Z,i%9===0?'#ffe338':'#fff9d6');
      if(i%5===0)lin(k,1.1,x-2*Z,y-3*Z,x,y,x+Z*2,y-2*Z)
    }
    const bach=hoch?'M-2 245 Q177 272 274 254 T430 264 Q323 324 394 351 T386 429 Q321 460 399 557 T399 720':'M0 230 Q124 264 251 216 T436 223 Q557 241 740 193 T1000 270';
    c.save();c.translate(0,feld(0));c.scale(W/(hoch?390:930),(feld(1)-feld(0))/(hoch?645:470));
    if(hoch){for(const [f,b] of [['#7ea768',20],['#fff1ba',15],['#35aecc',12],['#a6ece4',6]])pfad(bach,null,f,b)}
    c.restore();
    for(const s of [0,1]){
      for(let i=0;i<12;i++){const x=(s?W:0)+(s?-1:1)*rand(22+i)*W*.16,y=feld(.362+rand(i+12)*.115);tanne(x,y,Z*(.52+.68*rand(i+1)))}
      for(let i=0;i<9;i++)tanne(s?W-(i%4)*9*Z:(i%4)*9*Z,feld(.6+i*.055),Z*(.55+rand(i+8)*.45));
    }
    const weg=(a,b,w)=>{
      const [x,y]=a,[X,Y]=b;
      for(const [f,d] of [['#98724180',w+4],['#fff0bd',w+1],['#e7bd79',w-2]]){
        c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+(X-x)*.62,y+10*Z,X-(X-x)*.65,Y-13*Z,X,Y);ende(null,f,d*Z)
      }
    };
    for(const [a,b,d] of pfade)weg(a,b,d);
    for(let i=0;i<68;i++){
      const x=rand(i)*W,y=feld(.977+rand(i+91)*.112);
      for(let j=0;j<3;j++)lin('#42834a',1.3,x,y,x+(j-1)*6*Z,y-(6+rand(i+j)*8)*Z);
      blume(x,y-10*Z,(2+rand(i+7)*3)*Z,['#fffcec','#ffbd1c','#ff7480','#eae0fe'][i%4])
    }
    for(let i=0;i<4;i++){const [x,y]=orte[i];for(let j=0;j<3;j++)tanne(x+(i%2?1:-1)*(39+j*10)*Z,y-(4+j%2*14)*Z,Z*(.91+.53*rand(i+j)))}
    // Die Zäune lassen die Zufahrt zum Dorf frei.
    for(const seite of [-1,1])for(let i=0;i<2;i++){const x=W*(hoch?.51:.53)+Z*(seite<0?-58:-1+18)+Z*i*20,y=feld(.94);
      for(const a of [6,13])lin('#905e2e',2.7*Z,x,y-a*Z,x+20*Z,y-a*Z);if(i)rect(x+18*Z,y-16*Z,4*Z,18*Z,'#714426',Z);rect(x-2*Z,y-16*Z,4*Z,18*Z,'#714426',Z);rect(x-2*Z,y-16*Z,4*Z,3*Z,'#ffdeb1',Z)}
  }
  function fahne(x,y){lin(holz,2,x,y,x,y-29);kreis(x,y-30,1.8,1.8,gold);ort(x,y-28,1,()=>{
    pfad('M0 0C8 -5 10 4 17 0V15C11 19 6 12 0 16Z','#e93248',holz,1);rect(7,3,3,10,'white');rect(3.5,6.5,10,3,'white')
  })}
  function kranz(x,y,b){for(let i=0;i<6;i++)form(stolz[i],[x+i*b/6,y,x+(i+1)*b/6,y,x+(i+.5)*b/6,y+6+.8*sin(i)],holz,.55)}
  function seil(){
    const X=W*.54,Y=feld(.105),k=(.7+sin(zeit*.11)*.65)/1.42;
    const oben=x=>Y+(x-X)*.2+16*Z*sin((x-X)/(W-X)*PI);
    const p=[];for(let i=0;i<=40;i++){const x=X+(W-X)*i/40;p.push(x,oben(x))}
    lin('#2c4959',1.3,...p);
    ort(X,Y,Z*.65,()=>{lin('#193e58',3,0,0,-8,39);lin('#193e58',3,0,0,6,39);lin('#2c5774',2,-8,38,3,22,-3,14,2,8);lin(kontur,3,-7,1,7,-1)});
    const x=X+(W-X)*k;
    ort(x,oben(x),Z*.75,()=>{
      lin(kontur,2,0,1,0,11);rect(-14,9,28,20,'#eb3e4d',5,kontur);rect(-11,12,22,9,'#b1f4fb',2,kontur,1.1);lin(kontur,1.4,0,12,0,21);
      for(let j=0;j<6;j++)rect(-12+j*4,23,4,3,stolz[j])
    });
    for(let i=0;i<3;i++){
      const x=(W*.17+i*15*Z+zeit*7)%(W+56)-18,y=feld(.084)+sin(i*2+zeit*.74)*6*Z;
      ort(x,y,.77*Z,()=>pfad('M-7 -3Q-2 -4 0 0 Q2 -5 7 -4',null,'#314e61',1.55))
    }
  }


  function heimat(i,l){
    const k=faden[i],e=l>=4?9:0,h=[34,42,39,50][i]+e+(l>=9?7:0),sp=l>=7,licht=['#47e9e6','#ffae51','#75eaff','#f786ff'][i];
    kreis(1,3,62,10,'#17392f4f');
    if(l>=12){kreis(0,3,56,7,licht+'7a');rect(-51,-5,102,5,'#143147',2);for(let j=0;j<8;j++)rect(-46+12*j,-4,8,3,licht,1)}
    c.save();if(l>=12)c.translate(0,-7);
    if(i===1){
      // Rundes Käselager mit Kupferdach
      rect(31,-h-3,28,h+2,'#e5d9af',6,holz);kreis(45,-h,14,6,'#ba6b39',holz);
      form('#d98843',[28,-h,45,-h-20,62,-h],holz);lin('#ffcb7d',2,44,-h-17,54,-h-2);
      for(const y of [-11,-27]){rect(49,y-5,7,9,'#ffdd7b',1,holz);lin(holz,1,52,y-4,52,y+4)}
    }
    if(i===2){
      lin(kontur,3,-46,-h+7,-61,-h-20,-65,-h+4);lin(kontur,4,-68,-h-21,-48,-h-21);
      lin('#668797',1,-68,-h-22,-48,-h-22);lin(kontur,1.5,-64,-h-22,-3,-h-23);
    }
    rect(-47,-h,91,h+3,'#c3a787',2,holz);rect(-46,-h,75,h,i===0?'#c24332':'#fff0bf',1);
    form(i===0?'#b03629':i===2?'#88542e':'#9b552e',[-46,-h,-8,-h-26,29,-h,29,-18,-46,-18],holz);
    for(let j=0;j<8;j++){const y=-21-j*6,w=min(36,36+(y+h)*1.27);if(w>0){lin('#542c26',.95,-8-w,y,-8+w,y);lin('#e6a255',.66,-8-w,y-1,-8+w,y-1)}}
    rect(29,-h,16,h-3,'#904625',0,holz);
    for(let x=-44;x<29;x+=18)rect(x,-h+1,3,h-20,'#643222');
    for(let j=0;j<12;j++)rect(-44+j*6,-4,5,4,j%2?'#aa8b71':'#dec19e',.5);
    // Aufgeschnittene Fensterläden und Balkon mit Geranien.
    function fenster(x,y){
      rect(x-6,y,12,13,'#fff0ad',1,holz,1.4);
      rect(x-10,y,4,13,k,1,holz,.8);rect(x+6,y,4,13,k,1,holz,.8);
      lin(holz,1,x,y,x,y+13);lin(holz,1,x-6,y+6,x+6,y+6);
      for(let i=0;i<2;i++)lin('#fff6ce',.6,x-9,y+3+6*i,x-7,y+3+6*i)
    }
    for(const x of [-33,16]){fenster(x,-17);if(l>=2||i===3)fenster(x,-h+3)}
    if(i===0){rect(-21,-23,25,24,'#bb4832',1,holz);lin(milch,2,-20,-22,3,-1);lin(milch,2,3,-22,-20,-1);lin(holz,1,-8,-23,-8,1)}
    else{rect(-16,-24,16,25,k,3,holz);rect(-13,-20,10,8,'#ffe699',1,holz,1);kreis(-3,-7,1.4,1.4,gold)}
    if((l>=3&&i!==2)||i===3){
      rect(-48,-h+14,79,10,'#743b29',1,holz);for(let x=-45;x<=28;x+=6)rect(x,-h+15,3,8,'#e3a064');
      for(let j=0;j<16;j++){const x=-45+j*4.8;kreis(x,-h+14,4,3,'#2c7143');blume(x,-h+13+sin(j)*1.6,2.5,j%3===1?milch:'#ff4460')}
    }
    if(i===2){
      rect(-23,-27,30,28,'#163947',3,holz);rect(-21,-23,26,19,'#f4454b',5,kontur);
      rect(-19,-21,22,9,'#a2e6ff',2,kontur,1);lin(kontur,1,-8,-21,-8,-12);
      lin(milch,1.5,-18,-9,1,-9);lin(kontur,2,-8,-27,-8,-23)
    }
    rect(15,-h-27,11,24,'#855040',1,holz);rect(13,-h-29,15,4,'#c5ab92',1,holz);
    const dach=l>=13?'#1c4760':i===0?'#b84031':i===1?'#3d6875':i===2?'#b85234':'#6e426c';
    form(dach,[-10,-h-31,12,-h-33,57,-h-2,35,-h+3],holz,2);
    for(let j=1;j<6;j++)lin('#ffffff4d',1,-9+7.5*j,-h-30+5.45*j,11+7.5*j,-h-32+5.15*j);
    if(l>=7){form('#224667',[0,-h-27,12,-h-28,44,-h-6,32,-h-4],kontur,1);for(let j=0;j<4;j++)lin('#80ceff',1,4+j*7,-h-24+j*5,15+j*7,-h-25+j*5)}
    for(const [f,b] of [[holz,9],[l>=5?'#fff0c1':'#e79150',5],[sp?licht:'#8c3f24',2]])lin(f,b,-54,-h+2,-9,-h-29,36,-h+1);
    kranz(-35,-h-1,53);
    if(i===1){kreis(-9,-h-10,7,7,'#ffc64a',holz);for(let j=-1;j<=1;j++)kreis(-9+j*3,-h-10+j%2*2,1.3,1.3,'#bc5e21')}
    else if(i===0){
      rect(-18,-h-43,18,17,'#fff1be',1,holz);
      rect(-15,-h-40,12,11,'#593626',4);
      form('#ab3b29',[-22,-h-43,-9,-h-56,4,-h-43],holz);kreis(-9,-h-56,2,2,gold);
      form(gold,[-12,-h-39,-14,-h-32,-4,-h-32,-6,-h-39],holz,1);
      kreis(-9,-h-31,1.4,1.4,'#f5ab25');
      lin(milch,2,-14,-h-11,-4,-h-11);lin(milch,2,-9,-h-16,-9,-h-6)
    }
    else blume(-9,-h-10,6,milch);
    if(i===2||l>=5&&i!==3)fahne(-9,-h-(i===0?55:29));
    if(i===3){
      lin(holz,2,-8,-h-28,-8,-h-51);
      for(let j=0;j<6;j++)rect(-7,-h-51+j*2.6,24,2.8,stolz[j]);
      for(let j=0;j<8;j++)blume(-37+j*8,-3,2.6,j%2?'#ef5780':milch)
    }
    if(i===1){
      for(const [x,y] of [[28,-3],[43,-3],[36,-11]]){
        rect(x-8,y-5,16,7,'#e98917',2,holz,1);
        kreis(x,y-5,8,3,'#ffdf64',holz,.85);
        for(const a of [-3,2])kreis(x+a,y-5,1.3,.75,'#e58413')
      }
    }
    if(i===0){
      for(let j=0;j<3;j++){const x=28+6*j;
        rect(x,-13,11,12,'#f4bc4a',1,holz);lin('#9c5029',1.2,x+5,-13,x+5,0)}
    }
    if(l>=2){for(const j of [-1,1]){ort(j*49,1,.54,()=>{rect(-11,-12,22,13,'#aa522e',2,holz,2);for(let a=0;a<5;a++)blume(-10+a*5,-14-a%2*4,4,a%2?'#fff4a7':'#ec457b')})}}
    if(l>=6){for(let j=0;j<3;j++)lin('#ffe795',1.7,-42+j*3,-h+1,-42+j*3,-h+8)}
    if(sp){
      for(const x of [-47,31]){rect(x,-h,4,h,'#253353',2);rect(x+1,-h,2,h-5,licht,1)}
      lin(licht,2,-44,-19,29,-19);
      if(l>=8){rect(40,-h+8,8,h-12,'#1c374c',2,holz);for(let j=0;j<4;j++)rect(41,-h+11+j*7,6,4,licht,1)}
      if(l>=10){lin(kontur,2,27,-h-13,27,-h-36);kreis(27,-h-34,l>=11?13:8,4,'#203c60',licht,2)}
      if(l>=13){for(let j=0;j<l-12;j++)kreis(0,-h-22-j*9,54-j*7,10,null,j===2?gold:licht,1.8)}
      if(l===15)blume(0,-h-49,6,'#ffe999')
    }
    c.restore()
  }
  function kuh(i,t){
    const k=['#844531','#4a3942','#b96031'][i],f='#fffbdf';
    kreis(0,2,28,5,'#142d3044');
    lin(holz,2,-19,-22,-27+sin(t*3)*3,-13,-27,-6);kreis(-27,-5,2.5,4,k);
    for(const x of [-18,-11,9,14]){rect(x,-13,5,15,f,1,kontur,1.4);rect(x,0,6,3,'#37292b',1)}
    kreis(-9,-8,7,4,'#fa9e96',holz,1);
    rect(-22,-27,43,20,f,9,kontur,1.8);
    kreis(-13,-19,8,7,k);kreis(-5,-23,6,4,k);kreis(3,-14,5,6,k);
    lin('#b53230',4,12,-25,13,-8);rect(9,-10,9,8,gold,2,holz,1.3);kreis(13,-2,1.4,1.4,holz);
    ort(18,-24+1.9*sin(t*2),1,()=>{
      for(const s of [-1,1]){kreis(s*10,-4,6,3,k,kontur,1.4);form('#eed39d',[s*9,-6,s*13,-13,s*4,-7],kontur,1.1)}
      rect(-9,-8,19,21,k,8,kontur);rect(-2,-8,5,16,f,2);
      for(const x of [-5,6]){kreis(x,0,2,2.8,kontur);kreis(x-.4,-.8,.75,.9,'white')}
      rect(-10,5,22,10,'#ffb398',5,holz,1.3);
      for(const x of [-4,6])kreis(x,9,1.1,1.3,holz);
      for(let j=-1;j<=1;j++)blume(j*5,-8+j%2,3.3,stolz[j+i+1])
    })
  }
  function person(i,t){
    const k=faden[i],a=haare[i],h=['#f4bc91','#af6038','#ed9d69','#83472f'][i],rock=i===1||i===2;
    kreis(1,0,13,3,'#20352645');
    for(const s of [-1,1]){rect(s*4-2,-13,4,12,milch,1,kontur,1.4);rect(s*4-3,-4,7,5,holz,2,kontur,1)}
    ort(0,sin(t)*.7,1,()=>{
      if(rock)form(k,[-6,-21,6,-21,12,-7,-12,-7],kontur);
      else rect(-8,-16,16,7,'#914125',2,kontur);
      if(rock){form(milch,[-3,-18,3,-18,5,-8,-5,-8]);lin(gold,1.5,-10,-8,10,-8)}
      for(const s of [-1,1]){const y=-16+(s>0?sin(2*t)*3:1);lin(kontur,8,s*6,-24,s*11,y);lin(milch,5,s*6,-24,s*11,y);kreis(s*11,y,2.8,3,h,kontur,1.1)}
      rect(-8,-27,16,13,k,3,kontur);for(const s of [-1,1])lin(gold,1.5,s*5,-25,s*3,-15);
      blume(0,-19,2.3,milch);
      for(let j=0;j<6;j++)rect(j*2.65-8,-16,2.85,2.6,stolz[j]);
      if(i===0||i===2)rect(-12,-43,24,21,a,7,kontur);
      rect(-11,-46,22,21,h,9,kontur);
      for(const x of [-4,4]){kreis(x,-35,1.35,2,kontur);kreis(x-.4,-35.6,.45,.65,'white');kreis(x*1.6,-32,1.9,.9,'#dd695f')}
      pfad('M-2 -31Q0 -28 3 -31',null,holz,1.3);
      if(i===1){pfad('M-10 -34Q0 -23 10 -34 Q10 -21 0 -23Q-10 -23 -10 -34Z',a,kontur,1.1);lin(holz,1.5,-2,-29,2,-29)}
      pfad('M-12 -32Q-16 -53 1 -49Q17 -48 11 -33L6 -41Q-5 -36 -7 -40Z',a,kontur,1.4);
      for(let j=0;j<3;j++)lin('#fff7',1.2,-7+j*4,-43,-4+j*4,-45);
      if(i%2===0){for(let j=-2;j<=2;j++)blume(j*5,-47+Math.abs(j),3.7,j%2?milch:gold)}
      else{form(k,[-10,-46,-7,-56,7,-54,10,-46],kontur);rect(-15,-47,30,4,k,2,kontur);lin(gold,2,-9,-49,9,-49);blume(8,-50,3,milch)}
    })
  }


  function blase(x,y,r,t,k){
    rect(x-r,y-11,r*2,24,'#163340',11,'#fff8d9',1.5);
    kreis(x-r+12,y+1,8.5,8.5,'#ffd568');text(k,x-r+12,y+1,10,holz);text(t,x+9,y+1,12,'#fff6dc',2*r-27)
  }
  // Statische Holzfassaden nur nach Ausbau und Grössenwechsel neu zeichnen.
  const huetten=[];
  function chalet(x,y,i,l){
    let q=huetten[i];
    if(!q||q.l!==l){
      const f=document.createElement('canvas'),z=D*Z;
      f.width=Math.ceil(146*z);f.height=Math.ceil(177*z);
      const o=c;
      try{c=f.getContext('2d');c.lineJoin=c.lineCap='round';c.setTransform(z,0,0,z,73*z,157*z);heimat(i,l)}
      finally{c=o}
      q=huetten[i]={f,l}
    }
    c.drawImage(q.f,x-73*Z,y-157*Z,q.f.width/D,q.f.height/D)
  }
  function aufbau(orteListe){
    huetten.length=0;
    ortDaten=orteListe;W=cv.clientWidth;H=cv.clientHeight;hoch=W/H<1.05;
    D=min(2,devicePixelRatio||1,Math.sqrt(3400000/(W*H)));
    cv.width=bg.width=Math.round(W*D);cv.height=bg.height=Math.round(H*D);
    const kopf=document.querySelector('.oben').getBoundingClientRect().bottom+2,unten=document.querySelector('nav').getBoundingClientRect().top-10;
    const h=unten-kopf;feld=x=>kopf+x*h;
    Z=hoch?min(W/361,h/548,1.9):min(W/681,h/320,1.85);
    const pos=l=>l.map(([x,y])=>[W*x,feld(y)]);
    orte=pos(hoch?[[.235,.45],[.73,.492],[.26,.746],[.761,.795]]:[[.14,.591],[.386,.46],[.62,.588],[.855,.49]]);
    herde=pos(hoch?[[.115,.597],[.865,.936],[.18,.925]]:[[.117,.897],[.488,.852],[.87,.879]]);
    treff=pos(hoch?[[.47,.54],[.65,.646],[.425,.872],[.525,.746]]:[[.254,.679],[.412,.739],[.64,.884],[.755,.70]]);
    const p=[W*.5,feld(hoch?.667:.72)];
    pfade=orte.map(([x,y],i)=>[[x,y],p,10+i%2*3]);
    pfade.push([p,[W*.55,H],18]);
    const alt=c;c=bg.getContext('2d');c.setTransform(D,0,0,D,0,0);flur();c=alt
  }
  function zeichne(st,t){
    zeit=still?1:t;treffer=[];
    c.setTransform(D,0,0,D,0,0);c.lineCap=c.lineJoin='round';c.drawImage(bg,0,0,W,H);
    seil();
    const l=[];
    for(const [i,[x,y]] of orte.entries()){
      l.push([y,()=>{
        chalet(x,y,i,st.l[i]);
        const b=min(1.2,max(.86,Z)),r=[37,44,40,45][i];
        ort(x,y+12*b,b,()=>blase(0,0,r,ortDaten[i],st.l[i]));
        treffer.push([x,y-23*Z,max(r*b,56*Z),44*Z+8,'bau',i])
      }])
    }
    for(const [i,[x,y]] of herde.entries()){
      l.push([y,()=>{
        const s=min(Z*1.02,1.55);
        ort(x,y,s,()=>{c.save();if(i===1)c.scale(-1,1);kuh(i,zeit+i);c.restore();
        });
        treffer.push([x,y-22*s,max(23,31*s),max(23,36*s),'kuh',i])
      }])
    }
    for(const [i,[a,y]] of treff.entries()){
      const x=a+Z*6*sin(zeit*.4+i*2);
      l.push([y,()=>{
        ort(x,y,Z,()=>person(i,zeit*1.7+i));
        treffer.push([x,y-24*Z,max(22,17*Z),max(24,30*Z),'gast',i])
      }])
    }
    for(const e of l.sort((a,b)=>a[0]-b[0]))e[1]();
  }
  function getroffen(x,y){
    return treffer.filter(([a,b,w,h])=>abs2(a-x)<w&&abs2(b-y)<h)
      .sort(([a,b],[u,v])=>Math.hypot(a-x,b-y)-Math.hypot(u-x,v-y))[0]?.slice(-2)
  }
  function bild(cv,art,i,l=1){
    const alt=c;c=cv.getContext('2d');const w=cv.width,h=cv.height;
    try{
      c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
      if(art==='bau')ort(w/2,h*.90,min(w/127,h/(l>4?162:132)),()=>heimat(i,l));
      if(art==='gast')ort(w/2,h*.937,h/64,()=>person(i,i));
      if(art==='kuh')ort(w/2,h*.86,h/51,()=>kuh(i,i));
      if(art==='topf')ort(w/2,h*.5,h/146,()=>{
        kreis(0,56,89,8,'#44251a33');
        rect(-100,-15,200,40,'#8d5029',22,holz,4);
        pfad('M-75 -18Q-91 62 0 58Q91 62 75 -18Z',verl(-10,64,'#863519','#eea454','#9b3e17'),holz,4);
        kreis(0,-18,76,29,'#ffce79',holz,4);kreis(0,-18,69,23,verl(-42,48,'#e8ac57','#ffed93','#fffbc9'),holz,1.7);
        for(let j=0;j<12;j++){const a=j*3.5+i*.7;kreis(cos(a)*51,-18+sin(a)*15,2+j%4,1+j%3,milch)}
        lin(holz,13,i*40-20,-18,45,-63);lin('#c07d38',8,i*40-20,-18,45,-63);
        blume(0,32,13,'#fff2c8')
      })
    }finally{c=alt}
  }
  // Zeichenwerkzeug für den Alpabzug, auf einer anderen Fläche
  function mit(flaeche,f){const alt=c;c=flaeche;c.lineCap=c.lineJoin='round';try{f({ort,verl,kreis,rect,form,lin,pfad,text,blume,tanne,heimat,kuh,person})}finally{c=alt}}
  return {aufbau,zeichne,getroffen,bild,mit};
})();
