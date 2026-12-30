from kulisse import *
def perron():
    S=Satz();L=44.;z0=-L+8;z1=8.;zm=(z0+z1)/2;TI=.62
    # Boden: y=0 Perronhöhe, x -3.2..3.2; links Gleis, rechts Zug
    S.ebene((-3.2,0,z1),(3.2,0,z1),(-3.2,0,z0),9,(.95,.95,.95),nu=4,nv=16,dichte=2.2)
    for s in(1,-1):
        a,b=(3.2,z1),(3.2,z0);S.kiste((s*3.2,-.5,zm),(.16,1.,L),2,(.8,.8,.8),'xX' if 1 else '');
        S.ebene((s*2.35-.06,.004,z1),(s*2.35+.06,.004,z1),(s*2.35-.06,.004,z0),8,(1.6,1.6,1.55),uv=(.999,.0005,.9995,.0008))
    for s in(1,-1):S.ebene((s*5.2-2,-1.05,z1),(s*5.2+2,-1.05,z1),(s*5.2-2,-1.05,z0),12,(1,1,1),nu=2,nv=12,dichte=.8)
    for x in(-5.9,-4.5):S.kiste((x,-.93,zm),(.07,.15,L),7,(1,1,1),'xXY',dichte=.5)
    for i in range(int(L/.65)):S.kiste((-5.2,-1.01,z1-.3-i*.65),(2.4,.1,.24),2,(.7,.68,.66),'YZ',dichte=.35)
    # Wand hinter dem linken Gleis
    S.ebene((-8.6,-1.05,z1),(-8.6,-1.05,z0),(-8.6,5.2,z1),2,(.75,.75,.78),nu=12,nv=2)
    for i,(n,b,h) in enumerate((('mamba',6.2,2.3),('6000',4.2,2.28),('maho',6.2,2.3),('t6',4.4,1.9),('luzern',6.2,2.42),('jeko',6.2,2.3))):z=6-i*7.2;S.bild((-8.58,.25,z),(-8.58,.25,z-b),(-8.58,.25+h,z),n)
    # Dach: Träger, Stützen, Röhren
    H=4.4;S.ebene((-4.6,H,z0),(4.6,H,z0),(-4.6,H,z1),3,(.45,.47,.52),nu=3,nv=12);
    for x in(-4.6,4.6):S.kiste((x,H+.12,zm),(.12,.5,L),3,(.3,.32,.36),'xXy')
    for i in range(8):
        z=5.2-i*5.6;S.kiste((0,H-.16,z),(9.2,.3,.16),3,(.36,.38,.44),'zZy');
        S.zyl((-.0,0,z),(-.0,H-.3,z),.13,3,(.55,.14,.12),16);S.zyl((0,0,z),(0,.12,z),.2,7,(1,1,1),16,deckel=True)
        for s in(1,-1):S.ebene((s*.13,H-1.1,z-.03),(s*1.5,H-.3,z-.03),(s*.13,H-.95,z-.03),3,(.36,.38,.44))
    for i in range(7):
        z=2.4-i*5.6
        for s,g in((-1,1),(1,2)):S.kiste((s*1.9,H-.2,z),(.09,.06,2.6),0,(1,1,1),'xXyzZ',gr=g);S.kiste((s*1.9,H-.12,z),(.2,.1,2.8),3,(.7,.7,.72),'xXzZ')
    # Zug rechts: Wagenkasten x 3.42.., mit Wandbild
    x=3.42;zz=[(7.6,-12.4),(-13.0,-33.0)]
    for q,(a,b) in enumerate(zz):
        l=a-b;m=(a+b)/2;WF=(.62,.63,.66)
        S.fl(lambda u,v:np.stack([x+.0+.02*np.sin(v*3)*0+.12*(1-np.clip(v*6,0,1))**2+.34*np.clip((v-.8)/.2,0,1)**2,-.35+v*3.45,b+u*l],1),24,14,l,3.45,3,WF,dichte=1.5)
        S.ebene((x+.32,3.08,b),(x+.32,3.08,a),(x+2.6,3.3,b),3,(.4,.41,.44));S.ebene((x+2.9,-.4,a),(x,-.4,a),(x+2.9,3.1,a),3,WF) if q else S.ebene((x,-.4,a),(x+2.9,-.4,a),(x,3.1,a),3,WF);S.ebene((x+2.9,-.4,b),(x,-.4,b),(x+2.9,3.1,b),3,WF)
        d=.012
        for w in range(6):
            zz_=a-1.7-w*(l-3.4)/5.;
            if w in(1,4):
                S.kiste((x-.005,1.05,zz_),(.03,2.1,1.35),3,(.70,.10,.10),'xzZ',dichte=1.3)
                for t in(1,-1):S.ebene((x-.03,1.05,zz_+t*.34-.2),(x-.03,1.05,zz_+t*.34+.2),(x-.03,1.9,zz_+t*.34-.2),11,(1,.9,.7),gr=0)
            else:S.ebene((x-d,1.12,zz_-.95),(x-d,1.12,zz_+.95),(x-d,2.05,zz_-.95),11,(1,.9,.7),gr=0);S.kiste((x-.006,1.07,zz_),(.03,.05,2.0),7,(1,1,1),'xYy')
        if q==0:S.bild((x-.03,-.12,b+4.6),(x-.03,-.12,a-5.2),(x-.03,1.95,b+4.6),'ultimates');S.bild((x-.03,.0,a-1.05),(x-.03,.0,a-.2),(x-.03,.55,a-1.05),'t2')
        else:S.bild((x-.03,-.1,a-10.6),(x-.03,-.1,a-4.8),(x-.03,2.1,a-10.6),'latte');S.bild((x-.03,-.1,a-16.8),(x-.03,-.1,a-11.),(x-.03,2.05,a-16.8),'luzern')
        S.ebene((x-.012,2.38,b+.3),(x-.012,2.38,a-.3),(x-.012,2.5,b+.3),3,(.75,.08,.08));S.kiste((x+1.5,-.72,m),(2.4,.6,l-2),10,(1,1,1),'x')
    # Einrichtung
    S.kiste((-.9,.93,-7.4),(1.0,1.86,.7),3,(.5,.05,.07),'xXyYzZ');S.ebene((-1.32,.42,-7.04),(-.48,.42,-7.04),(-1.32,1.72,-7.04),8,(2.4,2.4,2.4),uv=GR['automat'],gr=0)
    S.kiste((1.7,3.25,-3.),(1.7,.72,.12),10,(1,1,1),'xXyYzZ');S.bild((.88,2.93,-2.93),(2.52,2.93,-2.93),(.88,3.57,-2.93),'tafel',2.2);S.zyl((1.7,3.6,-3),(1.7,4.4,-3),.03,7)
    S.kiste((-1.7,3.35,-1.),(1.35,.5,.1),10,(1,1,1),'xXyYzZ');S.bild((-2.35,3.11,-.94),(-1.05,3.11,-.94),(-2.35,3.59,-.94),'gleis',1.6);S.zyl((-1.7,3.6,-1),(-1.7,4.4,-1),.025,7)
    for z in(-12.6,-18.2,-23.8):
        for k in range(4):S.kiste((0,.47+.0*k,z+.0),(.5,.05,1.9),13,(1,1,1),'xXyYzZ') if k==0 else None
        for t in(-.7,.7):S.kiste((0,.23,z+t),(.4,.46,.06),7,(1,1,1),'xXzZ')
    S.zyl((1.05,0,-5.4),(1.05,.9,-5.4),.23,7,(1,1,1),20,deckel=True)
    S.licht((-7.4,3.6,3.),(-1,.8,-6),1,420,1.4,.5);S.licht((7.,5.4,-10),(0,.5,-10),2,0.001,1);S.licht((-6.5,4.2,-16),(0,.4,-13),2,520,1.6,.6);S.licht((0,4.1,-30),(0,1,-20),1,380,3,1)
    return S
