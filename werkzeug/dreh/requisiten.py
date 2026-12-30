# Requisiten: ohne Skelett, Ursprung am Griffpunkt oder am Boden
def ding(name,*l):  # l: (V,F,typ,farbe,zone?)
    V_=[];F_=[];T=[];C_=[];Z=[];o=0
    for q in l:v,f,t,c=q[:4];z=q[4] if len(q)>4 else 0;f=np.asarray(f);V_.append(v);F_.append(f+o);o+=len(v);T+=[t]*len(v);C_+=[c]*len(v);Z+=[z]*len(v)
    W=np.vstack(V_);F=np.vstack(F_)
    # Kanten hart: Ecken je Fläche trennen, wo die Normalen stark abweichen
    ar=np.linalg.norm(np.cross(W[F[:,1]]-W[F[:,0]],W[F[:,2]]-W[F[:,0]]),axis=1);F=F[ar>1e-9]
    fn=np.cross(W[F[:,1]]-W[F[:,0]],W[F[:,2]]-W[F[:,0]]);fn/=np.maximum(np.linalg.norm(fn,axis=1,keepdims=True),1e-12);v=F.ravel();fi=np.repeat(np.arange(len(F)),3);od=np.argsort(v,kind='stable');P_=[];N_=[];X=[];neu=np.zeros(len(v),int);i=0
    while i<len(od):
        j_=i
        while j_<len(od) and v[od[j_]]==v[od[i]]:j_+=1
        gr=[]
        for q in od[i:j_]:
            n=fn[fi[q]]
            for g in gr:
                if g[0]@n/np.linalg.norm(g[0])>.72:g[0]=g[0]+n;g[1].append(q);break
            else:gr.append([n.copy(),[q]])
        for n,qs in gr:
            for q in qs:neu[q]=len(P_)
            P_.append(W[v[od[i]]]);N_.append(n/np.linalg.norm(n));X.append(v[od[i]])
        i=j_
    P_=np.array(P_);N_=np.array(N_);X=np.array(X);F2=neu.reshape(-1,3);a=ao(P_,N_,[baum(W,F)],24,.25);teil(name,P_,F2,np.eye(len(KN))[np.zeros(len(P_),int)],np.array(T)[X],np.array(Z)[X],np.array(C_,float)[X],N=N_,ao_=a)
