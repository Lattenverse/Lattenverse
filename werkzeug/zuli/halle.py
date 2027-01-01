# Zuli von innen: Gewächshaus, fünf Edel-Bonsi im Halbkreis, Tische voller Pflanzen
import sys;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.')]
from dinge import *
import welt as W,bonsi3d as B3,baum3d as BA,arten as AR
from spital import quader,glattmat,zylinder,leucht
AUGE=np.array([0,0,1.62])
# Drei Stufen im Halbkreis, der Kaiser allein in der Mitte dahinter: (Art, Grad, Abstand, Höhe)
STUFEN=[(1.95,2.45,.78),(2.75,3.30,1.02),(3.75,4.40,1.28)]
RANG=[[(0,-84),(1,-63),(2,-42),(3,-21),(4,0),(5,21),(6,42),(7,63),(8,84)],[(9,-72),(10,-48),(11,-24),(12,0),(13,24),(14,48),(15,72)],[(16,-68),(17,-50),(18,-32.5),(19,-15.5),(20,15.5),(21,32.5),(22,50),(23,68)]]
KAISER=(0.,6.0,1.62);MASS=1.30
def orte():
    L={}
    for (r0,r1,z),R in zip(STUFEN,RANG):
        for i,g in R:a=math.radians(g);r_=(r0+r1)/2;L[i]=(np.array([math.sin(a)*r_,math.cos(a)*r_,z]),a)
    L[24]=(np.array(KAISER),0.);return L
def weg(o):W.S.collection.objects.unlink(o);return o
def kugelbusch(seed,rad,n,gr,mat,flach=1.):
    r=np.random.default_rng(seed);d=r.normal(size=(n,3));d/=np.linalg.norm(d,axis=1,keepdims=True);X=d*rad*(r.random(n)**.16)[:,None]*[1,1,flach];X[:,2]+=rad*flach;V,F,k=B3.streublatt(r,X,d+r.normal(0,.5,d.shape),r.normal(size=(n,3)),gr*r.uniform(.7,1.2,n),'oval');return netz('kb%d'%seed,V,F,mat,True,attr={'ton':np.repeat(np.clip(r.normal(.5,.25,n),0,1),k)})
def topf(r0,h,mat):return [(r0*.2,.004),(r0*.72,.0),(r0*.76,.004),(r0*.96,h*.80),(r0*1.05,h*.81),(r0*1.06,h),(r0*.96,h),(r0*.94,h*.88),(r0*.1,h*.88)]
def pflanze(name,teile,r0,h,mt):
    """Topf und Pflanze zu einem Körper verbinden"""
    o=B3.drehschale(topf(r0,h,mt),mt,28)+[t for t in teile]
    for t in teile:t.location.z=h*.85
    bpy.ops.object.select_all(action='DESELECT')
    for q in o:q.select_set(True)
    bpy.context.view_layer.objects.active=o[0];bpy.ops.object.join();q=bpy.context.view_layer.objects.active;q.name=name;return weg(q)
def blumen(seed,rad,farbe,farbe2,mat):
    r=np.random.default_rng(seed);x,d,w=B3.kuppe(r,np.zeros(3),rad,520,.95,.008);a=B3.laub(r,x,d+r.normal(0,.4,d.shape),'oval',.034*r.uniform(.7,1.2,len(x)),mat,'bl');y,d,w=B3.kuppe(r,np.array([0,0,.012]),rad*.98,95,.98,.006);b=B3.laub(r,y,d+r.normal(0,.2,d.shape),'bluete',.021*r.uniform(.75,1.15,len(y)),BA.blattmat('bm%d'%seed,farbe,farbe2,.4,farbe2),'bb');return [a,b]
