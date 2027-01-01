# Filmszene «Michelle Fuchs»: Brücke, Brille ab, Standbild, Motorrad, Abfahrt. Einstellungen A bis D, 24 Bilder je Sekunde
from michelle4 import *
import motorrad as MR
from motorrad import motorrad,netz as netz2
from wagen3d import SONNE
from spital import quader,glattmat,leucht
MO.KIND.update(LeftHand='finger3-1.L',RightHand='finger3-1.R')
BO=j('LeftToeBase')[1]-.03
def rz(a):return np.array(Euler((0,0,a)).to_matrix())
def w2k(P,ort,blick,hoch):
    """Welt -> Körper (Ruhelage, y oben, z vorn)"""
    Q=(np.asarray(P,float)-np.array([ort[0],ort[1],hoch]))@rz(blick)+[0,0,BO];return np.stack([Q[...,0],Q[...,2],-Q[...,1]],-1)
def fk(s,z,d):
    alt=s.halt;s.halt=(z,d);MO.J=J;q,_=s.pose(0);s.halt=alt;_,x=MO.vorw(q[None],(j('Hips')*[0,1,0])[None]);return {n:x[0][KI[n]] for n in KOE}
def zwei(S_,Z,l1,l2,pol):
    """Zwei Glieder: Gelenk in der Mitte, Richtung pol"""
    d=Z-S_;L=min(np.linalg.norm(d),(l1+l2)*.995);e=d/np.linalg.norm(d);c=(l1*l1+L*L-l2*l2)/(2*l1*L);p=np.array(pol,float);p-=e*(p@e);p/=np.linalg.norm(p);E=S_+e*l1*c+p*l1*math.sqrt(max(0,1-c*c));return E,S_+e*L
def glied(s,z,d,art,se,ziel,pol):
    """art Arm oder Bein, ziel = Handgelenk oder Knöchel im Körpermass"""
    a,b,c=(('Arm','ForeArm','Hand') if art=='Arm' else ('UpLeg','Leg','Foot'));x=fk(s,z,d);S_=x[se+a];l1=np.linalg.norm(j(se+b)-j(se+a));l2=np.linalg.norm(j(se+c)-j(se+b));E,Z=zwei(S_,np.asarray(ziel,float),l1,l2,pol);z[se+a]=tuple((E-S_)/l1);z[se+b]=tuple((Z-E)/l2);return z
def rolle(d,z,se,b):
    """Hand um ihre Achse drehen, bis die Knöchellinie an der Stange liegt (b: von innen nach aussen)"""
    e='.L' if se=='Left' else '.R';n=se+'Hand';la=j('finger3-1'+e)-j(n);la/=np.linalg.norm(la);kn=j('finger5-1'+e)-j('finger2-1'+e);g=MO.zwischen(la,np.array(z[n],float));h=np.array(z[n],float);h/=np.linalg.norm(h);a=g.apply(kn);a-=h*(a@h);b=np.array(b,float);b-=h*(b@h);w=math.atan2(np.cross(a,b)@h,a@b);d[n]=tuple(la*w)
OB=(0.,.395,.128)  # Sitzplatz auf dem Motorrad: x, y der Hüfte, Anhebung
def reiter(s,neig=0.,kopf=(0,0,0),gas=0.,hoch=0.,frei=None):
    """Haltung auf dem Motorrad (Blick +y)"""
    ort=(OB[0],OB[1]);h=OB[2]+hoch;k=lambda P:w2k(P,ort,math.pi,h);d={'Hips':(.50+neig,0,0),'LowerBack':(.10,0,0),'Spine':(.12,0,0),'Spine1':(.10,0,0),'Neck':(-.22,0,0),'Head':(-.42-neig*.6+kopf[0],kopf[1],kopf[2])};z={}
    for se,sg in(('Left',-1),('Right',1)):
        kn=k((sg*.185,.205,.545));glied(s,z,d,'Bein',se,kn,k((sg*.30,1.5,.9))-k((0,.4,.9)));zeh=k((sg*.200,.330,.470));z[se+'Foot']=tuple((zeh-kn)/np.linalg.norm(zeh-kn))
        if frei and se in frei:continue
        gr=np.array([sg*.366,.985,1.076]);ha=np.array([-sg*.04,.92,-.38]);ha/=np.linalg.norm(ha);gel=gr-ha*.085+[0,0,.030];glied(s,z,d,'Arm',se,k(gel),k((sg*1.3,.5,.95))-k((0,.6,1.2)));z[se+'Hand']=tuple(k(gel+ha)-k(gel));rolle(d,z,se,k(np.array([sg*.395,.9805,1.074]))-k(np.array([sg*.275,1.0225,1.0715])))
    return z,d