Q=lambda b,h,t,p,rot=None,r=.004:lage(quader(b,h,t,r)[0],p,rot),
def qu(b,h,t,p,typ,c,rot=None,r=.004,z=0):v,f=quader(b,h,t,r);return (lage(v,p,rot),f,typ,c,z)
def zy(r,l,p,typ,c,rot=None,n=24,r2=None,z=0,fase=.002):r2=r if r2 is None else r2;v,f=dreh_([(0,0),(r-fase,0),(r,fase),(r2,l-fase),(r2-fase,l),(0,l)],n);return (lage(v,p,rot),f,typ,c,z)
def ro(P,r,typ,c,n=10,zu=False,z=0):v,f=rohr(P,r,n,zu);return (v,f,typ,c,z)
SW=(.018,.018,.02);DG=(.06,.06,.065);AL=(.55,.56,.58);RX=rx(np.pi/2)
# Filmkamera (Blick nach +z, Ursprung = Schwerpunkt)
ding('kamera',qu(.13,.16,.26,(0,0,-.05),14,SW,r=.012),qu(.135,.05,.12,(0,.045,-.12),14,DG,r=.006),zy(.048,.05,(0,.005,.08),14,DG,RX,32),zy(.056,.09,(0,.005,.13),14,SW,RX,36),zy(.0565,.012,(0,.005,.15),0,(.7,.45,.05),RX,36),zy(.062,.05,(0,.005,.22),14,SW,RX,36,.066),zy(.05,.004,(0,.005,.262),11,(.02,.03,.06),RX,30),qu(.19,.012,.09,(0,.075,.31),0,SW,rx(-.25)),qu(.012,.13,.07,(.09,.005,.3),0,SW),qu(.012,.13,.07,(-.09,.005,.3),0,SW),ro([[0,.08,-.15],[0,.13,-.13],[0,.14,-.02],[0,.13,.06],[0,.08,.07]],.011,5,SW),ro([[.05,-.09,-.2],[.05,-.09,.3]],.0075,10,AL),ro([[-.05,-.09,-.2],[-.05,-.09,.3]],.0075,10,AL),qu(.15,.09,.018,(-.13,.10,.02),14,SW,ry(2.8)),qu(.135,.078,.004,(-.127,.10,.009),16,(.35,.5,.75),ry(2.8)),ro([[.0,-.09,.18],[.16,-.1,.2],[.17,-.02,.2]],.012,5,SW),ro([[.0,-.09,.18],[-.16,-.1,.2],[-.17,-.02,.2]],.012,5,SW),qu(.1,.1,.09,(0,-.0,-.23),14,DG,r=.008),zy(.006,.004,(.04,.06,-.176),16,(2.2,.05,.03),rx(-np.pi/2)))
# Scheinwerfer mit Stativ (steht am Boden, leuchtet nach +z)
bein=[];
for a in(0,2.094,4.189):bein.append(ro([[0,.55,0],[.42*np.sin(a),.02,.42*np.cos(a)]],.011,10,AL))
tor=[qu(.34,.004,.2,(0,2.02+.19,.27),0,SW,rx(-.7)),qu(.34,.004,.2,(0,2.02-.19,.27),0,SW,rx(.7)),qu(.004,.3,.2,(.21,2.02,.27),0,SW,ry(.6)),qu(.004,.3,.2,(-.21,2.02,.27),0,SW,ry(-.6))]
ding('fresnel',*bein,ro([[0,.3,0],[0,1.85,0]],.016,10,AL),ro([[-.2,2.02,0],[-.2,1.84,0],[.2,1.84,0],[.2,2.02,0]],.012,10,DG),zy(.15,.3,(0,2.02,-.12),14,SW,RX,28,.165),zy(.168,.03,(0,2.02,.16),14,DG,RX,28),zy(.142,.01,(0,2.02,.184),17,(1,1,1),RX,28),*tor)
sb=[];
for sx,sy in((1,1),(1,-1),(-1,-1),(-1,1)):pass
v=np.array([[-.09,-.09,0],[.09,-.09,0],[.09,.09,0],[-.09,.09,0],[-.55,-.4,.42],[.55,-.4,.42],[.55,.4,.42],[-.55,.4,.42]]);f=[(0,2,1),(0,3,2)]
for a,b in((0,1),(1,2),(2,3),(3,0)):f+=[(a,b,b+4),(a,b+4,a+4),(b,a,b+4),(b+4,a,a+4)]
ding('softbox',*bein,ro([[0,.3,0],[0,1.95,0]],.016,10,AL),(lage(v,(0,2.1,0),rx(.12)),np.array(f),4,SW,0),qu(1.08,.78,.006,(0,2.05,.41),17,(1,1,1),rx(.12),r=.003),qu(.16,.16,.2,(0,2.11,-.09),14,DG))
# Ghettoblaster (steht am Boden)
ding('blaster',qu(.62,.3,.16,(0,.15,0),14,(.72,.73,.76),r=.012),qu(.58,.1,.012,(0,.245,.078),14,SW),*[q for s in(1,-1) for q in(zy(.088,.012,(s*.2,.115,.075),14,SW,RX,30),zy(.07,.006,(s*.2,.115,.086),0,DG,RX,30,.02),zy(.03,.006,(s*.2,.115,.088),10,AL,RX,20),zy(.09,.004,(s*.2,.115,.086),10,AL,RX,30,.088))],qu(.14,.085,.012,(0,.11,.079),14,SW),qu(.12,.05,.004,(0,.115,.086),11,(.02,.02,.03)),qu(.2,.03,.006,(0,.265,.084),16,(.1,1.3,.5)),*[qu(.02,.012,.012,(-.24+i*.03,.302,.03),10,AL) for i in range(8)],ro([[-.27,.28,0],[-.27,.38,0],[.27,.38,0],[.27,.28,0]],.013,14,SW),ro([[.22,.3,-.06],[.36,.72,-.08]],.003,10,AL))
# Megafon (Griff im Ursprung, zeigt nach +z)
tr,tf=dreh_([(.022,-.12),(.03,-.1),(.034,.0),(.045,.12),(.075,.22),(.112,.3),(.118,.305),(.108,.298),(.07,.215),(.03,.1),(.0,.09)],36);ding('megafon',(lage(tr,(0,.1,0),RX),tf,14,(.85,.83,.78)),(lambda q:(lage(q[0],(0,.1,0),RX),q[1],14,(.75,.03,.03)))(dreh_([(.112,.292),(.121,.292),(.122,.31),(.112,.31),(.112,.292)],36)),qu(.032,.11,.036,(0,.02,-.02),14,(.75,.03,.03)),zy(.045,.05,(0,.1,-.15),14,(.75,.03,.03),RX,24,.03))
# Klappe
ks=[(qu(.036,.03,.022,(-.13+i*.037,.115,0),0,(.85,.85,.85) if i%2 else SW,rz(.0),r=.001)) for i in range(8)];kd=[(lambda v,f,t,c,z:(v,f,t,c,z))(*qu(.036,.03,.022,(-.13+i*.037,.15,0),0,SW if i%2 else (.85,.85,.85),r=.001)) for i in range(8)]
ding('klappe',qu(.3,.2,.012,(0,0,0),0,SW,r=.003),*ks);ding('klappe_arm',*[(lage(v,(.145,-.133,0)),f,t,c,z) for v,f,t,c,z in kd])
# Regiestuhl
ho=(.32,.17,.07);ding('stuhl',*[ro([[-.26*s,.02,.2],[.26*s,.46,.2]],.014,5,ho) for s in(1,-1)],*[ro([[-.26*s,.02,-.2],[.26*s,.46,-.2]],.014,5,ho) for s in(1,-1)],*[ro([[s*.26,.46,-.22],[s*.26,.46,.22]],.016,5,ho) for s in(1,-1)],*[ro([[s*.27,.46,-.2],[s*.27,.92,-.2]],.014,5,ho) for s in(1,-1)],*[qu(.05,.02,.46,(s*.27,.66,0),5,ho) for s in(1,-1)],*[ro([[s*.27,.46,.2],[s*.27,.66,.2]],.014,5,ho) for s in(1,-1)],qu(.52,.012,.4,(0,.465,0),1,(.03,.03,.035)),qu(.56,.17,.012,(0,.83,-.2),1,(.03,.03,.035)))
# Fahnenstange (Griff im Ursprung, Stange nach +y); Tuch macht der Shader
ding('stange',ro([[0,-.35,0],[0,1.75,0]],.011,10,(.8,.8,.82)),zy(.02,.04,(0,1.74,0),10,(1,.72,.24)))
# Taube
def ei(rx_,ry_,rz_,p,rot,c,typ=0):v,f=dreh_([(np.sin(q),-np.cos(q)) for q in np.linspace(.01,np.pi-.01,10)],14);return (lage(v*[rx_,ry_,rz_],p,rot),f,typ,c)
ding('taube',ei(.055,.05,.11,(0,.13,0),rx(-.35),(.16,.17,.2)),ei(.032,.05,.034,(0,.2,.075),rx(.3),(.05,.16,.12),14),ei(.024,.025,.03,(0,.245,.09),None,(.10,.11,.14)),ei(.006,.006,.018,(0,.24,.125),None,(.08,.07,.07)),qu(.06,.008,.1,(0,.105,-.12),0,(.05,.05,.07),rx(.25)),*[ei(.014,.03,.09,(s*.05,.14,-.02),rx(-.3),(.30,.32,.36)) for s in(1,-1)],*[ro([[s*.018,.09,0],[s*.02,.004,.0],[s*.02,.004,.03]],.0035,0,(.5,.12,.08),6) for s in(1,-1)],*[qu(.022,.013,.004,(s*.0135,.25,.112),11,(.01,.01,.012),r=.002) for s in(1,-1)])