def unterfuehrung():
    S=Satz();B=3.4;H=2.95;L=46;z1=8.;z0=z1-L;zm=(z0+z1)/2
    S.ebene((-B,0,z1),(B,0,z1),(-B,0,z0),9,(.8,.8,.82),nu=4,nv=18,dichte=2.4)
    for s in(-1,1):
        q=lambda y0,y1,m,c,d=1.4:S.ebene(*((( -B,y0,z1),(-B,y0,z0),(-B,y1,z1)) if s<0 else ((B,y0,z0),(B,y0,z1),(B,y1,z0))),m,c,nu=18,nv=2,dichte=d)
        q(0,.18,2,(.35,.35,.38));q(.18,2.62,4,(.93,.94,.92));q(2.62,H,2,(.72,.72,.74))
        if s<0:
            for i,(n,b,h) in enumerate((('latte',5.2,2.03),('jeko',5.0,1.86),('t4',2.6,1.12),('ultimates',9.4,1.97),('maho',5.0,1.86))):
                z=[7.2,1.4,-4.2,-7.4,-18][i];S.bild((-B+.008,.36,z),(-B+.008,.36,z-b),(-B+.008,.36+h,z),n)
        else:
            for i,(n,b,h) in enumerate((('mamba',5.2,1.93),('t5',2.6,1.12),('luzern',5.0,1.95),('6000',3.6,1.95),('t6',2.6,1.1),('latte',5,1.95))):
                z=[6.6,.6,-2.6,-9.0,-13.4,-17][i];S.bild((B-.008,.36,z-b),(B-.008,.36,z),(B-.008,.36+h,z-b),n)
            for i in range(4):zz=-22.6-i*1.5;S.kiste((B-.02,1.45,zz),(.06,1.5,1.06),7,(1,1,1),'xyYzZ');S.ebene((B-.055,.75,zz-.48),(B-.055,.75,zz+.48),(B-.055,2.15,zz-.48),8,(2.2,2.2,2.2),uv=GR['plakat%d'%i],gr=0)
    S.ebene((-B,H,z0),(B,H,z0),(-B,H,z1),2,(.55,.55,.58),nu=3,nv=16)
    for i in range(12):
        z=6.4-i*3.7;S.kiste((0,H-.09,z),(2*B,.18,.22),2,(.5,.5,.53),'yzZ')
    for i in range(11):
        z=4.55-i*3.7;g=1+i%2
        S.kiste((-1.35,H-.08,z),(.08,.055,2.5),0,(1,1,1),'xXyzZ',gr=1);S.kiste((1.35,H-.08,z),(.08,.055,2.5),0,(1,1,1),'xXyzZ',gr=2)
        for s in(-1,1):S.kiste((s*1.35,H-.02,z),(.2,.06,2.7),7,(1,1,1),'xXyzZ')
        if i%2==0:S.kiste((0,H-.2,z-1.85),(2.6,.04,.04),0,(1,1,1),'yzZ',gr=0)
    for s in(-1,1):S.zyl((s*(B-.16),H-.14,z1),(s*(B-.16),H-.14,z0),.05,7,(1,1,1),10,dichte=.4);S.zyl((s*(B-.3),H-.1,z1),(s*(B-.3),H-.1,z0),.028,3,(.6,.1,.08),8,dichte=.3)
    # Ende: Treppe mit Gegenlicht
    for i in range(12):S.kiste((0,.085+i*.17,z0+3.4-i*.3),(2*B,.17,.3),9,(.8,.8,.8),'YZ')
    S.ebene((-B,0,z0-.2),(B,0,z0-.2),(-B,H+2,z0-.2),0,(1,1,1),gr=0);S.licht((0,2.4,z0+1.4),(0,.8,-10),0,1100,4.5,2)
    S.kiste((0,2.45,-10.),(2.1,.46,.1),10,(1,1,1),'xXyYzZ');S.bild((-1.0,2.24,-9.94),(.2,2.24,-9.94),(-1.0,2.66,-9.94),'gleis',1.7);S.bild((.2,2.24,-9.94),(1.0,2.24,-9.94),(.2,2.66,-9.94),'stadt',1.7)
    return S