def sorten():
    ton=glattmat('terra',(.36,.135,.065),.85,staub=.5);sw=glattmat('plastiktopf',(.035,.035,.035),.5);we=glattmat('weisstopf',(.70,.69,.66),.35);g1=B3.glanzblatt('hl1',(.020,.055,.014),(.075,.15,.030),.36);g2=B3.glanzblatt('hl2',(.045,.085,.020),(.16,.24,.055),.42);P=[]
    for i,(a,b) in enumerate((((.50,.02,.03),(.80,.05,.06)),((.75,.38,.01),(.92,.62,.04)),((.72,.70,.66),(.90,.89,.85)),((.20,.04,.42),(.42,.14,.70)),((.70,.10,.30),(.90,.34,.52)),((.80,.20,.02),(.93,.36,.05)))):P.append(pflanze('p%d'%i,blumen(20+i,.125,a,b,g1 if i%2 else g2),.085,.13,sw))
    P.append(pflanze('p6',[kugelbusch(1,.15,2300,.026,B3.glanzblatt('buxl',(.016,.050,.010),(.060,.13,.022),.4))],.11,.17,ton));P.append(pflanze('p7',[kugelbusch(2,.13,900,.060,g2,1.25)],.10,.16,we))
    gr=M('grhell');t=gr.at('ton');gm=gr.fertig(Base_Color=gr.mix(t,(.06,.10,.025),(.22,.27,.09)),Roughness=.5);W.S.collection.objects.link(q:=grasobj(4,gm,170,.46,.0042,.05));P.append(pflanze('p8',[q],.10,.16,ton));mr=rindenmat('hrinde',(.12,.09,.07),(.30,.25,.19))
    b=BA.laubbaum(31,1.5,2600,.030,mr,g1,wolke=1.0);P.append(pflanze('p9',[b],.15,.26,ton));b=BA.laubbaum(35,1.9,3000,.034,mr,BA.blattmat('olive',(.08,.11,.065),(.24,.28,.18),.2),wolke=1.0);P.append(pflanze('p10',[b],.17,.30,we));f=fichtenobj(8,1.5,mr,nadelmat('hnadel',1.6),.8);W.S.collection.objects.link(f);P.append(pflanze('p11',[f],.15,.24,sw));return P