# ---- Rapper-Klischees
HO=(.20,.075,.028);GO=(1.,.72,.24);WE=(.86,.86,.84);LI=(.30,.035,.62)
# Doppelbecher mit lila Sprudel (Griff in der Mitte), Pet-Flasche, Champagner mit Sprühkerze
def becher2():
    a=dreh_([(.0,-.052),(.027,-.052),(.0285,-.048),(.0372,.050),(.0392,.0505),(.0392,.054),(.0362,.054),(.0352,.049),(.0335,.030)],36);b=dreh_([(.0335,.030),(.0372,.064),(.0392,.0645),(.0392,.068),(.0362,.068),(.0350,.062),(.0338,.046)],36);l=dreh_([(.0345,.0475),(.026,.0482),(.0,.0482)],36);l=(l[0],np.asarray(l[1]));e=[qu(.016,.015,.015,(.010*np.cos(k*2.1),.050,.012*np.sin(k*2.1)),11,(.45,.25,.75),ry(k)@rx(.4*k),r=.003) for k in range(3)]
    ding('lila',(a[0],a[1],0,WE),(b[0],b[1],0,(.92,.92,.9)),(l[0],l[1][:,::-1],25,LI),*e)
becher2()
fp=[(0,0),(.030,0),(.0345,.006),(.034,.02),(.0355,.05),(.033,.075),(.0355,.10),(.0355,.15),(.030,.178),(.0145,.205),(.0135,.222)];ding('flasche',(*dreh_(fp,32),25,LI),zy(.0155,.017,(0,.219,0),0,WE,None,28),(*dreh_([(.0362,.095),(.0366,.097),(.0366,.148),(.0362,.15)],32),0,(.42,.12,.80)))
cp=[(0,0),(.041,0),(.0435,.006),(.0435,.17),(.038,.20),(.022,.235),(.0165,.26),(.0165,.30)];ding('champ',(*dreh_(cp,34),22,GO),(*dreh_([(.0442,.06),(.0445,.062),(.0445,.13),(.0442,.132)],34),0,(.03,.03,.035)),zy(.0185,.03,(0,.288,0),10,GO,None,24,.017),ro([[0,.31,0],[.004,.40,0]],.0028,10,AL,6))
# Pumpgun, vergoldet: Lauf nach +z, Griff im Ursprung; der Vorderschaft bewegt sich
ding('pumpe',ro([[0,.052,.10],[0,.052,.66]],.0118,22,GO,16),ro([[0,.024,.10],[0,.024,.58]],.0125,10,GO,16),zy(.0135,.02,(0,.024,.57),10,AL,RX,16),qu(.034,.066,.24,(0,.037,.02),22,GO,r=.008),qu(.010,.022,.085,(.0155,.045,.02),14,SW,r=.003),qu(.030,.085,.040,(0,-.030,-.075),5,HO,rx(.42),.010),qu(.032,.050,.10,(0,.016,-.135),5,HO,rx(.10),.012),qu(.034,.105,.17,(0,-.012,-.265),5,HO,rx(.14),.012),qu(.036,.112,.014,(0,-.026,-.352),5,SW,rx(.14),.005),ro([[0,-.002,.055],[0,-.030,.045],[0,-.034,.015],[0,-.022,-.018]],.0034,10,GO,8),qu(.005,.022,.008,(0,-.014,.018),14,SW,rx(-.2),.002),qu(.004,.010,.006,(0,.068,.65),10,GO,r=.001))
ding('pumpe_v',zy(.024,.15,(0,.024,.25),5,HO,RX,20),*[zy(.0252,.006,(0,.024,.262+i*.016),5,(.13,.05,.018),RX,20) for i in range(8)])
# Butter: Block, Stapel mit Banderole, Fächer aus Scheiben, einzelne Scheibe
BU=(.93,.70,.24)
ding('butter',qu(.115,.055,.055,(0,0,0),23,BU,None,.006));ding('butterscheibe',qu(.078,.0075,.052,(0,0,0),23,BU,None,.0022))
rng2=np.random.default_rng(2);ding('butterstapel',*[qu(.115+rng2.normal()*.001,.0125,.055,(rng2.normal()*.0016,(i-4.5)*.0131,rng2.normal()*.0016),23,tuple(np.array(BU)*(.96+.07*rng2.random())),ry(rng2.normal()*.03),.0025) for i in range(10)],qu(.030,.134,.0585,(0,0,0),0,WE,r=.001),qu(.0302,.030,.0592,(0,0,0),0,(.62,.02,.04),r=.001))
ding('butterfaecher',*[qu(.050,.105,.0085,(np.sin(a)*.088,np.cos(a)*.088-.045,(i-3)*.0024),23,tuple(np.array(BU)*(.95+.08*rng2.random())),rz(-a),.0022) for i,a in enumerate(np.linspace(-.82,.82,7))])
# Riesiger Lattebecher auf Drehteller
def gross():
    p=dreh_([(.0,.10),(.335,.10),(.345,.115),(.452,1.02),(.455,1.03)],72);d=dreh_([(.455,1.025),(.478,1.03),(.482,1.05),(.478,1.075),(.452,1.085),(.44,1.09),(.432,1.135),(.42,1.142),(.40,1.138),(.392,1.115),(.0,1.112)],72);t=dreh_([(.0,.0),(.62,.0),(.64,.02),(.64,.075),(.62,.095),(.0,.095)],64);ring=dreh_([(.641,.03),(.648,.036),(.648,.060),(.641,.066)],64);ba=dreh_([(.3835,.44),(.3865,.442),(.428,.79),(.4262,.792)],72)
    ding('riese',(p[0],p[1],24,WE),(ba[0],ba[1],24,(.62,.015,.03)),(d[0],d[1],14,(.80,.80,.78)));ding('teller',(t[0],t[1],14,(.03,.03,.034)),(ring[0],ring[1],16,(1.,.75,.35)))
