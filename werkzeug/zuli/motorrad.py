# Schwarzes Motorrad der DEA, eigener Entwurf. Fahrtrichtung +y, Hinterachse bei y=0, Boden z=0, rechts = +x
from wagen3d import *
_netz=W.netz
def netz(name,V,F,mat=None,glatt=True,attr=None,uv=None):
    """Wie in welt.py, aber auch mit gemischten Vielecken"""
    if len({len(f) for f in F})==1:return _netz(name,V,F,mat,glatt,attr,uv)
    m=bpy.data.meshes.new(name);m.from_pydata([tuple(v) for v in np.asarray(V,float)],[],[tuple(int(i) for i in f) for f in F]);m.polygons.foreach_set('use_smooth',np.full(len(F),bool(glatt)))
    for n,a in (attr or {}).items():q=m.attributes.new(n,'FLOAT_VECTOR','POINT');q.data.foreach_set('vector',np.asarray(a,'f4').ravel())
    m.update();o=bpy.data.objects.new(name,m);W.S.collection.objects.link(o);mat and m.materials.append(mat);return o
RH,RV,LV=.318,.302,1.44            # Radien hinten und vorn, Vorderachse
STEUER=np.array([0,1.135,.90])     # Steuerkopf
def dreh_(P,y,z,name,mat,n=96,glatt=True):
    """Drehkörper um die Achse x: P = [(x, r)], geschlossen wenn Anfang = Ende"""
    P=np.asarray(P,float);a=np.linspace(0,2*np.pi,n,endpoint=False);V=np.stack([np.repeat(P[:,0],n),y+np.outer(P[:,1],np.cos(a)).ravel(),z+np.outer(P[:,1],np.sin(a)).ravel()],1);F=[(i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k) for i in range(len(P)-1) for k in range(n)];return netz(name,V,F,mat,glatt,attr={'ruh':V-[0,y,z]})
def loft(S,mat,name='loft',n=40,unter=2,x0=0.):
    """S = [(y, zMitte, halbe Breite, hoch, tief, Form)]: Querschnitte als Superellipsen, weich verbunden"""
    S=np.array(S,float);m=len(S);t=np.linspace(0,m-1,(m-1)*5+1);i=np.clip(t.astype(int),0,m-2);u=(t-i)[:,None];g=np.gradient(S,axis=0);h=lambda a,b,c,d:(2*u**3-3*u**2+1)*a+(u**3-2*u**2+u)*c+(-2*u**3+3*u**2)*b+(u**3-u**2)*d;Q=h(S[i],S[i+1],g[i],g[i+1]);Q[:,2:5]=np.maximum(Q[:,2:5],.0005);a=np.linspace(0,2*np.pi,n,endpoint=False);ca,sa=np.cos(a),np.sin(a);V=[]
    for y,z,b,ho,ti,f in Q:e=2/f;V.append(np.stack([x0+b*np.sign(ca)*np.abs(ca)**e,0*a+y,z+np.where(sa>0,ho,ti)*np.sign(sa)*np.abs(sa)**e],1))
    k=len(V);V=np.concatenate(V+[V[0].mean(0)[None],V[-1].mean(0)[None]]);F=[(i*n+j_,i*n+(j_+1)%n,(i+1)*n+(j_+1)%n,(i+1)*n+j_) for i in range(k-1) for j_ in range(n)]+[(k*n,(j_+1)%n,j_) for j_ in range(n)]+[(k*n+1,(k-1)*n+j_,(k-1)*n+(j_+1)%n) for j_ in range(n)];return netz(name,V,F,mat,True,attr={'ruh':V})
def rohr(P,r,mat,n=12,name='rohr',weich=True):
    P=np.array(P,float);P=kurve_(P,max(12,len(P)*8)) if weich and len(P)>2 else P;V,F=roehre(P,np.full(len(P),r) if np.isscalar(r) else np.interp(np.linspace(0,1,len(P)),np.linspace(0,1,len(r)),r),n);return netz(name,V,F,mat,True,attr={'ruh':V})
def platte(P,d,mat,name='pl',f=.004):
    """Blech aus einem Umriss im Raum, Dicke d quer (x)"""
    P=np.array(P,float);n=len(P);V=np.concatenate([P-[d/2,0,0],P+[d/2,0,0]]);F=[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(k,(k+1)%n,n+(k+1)%n,n+k) for k in range(n)];o=netz(name,V,F,mat,False,attr={'ruh':V});md=o.modifiers.new('b','BEVEL');md.width=f;md.segments=2;md.limit_method='ANGLE';return o
