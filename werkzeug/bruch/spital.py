# Spitalzimmer: Panorama vom Kopfkissen aus (Decke bis Bettende). Danach reicht Drehen, keine Parallaxe nötig
import sys;from dinge import *
import welt as W,bonsai as BO
def quader(n,x0,x1,mat,fase=.004,**k):
    a,b=np.array(x0,float),np.array(x1,float);V=np.array([[(a,b)[i>>q&1][q] for q in range(3)] for i in range(8)]);o=netz(n,V,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)],mat,False,attr={'ruh':V})
    if fase:m=o.modifiers.new('b','BEVEL');m.width=fase;m.segments=2
    return o
def glattmat(n,c,r=.5,met=0.,staub=.0,**k):
    m=M(n);p=pos_(m);g=m.rausch(p,6,5);return m.fertig(Base_Color=m.mix(m.r(g,.3,.7,0,staub),c,tuple(q*.72 for q in c)),Roughness=r,Metallic=met,**k)
def leucht(n,c,st):m=M(n);e=m.n('ShaderNodeEmission',{'Color':(*c,1),'Strength':st});m.t.links.new(e.outputs[0],m.out.inputs[0]);return m.m
def vorhang(n,x,y0,y1,z0,z1,mat,seed=1,tief=.045,nf=16,achse=0):
    ny,nz=int((y1-y0)*160),50;y,z=np.meshgrid(np.linspace(0,1,ny),np.linspace(0,1,nz));P=np.stack([y.ravel()*(y1-y0),z.ravel()*0,z.ravel()*0+seed],1);w=fbm(P*2.2,3).reshape(y.shape);f=np.sin((y*nf+w*1.6)*2*np.pi);f=np.sign(f)*np.abs(f)**.75;a=x+f*tief*(.55+.55*(1-z))+fbm(np.stack([y.ravel()*8,z.ravel()*3,z.ravel()*0+seed],1),3).reshape(y.shape)*.03;b=y0+y*(y1-y0)+np.cos((y*nf+w*1.6)*2*np.pi)*.012;V=np.stack([a,b,z0+z*(z1-z0)] if achse==0 else [b,a,z0+z*(z1-z0)],2).reshape(-1,3);return netz(n,V,gitter(nz,ny),mat,True,attr={'ruh':V})
def stoffmat(n,c,durch=.25,sk=700,streif=None):
    m=M(n);p=pos_(m);w=m.rausch(p,sk,2,.5);f=m.rausch(p,4,5);col=m.mix(m.r(f,.3,.7,0,.35),c,tuple(q*.86 for q in c))
    if streif:x=m.n('ShaderNodeSeparateXYZ',{0:p}).outputs[streif[0]];s=m.r(m.ma('PINGPONG',x,streif[1]),streif[1]-.012,streif[1]-.010);col=m.mix(m.ma('MULTIPLY',s,.8),col,streif[2])
    m.fertig(Base_Color=col,Roughness=.9,Sheen_Weight=.25,Specular_IOR_Level=.2,Normal=m.bump(w,.35,.0008))
    if durch:tr=m.n('ShaderNodeBsdfTranslucent',{'Color':(*c,1)});q=m.n('ShaderNodeMixShader',{0:durch});m.t.links.new(m.p.outputs[0],q.inputs[1]);m.t.links.new(tr.outputs[0],q.inputs[2]);m.t.links.new(q.outputs[0],m.out.inputs[0])
    return m.m
def zylinder(n,p,r,h,mat,k=40,achse=2,**kw):
    P=np.zeros((2,3))+p;P[1,achse]+=h;V,F=roehre(np.stack([P[0]]*2+[P[0]*.5+P[1]*.5]+[P[1]]*2),[r*.001,r,r,r,r*.001],k);return netz(n,V,F,mat,kw.get('glatt',False),attr={'ruh':V})