gross()
# ---- Kantige Limousine: 5.2 m lang, Blick nach +z, Boden y=0
import bmesh
def bm_aus(o):
    e=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh();e.calc_loop_triangles();return np.array([v.co[:] for v in e.vertices]),np.array([t.vertices[:] for t in e.loop_triangles])
def profil(pts,breite,fase,seg=3,einzug=None,loch=(),unter=0):  # Seitenprofil (z,y) in x ausziehen
    bm=bmesh.new();L=[];R=[]
    for z,y in pts:
        k=einzug(z,y) if einzug else 1.;L.append(bm.verts.new((breite/2*k,y,z)));R.append(bm.verts.new((-breite/2*k,y,z)))
    bm.faces.new(L);bm.faces.new(R[::-1]);n=len(pts)
    for i in range(n):bm.faces.new((L[i],R[i],R[(i+1)%n],L[(i+1)%n]))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);m=bpy.data.meshes.new('p');bm.to_mesh(m);o=bpy.data.objects.new('p',m);bpy.context.scene.collection.objects.link(o)
    b=o.modifiers.new('b','BEVEL');b.width=fase;b.segments=seg;b.limit_method='ANGLE';b.angle_limit=.5;weg=[]
    for z,y,r in loch:
        for s_ in(1,-1):
            v,f=dreh_([(0,0),(r,0),(r,.32),(0,.32)],36);v=lage(v,(s_*(breite/2-.24),y,z),rz(-s_*np.pi/2));mm=bpy.data.meshes.new('l');mm.from_pydata(v.tolist(),[],f.tolist());q=bpy.data.objects.new('l',mm);bpy.context.scene.collection.objects.link(q);bm2=bmesh.new();bm2.from_mesh(mm);bmesh.ops.remove_doubles(bm2,verts=bm2.verts,dist=1e-5);bmesh.ops.recalc_face_normals(bm2,faces=bm2.faces);bm2.to_mesh(mm);w=o.modifiers.new('o','BOOLEAN');w.object=q;w.operation='DIFFERENCE';w.solver='EXACT';weg.append(q)
    r=bm_aus(o);bpy.data.objects.remove(o);[bpy.data.objects.remove(q) for q in weg];return r
