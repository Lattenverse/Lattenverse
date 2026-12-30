// Lozärner Määs bei Nacht: Hintergrund für alle Spielseiten der Määs. Braucht die Zeichner aus casino/bilder.js.
function maesnacht(W,H,o={}){const b=o.boden??H*.8,s=min(1.300,max(.75,W/520));c.fillStyle=lin(0,0,0,b,'#0a0a2e','#2a1a5a',[.62,'#7a2f7a'],'#e8784a');c.fillRect(0,0,W,H);
  for(let i=0;i<90;i++)el(hash(i)*W,hash(i+50)*b*.62,.5+hash(i+7)*1.200,.5+hash(i+7)*1.200,'#ffffff'+(i%3?'88':'dd'));
  // Pilatus und Museggtürme als Schattenriss
  po('#2a1c54',0,b,0,b-90*s,W*.1,b-130*s,W*.2,b-105*s,W*.33,b-215*s,W*.4,b-180*s,W*.46,b-245*s,W*.56,b-150*s,W*.7,b-120*s,W*.84,b-80*s,W,b-105*s,W,b);
  for(const [x,h] of [[.72,74],[.8,60],[.88,82],[.95,58]]){const X=W*x;rr(X-9*s,b-h*s,18*s,h*s,0,'#1a1040');po('#1a1040',X-12*s,b-h*s,X,b-(h+24)*s,X+12*s,b-h*s);rr(X-2*s,b-h*s+10*s,4*s,7*s,1,'#ffd98a')}
  // Riesenrad mit Lichtern
  if(o.rad!==false){const x=W*(o.rx??.2),R=min(110*s,b*.34),y=b-R-26*s;ln('#1a1040',7*s,x-R*.5,b,x,y,x+R*.5,b);el(x,y,R,R,null,'#4a2a7a',4*s);el(x,y,R*.86,R*.86,null,'#4a2a7a',2*s);for(let i=0;i<12;i++){const q=i*TAU/12,X=x+cos(q)*R,Y=y+sin(q)*R;ln('#4a2a7a',2*s,x,y,X,Y);glow(X,Y,15*s,['#ffd24a','#ff5a9a','#5ae0ff'][i%3],.8);el(X,Y+7*s,7*s,6*s,['#e0243a','#ffd24a','#1f9ad0','#3ab86a'][i%4],'#120a30',1.500*s);for(let j=1;j<5;j++)el(x+cos(q)*R*j/5,y+sin(q)*R*j/5,1.500*s,1.500*s,'#ffe9a0')}el(x,y,8*s,8*s,'#ffd24a')}
  // Buden mit gestreiften Dächern
  for(let i=0;i<Math.ceil(W/(96*s))+1;i++){const x=i*96*s-20*s,h=(46+hash(i+3)*16)*s,B=78*s,k=['#e0243a','#1f7ad0','#ff8a2a','#3ab86a','#a03ae0'][i%5];rr(x,b-h,B,h,0,'#3a1c14');rr(x+5*s,b-h+12*s,B-10*s,h*.5,2,lin(0,b-h,0,b-h*.4,'#fff2b0','#ffb85a'));glow(x+B/2,b-h*.6,60*s,'#ffcf7a',.5);for(let j=0;j<6;j++)po(j%2?'#fff':k,x-6*s+j*(B+12*s)/6,b-h+12*s,x-6*s+(j+1)*(B+12*s)/6,b-h+12*s,x+B/2+(j+1-3)*B*.09,b-h-20*s,x+B/2+(j-3)*B*.09,b-h-20*s);for(let j=0;j<6;j++)el(x-6*s+(j+.5)*(B+12*s)/6,b-h+12*s,(B+12*s)/12,5*s,j%2?'#fff':k)}
  // Lichterketten
  for(const [y0,d] of [[b*.42,26],[b*.55,20]]){for(let k=0;k<3;k++){const x0=k*W/3,x1=(k+1)*W/3;for(let i=0;i<=12;i++){const u=i/12,x=mix(x0,x1,u),y=y0+sin(u*Math.PI)*d*s;if(i){const v=(i-1)/12;ln('#120a30',1.500,mix(x0,x1,v),y0+sin(v*Math.PI)*d*s,x,y)}const q=['#ffd24a','#ff7ab8','#7af0ff','#8af08a'][(i+k)%4];glow(x,y+4*s,13*s,q,.7);el(x,y+4*s,2.600*s,3.200*s,q)}}}
  c.fillStyle=lin(0,b,0,H,'#4a2a3a','#1a0c1c');c.fillRect(0,b,W,H-b);for(let i=0;i<9;i++)ln('#00000030',1.500,0,b+(H-b)*(i/9)**1.500,W,b+(H-b)*(i/9)**1.500)}