def bettdecke(mat):
    nu,nv=300,420;u,v=np.meshgrid(np.linspace(-1,1,nu),np.linspace(0,1,nv));x=u*.80;y=.18+v*1.62;ax=np.abs(x);kante=.47;ueber=np.maximum(ax-kante,0);X=np.sign(x)*(np.minimum(ax,kante)+.03*(1-np.exp(-ueber*30)));Z=.80-ueber*.93
    bein=lambda c,b:np.exp(-((x-c)/b)**2);l=glatt(.30,.55,y)*(1-glatt(1.58,1.70,y));h=.125*np.maximum(bein(-.135,.085),bein(.150,.088))*l*(1-.35*glatt(.6,1.5,y));h+=.115*bein(0,.23)*(1-glatt(.45,.95,y));h+=np.maximum(np.exp(-(((x+.150)/.085)**2+((y-1.60)/.085)**2)**1.4)*.115,np.exp(-(((x-.165)/.085)**2+((y-1.58)/.085)**2)**1.4)*.105);Q=np.stack([x.ravel(),y.ravel(),0*x.ravel()],1)
    f1=fbm(Q*[3.2,1.6,1]+4,4,2.,.5,True).reshape(x.shape);f2=fbm(Q*[2.0,5.5,1]+9,4,2.,.5,True).reshape(x.shape);f3=fbm(Q*[9,7,1],4).reshape(x.shape);h+=(np.clip(f1-.35,0,1)*.040+np.clip(f2-.40,0,1)*.035+f3*.006)*(1-.4*glatt(.47,.6,ax));Z=Z+h*np.exp(-ueber*6);X=X+np.sign(x)*glatt(0,.2,ueber)*(.028*np.sin(y*17+np.sin(y*5)*2)+.02);Y=y+fbm(Q*4+30,3).reshape(x.shape)*.012
    # umgeschlagener Rand
    V=np.stack([X,Y,Z],2).reshape(-1,3);return netz('decke',V,gitter(nv,nu),mat,True,attr={'ruh':Q})
def schirm(mat):  # Monitorfläche: Ecken merken für die laufende Kurve
    pass