def auto():
    LK,CH,GL,GU=18,10,11,(.015,.015,.017);P1=(1,1,1);zv,zh=1.52,-1.42;B_=1.9
    kar=[(2.52,.36),(2.60,.52),(2.58,.78),(2.50,.86),(1.02,.96),(.92,.97),(-1.55,.97),(-1.65,.965),(-2.50,.90),(-2.58,.82),(-2.60,.50),(-2.52,.34),(-1.95,.26),(2.0,.26)]
    v,f=profil(kar,B_,.045,3,lambda z,y:1-.03*(y<.4)-.035*(y>.84)-.02*max(0,abs(z)-2.3)/.3,((zv,.36,.41),(zh,.36,.41)));l=[(v,f,LK,P1,1)]
    dach=[(.62,.95),(.02,1.40),(-.06,1.425),(-1.28,1.415),(-1.36,1.39),(-1.72,.95)];zg=lambda z,y:1-.20*(y-.95)/.47
    v,f=profil(dach,B_*.9,.03,3,zg);l.append((v,f,LK,P1,1))
    gl=[(.565,.985),(.045,1.375),(-1.31,1.365),(-1.60,.985)];v,f=profil(gl,B_*.9+.012,.004,1,zg);l.append((v,f,GL,(.012,.014,.02),0))
    for a,b in(((.60,.96),(.03,1.405)),((-.42,.97),(-.42,1.385)),((-1.40,1.385),(-1.70,.96)),((-1.18,.97),(-1.2,1.38))):
        for s in(1,-1):
            p=np.array([[s*(B_*.45+.012)*zg(*q),q[1],q[0]] for q in(a,b)]);l.append(ro(np.linspace(p[0],p[1],4),.022,LK,P1,6,z=1))
    ws=[(.585,1.0),(.05,1.385),(.05,1.36),(.56,.985)]
    for z0,y0,z1,y1 in((.612,.985,.05,1.392),(-1.69,.99,-1.37,1.375)):
        k0,k1=(zg(z0,y0)*.83*B_/2,zg(z1,y1)*.84*B_/2);n=np.array([0,(z0-z1)*np.sign(z0-z1),(y1-y0)*np.sign(z0-z1)]);n=n/np.linalg.norm(n)*.012;q=np.array([[k0,y0,z0],[-k0,y0,z0],[-k1,y1,z1],[k1,y1,z1]])+n;l.append((np.vstack([q,q]),np.array([[0,1,2],[0,2,3],[6,5,4],[7,6,4]]),GL,(.012,.014,.02),0))
    for z in(2.63,-2.64):l+=[qu(1.88,.13,.12,(0,.47,z),CH,(.85,.87,.9),r=.03),qu(1.5,.02,.13,(0,.47,z),14,GU,r=.006)]
    l+=[qu(.92,.2,.03,(0,.70,2.60),CH,(.85,.87,.9),r=.01)]+[qu(.008,.17,.02,(-.42+i*.042,.70,2.615),14,GU,r=.002) for i in range(21)]
    for s in(1,-1):
        l+=[qu(.4,.2,.03,(s*.69,.70,2.59),CH,(.85,.87,.9),r=.008)]+[qu(.17,.155,.02,(s*(.60+i*.185),.70,2.60),19,(1,.93,.8),r=.012) for i in(0,1)]+[qu(.5,.17,.02,(s*.66,.70,-2.59),20,(.9,.02,.015),r=.01),qu(.02,.16,.03,(s*.66,.70,-2.6),CH,(.85,.87,.9),r=.004)]
        x=s*(B_/2);l+=[qu(.012,.012,2.05,(x*.998,.60,.05),CH,(.85,.87,.9),r=.004),qu(.02,.03,.16,(x*.985,.80,-.32),CH,(.85,.87,.9),r=.006),qu(.02,.03,.16,(x*.985,.80,-1.02),CH,(.85,.87,.9),r=.006),qu(.10,.10,.16,(x*1.04,1.0,.42),LK,P1,None,.03,1),qu(.008,.6,.012,(x*.993,.64,.72),14,GU,r=.002),qu(.008,.62,.012,(x*.993,.64,-.44),14,GU,r=.002),qu(.008,.5,.012,(x*.993,.69,-1.06),14,GU,r=.002)]
    l+=[qu(1.6,.01,.012,(0,.972,.96),14,GU,r=.002),qu(1.6,.01,.012,(0,.972,-1.78),14,GU,r=.002),qu(.3,.12,.01,(0,.62,-2.66),0,(.8,.8,.78),r=.004)]
    def rad():
        q=[];v,f=dreh_([(.2,-.1),(.31,-.1),(.335,-.07),(.34,0),(.335,.07),(.31,.1),(.2,.1)],40);R=rz(np.pi/2);q.append((lage(v,None or (0,0,0),R),f,5,GU,0));
        for s in(1,-1):v,f=dreh_([(.255,.1015),(.285,.1025),(.288,.099)] if s>0 else [(.288,-.099),(.285,-.1025),(.255,-.1015)],40);q.append((lage(v,(0,0,0),R),f,0,(.8,.8,.78),0))
        v,f=dreh_([(.0,-.06),(.2,-.06),(.24,-.1),(.255,-.1),(.255,.1),(.24,.1),(.2,.05),(.0,.05)],40);q.append((lage(v,(0,0,0),R),f,CH,(.9,.91,.93),0))
        for s in(1,-1):
            for i in range(26):a=i/26*2*np.pi;b=a+.5*(1 if i%2 else -1);q.append(ro([[s*.105,.05*np.cos(a),.05*np.sin(a)],[s*.088,.235*np.cos(b),.235*np.sin(b)]],.0045,CH,(.95,.95,.97),5))
            q.append(zy(.05,.03,(s*.09,0,0),CH,(1,.74,.28),rz(-s*np.pi/2),20,.03))
        return q
    ding('auto',*l);ding('rad',*rad())
auto()