def halle(nur=None):
    alu=glattmat('alu',(.62,.63,.63),.38,1.,staub=.2);ws=glattmat('weisstahl',(.72,.73,.71),.45,staub=.25);ho=M('leim');p=pos_(ho);m=ho.rausch(p,5,7,.62,1.3,(1.,1.,.10));k=ho.rausch(p,60,4,.6,0,(1,1,.1));holzm=ho.fertig(Base_Color=ho.mix(ho.r(m,.32,.68),(.30,.165,.075),(.52,.33,.17)),Roughness=.55,Specular_IOR_Level=.35,Normal=ho.bump(k,.25,.001))
    # Boden: geschliffener Beton mit Fugen und nassen Stellen
    b=M('hboden');p=pos_(b);g=b.rausch(p,.8,7,.62);f=b.rausch(p,14,6,.65);q=b.n('ShaderNodeSeparateXYZ',{0:p});fu=b.ma('MINIMUM',b.ma('PINGPONG',q.outputs[0],.75),b.ma('PINGPONG',b.ma('ADD',q.outputs[1],.3),.75));fm=b.r(fu,.004,.007,1,0);na=b.r(b.rausch(p,.55,6,.6,.8),.56,.64);c=b.mix(b.r(g,.3,.7),(.23,.22,.20),(.36,.345,.315));c=b.mix(b.r(f,.35,.7,.35,0),c,(.13,.12,.10));c=b.mix(b.ma('MULTIPLY',na,.55),c,(.08,.075,.068));c=b.mix(b.ma('MULTIPLY',fm,.8),c,(.05,.047,.04));V=np.array([(-13,-9,0),(13,-9,0),(13,34,0),(-13,34,0)],float);netz('hboden',V,[(0,1,2,3)],b.fertig(Base_Color=c,Roughness=b.mix(na,(.55,)*3,(.07,)*3),Specular_IOR_Level=.5,Normal=b.bump(f,b.r(na,0,1,.35,.02),.003)),False,attr={'ruh':V})
    # Tragwerk: Leimholzbogen und Pfetten, darüber Glas mit Sprossen
    X=11.;hb=lambda x:4.1+3.3*(1-(x/X)**2)
    for y in np.arange(-6,33,3.0):
        x=np.linspace(-X,X,34);z=hb(x);P=np.stack([x,0*x+y,z],1);T=np.gradient(P,axis=0);T/=np.linalg.norm(T,axis=1,keepdims=True);N=np.stack([-T[:,2],0*x,T[:,0]],1);a,b_=.11,.055;V=np.concatenate([np.stack([p+N[i]*a*u+np.array([0,b_*v,0]) for u,v in((-1,-1),(1,-1),(1,1),(-1,1))]) for i,p in enumerate(P)]);netz('bogen',V,B3.gitter2(34,4),holzm,False,attr={'ruh':V[:,[1,2,0]]})
        for s in(-1,1):quader('st',(s*X-.09,y-.07,0),(s*X+.09,y+.07,4.1),holzm,.01)
    for x in np.linspace(-10,10,11):quader('pf',(x-.035,-7,hb(x)+.10),(x+.035,33,hb(x)+.19),holzm,.006)
    n=46;x=np.linspace(-X,X,n);sp=[]
    for i,x_ in enumerate(x):V,F=roehre(np.array([(x_,-7,hb(x_)+.21),(x_,12,hb(x_)+.21),(x_,33,hb(x_)+.21)]),[.016]*3,4);sp.append((V,F))
    o=0;SV=[];SF=[]
    for V,F in sp:SV.append(V);SF.append(F+o);o+=len(V)
    for y in np.arange(-7,33,1.5):P=np.stack([x,0*x+y,hb(x)+.21],1);V,F=roehre(P,[.013]*n,4);SV.append(V);SF.append(F+o);o+=len(V)
    for s in(-1,1):
        for y in np.arange(-7,33,1.0):V,F=roehre(np.array([(s*X,y,.0),(s*X,y,2),(s*X,y,4.1)]),[.018]*3,4);SV.append(V);SF.append(F+o);o+=len(V)
        for z in(1.,2.1,3.2,4.08):V,F=roehre(np.array([(s*X,-7,z),(s*X,12,z),(s*X,33,z)]),[.018]*3,4);SV.append(V);SF.append(F+o);o+=len(V)
    V=np.concatenate(SV);netz('sprossen',V,np.concatenate(SF),alu,False,attr={'ruh':V})
    gl=M('dachglas');g1=gl.n('ShaderNodeBsdfTransparent',{'Color':(.86,.90,.88,1)});g2=gl.n('ShaderNodeBsdfGlossy',{'Roughness':.02});fr=gl.n('ShaderNodeFresnel',{'IOR':1.35});mx=gl.n('ShaderNodeMixShader',{0:fr.outputs[0]});gl.t.links.new(g1.outputs[0],mx.inputs[1]);gl.t.links.new(g2.outputs[0],mx.inputs[2]);gl.t.links.new(mx.outputs[0],gl.out.inputs[0]);P=np.stack([x,0*x-7,hb(x)+.23],1);V=np.concatenate([P,P+[0,40,0]]);netz('dach',V,[(i,i+1,n+i+1,n+i) for i in range(n-1)],gl.m,True,attr={'ruh':V})
    for s in(-1,1):V=np.array([(s*X,-7,0),(s*X,33,0),(s*X,33,4.3),(s*X,-7,4.3)],float);netz('wand',V,[(0,1,2,3)],gl.m,False,attr={'ruh':V})
    n2=24;x=np.linspace(-X,X,n2)
    for y in(33.,-7.):V=np.concatenate([np.stack([x,0*x+y,0*x],1),np.stack([x,0*x+y,hb(x)+.2],1)]);netz('giebel',V,[(i,i+1,n2+i+1,n2+i) for i in range(n2-1)],gl.m,False,attr={'ruh':V})
    # Schattentücher unter dem Dach
    from spital import stoffmat
    tu=stoffmat('tuch',(.80,.79,.74),.55,300)
    for x0,x1,y0,y1 in((-9,-4.4,2.5,8.4),(4.4,9,2.5,8.4),(-9,-4.4,11.5,17.4),(4.4,9,11.5,17.4),(-3.6,3.6,9.4,14.4)):
        nx,ny=30,30;u,v=np.meshgrid(np.linspace(0,1,nx),np.linspace(0,1,ny));X_=x0+(x1-x0)*u;Y_=y0+(y1-y0)*v;Z=hb(X_)-.32-.30*(4*v*(1-v))**.8+.02*np.sin(v*50+u*3);V=np.stack([X_,Y_,Z],2).reshape(-1,3);netz('tuch',V,gitter(ny,nx),tu,True,attr={'ruh':V})
    # Drei Stufen, Schiefer auf Holz, je eine kleine Tafel
    from spital import stoffmat
    sf=M('schiefer');p=pos_(sf);k=sf.rausch(p,9,8,.7);l=sf.rausch(p,2,6,.6,.8,(1,1,9));sm=sf.fertig(Base_Color=sf.mix(sf.r(k,.3,.7),(.030,.033,.037),(.085,.090,.095)),Roughness=.62,Normal=sf.bump(k,.6,.004,sf.bump(l,.5,.006)));tm=glattmat('tafel',(.018,.02,.02),.7)
    def bogenbank(r0,r1,z0,z1,g0,g1,mat,uvk=1.):
        n=80;a=np.radians(np.linspace(g0,g1,n));R=[(r0,z0),(r1,z0),(r1,z1),(r0,z1)];V=np.array([(math.sin(q)*r_,math.cos(q)*r_,z) for q in a for r_,z in R]);F=B3.gitter2(n,4);F=np.vstack([F,[(3,2,1,0),((n-1)*4,(n-1)*4+1,(n-1)*4+2,(n-1)*4+3)]]);ruh=np.array([(q*r0*uvk,r_*.9,z) for q in a for r_,z in R]);o=netz('bank',V,F,mat,False,attr={'ruh':ruh});m=o.modifiers.new('b','BEVEL');m.width=.006;m.segments=2;m.limit_method='ANGLE';return o
    for k,((r0,r1,z),R) in enumerate(zip(STUFEN,RANG)):
        for g0,g1 in (((-95,95),) if k<2 else ((-78,-8),(8,78))):bogenbank(r0+.02,r1,0,z-.045,g0,g1,holzm);bogenbank(r0-.02,r1+.02,z-.045,z,g0-.4,g1+.4,sm)
    o=orte();r=np.random.default_rng(5)
    for i,(c,a) in sorted(o.items()):
        if nur is not None and i not in nur:continue
        e=AR.art(i);e.location=c;k=MASS*(1.2 if i==24 else 1.);e.scale=(k,)*3;e.rotation_euler=(0,0,-a+r.uniform(-.35,.35));r_=np.hypot(c[0],c[1]);d=np.array([c[0],c[1],0])/r_
        if i<24:R0=min(STUFEN,key=lambda s_:abs((s_[0]+s_[1])/2-r_))[0];t=quader('tafel',(-.055,-.006,-.050),(.055,.004,.014),tm,.003);t.location=d*(R0-.028)+[0,0,c[2]-.075];t.rotation_euler=(0,0,-a)
    kz=KAISER;quader('kp',(kz[0]-.62,kz[1]-.45,0),(kz[0]+.62,kz[1]+.45,kz[2]-.06),holzm,.01);quader('kpp',(kz[0]-.67,kz[1]-.50,kz[2]-.06),(kz[0]+.67,kz[1]+.50,kz[2]),sm,.008);go=glattmat('goldtafel',(.80,.55,.20),.25,1.);quader('kt',(kz[0]-.20,kz[1]-.475,kz[2]-.30),(kz[0]+.20,kz[1]-.45,kz[2]-.16),go,.004)
    ms=glattmat('messing',(.78,.55,.24),.22,1.);sa=stoffmat('samt',(.30,.012,.03),0,300)
    for sx in(-1,1):
        for y in(kz[1]-1.05,kz[1]+.75):x=kz[0]+sx*1.12;V,F=roehre(np.array([(x,y,0),(x,y,.001),(x,y,.02),(x,y,.03),(x,y,.96),(x,y,.97),(x,y,1.0),(x,y,1.03),(x,y,1.05)]),[.001,.15,.15,.022,.022,.04,.045,.035,.002],24);netz('pf',V,F,ms,True,attr={'ruh':V})
        P=[(kz[0]+sx*1.12,kz[1]-1.05+1.8*t,.93-.24*4*t*(1-t)) for t in np.linspace(0,1,24)];V,F=roehre(np.array(P),[.022]*24,12);netz('seil',V,F,sa,True,attr={'ruh':V*.3})
    P=[(kz[0]-1.12+2.24*t,kz[1]-1.05,.93-.26*4*t*(1-t)) for t in np.linspace(0,1,24)];V,F=roehre(np.array(P),[.022]*24,12);netz('seil',V,F,sa,True,attr={'ruh':V*.3})
    def spot(z,p,en,gr=30,far=(1,.88,.72)):
        q=bpy.data.lights.new('sp','SPOT');q.energy=en;q.spot_size=math.radians(gr);q.spot_blend=.8;q.shadow_soft_size=.05;q.color=far;s=bpy.data.objects.new('sp',q);W.S.collection.objects.link(s);s.location=p;s.rotation_euler=(Vector(z)-s.location).to_track_quat('-Z','Y').to_euler()
    spot(np.array(kz)+[0,0,.55],(kz[0]-1.2,kz[1]-2.6,4.2),420,26);spot(np.array(kz)+[0,0,.6],(kz[0]+1.6,kz[1]-1.8,4.2),160,30,(.80,.90,1.))
    for g in(-72,-48,-24,0,24,48,72):a=math.radians(g);spot((math.sin(a)*2.9,math.cos(a)*2.9,1.2),(math.sin(a)*1.2,math.cos(a)*1.2,4.0),190,62)
    from spital import stoffmat
    # Tische mit Pflanzen
    r=np.random.default_rng(3);PP=[];PR=[];PS=[];PN=[];T=lambda x,y,z,n,s=1.:(PP.append((x,y,z)),PR.append((0,0,r.uniform(0,6.28))),PS.append(s*r.uniform(.88,1.12)),PN.append(n))
    lat=glattmat('latten',(.30,.21,.125),.75,staub=.5)
    def tisch(x0,x1,y0,y1,z,sorte,ab=.29):
        for u in np.arange(x0,x1-.05,.115):quader('tl',(u,y0,z-.03),(u+.095,y1,z),lat,0)
        for u in(x0+.06,x1-.06):
            for v in np.linspace(y0+.1,y1-.1,max(2,int((y1-y0)/1.6)+1)):quader('tb',(u-.025,v-.025,0),(u+.025,v+.025,z-.03),alu,0)
        for j,v in enumerate(np.arange(y0+.16,y1-.1,ab)):
            for u in np.arange(x0+.16,x1-.10,ab):T(u+r.normal(0,.015),v+r.normal(0,.015),z,sorte(j,u))
    for s in(-1,1):
        for k,y0 in enumerate((8.6,12.8,17.0,21.2)):
            for x0,x1 in((1.55,2.95),(4.1,5.5),(6.6,8.0)):a,b=(x0,x1) if s>0 else (-x1,-x0);t=int(r.integers(0,6));tisch(a,b,y0,y0+3.6,.78,lambda j,u,t=t:(t+j//4)%6 if (k+int(x0))%3 else (6,7,8)[(j//3+t)%3],.29 if (k+int(x0))%3 else .36)
    for y in np.arange(1.0,26,1.05):
        for s in(-1,1):T(s*(9.4+r.uniform(-.2,.2)),y,0,int(r.integers(9,12)),1.35);T(s*(10.2+r.uniform(-.2,.2)),y+.5,0,int(r.integers(9,12)),1.6)
    # Seiten und Rückseite nahe beim Betrachter
    for s in(-1,1):
        for y in np.arange(-3.4,7.6,.85):
            if np.hypot(5.3,y)>4.7:T(s*(5.5+r.uniform(-.15,.15)),y,0,int((9,10,11)[r.integers(3)]),1.25);T(s*(6.6+r.uniform(-.15,.15)),y+.4,0,int((9,10,11)[r.integers(3)]),1.7)
        for x,y in((2.0,5.9),(2.7,5.5),(3.4,5.0),(4.0,4.4),(4.6,3.7)):T(s*x,y+.15,0,int((6,7,8)[r.integers(3)]),1.9);T(s*(x+.45),y+.95,0,int((9,10)[r.integers(2)]),1.35)
    for x in np.arange(-4.2,4.3,.9):T(x,-4.4+r.uniform(-.1,.1),0,int((9,10,11)[r.integers(3)]),1.4)
    # Ampeln
    for y in(8.4,11.4,14.4,17.4):
        for x in(-3.3,-1.1,1.1,3.3):T(x,y,2.75,int(r.integers(0,6)),1.7);V,F=roehre(np.array([(x,y,3.0),(x,y,4.),(x,y,hb(x)+.1)]),[.004]*3,4);netz('amp',V,F,alu,True,attr={'ruh':V})
    S_=sorten();streu('pflanzen',S_,PP,PR,PS,PN)
    # Name über dem Gang
    cu=bpy.data.curves.new('z','FONT');cu.body='Zuli';cu.size=1.35;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=.06;cu.bevel_depth=.008;import glob
    f=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if any(q in p for q in('Pacifico','Lobster','Poppins-Bold','Bold'))];cu.font=bpy.data.fonts.load(f[0]);print('Schrift',f[0]);o=bpy.data.objects.new('z',cu);W.S.collection.objects.link(o);o.location=(0,8.2,3.85);o.rotation_euler=(math.radians(90),0,0);cu.materials.append(glattmat('zgruen',(.02,.16,.045),.35));bpy.context.view_layer.update();bb=[o.matrix_world@Vector(q) for q in o.bound_box];x0,x1=min(q[0] for q in bb),max(q[0] for q in bb);quader('zb',(x0-.35,8.28,3.12),(x1+.35,8.34,4.58),holzm,.01)
    for x in(x0-.1,x1+.1):V,F=roehre(np.array([(x,8.31,4.58),(x,8.31,5.4),(x,8.31,hb(x)+.1)]),[.006]*3,5);netz('zk',V,F,alu,True,attr={'ruh':V})
    # Erde in Säcken, Giesskanne, Karette
    sk=glattmat('sack',(.55,.42,.10),.4,staub=.4);sk2=glattmat('sack2',(.09,.30,.12),.4,staub=.4)
    for i in range(5):
        for j in range(2):V,F=ico(4);V=np.sign(V)*np.abs(V)**.62;V=V*[.36,.24,.075];V=V+(V/np.linalg.norm(V,axis=1,keepdims=True))*(fbm(V*9+i+j*7,4)*.018)[:,None]+[-3.4-j*.02,-2.6+j*.52,.075+i*.135];netz('sk',V,F,sk if j else sk2,True,attr={'ruh':V})
    return S_
def licht():
    d=sonne(34,222,7.5,1.5,.8);return d
def rundblick(w,spp,pfad):
    """Ausschnitt des Kugelbilds: -100 bis 100 Grad, -38 bis 38 Grad"""
    W.neu(w,int(w*76/200),spp);halle();licht();c=W.S.cycles;c.max_bounces=6;c.diffuse_bounces=3;c.transparent_max_bounces=14;c.sample_clamp_indirect=3;k=bpy.data.cameras.new('p');k.type='PANO';k.clip_end=1e5;q=k if hasattr(k,'panorama_type') else k.cycles;q.panorama_type='EQUIRECTANGULAR';q.latitude_min,q.latitude_max=math.radians(-38),math.radians(38);q.longitude_min,q.longitude_max=math.radians(-100),math.radians(100);o=bpy.data.objects.new('p',k);W.S.collection.objects.link(o);o.location=AUGE;o.rotation_euler=(math.pi/2,0,0);W.S.camera=o;bild(pfad,True)
if __name__=='__main__':
    A=sys.argv
    if A[1]=='p':rundblick(int(A[2]),int(A[3]),A[4])
    if A[1]=='t':
        W.neu(405,720,int(A[2]));halle(eval(A[4]) if len(A)>4 else None);licht();c=W.S.cycles;c.max_bounces=6;c.diffuse_bounces=3;c.transparent_max_bounces=16
        for a in eval(A[3]):q=math.radians(a);kamera(AUGE,AUGE+np.array([math.sin(q),math.cos(q),-.16]),20);bild('h_%d.png'%a)