MON=dict(m=np.array([-.80,1.02,1.42]),b=.40,h=.27)
def zimmer():
    wand=M('wand');p=pos_(wand);z=wand.n('ShaderNodeSeparateXYZ',{0:p}).outputs[2];c=wand.mix(wand.r(z,1.040,1.042),(.42,.56,.50),(.80,.79,.74));c=wand.mix(wand.r(wand.rausch(p,1.3,5),.35,.7,0,.12),c,(.55,.53,.48));wm=wand.fertig(Base_Color=c,Roughness=.72,Specular_IOR_Level=.3,Normal=wand.bump(wand.rausch(p,240,4,.6),.35,.0012))
    boden=M('linol');p=pos_(boden);bm=boden.fertig(Base_Color=boden.mix(boden.rausch(p,70,5,.7),(.30,.33,.33),(.44,.46,.45)),Roughness=.28)
    al=glattmat('alu',(.62,.63,.64),.32,1.);weiss=glattmat('weissl',(.80,.80,.78),.35);grau=glattmat('grau',(.22,.24,.25),.45);schw=glattmat('schwarz',(.012,.012,.014),.16);holz=M('buche');p=pos_(holz);hm=holz.fertig(Base_Color=holz.mix(holz.rausch(p,16,6,.6,.7,(1,1,.10)),(.40,.23,.11),(.62,.42,.24)),Roughness=.36,Normal=holz.bump(holz.rausch(p,60,4,.6,0,(1,1,.05)),.2,.0008))
    X0,X1,Y0,Y1,H=-2.3,2.2,-.9,4.1,2.72
    def flaeche(n,V,m):V=np.array(V,float);return netz(n,V,[(0,1,2,3)],m,False,attr={'ruh':V})
    flaeche('boden',[(X0,Y0,0),(X1,Y0,0),(X1,Y1,0),(X0,Y1,0)],bm);flaeche('hinten',[(X0,Y1,0),(X1,Y1,0),(X1,Y1,H),(X0,Y1,H)],wm);flaeche('kopf',[(X0,Y0,0),(X0,Y0,H),(X1,Y0,H),(X1,Y0,0)],wm);flaeche('links',[(X0,Y0,0),(X0,Y1,0),(X0,Y1,H),(X0,Y0,H)],wm)
    fy0,fy1,fz0,fz1=.35,3.35,.92,2.42
    for a,b,c_,d in((Y0,fy0,0,H),(fy1,Y1,0,H),(fy0,fy1,0,fz0),(fy0,fy1,fz1,H)):quader('fw',(X1,a,c_),(X1+.22,b,d),wm,0)
    for y in(fy0,fy0+1.5,fy1-.06):quader('fr',(X1+.10,y,fz0),(X1+.16,y+.06,fz1),weiss)
    for zz in(fz0,fz1-.06):quader('fr2',(X1+.10,fy0,zz),(X1+.16,fy1,zz+.06),weiss)
    quader('sims',(X1-.10,fy0-.05,fz0-.035),(X1+.12,fy1+.05,fz0),weiss)
    # Decke: Mineralfaserplatten in Schienen
    de=M('platte');p=pos_(de);lo=de.r(de.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':95.}).outputs[0],.0,.30,0,1);la=de.r(de.rausch(p,60,5,.7),.56,.64,1,0);dm=de.fertig(Base_Color=de.mix(de.ma('MULTIPLY',lo,la),(.30,.29,.27),de.mix(de.rausch(p,2,4),(.74,.73,.70),(.82,.81,.78))),Roughness=.95,Normal=de.bump(de.ma('MULTIPLY',lo,la),.6,.003));K=.6;ox,oy=-.30-3*K,-.9
    for i in range(-1,9):
        for j in range(0,9):
            a=ox+i*K;b=oy+j*K
            if a>X1 or a+K<X0:continue
            if i==3 and j in(2,3):continue
            r=np.random.default_rng(abs(i*31+j));k=.006*r.random();quader('pl',(max(a,X0)+.010,b+.010,H-.004+k),(min(a+K,X1)-.010,b+K-.010,H+.02),dm,.002)
    for i in range(-1,10):
        a=ox+i*K
        if X0<a<X1:quader('s1',(a-.012,Y0,H-.008),(a+.012,Y1,H+.01),weiss,0)
    for j in range(0,10):quader('s2',(X0,oy+j*K-.012,H-.0075),(X1,oy+j*K+.012,H+.01),weiss,0)
    a,b=ox+3*K,oy+2*K;quader('led',(a+.03,b+.03,H-.002),(a+K-.03,b+2*K-.03,H+.01),leucht('led',(1,.97,.91),9.),0)
    for q in((a+.012,b+.012,a+.032,b+2*K-.012),(a+K-.032,b+.012,a+K-.012,b+2*K-.012),(a,b+.012,a+K,b+.032),(a,b+2*K-.032,a+K,b+2*K-.012)):quader('ledr',(q[0],q[1],H-.012),(q[2],q[3],H+.01),weiss,.002)
    # Lüftung, Rauchmelder
    for i in range(5):s=.19-.035*i;V=np.array([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)])*[s,s,0]+[.9,2.4,H-.012-.004*(4-i)];W_=np.concatenate([V,V*1+np.array([(-1,-1,0),(1,-1,0),(1,1,0),(-1,1,0)])*[-.03,-.03,0]+[0,0,.018]]);netz('lu',W_,[(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],weiss,False,attr={'ruh':W_})
    zylinder('rm',(-.95,1.8,H-.045),.055,.045,weiss);zylinder('rm2',(-.95,1.8,H-.058),.030,.02,weiss)
    # Vorhangschiene und Vorhang links, Fenstervorhang rechts
    quader('schiene',(-1.32,Y0,H-.09),(-1.29,3.3,H-.065),al);[quader('sh',(-1.31,y,H-.07),(-1.30,y+.01,H),al,0) for y in(0,1.2,2.4,3.2)];vorhang('vh',-1.305,1.35,3.15,.35,H-.10,stoffmat('vs',(.30,.52,.53),.3),3,.05,15);vorhang('fv',2.10,3.0,3.62,.10,2.60,stoffmat('fvs',(.78,.74,.64),.45),8,.04,7);vorhang('fv2',2.10,.12,.50,.10,2.60,bpy.data.materials['fvs'],5,.04,5);quader('fs',(2.06,0,2.60),(2.12,3.9,2.63),al)
    # Bett
    lak=stoffmat('laken',(.80,.80,.79),0);quader('matr',(-.46,-.5,.56),(.46,1.80,.78),lak,.05);bettdecke(stoffmat('bezug',(.78,.80,.82),.08,900,(0,.055,(.36,.50,.66))));quader('fuss',(-.50,1.86,.42),(.50,1.90,1.02),hm,.02);quader('fussr',(-.53,1.85,.98),(.53,1.91,1.035),weiss,.02)
    for s in(-1,1):
        quader('seite',(s*.52-.012,.35,.86),(s*.52+.012,1.35,.89),al,.01);quader('seite2',(s*.52-.010,.35,.72),(s*.52+.010,1.35,.745),al,.008);[quader('sp',(s*.52-.010,y,.60),(s*.52+.010,y+.03,.88),al,.005) for y in(.37,.85,1.30)]
    # Tisch über dem Bett, darauf der Bonsai in der Nierenschale, mit Verband
    quader('tisch',(-.42,1.08,.945),(.42,1.48,.970),hm,.012);quader('tk',(-.43,1.07,.938),(.43,1.49,.948),grau,.008);quader('tb',(.46,1.26,.10),(.52,1.34,.945),al,.01)
    T=.970;cer=glattmat('chrom',(.72,.73,.74),.16,1.);t=np.linspace(0,2*np.pi,97)[:-1];nr=lambda f,z:np.stack([-.03+(.155*f+.03*np.cos(2*t)*0)*np.cos(t),1.285+(.082*f)*np.sin(t)-.045*np.cos(t)**2*1.,0*t+z],1);RR=[nr(.02,T+.002),nr(.82,T+.002),nr(.92,T+.02),nr(1.,T+.052),nr(1.05,T+.055),nr(1.05,T+.052),nr(.97,T+.048),nr(.88,T+.02),nr(.78,T+.007),nr(.02,T+.007)];V=np.concatenate(RR);F=[(i*96+j,i*96+(j+1)%96,(i+1)*96+(j+1)%96,(i+1)*96+j) for i in range(len(RR)-1) for j in range(96)];netz('niere',V,F,cer,True,attr={'ruh':V})
    g=np.random.default_rng(4);er=M('erde');p=pos_(er);em=er.fertig(Base_Color=er.mix(er.rausch(p,90,5,.7),(.035,.022,.014),(.12,.08,.05)),Roughness=.95);u,v=np.meshgrid(np.linspace(-1,1,120),np.linspace(-1,1,80));rr=np.sqrt(u*u+v*v);Q=np.stack([u.ravel(),v.ravel(),0*u.ravel()],1);hh=.034+.030*np.clip(1-rr**2,0,1)+(fbm(Q*7,5).reshape(u.shape)*.012);x=-.03+u*.142;y=1.285+v*.074-.045*(u)**2;V=np.stack([x,y,T+np.where(rr<1,hh,-.0)],2).reshape(-1,3);F=gitter(80,120);ok=(rr.ravel()[F]<1.0).all(1);netz('erde',V,F[ok],em,True,attr={'ruh':V})
    e,_=BO.objekt();e.location=(-.03,1.255,T+.055);e.scale=(1.02,)*3;e.rotation_euler=(0,math.radians(3),math.radians(12))
    vb=stoffmat('verband',(.80,.77,.70),0,1500);P=BO.kurve(BO.STAMM,150);Mx=np.array(Matrix.LocRotScale(e.location,e.rotation_euler,e.scale));P=(np.c_[P,np.ones(150)]@Mx.T)[:,:3];V=[];F=[];o=0
    for k in range(9):
        i0=30+k*6;a=np.linspace(0,2*np.pi,40);c=P[i0];tn=P[i0+3]-P[i0-3];tn/=np.linalg.norm(tn);u=np.cross(tn,[.2,1,.1]);u/=np.linalg.norm(u);w=np.cross(tn,u);r_=BO.rad_stamm(i0/149)*1.02*1.16+.0035+.0008*(k%3);sch=.006*np.sin(a+k)
        for s in(-1,1):V.append(c+np.outer(np.cos(a)*r_,u)+np.outer(np.sin(a)*r_,w)+np.outer(s*.0115+sch,tn))
        j=np.arange(39);F.append(np.stack([j,j+1,j+41,j+40],1)+o);o+=80
    V=np.concatenate(V);V+=fbm(V*90,3)[:,None]*.0012;vo=netz('verband',V,np.concatenate(F),vb,True,attr={'ruh':V});vo.modifiers.new('s','SOLIDIFY').thickness=.0012
    # Glas Wasser
    gl=M('glas');gm=gl.fertig(Base_Color=(.97,.99,.98),Roughness=.02,Transmission_Weight=1.,IOR=1.45);V,F=roehre([(.25,1.22,T+.001)]*2+[(.25,1.22,T+.05),(.25,1.22,T+.112),(.25,1.22,T+.112),(.25,1.22,T+.05),(.25,1.22,T+.010),(.25,1.22,T+.010)],[.0001,.029,.031,.034,.0322,.0292,.0270,.0001],48);netz('gl',V,F,gm,True,attr={'ruh':V});wa=M('wasser').fertig(Base_Color=(.9,.97,1),Roughness=0.,Transmission_Weight=1.,IOR=1.33);V,F=roehre([(.25,1.22,T+.0101)]*2+[(.25,1.22,T+.07),(.25,1.22,T+.07)],[.0001,.0269,.0300,.0001],48);netz('wa',V,F,wa,False,attr={'ruh':V})
    # Monitor am Arm, Infusion
    m=MON['m'];bl=(np.array([0,0,1.14])-m);bl/=np.linalg.norm(bl);re=np.cross([0,0,1.],bl);re/=np.linalg.norm(re);ob=np.cross(bl,re);E=np.array([re,ob,bl]).T
    def box(n,a,b,mat,fase=.006):o=quader(n,a,b,mat,fase);o.matrix_world=Matrix(np.block([[E,m[:,None]],[np.zeros((1,3)),np.ones((1,1))]]).tolist());return o
    w,h=MON['b']/2,MON['h']/2;box('mg',(-w-.025,-h-.045,-.055),(w+.025,h+.025,-.004),weiss,.012);box('mr',(-w-.012,-h-.012,-.02),(w+.012,h+.012,-.001),schw,.004);box('ms',(-w,-h,-.01),(w,h,0),leucht('ms',(.01,.03,.035),.35),0);[box('kn',(-.12+i*.05,-h-.036,-.01),(-.09+i*.05,-h-.020,0.),grau if i else glattmat('rot',(.5,.03,.02),.4),.003) for i in range(6)]
    np.save('monitor.npy',np.array([m+E@np.array([x,y,.001]) for x,y in((-w,h),(w,h),(w,-h),(-w,-h))]))
    V,F=roehre(BO.kurve([m-bl*.05,m-bl*.18+[0,0,-.05],(-1.12,1.15,1.15),(-1.12,1.15,.05)],30),np.full(30,.018),16);netz('arm',V,F,al,True,attr={'ruh':V})
    ip=np.array([-.98,1.95,0.]);zylinder('st',ip,.011,2.12,al);V,F=roehre(BO.kurve([ip+[-.13,0,2.13],ip+[-.10,0,2.09],ip+[0,0,2.12],ip+[.10,0,2.09],ip+[.13,0,2.13]],40),np.full(40,.005),10);netz('hk',V,F,al,True,attr={'ruh':V})
    u,v=np.meshgrid(np.linspace(-1,1,60),np.linspace(0,1,80));d=.022*np.sqrt(np.clip(1-u**4,0,1))*np.sin(np.pi*np.clip(v*1.02,0,1))**.45*(1.25-.5*v);bx=ip+np.array([-.12,0,1.80]);pl=M('beutel');bp=pl.fertig(Base_Color=(.60,.36,.19),Roughness=.16,Transmission_Weight=.25,IOR=1.34,Coat_Weight=.5);
    for s in(-1,1):V=np.stack([bx[0]+u*.055,bx[1]+s*d,bx[2]+v*.22],2).reshape(-1,3);netz('bt',V,gitter(80,60) if s<0 else gitter(80,60)[:,::-1],bp,True,attr={'ruh':V})
    et=M('etik');quader('etik',bx+[-.036,-.0245,.07],bx+[.036,-.0235,.155],glattmat('etik',(.80,.80,.76),.6),0);quader('etik2',bx+[-.036,-.0250,.138],bx+[.036,-.0238,.155],glattmat('etikb',(.05,.20,.42),.6),0);[quader('etl',bx+[-.030,-.0250,.125-i*.010],bx+[.030-.012*(i%3),-.0238,.128-i*.010],grau,0) for i in range(5)]
    kl=M('schlauch').fertig(Base_Color=(.93,.96,.97),Roughness=.08,Transmission_Weight=.85,IOR=1.4);zylinder('tk',bx+[0,0,-.10],.010,.07,kl);V,F=roehre(BO.kurve([bx+[0,0,0],bx+[0,0,-.10],bx+[.03,.02,-.40],bx+[.10,-.10,-.80],(-.66,1.30,.86),(-.40,1.02,.90)],90),np.full(90,.0022),8);netz('sl',V,F,kl,True,attr={'ruh':V})
    # Rückwand: Tür, Uhr, Fernseher, Bild, Schutzleiste
    quader('tr',(-1.95,Y1-.05,0),(-.93,Y1,2.12),grau,.004);quader('tu',(-1.90,Y1-.06,0),(-.98,Y1-.03,2.07),hm,.004);quader('tg',(-1.08,Y1-.11,1.02),(-1.055,Y1-.05,1.05),al);quader('tg2',(-1.20,Y1-.12,1.025),(-1.055,Y1-.10,1.045),al,.006);quader('leiste',(-.93,Y1-.03,.80),(X1,Y1,.92),hm,.006)
    quader('tv',(.15,Y1-.07,1.72),(1.15,Y1-.025,2.30),schw,.006);zylinder('uhr',(-.42,Y1-.035,2.06),.15,.035,weiss,64,1);zylinder('uhr2',(-.42,Y1-.045,2.06),.158,.03,al,64,1);zylinder('uhr3',(-.42,Y1-.048,2.06),.146,.004,weiss,64,1)
    for i in range(12):a=i*np.pi/6;P=np.array([[-.42+np.sin(a)*r_,Y1-.050,2.06+np.cos(a)*r_] for r_ in(.112,.136)]);V,F=roehre(P,[.004 if i%3 else .007]*2,4);netz('ui',V,F,schw,False,attr={'ruh':V})
    for a,l,r_ in((np.radians(312),.072,.0065),(np.radians(144),.108,.005)):V,F=roehre(np.array([[-.42,Y1-.053,2.06],[-.42+np.sin(a)*l,Y1-.053,2.06+np.cos(a)*l]]),[r_]*2,4);netz('uz',V,F,schw,False,attr={'ruh':V})
    quader('spender',(-.75,Y1-.11,1.18),(-.64,Y1,1.42),weiss,.01);quader('spb',(-.73,Y1-.13,1.17),(-.66,Y1-.02,1.20),grau,.006)
    # draussen: heller Himmel, Hügel
    flaeche('aus',[(9,-12,-3),(9,16,-3),(9,16,.9),(9,-12,.9)],glattmat('hg',(.10,.16,.06),.9))
def licht():
    sonne(23,97,9.,1.5,.55)
    a=bpy.data.lights.new('fen','AREA');a.shape='RECTANGLE';a.size=2.9;a.size_y=1.45;a.energy=95;a.color=(.80,.90,1.);o=bpy.data.objects.new('fen',a);W.S.collection.objects.link(o);o.location=(2.38,1.85,1.67);o.rotation_euler=(0,math.radians(90),0);o.visible_camera=False
if __name__=='__main__':
    A=sys.argv;test=len(A)>1 and A[1]=='t'
    W.neu(640 if test else 1280,1200 if test else 2400,6 if test else 30);zimmer();licht();c=W.S.cycles;c.max_bounces=7;c.diffuse_bounces=4;c.transmission_bounces=6;c.glossy_bounces=3;c.sample_clamp_indirect=3
    k=bpy.data.cameras.new('k');k.type='PANO';o=bpy.data.objects.new('k',k);W.S.collection.objects.link(o);W.S.camera=o;o.location=(0,0,1.14);k.clip_start=.01
    z=k if hasattr(k,'panorama_type') else k.cycles;z.panorama_type='EQUIRECTANGULAR';z.latitude_min=math.radians(-40);z.latitude_max=math.radians(40);z.longitude_min=math.radians(-75);z.longitude_max=math.radians(75)
    # Bildbreite = Neigung: Kamera liegt auf der Seite, Mitte 45 Grad über dem Horizont
    v=Vector((0,math.cos(math.radians(42)),math.sin(math.radians(42))));u=Vector((1,0,0));r=v.cross(u);o.matrix_world=Matrix.Translation((0,0,1.14))@Matrix((r,u,-v)).transposed().to_4x4();W.S.render.resolution_x,W.S.render.resolution_y=(720,384) if test else (2400,1280);W.S.cycles.denoising_prefilter='ACCURATE'
    bild('zimmer_t.exr' if test else 'zimmer.exr',True)