def vorplatz():
    S=Satz();ST=(.95,.86,.72)
    S.ebene((-30,0,12),(30,0,12),(-30,0,-34),1,(1,1,1),nu=16,nv=14,dichte=1.5)
    # Zebrastreifen und Randstein
    for i in range(9):S.ebene((-9+i*1.1,.006,5.4),(-8.45+i*1.1,.006,5.4),(-9+i*1.1,.006,2.2),8,(1.5,1.5,1.45),uv=(.999,.0005,.9995,.0008),dichte=.6)
    # ---- Torbogen, z = -15, Öffnung 7 m, Breite 15 m, Höhe 13 m
    z=-15.;T=3.;R=3.5;K=5.2;BT=7.4;HT=11.2
    for s in(-1,1):
        S.kiste((s*(R+BT)/2,K/2,z),(BT-R,K,T),6,ST,'xXzZ',nu=2,nv=3);S.kiste((s*(R+BT)/2,.35,z),(BT-R+.4,.7,T+.4),6,(.75,.68,.58),'xXzZY')
        # Säulen vor den Pfeilern
        for x in(R+.75,BT-.7):
            S.zyl((s*x,.7,z+T/2+.45),(s*x,1.0,z+T/2+.45),.46,6,ST,18,.40);S.zyl((s*x,1.0,z+T/2+.45),(s*x,7.6,z+T/2+.45),.36,6,ST,20,.31,dichte=1.2);S.zyl((s*x,7.6,z+T/2+.45),(s*x,8.05,z+T/2+.45),.33,6,ST,18,.52);S.kiste((s*x,8.15,z+T/2+.45),(1.1,.2,1.1),6,ST);S.kiste((s*x,.35,z+T/2+.45),(1.2,.72,1.2),6,(.75,.68,.58),'xXyYzZ')
        S.kiste((s*(R+BT)/2,4.6,z+T/2+.03),(1.5,2.6,.1),6,(.8,.72,.6),'xXyYzZ')
    # Bogenfläche vorn/hinten und Laibung
    for q,zz in((1,z+T/2),(-1,z-T/2)):
        for s in(-1,1):
            def fn(u,v,s=s,zz=zz):
                a=u*np.pi/2;xi=R*np.sin(a);yi=K+R*np.cos(a);f=np.minimum(BT/np.maximum(np.sin(a),1e-6),(8.3-K)/np.maximum(np.cos(a),1e-6));xo=np.minimum(f*np.sin(a),BT);yo=np.minimum(K+f*np.cos(a),8.3);x=xi+(xo-xi)*v;y=yi+(yo-yi)*v;return np.stack([s*x,y,np.full_like(x,zz)],1)
            S.fl(fn if s*q>0 else (lambda u,v,fn=fn:fn(1-u,v)),24,2,7,4,6,ST)
    S.fl(lambda u,v:np.stack([R*np.cos(u*np.pi),K+R*np.sin(u*np.pi),z+T/2-v*T],1),28,1,11,T,6,(.85,.77,.65))
    for i in range(15):  # Keilsteine
        a=np.pi*(i+.5)/15;r=R+.42;c=(np.cos(a)*r,K+np.sin(a)*r);w=.33;t=np.array([-np.sin(a),np.cos(a)]);n=np.array([np.cos(a),np.sin(a)]);P=lambda e,f:(c[0]+t[0]*e*w+n[0]*f*.4,c[1]+t[1]*e*w+n[1]*f*.4,z+T/2+.12+(.1 if i==7 else 0));S.ebene(P(1,-1),P(-1,-1),P(1,1),6,(1,.92,.8))
    S.kiste((0,8.55,z),(2*BT+.6,.5,T+.8),6,ST,'xXyYzZ',nu=4);S.kiste((0,8.98,z),(2*BT+1.3,.36,T+1.5),6,(1,.92,.8),'xXyYzZ',nu=4);S.kiste((0,10.1,z),(2*BT-1.,1.9,T-.3),6,ST,'xXzZ',nu=4);S.kiste((0,11.15,z),(2*BT-.5,.25,T+.2),6,(1,.92,.8),'xXyYzZ',nu=4)
    S.kiste((0,10.05,z+T/2-.1),(8.6,1.35,.08),10,(1,1,1),'xXyYzZ');S.bild((-3.1,9.45,z+T/2-.05),(3.1,9.45,z+T/2-.05),(-3.1,10.65,z+T/2-.05),'ultimates',.0001) if 0 else None
    # Figurengruppe oben (abstrakt): Sockel, Kugel mit Bechern
    S.kiste((0,11.6,z),(3.4,.7,1.8),6,ST,'xXyYzZ');S.zyl((0,11.9,z),(0,14.2,z),.75,6,(.8,.9,.8),24,1.08);S.zyl((0,14.2,z),(0,14.5,z),1.2,6,(.8,.9,.8),24,1.16,deckel=True)
    for s in(-1,1):S.zyl((s*2.2,11.3,z),(s*2.2,12.6,z),.35,6,(.8,.9,.8),18,.52);S.zyl((s*2.2,12.6,z),(s*2.2,12.75,z),.58,6,(.8,.9,.8),18,deckel=True)
    # ---- Bahnhofhalle z=-34, 60 breit, 13 hoch, Glas mit warmem Innenlicht, Dach weit vorgezogen
    zz=-33.;H=12.
    for i in range(20):
        for k in range(4):x=-28.5+i*3;y=.3+k*2.9;S.ebene((x+.08,y+.08,zz),(x+2.92,y+.08,zz),(x+.08,y+2.82,zz),11,(1,.80,.52) if k else (1,.86,.64),gr=0,dichte=.5)
    for i in range(21):x=-28.5+i*3;S.kiste((x,H/2,zz+.12),(.16,H,.3),7,(.7,.72,.76),'xXZ',dichte=.6)
    for k in range(5):S.kiste((0,.3+k*2.9,zz+.1),(57,.14,.24),7,(.7,.72,.76),'yYZ',nu=8,dichte=.5)
    S.kiste((0,H+.55,zz+3.6),(62,.7,9),3,(.8,.82,.86),'xXyYzZ',nu=10,dichte=.9);S.kiste((0,H+.14,zz+7.),(50,.06,.1),0,(1,1,1),'yzZ',gr=1)
    for x in(-20,-10,10,20):S.zyl((x,0,zz+5.6),(x,H+.2,zz+5.6),.24,7,(.8,.82,.86),16)
    S.kiste((16,9.6,zz+8.15),(6.4,1.9,.16),10,(1,1,1),'xXyYzZ');S.bild((13.1,8.75,zz+8.24),(18.9,8.75,zz+8.24),(13.1,10.45,zz+8.24),'stadt',2.)
    # Seitenhäuser mit Fenstern
    rng=np.random.default_rng(4)
    for s in(-1,1):
        x0=s*22.;zq=6.
        for h in range(3):
            b=11.;hh=[14,17,13][h] if s>0 else [16,13,15][h];z2=zq-b;c=[(.62,.58,.52),(.55,.52,.56),(.60,.52,.44)][h];S.ebene(*(((x0,0,z2),(x0,0,zq),(x0,hh,z2)) if s>0 else ((x0,0,zq),(x0,0,z2),(x0,hh,zq))),2,c,nu=3,nv=3)
            S.ebene(*(((x0,0,zq),(x0+s*8,0,zq),(x0,hh,zq)) if s>0 else ((x0-8,0,zq),(x0,0,zq),(x0-8,hh,zq))),2,c)
            for i in range(5):
                for k in range(int(hh/3.2)-1):
                    a=zq-1.5-i*2.05;y=4.2+k*3.;an=rng.random()<.42;q=((x0-s*.03,y,a-.95),(x0-s*.03,y,a),(x0-s*.03,y+1.6,a-.95)) if s>0 else ((x0+.03,y,a),(x0+.03,y,a-.95),(x0+.03,y+1.6,a));S.ebene(*q,11 if an else 5,(1,.78+.15*rng.random(),.45+.3*rng.random()),gr=0,dichte=.6);S.kiste((x0-s*.06,y-.06,a-.475),(.18,.1,1.15),6,(.9,.86,.8),'xXYyZz',dichte=.5)
            q=((x0-s*.04,.5,z2+1),(x0-s*.04,.5,zq-1),(x0-s*.04,3.1,z2+1)) if s>0 else ((x0+.04,.5,zq-1),(x0+.04,.5,z2+1),(x0+.04,3.1,zq-1));S.ebene(*q,11,[(1,.75,.45),(.6,.85,1),(1,.6,.7)][h],gr=[0,1,2][h],dichte=1.);S.kiste((x0-s*.5,3.4,(zq+z2)/2),(1.1,.12,b-1.4),3,[(.6,.08,.08),(.1,.2,.5),(.1,.35,.25)][h],'xXyYzZ');zq=z2-.6
    # Strassenlampen
    for x,q in((-13,1.5),(13,1.5),(-13,-9.5),(13,-9.5)):
        S.zyl((x,0,q),(x,5.6,q),.09,7,(.5,.52,.56),12,.06);S.zyl((x,5.6,q),(x*.93,6.,q),.045,7,(.5,.52,.56),8);S.kiste((x*.9,6.,q),(1.0,.09,.34),7,(.5,.52,.56),'xXYzZ');S.ebene((x*.9-.44,5.95,q-.14),(x*.9+.44,5.95,q-.14),(x*.9-.44,5.95,q+.14),0,(1,1,1),gr=0);S.licht((x*.9,5.9,q),(x*.9,0,q),0,420,.8,.3)
    S.licht((-17,7,8),(-1,1.5,-15),1,2600,2.5,1.2);S.licht((17,7,8),(1,1.5,-15),2,2600,2.5,1.2);S.licht((0,1.2,-20.5),(0,8,-16),1,900,4,.6);S.licht((-6,.4,-11.6),(-6,8,-13.4),2,300,1.6,.3);S.licht((6,.4,-11.6),(6,8,-13.4),1,300,1.6,.3);S.licht((0,10,-24),(0,0,-12),2,1800,8,2)
    return S
if __name__=='__main__':
    for n in sys.argv[2:]:
        S=globals()[n]();print(n,'Punkte',S.n,'Flächen',len(S.K),flush=True);backen(S,n,spp=int(sys.argv[1]),EM={'perron':(3,14,14),'unterfuehrung':(3,16,16),'vorplatz':(12,9,9)}[n])