def motorrad(licht=1.,blau=(1.,1.),lenk=0.):
    """Gibt {teil: [Objekte]} zurück: rest, vorn (dreht mit dem Lenker), radv, radh"""
    lack=glattmat('mlack',(.0045,.005,.007),.10,staub=.02);mat_=glattmat('mmatt',(.016,.016,.018),.55);gum=glattmat('mgummi',(.018,.018,.019),.82);gold=glattmat('mgold2',(.72,.44,.11),.26,1.,staub=.03);alu=glattmat('malu',(.50,.51,.53),.34,1.);dun=glattmat('mdun',(.060,.062,.066),.42,.8);sitz=glattmat('msitz',(.014,.014,.015),.62);glas=glattmat('mglas2',(.010,.012,.016),.03);stahl=glattmat('mstahl',(.62,.60,.57),.20,1.);titan=glattmat('mtitan',(.30,.24,.20),.30,1.)
    T={k:[] for k in('rest','vorn','radv','radh')};alt=set(W.S.objects)
    def neu(k):
        nonlocal alt;jetzt=set(W.S.objects);T[k]+=list(jetzt-alt);alt=jetzt
    # ---- Räder: Reifen mit rundem Querschnitt, Gussfelge mit fünf Doppelspeichen, Goldrand
    def rad_(y,R,b,bf,k):
        a=np.linspace(-.5*np.pi*1.08,.5*np.pi*1.08,23);h=.088 if k=='radh' else .076;P=[(b/2*np.sin(q),R-h+h*np.cos(q)**.9 if np.cos(q)>0 else R-h) for q in a];P=[(-bf/2,R-h-.016)]+P+[(bf/2,R-h-.016)];dreh_(P,y,R,'reifen',gum)
        rf=R-h-.006;dreh_([(-bf/2-.006,rf+.004),(-bf/2-.006,rf-.010),(-bf/2+.012,rf-.022),(-.02,rf-.036),(.02,rf-.036),(bf/2-.012,rf-.022),(bf/2+.006,rf-.010),(bf/2+.006,rf+.004),(bf/2-.004,rf+.006),(-bf/2+.004,rf+.006),(-bf/2-.006,rf+.004)],y,R,'felge',lack)
        for s in(-1,1):dreh_([(s*(bf/2+.0066),rf+.003),(s*(bf/2+.0078),rf+.0015),(s*(bf/2+.0078),rf-.0035),(s*(bf/2+.0066),rf-.005)],y,R,'goldrand',gold)
        for i in range(5):
            for d in(-.13,.13):
                w=i*2*math.pi/5+.3;p0=np.array([0,math.cos(w+d*.5)*.045,math.sin(w+d*.5)*.045]);p1=np.array([0,math.cos(w+d*1.9)*(rf-.026),math.sin(w+d*1.9)*(rf-.026)]);rohr([p0+[0,y,R],p1+[0,y,R]],[.017,.011],lack,8,'speiche',False)
        dreh_([(-.055,.001),(-.055,.030),(-.030,.046),(.030,.046),(.055,.030),(.055,.001)],y,R,'nabe',dun)
        S_=(-.066,.066) if k=='radv' else (.075,)
        for x in S_:
            ro=.160 if k=='radv' else .110;dreh_([(x-.0026,ro-.034),(x-.0026,ro),(x+.0026,ro),(x+.0026,ro-.034),(x-.0026,ro-.034)],y,R,'scheibe',stahl);dreh_([(x-.002,.046),(x-.002,ro-.040),(x+.002,ro-.040),(x+.002,.046)],y,R,'stern',dun)
            for i in range(20):w=i*2*math.pi/20;V,F=roehre(np.array([(x-.0032,y+math.cos(w)*(ro-.017+.008*(i%2*2-1)),R+math.sin(w)*(ro-.017+.008*(i%2*2-1))),(x+.0032,y+math.cos(w)*(ro-.017+.008*(i%2*2-1)),R+math.sin(w)*(ro-.017+.008*(i%2*2-1)))]),[.0042,.0042],8);netz('loch',V,F,mat_,False,attr={'ruh':V})
        if k=='radh':dreh_([(-.080,.060),(-.080,.098),(-.072,.098),(-.072,.060)],y,R,'ritzel',gold)
        neu(k)
    rad_(0.,RH,.190,.150,'radh');rad_(LV,RV,.122,.095,'radv')
    # ---- Schwinge, Kette, Federbein
    for s in(-1,1):loft([(-.045,.318,.011,.026,.026,4),(.06,.322,.014,.034,.030,4),(.30,.365,.017,.040,.034,4),(.50,.415,.022,.046,.040,4),(.56,.425,.020,.036,.036,4)],dun,'schwinge',20,x0=s*.118)
    rohr([(-.10,.44,.405),(.10,.44,.405)],.030,dun,weich=False);ka((-.13,-.03,.300),(-.108,.02,.336),alu,.004);ka((.108,-.03,.300),(.13,.02,.336),alu,.004)
    for z0,z1 in((.318+.096,.455),(.318-.096,.375)):P=np.linspace([-.076,0,z0],[-.076,.60,z1],60);[ka((-.083,p[1]-.0042,p[2]-.006),(-.069,p[1]+.0042,p[2]+.006),gold,.0015,'kette') for p in P]
    rohr([(0,.46,.42),(0,.40,.74)],.026,mat_,weich=False);P=[(.040*math.cos(w),.455-.050*w/40,.47+.20*w/40) for w in np.linspace(0,40,260)];V,F=roehre(np.array(P),np.full(260,.0062),8);netz('feder',V,F,gold,True,attr={'ruh':V})
    # ---- Rahmen: Gitterrohr
    for s in(-1,1):
        rohr([(s*.030,1.12,.905),(s*.125,.86,.80),(s*.150,.58,.66),(s*.130,.50,.43)],.0165,dun);rohr([(s*.030,1.13,.83),(s*.130,.92,.66),(s*.150,.66,.56)],.0145,dun);rohr([(s*.125,.88,.80),(s*.135,.86,.64)],.011,dun,weich=False);rohr([(s*.135,.86,.64),(s*.145,.70,.735)],.011,dun,weich=False);rohr([(s*.14,.57,.67),(s*.105,.25,.80),(s*.060,-.05,.865)],.0125,dun)
        platte([(s*.140,.44,.36),(s*.140,.56,.36),(s*.146,.60,.50),(s*.150,.58,.66),(s*.146,.50,.62),(s*.140,.45,.50)],.020,dun,'rahmenplatte',.006)
    # ---- Motor: Gehäuse, zwei Zylinder mit Rippen, Deckel
    loft([(.40,.43,.10,.10,.10,5),(.48,.44,.135,.13,.13,5),(.70,.43,.145,.13,.14,5),(.88,.42,.130,.12,.12,5),(.95,.42,.10,.08,.08,5)],dun,'gehaeuse',40);loft([(.50,.285,.085,.05,.045,5),(.72,.275,.095,.05,.05,5),(.90,.30,.08,.05,.045,5)],mat_,'wanne',30)
    u=np.array([0,math.sin(.38),math.cos(.38)]);v_=np.array([0,math.cos(.38),-math.sin(.38)]);o=np.array([0,.80,.52])
    for i in range(11):
        c=o+u*(.020*i);e=.118 if i<9 else .105;V=np.array([c+np.array([x,0,0])*1+v_*w+u*h for h in(0,.008) for x,w in((-e,-.085),(e,-.085),(e,.085),(-e,.085))]);q=netz('rippe',V,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],alu if i%5==0 else dun,False,attr={'ruh':V});m_=q.modifiers.new('b','BEVEL');m_.width=.003;m_.segments=2
    V,F=roehre(np.array([o,o+u*.11,o+u*.22]),np.array([.085,.085,.085]),30);netz('zyl',V,F,mat_,True,attr={'ruh':V});c=o+u*.225;loft([(c[1]-.085,c[2]+.02,.10,.035,.03,5),(c[1],c[2]+.005,.118,.045,.03,5),(c[1]+.085,c[2]-.02,.10,.035,.03,5)],lack,'kopfdeckel',30)
    for s,y,z,r,m_ in((1,.60,.44,.088,mat_),(1,.79,.41,.062,mat_),(-1,.74,.43,.080,mat_),(-1,.52,.42,.050,mat_)):dreh_([(s*.125,r*1.06),(s*.158,r*1.04),(s*.168,r*.92),(s*.170,r*.60),(s*.166,r*.56),(s*.166,.001)],y,z,'deckel',m_,40);dreh_([(s*.1605,r*1.055),(s*.1645,r*1.035),(s*.1645,r*.985),(s*.1605,r*.985)],y,z,'goldring',gold if r>.07 else alu,40)
    # ---- Auspuff: zwei Krümmer, Sammler, kurzer Topf rechts
    for s in(-1,1):rohr([(s*.055,.93,.60),(s*.065,1.015,.55),(s*.070,1.03,.42),(s*.060,.97,.27),(s*.050,.80,.215),(.055,.62,.20)],.0215,titan,16)
    rohr([(.055,.64,.20),(.075,.50,.205),(.125,.38,.235),(.150,.30,.275)],.027,titan,16);V,F=roehre(np.array([(.150,.33,.262),(.152,.325,.264),(.160,.27,.288),(.172,.02,.398),(.174,-.02,.415),(.174,-.021,.4155),(.172,.0,.406)]),np.array([.028,.046,.054,.054,.046,.036,.034]),30);netz('topf',V,F,mat_,True,attr={'ruh':V});V,F=roehre(np.array([(.1735,-.012,.4115),(.1742,-.026,.4178),(.1743,-.027,.418)]),np.array([.0475,.0475,.040]),30);netz('topfr',V,F,gold,True,attr={'ruh':V});platte([(.222,.26,.335),(.226,.06,.415),(.226,.06,.445),(.222,.26,.372)],.004,lack,'hitze',.002)
    # ---- Kühler
    for i in range(3):ka((-.150+.0,1.000+.012*i,.475),(.150,1.006+.012*i,.745),mat_,.003)
    for z in np.linspace(.485,.735,24):ka((-.143,1.030,z-.0016),(.143,1.036,z+.0016),dun,.0006)
    ka((-.158,.995,.735),(.158,1.040,.757),dun,.006);ka((-.158,.995,.463),(.158,1.040,.485),dun,.006)
    # ---- Tank, Sitz, Heck
    loft([(.505,.845,.062,.030,.060,2.4),(.56,.855,.092,.055,.085,2.6),(.66,.870,.128,.096,.10,2.8),(.80,.885,.160,.122,.11,3.0),(.94,.890,.162,.118,.11,3.0),(1.045,.885,.128,.090,.10,2.8),(1.105,.880,.070,.050,.06,2.4)],lack,'tank',56)
    V,F=roehre(np.array([(0,.90,1.003),(0,.90,1.012),(0,.90,1.016)]),np.array([.030,.030,.024]),30);netz('deckel',V,F,dun,True,attr={'ruh':V})
    for s in(-1,1):
        rohr([(s*.060,.545,.893),(s*.094,.66,.945),(s*.121,.80,.982),(s*.122,.94,.980),(s*.088,1.050,.945)],.0026,gold,8,'zier')
        platte([(s*.172,.84,.72),(s*.180,1.02,.70),(s*.176,1.11,.80),(s*.160,1.10,.885),(s*.176,.98,.90),(s*.180,.86,.84)],.012,lack,'schild_',.005);platte([(s*.1812,.90,.735),(s*.1868,1.01,.722),(s*.1862,1.02,.730),(s*.1810,.905,.744)],.004,gold,'strich',.001)
    loft([(.56,.800,.070,.045,.04,2.6),(.48,.795,.100,.030,.04,3),(.34,.792,.128,.026,.04,3),(.20,.800,.128,.036,.04,3),(.10,.822,.110,.046,.04,3),(.05,.835,.085,.040,.04,2.6)],sitz,'sitz',40)
    loft([(.16,.800,.105,.030,.035,3),(.06,.845,.108,.045,.045,3),(-.06,.885,.092,.045,.045,3),(-.18,.918,.066,.030,.034,2.8),(-.26,.935,.034,.014,.016,2.4)],lack,'heck',40);rohr([(.072,.05,.886),(.064,-.07,.926),(.040,-.19,.944)],.0022,gold,8);rohr([(-.072,.05,.886),(-.064,-.07,.926),(-.040,-.19,.944)],.0022,gold,8)
    rl=leucht('mrueck',(1.,.030,.015),5.);ka((-.052,-.262,.898),(.052,-.236,.910),rl,.003);platte([(0,-.10,.84),(0,-.02,.82),(0,-.20,.60),(0,-.25,.60)],.030,mat_,'halter',.006);bildplatte(schild('DEA 7',.18,.13,(236,236,230),(18,18,20),'kzm',.50),[(-.085,-.2625,.56),(.085,-.2625,.56),(.085,-.2625,.68),(-.085,-.2625,.68)],'kzm');ka((-.090,-.2615,.553),(.090,-.250,.687),mat_,.003)
    a=np.linspace(.25,1.55,14);P=np.stack([0*a,(RH+.022)*np.cos(a),RH+(RH+.022)*np.sin(a)],1)
    def schutz(P,b,y0=0):
        n=len(P);X=np.linspace(-1,1,9);V=np.concatenate([np.stack([x*b,p[1]+0*x,0*x],1)+np.stack([0*X,(p[1]-y0)*(-.10*np.abs(x)**3),(p[2])*(1-.0*x)-.030*np.abs(x)**3],1)*[1,0,1]+[0,0,0] for p,x in((p,X) for p in P)]);F=[(i*9+k,i*9+k+1,(i+1)*9+k+1,(i+1)*9+k) for i in range(n-1) for k in range(8)];o=netz('schutz',V,F,lack,True,attr={'ruh':V});m_=o.modifiers.new('s','SOLIDIFY');m_.thickness=.005;return o
    schutz(P,.088);neu('rest')
    # Fussrasten
    for s in(-1,1):rohr([(s*.145,.335,.395),(s*.255,.330,.395)],.0125,mat_,weich=False);platte([(s*.150,.30,.36),(s*.150,.37,.36),(s*.150,.52,.44),(s*.150,.48,.47),(s*.150,.31,.43)],.010,alu,'raste',.003);rohr([(s*.170,.36,.39),(s*.172,.50,.385),(s*.190,.505,.385)],.0055,alu,8)
    neu('rest')
    # ---- Vorderbau: Gabel in Gold, Lenker, Scheinwerfer
    ax=np.array([0,LV,RV]);ob=np.array([0,1.118,.985]);f=(ob-ax)/np.linalg.norm(ob-ax)
    for s in(-1,1):
        X=np.array([s*.098,-.028,0]);V,F=roehre(np.array([ax+X+f*.02,ax+X+f*.33]),[.0205,.0205],20);netz('tauch',V,F,stahl,True,attr={'ruh':V});V,F=roehre(np.array([ax+X+f*.265,ax+X+f*.275,ax+X+f*.60,ax+X+f*.765]),[.0285,.0275,.0275,.0275],24);netz('gabel',V,F,gold,True,attr={'ruh':V});V,F=roehre(np.array([ax+X+f*.765,ax+X+f*.775]),[.0285,.024],24);netz('kappe',V,F,dun,True,attr={'ruh':V})
        platte([ax+X+[0,.02,-.03],ax+X+[0,.05,.02],ax+X+[0,.03,.10],ax+X+[0,-.035,.10],ax+X+[0,-.03,-.02]],.030,mat_,'fuss',.006);c=ax+np.array([s*.066,-.140,.055]);ka(c-[.030,.030,.055],c+[.030,.030,.055],gold,.010,'zange')
    rohr([ax-[.12,0,0],ax+[.12,0,0]],.011,alu,weich=False)
    for h_,d in((.58,.030),(.745,.022)):
        c=ax+f*h_+[0,-.030,0];o=ka((-.132,-.040,-d/2),(.132,.040,d/2),mat_,.010,'bruecke');o.location=Vector(c);o.rotation_euler=(-math.atan2(f[1],f[2])*1.,0,0)
    L0=ax+f*.765+[0,-.030,.035]
    for s in(-1,1):
        rohr([L0,L0+[s*.10,0,.012],L0+[s*.20,-.035,.040],L0+[s*.40,-.105,.045]],.0112,mat_,12);a_=L0+[s*.275,-.0615,.0425];b_=L0+[s*.395,-.1035,.045];V,F=roehre(np.array([a_,a_+(b_-a_)*.02,b_,b_+(b_-a_)*.03]),[.020,.0168,.0168,.019],16);netz('griff',V,F,gum,True,attr={'ruh':V});rohr([L0+[s*.235,-.030,.040],L0+[s*.265,.010,.036],L0+[s*.40,-.040,.030]],[.006,.006,.0045],alu,8);ka(L0+[s*.235-.022,-.065,.020],L0+[s*.235+.022,-.025,.066],mat_,.006)
        rohr([L0+[s*.23,-.045,.060],L0+[s*.27,-.02,.140],L0+[s*.315,-.02,.175]],.0048,mat_,8);o=loft([(-.016,0,.030,.020,.020,2.6),(-.004,0,.058,.036,.034,2.8),(.014,0,.046,.028,.026,2.6),(.026,0,.018,.010,.010,2.4)],mat_,'spiegel',26);o.location=Vector(L0+[s*.335,-.025,.185]);o=ka((-.050,-.0185,-.029),(.050,-.0165,.029),glattmat('mspieg',(.85,.87,.9),.02,1.),.001);o.location=Vector(L0+[s*.335,-.025,.185])
    o=ka((-.062,-.014,-.036),(.062,.010,.036),mat_,.006);o.location=Vector(L0+[0,.045,.045]);o.rotation_euler=(-.7,0,0);o=ka((-.055,-.016,-.029),(.055,-.0135,.029),leucht('tacho',(.25,.55,1.),.9),.001);o.location=Vector(L0+[0,.045,.045]);o.rotation_euler=(-.7,0,0)
    H=np.array([0,1.245,.872]);loft([(H[1]-.085,H[2]+.01,.060,.050,.050,3),(H[1]-.02,H[2]+.005,.098,.082,.072,3.2),(H[1]+.045,H[2],.104,.076,.072,3.4),(H[1]+.075,H[2]-.006,.090,.056,.058,3.4)],lack,'maske',48);loft([(H[1]+.070,H[2]-.006,.082,.049,.051,3.4),(H[1]+.082,H[2]-.008,.076,.043,.046,3.4)],glas,'scheinglas',40)
    for s in(-1,1):dreh=np.array([(s*.034,H[1]+.0815,H[2]-.024),(s*.034,H[1]+.088,H[2]-.024),(s*.034,H[1]+.0885,H[2]-.024)]);V,F=roehre(dreh,[.018,.016,.001],26);netz('linse',V,F,leucht('mlicht',(1.,.97,.92),26.*licht+.02),True,attr={'ruh':V});rohr([(s*.010,H[1]+.0875,H[2]+.004),(s*.040,H[1]+.0865,H[2]+.014),(s*.072,H[1]+.0820,H[2]+.030)],.0042,leucht('tagl',(.85,.93,1.),9.*licht+.05),8)
    for s,b in zip((-1,1),blau):ka((s*.118-.018,H[1]-.030,H[2]+.020),(s*.118+.018,H[1]+.030,H[2]+.046),leucht('mblau%d'%s,(.015,.11,1.),9.*b+.05),.005);rohr([(s*.090,H[1]-.01,H[2]+.03),(s*.112,H[1]-.01,H[2]+.032)],.006,mat_,8,weich=False)
    loft([(H[1]-.06,H[2]+.095,.070,.006,.006,3),(H[1]+.0,H[2]+.098,.082,.006,.006,3),(H[1]+.05,H[2]+.072,.070,.005,.005,3)],glas,'scheibe_',30)
    a=np.linspace(.35,2.55,20);P=np.stack([0*a,LV+(RV+.020)*np.cos(a),RV+(RV+.020)*np.sin(a)],1);schutz(P,.064,LV)
    for s in(-1,1):platte([(s*.066,LV-.10,RV+.285),(s*.066,LV+.03,RV+.300),(s*.078,LV-.02,RV+.12),(s*.078,LV-.075,RV+.13)],.006,lack,'schutzh',.002)
    neu('vorn')
    if lenk:
        for o in T['vorn']+T['radv']:pass
    return T
if __name__=='__main__':
    w,h,spp=[int(a) for a in sys.argv[1].split(',')];W.neu(w,h,spp);T=motorrad();print({k:len(v) for k,v in T.items()});V=np.array([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],float);netz('bo',V,[(0,1,2,3)],glattmat('str',(.09,.09,.088),.8),False,attr={'ruh':V});sonne(33,140,8.5,1.1,.6)
    for t in sys.argv[2]:
        if t=='r':kamera((3.6,1.0,1.05),(0,.62,.55),60);bild('mr_r.png')
        if t=='v':kamera((-1.5,3.6,.75),(0,.85,.62),60);bild('mr_v.png')
        if t=='h':kamera((1.5,-2.6,1.2),(0,.45,.58),60);bild('mr_h.png')
