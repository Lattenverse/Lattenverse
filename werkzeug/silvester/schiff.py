# Dampfschiff Stadt Luzern (1928), nach Fotos vermessen: 63,65 m lang, 15,2 m breit. Backbord zum Betrachter, Bug links, Meter. x längs, y minus = zum Betrachter, z hoch
import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import bpy,math,random,sys,numpy as np
from mathutils import Vector,Matrix
sys.path.insert(0,ORT);from stadt import G,einfach,mat,neu,rechne;from render import glut
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;r=random.Random(5);sin,cos,pi=math.sin,math.cos,math.pi
def lack(name,f,rau=.32,schmutz=.10,nieten=0):
    m,t=mat(name);L=t.links.new;b=neu(t,'ShaderNodeBsdfPrincipled');g=neu(t,'ShaderNodeNewGeometry');mp=neu(t,'ShaderNodeMapping');mp.inputs['Scale'].default_value=(.5,.5,2.6) if 0 else (2.2,2.2,.35);L(g.outputs['Position'],mp.inputs[0]);n=neu(t,'ShaderNodeTexNoise');n.inputs['Scale'].default_value=1.3;n.inputs['Detail'].default_value=8;L(mp.outputs[0],n.inputs['Vector']);k=neu(t,'ShaderNodeMapRange');k.inputs[1].default_value=.42;k.inputs[2].default_value=.75;L(n.outputs[0],k.inputs[0]);c=neu(t,'ShaderNodeMix',data_type='RGBA');c.inputs[6].default_value=(*f,1);c.inputs[7].default_value=(f[0]*.55,f[1]*.48,f[2]*.40,1);L(rechne(t,'MULTIPLY',k.outputs[0],schmutz*5),c.inputs[0]);L(c.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=rau;b.inputs['Coat Weight'].default_value=.25
    o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
def scheibe(name,f,st):
    m,t=mat(name);L=t.links.new;b=neu(t,'ShaderNodeBsdfPrincipled');b.inputs['Base Color'].default_value=(.02,.02,.025,1);b.inputs['Roughness'].default_value=.06;at=neu(t,'ShaderNodeAttribute',attribute_name='zuf');uv=neu(t,'ShaderNodeUVMap');sp=neu(t,'ShaderNodeSeparateXYZ');L(uv.outputs[0],sp.inputs[0]);n=neu(t,'ShaderNodeTexNoise');n.inputs['Scale'].default_value=2.2;n.inputs['Detail'].default_value=3;g=neu(t,'ShaderNodeNewGeometry');L(g.outputs['Position'],n.inputs['Vector'])
    h=rechne(t,'MULTIPLY',rechne(t,'ADD',.35,rechne(t,'MULTIPLY',sp.outputs[1],.9)),rechne(t,'ADD',.55,rechne(t,'MULTIPLY',at.outputs['Fac'],.6)));h=rechne(t,'MULTIPLY',h,rechne(t,'ADD',.45,n.outputs[0]));b.inputs['Emission Color'].default_value=(*f,1);L(rechne(t,'MULTIPLY',h,st),b.inputs['Emission Strength']);o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
W,GO,SW,RO,HZ,GL,CR,LA,DU,GR,SN,HA,TU,GLK,BL=range(15)
MA=[lack('weiss',(.80,.79,.75)),einfach('gold',(.85,.55,.17),.25,.85),lack('schwarz',(.018,.018,.022),.4),lack('rot',(.26,.03,.02),.4),lack('holz',(.17,.075,.03),.35,.05),scheibe('glas',(1,.60,.26),1.35),lack('plane',(.52,.48,.41),.8,.05),einfach('lampe',(.9,.8,.6),.4,0,17.,(1,.66,.32)),einfach('dunkel',(.012,.013,.016),.7),lack('grau',(.22,.23,.25),.6),einfach('schnee',(.80,.83,.88),.8),einfach('haut',(.30,.18,.13),.6),einfach('rohr',(.022,.022,.026),.45),einfach('kette',(.9,.85,.7),.4,0,30.,(1,.70,.38)),einfach('blau',(.05,.16,.55),.6)]
NAME=sys.argv[1] if len(sys.argv)>1 else 'STADT LUZERN';NR=int(sys.argv[2]) if len(sys.argv)>2 else 0;KURZ=len(sys.argv)>3;r=random.Random(5+NR*7)
def fenster(x,y,z,b,h,rahm=W,bogen=True,ry=.03,spr=1,glas=GL):
    z1=z+h;n_=7;p=[(x-b/2,z),(x+b/2,z)]+([(x+cos(i/(n_-1)*pi)*b/2,z1-b*.28+sin(i/(n_-1)*pi)*b*.28) for i in range(n_)] if bogen else [(x+b/2,z1),(x-b/2,z1)]);R_=r.random();g.face([(u,y-ry*.2,v) for u,v in p],[((u-x)/b+.5,(v-z)/h) for u,v in p],glas,R_)
    c=len(p)
    for i in range(c):u,v=p[i],p[(i+1)%c];g.rohr((u[0],y-ry,u[1]),(v[0],y-ry,v[1]),.045,.045,rahm)
    for i in range(spr):q=x-b/2+b*(i+1)/(spr+1);g.rohr((q,y-ry,z),(q,y-ry,z1-.02),.022,.022,rahm)
    g.rohr((x-b/2,y-ry,z+h*.68),(x+b/2,y-ry,z+h*.68),.022,.022,rahm)

g=G();L_=63.65;H0=L_/2;glatt=lambda a,b,x:(lambda u:u*u*(3-2*u))(max(0,min(1,(x-a)/(b-a))))
def hb(X):  # Rumpf, halbe Breite, X ab Bug
    if X<22:return .04+3.76*(1-(1-X/22)**2.15)
    if X>47:u=(X-47)/(L_-47);return 3.80*max(0,1-u**2.7*.62)*max(0,min(1,(L_+.02-X)/.9))**.42
    return 3.80
def ww(X):  # Aussenkante mit Radkasten
    return max(hb(X),hb(X)+(7.55-3.8)*glatt(9.5,19,X)*(1-glatt(27,40,X)))
ra=lambda X:.95+.95*max(0,1-X/16)**1.7+.12*glatt(45,L_,X)   # schwarze Scheuerleiste
bo=lambda X:2.18+1.22*max(0,1-X/17)**1.8+.32*glatt(48,L_,X)  # Oberkante Schanzkleid
P3=lambda X,y,z:(X-H0,y,z)
n=130;xs=[L_*(i/n) for i in range(n+1)];ri=[]
for X in xs:
    h,w=hb(X),ww(X);v=max(0,1-X/13);zr=ra(X);q=max(.2,zr-.55)
    ri.append([(h*(.74-.30*v),-.9),(h*(.88-.22*v),0),(h*(.905-.20*v),.20),(h*(.985-.10*v),q),(w*.995 if w>h+.05 else h*(.995-.02*v),zr-.02),(w+.09,zr),(w+.09,zr+.13),(w,zr+.15),(w,bo(X)-.09),(w+.05,bo(X)-.08),(w+.05,bo(X)),(w-.08,bo(X)),(w-.08,1.25)])
mt=[SW,RO,W,W,SW,SW,SW,W,HZ,HZ,HZ,W]
for i,(a,b) in enumerate(zip(ri,ri[1:])):
    A,B=xs[i],xs[i+1]
    for k in range(12):
        for s in(-1,1):q=[P3(A,s*a[k][0],a[k][1]),P3(B,s*b[k][0],b[k][1]),P3(B,s*b[k+1][0],b[k+1][1]),P3(A,s*a[k+1][0],a[k+1][1])];g.face(q if s<0 else q[::-1],None,mt[k])
    g.face([P3(A,-a[12][0],1.27),P3(B,-b[12][0],1.27),P3(B,b[12][0],1.27),P3(A,a[12][0],1.27)],None,HZ)
q=ri[-1]
for k in range(8):g.face([P3(L_,-q[k][0],q[k][1]),P3(L_,q[k][0],q[k][1]),P3(L_,q[k+1][0],q[k+1][1]),P3(L_,-q[k+1][0],q[k+1][1])],None,mt[k])
def scheib(X,y,z,ra_,m,n_=14,r_=0.,hz=1.):g.face([P3(X+cos(i/n_*2*pi)*ra_,y,z+sin(i/n_*2*pi)*ra_*hz) for i in range(n_)],[(.5,.5+.5*sin(i/n_*2*pi)) for i in range(n_)],m,r_)
X=4.6
while X<56:
    if X<14.5 or X>43:zp=ra(X)-.52;w=-(hb(X)*.985+.03);scheib(X,w,zp,.15,GL if r.random()<.5 else DU,r_=r.random()*.5)
    X+=1.32
for X in(3.6,10.8,15.0,31.4,35.6,46.6,57.6):  # Klüsen
    y=-(ww(X)+.012);z0=(ra(X)+.15+bo(X))/2;g.kasten(P3(X-.42,y-.03,z0-.30),(.84,0,0),(0,.05,0),.60,SW)
    for d in(-.16,.16):g.rohr(P3(X+d,y-.07,z0-.26),P3(X+d,y-.07,z0+.26),.05,.05,GR,6)
def orn(p,q,d=.045):g.rohr(P3(*p),P3(*q),d,d*.8,GO,5)
for t in range(26):  # goldenes Rankenwerk am Bug
    u=t/25;X=.75+u*2.6;a=u*15;f=lambda X,a:(X+.10*cos(a),-(ww(X)+.035),(ra(X)+bo(X))/2+.18+.20*sin(a)*(1-u*.5));orn(f(X,a),f(X+.10,a+.6),.040*(1.15-u*.5))
    if t%5==2:scheib(X,-(ww(X)+.05),(ra(X)+bo(X))/2+.18,.12,GO,10)
def fx(X,y,z,b,h,m=W,bogen=False,spr=0,glas=GL,vorhang=0.):
    ow=X-H0;fenster(ow,y,z,b,h,m,bogen,spr=spr,glas=glas)
    if vorhang:
        for s in(-1,1):g.face([(ow+s*b*.5,y-.02,z),(ow+s*b*.5,y-.02,z+h),(ow+s*b*(.5-vorhang*1.4),y-.02,z+h),(ow+s*b*(.5-vorhang*.7),y-.02,z+h*.45),(ow+s*b*(.5-vorhang),y-.02,z)][::s],None,W)
# Aufbau über den Radkästen, bündig mit der Aussenwand
A0,A1,OD=15.9,30.5,4.40
X=np.linspace(A0,A1,30)
for a,b in zip(X,X[1:]):
    for s in(-1,1):g.face([P3(a,s*ww(a),bo(a)-.02),P3(b,s*ww(b),bo(b)-.02),P3(b,s*ww(b),OD),P3(a,s*ww(a),OD)][::-s],None,W)
for a in(A0,A1):g.face([P3(a,-ww(a),1.3),P3(a,ww(a),1.3),P3(a,ww(a),OD),P3(a,-ww(a),OD)],None,W)
wy=lambda X:-(ww(X)+.015)
for X in(16.5,17.35):fx(X,wy(X),2.75,.62,1.30,GR)
for X in(18.15,18.85):fx(X,wy(X),2.65,.60,1.40,HZ,glas=GL if X<18.5 else DU)
for X in(26.75,27.45,29.05,29.75):fx(X,wy(X),2.70,.60,1.32,GR,glas=GL if r.random()<.6 else DU)
# Radkastenfächer: fünf Öffnungen im Halbrund, dahinter das rote Rad
RX,RZ=22.5,2.62;yb=-(ww(RX)+.02)
g.face([P3(RX+cos(i/28*pi)*1.62,yb,RZ+sin(i/28*pi)*1.22) for i in range(29)][::-1],None,RO)
for f,d,m in((1.,.055,W),(1.17,.04,GO)):
    P=[(RX+cos(i/28*pi)*1.62*f,RZ+sin(i/28*pi)*1.22*f) for i in range(29)]
    for a,b in zip(P,P[1:]):g.rohr(P3(a[0],yb-.03,a[1]),P3(b[0],yb-.03,b[1]),d,d,m,5)
for i in range(1,5):
    a=i/5*pi;g.rohr(P3(RX+cos(a)*.1,yb-.03,RZ),P3(RX+cos(a)*1.62,yb-.03,RZ+sin(a)*1.22),.075,.09,W,5)
g.rohr(P3(RX-1.95,yb-.03,RZ),P3(RX+1.95,yb-.03,RZ),.05,.05,W,5)
for i in range(16):  # Schaufeln tauchen ein
    a=i/16*2*pi
    for s in(-1,1):g.kasten(P3(RX+cos(a)*2.0-.05,min(s*4.2,s*6.9),1.35+sin(a)*2.0),(.75*cos(a)+.10,0,.75*sin(a)),(0,2.7,0),.09,RO)
# Decks
def deck(x0,x1,z,d,wf,m,mr,N=70,cam_=0.):
    X=np.linspace(x0,x1,N)
    for a,b in zip(X,X[1:]):
        A,B=wf(a),wf(b)
        for s in(-1,1):g.face([P3(a,s*A,z+d-cam_),P3(b,s*B,z+d-cam_),P3(b,0,z+d),P3(a,0,z+d)][::-s],None,m);g.face([P3(a,s*A,z-cam_),P3(b,s*B,z-cam_),P3(b,s*B,z+d-cam_),P3(a,s*A,z+d-cam_)][::-s],None,mr)
        g.face([P3(a,A,z-cam_),P3(b,B,z-cam_),P3(b,-B,z-cam_),P3(a,-A,z-cam_)],None,W)
    for a,s in((x0,1),(x1,-1)):g.face([P3(a,-wf(a),z-cam_),P3(a,wf(a),z-cam_),P3(a,wf(a),z+d-cam_),P3(a,-wf(a),z+d-cam_)][::-s],None,mr)
wo=lambda X:(ww(X)+.02 if A0<=X<=A1 else hb(X)+.12)*(1 if X>8.4 else (.55+.45*((X-5.8)/2.6)**.5 if X>5.8 else .55))
deck(5.8,59.2,OD-.02,.20,wo,HZ,W)
def gel(x0,x1,wf,zf,h=1.02,ab=.80,st=3,m=W,ho=W,seiten=(-1,1)):
    n_=max(1,int((x1-x0)/ab));P=[x0+(x1-x0)*i/n_ for i in range(n_+1)]
    for s in seiten:
        for i,a in enumerate(P):
            A=s*(wf(a)-.05);g.rohr(P3(a,A,zf(a)),P3(a,A,zf(a)+h),.024,.020,m)
            if i<n_:
                b=P[i+1];B=s*(wf(b)-.05)
                for k in range(st):f=(k+1)/(st+1);g.rohr(P3(a,A,zf(a)+h*f),P3(b,B,zf(b)+h*f),.013,.013,m,3)
                g.rohr(P3(a,A,zf(a)+h),P3(b,B,zf(b)+h),.036,.036,ho)
                g.face([P3(a,A,zf(a)+.02),P3(b,B,zf(b)+.02),P3(b,B,zf(b)+.30),P3(a,A,zf(a)+.30)][::-s],None,W)
gel(5.9,15.9,wo,lambda X:OD+.18);gel(30.5,59.1,wo,lambda X:OD+.18);gel(16,30.4,lambda X:ww(X),lambda X:OD+.18,.95,1.1,2)
for a in(5.9,59.1):
    for k in(.33,.66,1.):g.rohr(P3(a,-wo(a),OD+.18+k),P3(a,wo(a),OD+.18+k),.025,.025,W)
def ring_(X,y,z):
    for i in range(14):
        a,b=i/14*2*pi,(i+1)/14*2*pi;g.rohr(P3(X+cos(a)*.33,y,z+sin(a)*.33),P3(X+cos(b)*.33,y,z+sin(b)*.33),.075,.075,RO if i%4==0 else W,6)
for X in(9.0,12.5,45.5,52.0,58.2):ring_(X,-(wo(X)+.05),OD+.70)
# Hauptdeck: Salon achtern und vorn, Fenster mit Vorhängen, Stützen
def salon(x0,x1,b,z,h,L,m=W):
    g.kasten(P3(x0,-b,z),(x1-x0,0,0),(0,2*b,0),h,m)
    for X,br,fz,fh,vo in L:fx(X,-b,z+fz,br,fh,W,vorhang=vo);g.kasten(P3(X-br/2-.16,-b-.05,z),(.10,0,0),(0,.05,0),h,W)
salon(31.2,56.5,2.95,1.27,3.0,[(32.2+i*1.36,1.12,.80,1.85,.24 if i%3 else .0) for i in range(18)]);salon(10.4,15.9,2.7,1.27,3.0,[(11.2+i*1.2,.95,.9,1.65,.2) for i in range(4)])
for X in list(np.arange(31.8,58.8,2.72))+list(np.arange(6.6,15.8,2.3)):
    for s in(-1,1):y=s*(hb(X)-.12);g.rohr(P3(X,y,1.27),P3(X,y,OD),.055,.055,W,6)
# Oberdeck: langes Deckshaus mit grossen Fenstern
SD=6.86;L=[];X=17.1
for br in(.55,.9,.55,1.25,1.25,.55,1.25,.55,1.5,.55,.9,.55,.9,1.1,.45,1.9,.5,1.9,.55,1.3,1.1):
    if X+br>43.2:break
    L.append((X+br/2,br,.88,1.12,.16 if br>1 else 0));X+=br+.29
salon(16.4,43.5,2.95,OD+.18,SD-OD-.18,L)
deck(16.0,33.6,SD,.13,lambda X:3.35,W,W,24,.06);deck(33.4,59.6,SD+.16,.10,lambda X:3.95,CR,CR,30,.20)
g.rohr(P3(33.4,-3.95,SD+.02),P3(59.6,-3.95,SD+.02),.05,.05,GR,5)
for X in np.arange(44.4,59.6,2.45):
    for s in(-1,1):
        y=s*(min(hb(X),3.8)-.05);g.rohr(P3(X,y,OD+.18),P3(X,y,SD),.04,.04,GR,5)
        for d in(-1,1):g.rohr(P3(X,y,SD-.05),P3(X+d*1.05,y,OD+1.2),.022,.022,GR,4)
gel(16.2,22.4,lambda X:3.3,lambda X:SD+.12,.95,.9,2)
# Steuerhaus mit Nock
g.kasten(P3(22.7,-1.55,SD+.13),(3.2,0,0),(0,3.1,0),2.25,W);g.kasten(P3(22.55,-1.72,SD+2.36),(3.5,0,0),(0,3.44,0),.12,RO);g.kasten(P3(22.4,-3.3,SD+.13),(2.2,0,0),(0,6.6,0),1.0,W)
for i in range(4):fx(23.15+i*.78,-1.55,SD+1.05,.64,1.12,HZ)
g.rot(P3(24.3,0,SD+2.48),[(.22,0),(.22,.35),(0,.45)],8,W);g.rohr(P3(25.4,0,SD+2.4),P3(25.5,0,SD+4.6),.03,.02,GR)
for X in(26.55,27.9):  # Lüfterkästen mit runden Gittern
    g.kasten(P3(X,-1.2,SD+.13),(1.2,0,0),(0,2.2,0),1.05,W)
    for i in range(4):
        for j in range(2):scheib(X+.18+i*.28,-1.215,SD+.42+j*.42,.10,DU,10)
# Kamin: geneigt, breiter Mantel unten, schwarzer Ring, schwarze Haube
def kegel(p,q,r0,r1,m,N=30):
    p,q=Vector(P3(*p)),Vector(P3(*q))
    for i in range(N):
        a,b=i/N*2*pi,(i+1)/N*2*pi;f=lambda c,R,w:(c[0]+cos(w)*R*1.12,c[1]+sin(w)*R*.86,c[2]);g.face([f(p,r0,a),f(p,r0,b),f(q,r1,b),f(q,r1,a)],None,m)
KX,NEI=30.85,.155;kp=lambda h:(KX+h*NEI,0,SD+h)
kegel(kp(0),kp(2.35),1.42,1.33,W);kegel(kp(2.30),kp(2.52),1.38,1.38,SW);kegel(kp(2.52),kp(2.54),1.38,1.10,W);kegel(kp(2.52),kp(5.0),1.12,1.05,W);kegel(kp(4.98),kp(6.65),1.09,1.08,SW);kegel(kp(6.65),kp(6.67),1.08,.95,SW);kegel(kp(6.67),kp(5.6),.95,.93,DU)
g.rohr(P3(KX+1.55,-.7,SD),P3(KX+1.75,-.7,SD+1.8),.17,.17,W,8);g.rohr(P3(KX+.2,-1.25,SD+.4),P3(KX+.85,-1.08,SD+5.0),.045,.045,GO,6);g.rot(P3(KX+.86,-1.08,SD+4.9),[(.04,0),(.13,.06),(.13,.4),(0,.52)],8,GO)
for a,b in((38.5,-3),(38.5,3),(27.8,-2.2),(27.8,2.2)):g.rohr(P3(KX+.75,0,SD+4.9),P3(a,b,SD+.1),.014,.014,GR,3)
def hutze(X,y,z,h,R,vor=-1):
    g.rot(P3(X,y,z),[(R*.80,0),(R*.74,h)],14,W);K=[]
    for i in range(17):a=i/16*pi/2;K.append(((X+vor*R*1.05*(1-cos(a)),y,z+h+R*1.05*sin(a)),R*(.74+.42*(i/16)**1.5)))
    for (p,a),(q,b) in zip(K,K[1:]):g.rohr(P3(*p),P3(*q),a,b,W,14)
    p,a=K[-1];g.rohr(P3(*p),P3(p[0]+vor*.02,p[1],p[2]),a,.02,RO,14)
hutze(28.95,-.7,SD+.1,3.0,.50);hutze(20.0,-1.6,SD+.1,.75,.42);hutze(17.0,-3.1,OD+.18,1.45,.46);hutze(41.0,-3.35,OD-.9,3.6,.20,1)
# Rettungsboot mit Plane an Davits
bx,by,bz=25.55,-6.3,OD+.55
for i in range(22):
    a,b=[-1+2*(i+k)/22 for k in(0,1)];wa,wb=[1.0*(1-abs(q)**2.8) for q in(a,b)]
    for j in range(8):
        u,v=[(j+k)/8*pi for k in(0,1)];Q=lambda q,w,z:P3(bx+q*2.75,by+cos(z)*w,bz+.62-sin(z)*.85*(.6+.4*(1-abs(q)**3))+.20*q*q);g.face([Q(a,wa,u),Q(b,wb,u),Q(b,wb,v),Q(a,wa,v)],None,W)
    for s in(-1,1):g.face([P3(bx+a*2.75,by+s*wa,bz+.62+.2*a*a),P3(bx+b*2.75,by+s*wb,bz+.62+.2*b*b),P3(bx+b*2.75,by,bz+1.02+.06*b*b),P3(bx+a*2.75,by,bz+1.02+.06*a*a)][::-s],None,CR)
for d in(-2.75,2.75):
    K=[(by+1.2,OD+.18),(by+1.2,OD+2.0),(by+.9,OD+2.7),(by+.2,OD+3.0),(by,OD+2.8)]
    for (a,b),(c,e_) in zip(K,K[1:]):g.rohr(P3(bx+d,a,b),P3(bx+d,c,e_),.07,.07,W,6)
    g.rohr(P3(bx+d,by,OD+2.8),P3(bx+d*.86,by,bz+.9),.016,.016,GR,3)
# Masten schräg nach achtern, Flaggen
FM,AM=((15.9,0,OD+.1),(19.3,0,20.6)),((44.3,0,OD),(47.4,0,20.6))
for a,b in(FM,AM):g.rohr(P3(*a),P3(*b),.15,.06,HZ,8)
for q in((8,-2.6),(8,2.6),(22,-3),(22,3)):g.rohr(P3(18.6,0,17.4),P3(q[0],q[1],OD+.2 if q[0]<16 else SD+.1),.013,.013,GR,3)
for q in((40,-3),(56,-3.4),(40,3),(56,3.4)):g.rohr(P3(46.7,0,17.4),P3(q[0],q[1],SD+.1),.013,.013,GR,3)
def fahne(o,b,h,art,fall=.16):
    N=34;M=22;O=Vector(P3(*o));Q=lambda i,j:O+Vector((b*i/N*.95,-.34*sin(i/N*7.5+j*.10)*(i/N)**.6+.1*sin(j*.3),-h*j/M-b*fall*(i/N)**1.4))
    for i in range(N):
        for j in range(M):
            u,v=(i+.5)/N,(j+.5)/M
            if art=='ch':U,V=(u-.5)*b/h,v-.5;m=W if (abs(U)<.10 and abs(V)<.32)or(abs(V)<.10 and abs(U)<.32) else RO
            else:
                if abs(v-.5)>.5*(1-u*.85):continue
                m=W if v<.5 else BL
            g.face([Q(i,j),Q(i+1,j),Q(i+1,j+1),Q(i,j+1)],None,m)
g.rohr(P3(63.1,0,2.4),P3(66.9,0,7.0),.06,.04,W,6);fahne((66.8,0,6.9),2.9,2.9,'ch',.55);fahne((19.3,0,20.5),2.3,1.3,'lu');g.rohr(P3(.35,0,3.3),P3(.35,0,7.0),.04,.03,W,6);fahne((.35,0,6.95),1.3,.8,'lu',.2)
def kette(a,b,dur):
    a,b=Vector(a),Vector(b);n_=int((b-a).length/.78)
    p=[a.lerp(b,i/n_)-Vector((0,0,dur*4*(i/n_)*(1-i/n_))) for i in range(n_+1)]
    for q,w in zip(p,p[1:]):g.rohr(q,w,.012,.012,DU,3)
    for q in p[1:]:g.rot(q-Vector((0,0,.12)),[(0,0),(.055,.03),(.065,.08),(0,.15)],6,GLK)

def K_(p,q,d):kette(P3(*p),P3(*q),d)
K_((.4,0,7.0),(19.3,0,20.5),1.1);K_((19.3,0,20.5),(KX+1.,0,SD+6.9),1.0);K_((KX+1.,0,SD+6.9),(47.4,0,20.5),1.0);K_((47.4,0,20.5),(66.6,0,7.0),1.2)
def leiste(x0,x1,wf,z,ab=.95):
    n_=int((x1-x0)/ab)
    for i in range(n_+1):X=x0+(x1-x0)*i/n_;g.rot(P3(X,-(wf(X)+.03),z),[(0,0),(.05,.03),(.058,.07),(0,.13)],6,GLK)
leiste(33.6,59.5,lambda X:3.95,SD-.06);leiste(6,15.8,wo,OD-.16);leiste(16,30.4,lambda X:ww(X),OD+.02);leiste(16.2,33.4,lambda X:3.35,SD-.12)
RD=SD+.12
def ab_(X):return X-H0
RDV=OD+.0
def rack(X0,nx,ny,ab,ra_,h,y0,z):
    for i in range(nx):
        for j in range(ny):g.rot(P3(X0+i*ab+r.uniform(-.01,.01),y0+j*ab*1.6,z),[(ra_,0),(ra_,h),(ra_*.86,h),(ra_*.86,h-.5)],10,TU)
        g.kasten(P3(X0+i*ab-ab*.5,y0-ra_-.05,z),(.05,0,0),(0,ny*ab*1.6,0),h*.75,HZ)
    for q in(.3,.62):g.kasten(P3(X0-ab*.6,y0-ra_-.10,z+h*q),(nx*ab+.1,0,0),(0,.05,0),.13,HZ)
# Abschussrohre: Podest über dem Sonnendach, dazu Vordeck oben
g.kasten(P3(34.6,-3.5,SD+.22),(23.4,0,0),(0,7.,0),.12,HZ)
for X0,nx,ny,ab,ra_,h in((35.2,9,3,.44,.16,1.30),(39.8,7,3,.50,.20,1.55),(43.9,2,3,.66,.27,1.95),(48.6,8,3,.44,.16,1.30),(52.7,9,3,.46,.18,1.45)):rack(X0,nx,ny,ab,ra_,h,-3.1,SD+.34)
rack(7.6,7,3,.44,.16,1.25,-2.2,OD+.18);rack(11.4,7,3,.42,.15,1.15,-2.6,OD+.18)
for X0 in(38.9,46.6,51.9,57.3):
    for i in range(7):a=(i/6*2-1)*.62;g.rohr(P3(X0+i*.10-.3,-3.4,SD+.36),P3(X0+i*.10-.3+sin(a)*.95,-3.4,SD+.36+cos(a)*.95),.055,.055,TU,8)
def mensch(x,y,z,f,helm=False,g_=1.):
    h=r.uniform(1.6,1.85)*g_;g.rot((x,y,z),[(.16,0),(.19,.5*h),(.25,.62*h),(.24,.78*h),(.10,.84*h)],8,f);g.rot((x,y,z+.83*h),[(.05,0),(.10,.03),(.115,.13),(.09,.23),(0,.27)],8,HA);g.rot((x,y,z+.94*h),[(.125,0),(.13,.05),(.09,.14),(0,.17)],8,GO if helm else r.choice([DU,RO,GR,HZ,W]))
kl=[DU,DU,DU,GR,SW,TU,HZ,BL,RO,CR]
def leute(x0,x1,y,z,d=.72,a=.45,b=1.25):
    X=x0
    while X<x1:
        if r.random()<d:mensch(X-H0,y(X)+r.uniform(-.1,.25),z(X),r.choice(kl))
        X+=r.uniform(a,b)
leute(3,15.6,lambda X:-(hb(X)-.45),lambda X:1.27+.35*max(0,1-X/9),.9,.35,.8);leute(31,62,lambda X:-(hb(X)-.45),lambda X:1.27,.85,.4,1.);leute(6.4,7.4,lambda X:-1.6,lambda X:OD+.18);leute(44,59,lambda X:-(hb(X)-.45),lambda X:OD+.18,.8);leute(16.5,43,lambda X:-3.4,lambda X:OD+.18,.35)
for X,y in((38.3,-1.),(47.4,-1.2),(14.9,-1.5)):mensch(X-H0,y,(SD+.34) if X>16 else OD+.18,GR,True)
mensch(23.4-H0,-2.6,SD+.13,SW)
o=g.objekt('schiff',MA)
f=bpy.data.curves.new('nam','FONT');f.body=NAME;f.size=.98;f.align_x='CENTER';f.extrude=.02;f.bevel_depth=.008;f.space_character=1.10;q=bpy.data.objects.new('nam',f);q.location=(RX-H0,-(ww(RX)+.03),1.30);q.rotation_euler=(pi/2,0,0);S.collection.objects.link(q);f.materials.append(MA[GO]);bpy.context.view_layer.update();t=q
def stern(X,z,R=.30):g2=G();g2.face([(X-H0+cos(pi/2+i*pi/5)*R*(1 if i%2==0 else .42),-(ww(RX)+.05),z+sin(pi/2+i*pi/5)*R*(1 if i%2==0 else .42)) for i in range(10)],None,0);return g2.objekt('st',[MA[GO]])
nb=q.dimensions[0]/2+.78;st1=stern(RX-nb,1.66);st2=stern(RX+nb,1.66)
# Wasser: spiegelt Lichter an die Bordwand
bpy.ops.mesh.primitive_plane_add(size=400,location=(0,0,0));wa=bpy.context.object;wa.data.materials.append(einfach('wasser',(.004,.008,.012),.16));wa.visible_camera=False
bpy.ops.mesh.primitive_plane_add(size=400,location=(0,0,-.10));ha=bpy.context.object;ha.is_holdout=True;ha.visible_diffuse=ha.visible_glossy=ha.visible_shadow=False
YAW=math.radians(5)
e=bpy.data.objects.new('e',None);S.collection.objects.link(e)
for ob in(o,q,st1,st2):ob.parent=e
e.rotation_euler[2]=YAW
B0,Z0_,Z1_=74.,-.6,21.4
LX={}
def lampe(n,typ,p,en,f=(1,1,1),ra=.3,**k):
    l=bpy.data.lights.new(n,typ);l.energy=en;l.color=f
    if typ=='SUN':l.angle=ra
    else:l.shadow_soft_size=ra
    ob=bpy.data.objects.new(n,l);S.collection.objects.link(ob)
    if typ=='SUN':ob.rotation_euler=Vector(p).to_track_quat('-Z','Y').to_euler()
    else:ob.location=p;ob.parent=e
    LX.setdefault(n.split('.')[0].split('_')[0],[]).append(ob)
warm=(1,.64,.32)
for x in np.arange(33.5,43,4.5):lampe('an_%d'%int(x),'POINT',P3(float(x),-3.6,SD-.5),16,warm,.12)
for x in np.arange(45,59.5,3.6):lampe('an_%d'%int(x),'POINT',P3(float(x),-2.4,SD-.4),34,warm,.12)
for x in list(np.arange(32.5,61,3.6))+[7.5,10.5,13.8]:lampe('an_u%d'%int(x),'POINT',P3(float(x),-(hb(float(x))-.4),OD-.3),13,warm,.12)
def strahler(n,p,z,en,gr):lampe(n,'SPOT',P3(*p),en,(1,.80,.55),.2);LX['an'][-1].rotation_euler=(Vector(P3(*z))-Vector(P3(*p))).to_track_quat('-Z','Y').to_euler();LX['an'][-1].data.spot_size=gr;LX['an'][-1].data.spot_blend=.8
strahler('an_f',(63.4,-1.5,3.4),(68.2,0,5.2),120,1.0);strahler('an_r',(RX,-9.5,2.0),(RX,-7.5,3.2),26,1.0);strahler('an_k',(35.5,-3,SD+.4),(31.5,0,SD+5),260,.8);strahler('an_k2',(27,-3,SD+.3),(31.,0,SD+4.6),160,.8);strahler('an_n',(RX,-13.5,.9),(RX,-7.5,1.9),260,1.25);strahler('an_b',(3,-8,.6),(5.5,-1.5,2.),90,1.3)
lampe('mond','SUN',(.74,.40,-.54),.35,(.62,.74,1),.01)
for n_,v in(('L',(.72,.34,-.55)),('C',(.05,.42,-.86)),('R',(-.72,.34,-.55))):lampe(n_,'SUN',v,2.2,(1,1,1),.5);lampe(n_+'_w','SUN',(v[0]*.5,.75,.42),.35,(1,1,1),1.2)
for x in(-21,6,14,24):lampe('M_%d'%x,'POINT',(x,-5.2,SD+7.5),9000,(1,1,1),1.6)
ka=bpy.data.cameras.new('k');ka.sensor_width=36;ka.lens=36*416/B0;ka.clip_end=5000;ko=bpy.data.objects.new('k',ka);ko.location=(0,-416,6);ko.rotation_euler=(pi/2,0,0);S.collection.objects.link(ko);S.camera=ko;ka.shift_x=2.2/B0;ka.shift_y=((Z0_+Z1_)/2-6)/B0
BR=1480;S.render.resolution_x=BR;S.render.resolution_y=round(BR*(Z1_-Z0_)/B0);S.render.engine='CYCLES';C=S.cycles;C.samples=14 if KURZ else 72;C.use_denoising=True;C.max_bounces=6;C.sample_clamp_indirect=3;S.render.film_transparent=True;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='OPEN_EXR';S.render.image_settings.color_mode='RGBA'
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;bg=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0]
print('Flächen',len(o.data.polygons),flush=True)
for was in(('an','C') if KURZ else ('an','mond','L','C','R','M')):
    for k,l in LX.items():
        for ob in l:ob.hide_render=k!=was
    glut(was=='an');bg.inputs[0].default_value=(.32,.45,.95,1) if was=='mond' else (1,1,1,1);bg.inputs[1].default_value={'mond':.06,'an':0,'M':.0}.get(was,.10);S.render.filepath=ORT+'dampf%d_%s.exr'%(NR,was);bpy.ops.render.render(write_still=True);print(was,flush=True)