def bildfloat(a,name):
    a=np.asarray(a,'f4')[::-1];h,w=a.shape[:2];im=bpy.data.images.new(name,w,h,alpha=a.shape[2]==4,float_buffer=True);b=np.ones((h,w,4),'f4');b[...,:a.shape[2]]=a;im.pixels.foreach_set(b.ravel());im.update();im.pack();return im
if __name__=='__main__' and sys.argv[1]=='probe':
    w,h,spp=[int(a) for a in sys.argv[2].split(',')];W.neu(w,h,spp);s=Michelle('a');s.griff={1:1.,-1:1.};s.griffsinn=float(sys.argv[4]) if len(sys.argv)>4 else 1.;T=motorrad();z,d=reiter(s);s.stell(z,d,OB[:2],math.pi,zeit=.4,wind=(.1,.25,-.9),brille=1,ziel=(0,30,1.3),hoch=OB[2]);V=np.array([(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],float);netz('bo',V,[(0,1,2,3)],glattmat('str',(.09,.09,.088),.8),False,attr={'ruh':V});sonne(*SONNE,8.5,1.1,.6)
    for t in sys.argv[3]:
        if t=='r':kamera((3.6,.75,1.15),(0,.62,.80),60);bild('mr_r.png')
        if t=='v':kamera((-1.5,3.6,.95),(0,.75,.82),60);bild('mr_v.png')
        if t=='1':kamera((-.75,1.75,1.45),(-.33,1.0,1.08),110);bild('mr_r.png')
        if t=='2':kamera((.75,1.75,1.45),(.33,1.0,1.08),110);bild('mr_v.png')
        if t=='3':kamera((-.9,.35,1.5),(-.33,1.0,1.08),110);bild('mr_h.png')
        if t=='h':kamera((1.5,-2.6,1.5),(0,.45,.80),60);bild('mr_h.png')
# ===== Umgebung: dieselbe Autobahn wie im Spiel. Alles hängt an einem Leerobjekt, damit es an der Fahrerin vorbeizieht =====
HB=6.30                                # Oberkante der Brücke
def leer(name,ort=(0,0,0)):o=bpy.data.objects.new(name,None);W.S.collection.objects.link(o);o.location=ort;return o
def hoeren(O,p):
    for o in O:o.parent=p
def umgebung(baum=150,bruecke_=True,welt_=1.):
    from ton import lies
    vor=set(W.S.objects);w=bpy.data.worlds.new('w');W.S.world=w;w.use_nodes=True;t=w.node_tree;t.nodes.clear();q=t.nodes.new('ShaderNodeTexEnvironment');q.image=bildfloat(np.maximum(lies('fz/rundum.exr')[0],0),'rundum');q.interpolation='Linear';co=t.nodes.new('ShaderNodeTexCoord');mp=t.nodes.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,0);b=t.nodes.new('ShaderNodeBackground');b.inputs[1].default_value=welt_;o=t.nodes.new('ShaderNodeOutputWorld');t.links.new(co.outputs['Generated'],mp.inputs[0]);t.links.new(mp.outputs[0],q.inputs[0]);t.links.new(q.outputs[0],b.inputs[0]);t.links.new(b.outputs[0],o.inputs[0]);s=sonne_(8.5)
    def flaeche(name,x0,x1,y0,y1,z,bild_,kx,ky,mit,rau):
        m=M(name);im=m.n('ShaderNodeTexImage',{'Vector':m.n('ShaderNodeUVMap',uv_map='uv').outputs[0]});im.image=bildfloat(np.clip(lies('fz/%s.exr'%bild_)[0]*mit,0,.9),name);N=int((y1-y0)//24);Y=np.linspace(y0,y1,N+1);V=np.array([(x,y,z) for y in Y for x in(x0,x1)]);return netz(name,V,[(2*i,2*i+1,2*i+3,2*i+2) for i in range(N)],m.fertig(Base_Color=im.outputs[0],Roughness=rau,Specular_IOR_Level=.3),False,uv=np.array([((x-kx[0])/kx[1],y/ky) for x,y,_ in V]),attr={'ruh':V})
    flaeche('strasse',-8.5,9.5,-700,1100,0,'strasse',(-8.5,18.),36.,.36,.8)
    for i,(x0,x1) in enumerate(((-34.,-12.9),(9.4,90.),(-120,-34.))):flaeche('wiese%d'%i,x0,x1,-700,1100,-.05,'wiese',(0,24.),24.,.80,1.)
    flaeche('gegen',-30.5,-12.5,-700,1100,.005,'strasse',(-30.5,18.),36.,.36,.8)
    bt=glattmat('bt',(.40,.385,.36),.8,staub=.3);st=glattmat('lp',(.50,.51,.52),.45,.8)
    P=[(-.30,0),(-.30,.08),(-.13,.33),(-.08,.92),(.08,.92),(.13,.33),(.30,.08),(.30,0)];V=np.array([(x-10.6,y,z) for y in(-700.,1100.) for x,z in P]);netz('mitte',V,[(k,k+1,8+k+1,8+k) for k in range(7)],bt,False,attr={'ruh':V})
    Q=[(0,.55),(.05,.58),(.02,.65),(.05,.72),(0,.78)];V=np.array([(8.35-x,y,z) for y in(-700.,1100.) for x,z in Q]);netz('planke',V,[(k,k+1,5+k+1,5+k) for k in range(4)],st,False,attr={'ruh':V});PV=[];PF=[]
    for i,y in enumerate(np.arange(-160,260,4.)):
        k=len(PV);PV+=[(8.37+a,y+b_,z) for a in(0,.08) for b_ in(0,.12) for z in(0,.72)];PF+=[(k+a_,k+b_,k+c_,k+d_) for a_,b_,c_,d_ in((0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6))]
    netz('pfosten',np.array(PV),PF,st,False,attr={'ruh':np.array(PV)});r=np.random.default_rng(4)
    for i in range(6):
        C,A_=lies('fz/baum%d.exr'%i)[:2];a=np.clip(A_ if A_.ndim==2 else A_[...,0],0,1);C=C/np.maximum(a,.02)[...,None]*(a>.02)[...,None];m=M('baum%d'%i);im=m.n('ShaderNodeTexImage',{'Vector':m.n('ShaderNodeUVMap',uv_map='uv').outputs[0]});im.image=bildfloat(np.dstack([np.clip(C,0,3),a]),'baum%d'%i);e=m.n('ShaderNodeEmission',{0:im.outputs[0],1:1.});tr=m.n('ShaderNodeBsdfTransparent');mx=m.n('ShaderNodeMixShader',{0:m.r(im.outputs[1],.25,.75)});m.t.links.new(tr.outputs[0],mx.inputs[1]);m.t.links.new(e.outputs[0],mx.inputs[2]);m.t.links.new(mx.outputs[0],m.out.inputs[0]);VV=[];UU=[]
        for _ in range(baum//6):
            y=r.uniform(-650,1050);x=r.choice([-1,1],p=[.4,.6]);x=r.uniform(13,46)+max(0,r.normal(0,14)) if x>0 else -r.uniform(36,75);h=14*r.uniform(.72,1.08);b_=h*2/3
            if abs(y)<16 and abs(x)<34:continue
            f=r.choice([-1,1]);VV+=[(x-b_/2,y,-.1),(x+b_/2,y,-.1),(x+b_/2,y,h-.1),(x-b_/2,y,h-.1)];UU+=[((1-f)/2,0),((1+f)/2,0),((1+f)/2,1),((1-f)/2,1)]
        VV=np.array(VV);o=netz('baeume%d'%i,VV,np.arange(len(VV)).reshape(-1,4),m.m,False,uv=np.array(UU,float),attr={'ruh':VV});o.visible_shadow=False
    if bruecke_:
        be=glattmat('bru',(.42,.40,.37),.75,staub=.5);quader('deck',(-60,-1.9,HB-.95),(60,1.9,HB),be,.03)
        for y in(-1.9,1.65):quader('kappe',(-60,y,HB),(60,y+.25,HB+.16),be,.02)
        for x in(-10.6,11.8,-32):quader('pfeiler',(x-.45,-1.3,0),(x+.45,1.3,HB-.9),be,.04)
        ei=glattmat('gel',(.11,.13,.15),.4,.6)
        for y in(-1.77,1.77):
            for x in np.arange(-24,24.1,1.6):quader('gp',(x-.025,y-.03,HB+.14),(x+.025,y+.03,HB+1.12),ei,.004)
            for z,r_ in((1.14,.028),(.90,.009),(.68,.009),(.46,.009),(.26,.009)):V,F=roehre(np.array([(-24,y,HB+z),(0,y,HB+z),(24,y,HB+z)]),np.full(3,r_),10);netz('gs',V,F,ei,True,attr={'ruh':V})
    return list(set(W.S.objects)-vor-{s})
def sonne_(st):
    l=bpy.data.lights.new('sonne','SUN');l.energy=st;l.angle=math.radians(.6);l.color=(1,.80,.56);q=bpy.data.objects.new('sonne',l);W.S.collection.objects.link(q);a=math.radians(SONNE[1]);h=math.radians(SONNE[0]);d=Vector((math.sin(a)*math.cos(h),math.cos(a)*math.cos(h),math.sin(h)));q.rotation_euler=d.to_track_quat('Z','Y').to_euler();return q
if __name__=='__main__' and sys.argv[1]=='welt':
    import time;w,h,spp=[int(a) for a in sys.argv[2].split(',')];W.neu(w,h,spp);umgebung();s=Michelle('a');z,d=STAND;z={**z,**huefte(s)};t=time.time();s.stell(z,d,(0,-.95),0.,zeit=.4,wind=(.42,.06,.3),brille=1,ziel=(0,-30,0),hoch=HB);print('stell',round(time.time()-t,1))
    kamera((.55,1.45,HB+1.25),(-.1,-3.2,HB+.75),30);bild('mr_r.png');kamera((.35,-2.75,HB+1.45),(.02,-.95,HB+1.36),70,0,2.8,1.8);bild('mr_v.png');o=kamera((3.0,-26,1.2),(0,0,5.0),40);bild('mr_h.png')
# ===== Einstellungen =====
FPS=24;ease=lambda t,a,b:(lambda u:u*u*(3-2*u))(float(np.clip((t-a)/(b-a),0,1)));misch=lambda a,b,u:np.array(a,float)*(1-u)+np.array(b,float)*u
def kam_(ort,ziel,mm,roll=0.,f=None,blende=None,fokus=None):
    """Eine Kamera, die mit Schlüsselbildern fährt, damit die Bewegungsunschärfe stimmt"""
    c=bpy.data.objects.get('film') or (lambda o:(setattr(o,'name','film'),o)[1])(kamera(ort,ziel,mm,0,blende,fokus));c.location=ort;q=((Vector(ziel)-Vector(ort)).to_track_quat('-Z','Y')@Euler((0,0,math.radians(roll))).to_quaternion());c.rotation_mode='QUATERNION';alt=c.get('q');q=-q if alt is not None and sum(a*b for a,b in zip(alt,q))<0 else q;c['q']=list(q);c.rotation_quaternion=q;c.data.lens=mm;c.data.clip_start=.05
    if fokus:c.data.dof.use_dof=True;c.data.dof.focus_distance=fokus;c.data.dof.aperture_fstop=blende;f is not None and c.data.dof.keyframe_insert('focus_distance',frame=f)
    if f is not None:c.keyframe_insert('location',frame=f);c.keyframe_insert('rotation_quaternion',frame=f);c.data.keyframe_insert('lens',frame=f)
def linear():
    for a in bpy.data.actions:
        L=a.fcurves if hasattr(a,'fcurves') else [fc for la in a.layers for st in la.strips for cb in st.channelbags for fc in cb.fcurves]
        for fc in L:
            for k in fc.keyframe_points:k.interpolation='LINEAR'
def unscharf(s_=.5):
    r=W.S.render;r.use_motion_blur=True;r.motion_blur_shutter=s_
    if hasattr(r,'motion_blur_position'):r.motion_blur_position='CENTER'
def brille_(s,T):
    """Brille an eine 4x4-Lage setzen"""
    for n,V,F,mt in s.sonnenbrille():s.o.append(netz(n,np.c_[V,np.ones(len(V))]@T.T[:,:3],F,s.M[mt],n!='sg',attr={'ruh':V}))
def lage(s,n,hoch):
    k=s.kn(n);o=k(np.zeros((1,3)))[0];T=np.eye(4);T[:3,:3]=np.stack([k(np.eye(3)[i][None])[0]-o for i in range(3)],1);T[:3,3]=o+[0,0,hoch];return T
wack=lambda t,k,a:a*(math.sin(t*11.3+k)+.6*math.sin(t*19.1+2*k)+.4*math.sin(t*31.7+3*k))/2
def A_(t,s):
    z,d=STAND;z={**z,**huefte(s)};d={**d,'Head':(.26,-.10+.25*ease(t,.6,1.3),-.03)};s.stell(z,d,(.8,-1.40),0.,zeit=t,wind=(.9,.16,.25),brille=1,ziel=(0,-22,-6),hoch=HB)
def A_kam(t):
    y=-35+44*t;u=ease(t,.34,1.10);return misch((3.0,-31.,.62),(2.5,-29.2,.95),t/1.5),misch((.2,max(y,-29.5)+3.,1.0),(.83,-1.4,HB+1.08),u),28*(150/28)**ease(t,.40,1.36),wack(t,1,.5)-3*(1-u)
def B_(t,s):
    z,d=STAND;z={**z,**huefte(s)};kopf=ease(t,.55,1.25);d={**d,'Head':(.20-.22*kopf,.34-.44*kopf+.03*math.sin(t*2),-.03-.03*kopf),'Neck':(.04,.10-.10*kopf,0),'Spine1':(-.02,.06-.05*kopf,-.03)};s.griff={1:.45,-1:.50};hin=ease(t,.02,.48);ab=ease(t,.66,1.30)
    au=np.mean(s.augen,0);ax_=abs(s.augen[0][0]);s.halt=(z,d);MO.J=J
    def ecke():
        q,_=s.pose(0);s.halt=(z,d);q,_=s.pose(0);g,x=MO.vorw(q[None],(j('Hips')*[0,1,0])[None]);i=KI['Head'];R=g[i].as_matrix();R=R[0] if R.ndim==3 else R;return (np.array([-(ax_+.034),au[1]+.002,au[2]+.006])-J[i])@R.T+x[0][i],R
    E,R=ecke();ax_0=-(ax_+.034);eck=np.array([ax_0,au[1]+.002,au[2]+.006])
    # Die Brille gibt den Weg vor, die Hand hält sie am Bügelgelenk
    i=KI['Head'];q,_=s.pose(0);s.halt=(z,d);q,_=s.pose(0);g,x=MO.vorw(q[None],(j('Hips')*[0,1,0])[None]);Rk=g[i].as_matrix();Rk=Rk[0] if Rk.ndim==3 else Rk;yN=j('Neck')[1];ziel_=np.array([-.062,yN-.020,.235]);D1=RO.from_euler('xyz',(.45,.30,-.62)).as_matrix();SL=RO.from_rotvec(RO.from_matrix(D1@Rk.T).as_rotvec()*ab).as_matrix()@Rk;C=misch(E,ziel_,ab)+np.array([-.015,0,.085])*math.sin(math.pi*min(1,ab*1.25))*(ab<.8);s.BT=np.eye(4);s.BT[:3,:3]=SL;s.BT[:3,3]=C-SL@eck
    ha=misch((.50,.84,.16),(.52,.80,-.05),ab);ha/=np.linalg.norm(ha);am=C-ha*.138+np.array([.032,-.004,.008]);ruhe=fk(s,z,d)['RightHand'];ziel=misch(ruhe,am,hin)+np.array([-.05,0,.12])*math.sin(math.pi*hin);glied(s,z,d,'Arm','Right',ziel,(-1.,-.75,-.25));hr=misch((-.10,-.97,.20),ha,hin);hr/=np.linalg.norm(hr);z['RightHand']=tuple(hr);rolle(d,z,'Right',misch((-.1,-.2,-1.),(-.55,.10,-.85),hin))
    s.stell(z,d,(0,-.95),0.,zeit=1.5+t,wind=(.55,.10,-.10),brille=0,ziel=misch((.9,-9,-1.),(.15,-2.9,1.47),kopf),hoch=HB,zu=.55*math.exp(-((t-.98)/.07)**2))
    wT=np.eye(4);o_=s.we(np.zeros((1,3)))[0];wT[:3,:3]=np.stack([s.we(np.eye(3)[i_][None])[0]-o_ for i_ in range(3)],1);wT[:3,3]=o_+[0,0,HB];brille_(s,wT@s.BT)
def B_kam(t):u=ease(t,0,2.4);return misch((.52,-2.70,HB+1.44),(.16,-2.30,HB+1.47),u)+[wack(t*.5,2,.004),0,wack(t*.5,5,.003)],(-.005+.01*u,-.95,HB+1.42),68+6*u,0.

def rider(t,s,y,neig,kopf,wind,zeit,gas=0.):
    z,d=reiter(s,neig=neig,kopf=kopf);s.griff={1:1.,-1:1.};s.stell(z,d,(OB[0],OB[1]+y),math.pi,zeit=zeit,wind=wind,brille=1,ziel=(0,y+30,1.2),hoch=OB[2])
C_y=lambda t:0. if t<.62 else 26.*(t-.62)**2
def C_(t,s):rider(t,s,C_y(t),.02+.10*ease(t,.45,.75),(.10*(1-ease(t,.2,.45)),0,0),(.35,.05,-.25-2.*ease(t,.66,1.)),3.+t)
def C_kam(t):return (-.62+wack(t*1.4,1,.004),2.62+.04*t,.66+wack(t*1.4,3,.004)),(.05,0.9,.93+.06*ease(t,.6,1.)),36,-4+2*t
D_V=46.
def D_(t,s):rider(t,s,0,.10,(.06*math.sin(t*3),-.12*ease(t,.2,.8)+.12*ease(t,1.1,1.6),0),(.06*math.sin(t*4),.55,-3.2),5.+t*1.6)
def D_kam(t):
    w=np.interp(ease(t,.0,2.3)*.55+.45*t/2.33,[0,.30,.55,.80,1.],[38,62,100,152,176]);w=math.radians(w);R=np.interp(t,[0,.8,1.25,1.6,2.4],[3.7,3.3,4.0,8.0,24.]);P=np.array([math.sin(w)*R,.75+math.cos(w)*R,.62+.95*ease(t,1.1,1.8)]);return tuple(P+[wack(t*1.3,1,.018),wack(t*1.3,4,.018),wack(t*1.5,7,.012)]),(0.,.72+.9*ease(t,1.4,2.2),.86+.25*ease(t,1.5,2.2)),np.interp(t,[0,.8,1.3,2.4],[35,35,38,62]),np.interp(t,[0,.9,1.6,2.4],[-7,5,2,0])
def rad_keys(T,f0,f1,w_):
    for k,(y,z) in dict(radh=(0,MR.RH),radv=(MR.LV,MR.RV)).items():
        e=T[k+'_'];e.rotation_mode='XYZ'
        for f in range(f0,f1+1):e.rotation_euler=(-w_(f/FPS),0,0);e.keyframe_insert('rotation_euler',frame=f)
def rad_an(T):
    alle=leer('moto')
    for k,o in T.items():
        if k in('radv','radh'):
            e=leer(k+'_',(0,0 if k=='radh' else MR.LV,MR.RH if k=='radh' else MR.RV));bpy.context.view_layer.update();T[k]=o
            for q in o:q.parent=e;q.matrix_parent_inverse=e.matrix_world.inverted();q.cycles.use_motion_blur=True;q.cycles.motion_steps=4
            e.parent=alle;T=dict(T);T[k+'_']=e
        else:
            for q in o:q.parent=alle
    return T,alle
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1] in 'AB' and len(sys.argv[1])==1:
    X=sys.argv[1];w,h,spp=[int(a) for a in sys.argv[2].split(',')];N=dict(A=36,B=58)[X];L=eval(sys.argv[3]) if len(sys.argv)>3 else range(N);W.neu(w,h,spp);umgebung();s=Michelle('a');unscharf(.5);kam=dict(A=A_kam,B=B_kam)[X];tun=dict(A=A_,B=B_)[X];f0=dict(A=(2.8,24.),B=(2.2,1.75))[X]
    if X=='A':
        from park import wagen;au=wagen((0,0),0.,hoch=0.);au=bpy.data.objects.get('wagen');au.rotation_euler=(0,0,math.pi)
        for f in range(-1,N+1):au.location=(0.1,-35+44*f/FPS,0);au.keyframe_insert('location',frame=f)
    for f in range(-1,N+1):
        o,z_,mm,ro=kam(f/FPS);kam_(o,z_,mm,ro,f,*((3.2,float(np.linalg.norm(np.array(o)-[0,-1.045,HB+1.46]))) if X=='B' else (None,None)))
    linear()
    for f in L:
        if os.path.exists('mf/%s_%03d.exr'%(X,f)) and len(sys.argv)<5:continue
        W.S.frame_set(f);t0=time.time();tun(f/FPS,s);print('Haltung',round(time.time()-t0,1));bild('mf/%s_%03d.exr'%(X,f),True)
    if X=='B' and N-1 in L:
        for o in W.S.objects:
            if o not in s.o:o.visible_camera=False
        bild('mf/B_frei.exr',True,True)

def motorraeder(X,L,w,h,spp):
    """C: Standstreifen, Licht an, los. D: Abfahrt, die Strasse zieht vorbei"""
    W.neu(w,h,spp);U=umgebung(bruecke_=X=='D');welt=leer('welt');hoeren([o for o in U if o.parent is None],welt);s=Michelle('a');T=motorrad(1. if X=='D' else 1.);T,alle=rad_an(T);unscharf(.5)
    lich=[(n,bpy.data.materials.get(n)) for n in('mlicht','tagl','mblau-1','mblau1')]
    def staerke(n,v):
        for m in bpy.data.materials:
            if m.name.split('.')[0]==n:
                for q in m.node_tree.nodes:
                    if 'Emission Strength' in q.inputs:q.inputs['Emission Strength'].default_value=v
                    elif q.type=='EMISSION':q.inputs[1].default_value=v
    N=dict(C=24,D=56)[X]
    if X=='C':
        welt.location=(-7.2+0,-60,0)
        for f in range(-1,N+1):t=f/FPS;y=C_y(t);alle.location=(0,y,0);alle.keyframe_insert('location',frame=f)
        rad_keys(T,-1,N,lambda t:C_y(t)/MR.RH)
    else:
        for f in range(-1,N+1):welt.location=(0,-3.-D_V*f/FPS,0);welt.keyframe_insert('location',frame=f)
        rad_keys(T,-1,N,lambda t:14.*t)
        import wagen3d as WA;WA.grund()
        for fn,x,y0,v in((WA.lieferwagen,-3.75,13.,31.),(WA.lastwagen,3.75,55.,25.)):
            vor=set(W.S.objects);fn();e=leer('vk');hoeren([o for o in set(W.S.objects)-vor if o.parent is None and o is not e],e)
            for f in range(-1,N+1):e.location=(x,y0+(v-D_V)*f/FPS,0);e.keyframe_insert('location',frame=f)
    for f in range(-1,N+1):
        o,z_,mm,ro=dict(C=C_kam,D=D_kam)[X](f/FPS);o=np.array(o,float);kam_(tuple(o),z_,float(mm),float(ro),f,*((3.5,float(np.linalg.norm(o-[0,1.1,.9]))) if X=='C' else (None,None)))
    linear()
    for f in L or range(N):
        p='mf/%s_%03d.exr'%(X,f)
        if os.path.exists(p):continue
        t=f/FPS;W.S.frame_set(f)
        if X=='C':an=0. if t<.20 else (1. if t>.27 else .6);staerke('mlicht',.02+26*an);staerke('tagl',.05+9*an)
        bl=(t*2.4)%1;staerke('mblau-1',.05+(9. if bl<.5 else 0)*(1 if X=='D' or t>.3 else 0));staerke('mblau1',.05+(9. if bl>=.5 else 0)*(1 if X=='D' or t>.3 else 0));t0=time.time();dict(C=C_,D=D_)[X](t,s);print('Haltung',round(time.time()-t0,1));bild(p,True)
if __name__=='__main__' and len(sys.argv)>1 and sys.argv[1] in('C','D'):
    w,h,spp=[int(a) for a in sys.argv[2].split(',')];motorraeder(sys.argv[1],eval(sys.argv[3]) if len(sys.argv)>3 else None,w,h,spp)
