# Innenraum aus Fahrersicht: quadratisches Bild, Scheibe durchsichtig. Lenkrad und Hände als eigene Ebene
import sys;from park import *
import mensch3d as ME
AUGE_=(0.,.36,1.165);NICK=-7.;MMQ=18/math.tan(math.radians(37.5))
def innen(px,spp,nacht=False):
    W.neu(px,px,spp);w=wagen((0,0),math.pi,hoch=.16)
    for o in W.S.objects:
        if o.type=='MESH':
            for i,m in enumerate(o.data.materials):
                if m and m.name.startswith('scheibe'):o.hide_render=True
    c=W.S.cycles;c.max_bounces=6;c.diffuse_bounces=4;c.transparent_max_bounces=8
    if nacht:
        l=bpy.data.worlds.new('n');W.S.world=l;l.use_nodes=True;l.node_tree.nodes['Background'].inputs[0].default_value=(1.,.62,.30,1);l.node_tree.nodes['Background'].inputs[1].default_value=.10
        for x in(-3.4,4.4):
            for y in(-6,6):q=bpy.data.lights.new('l','AREA');q.shape='RECTANGLE';q.size=.4;q.size_y=2.;q.energy=420;q.color=(1.,.62,.26);o=bpy.data.objects.new('l',q);W.S.collection.objects.link(o);o.location=(x,y,6.3)
    else:sonne(33,140,8.5,1.1,.6)
    return w
def rahmen():
    """Scheibenrahmen und Innenspiegel"""
    sc=glattmat('rahmen',(.016,.016,.017),.62);x=np.linspace(-.62,.62,40);b=lambda x:1.435-.10*(x/.62)**2
    V,F=roehre(np.stack([x,.80-.10*(x/.62)**2,b(x)],1),np.full(40,.042),12);netz('kopf',V,F,sc,True,attr={'ruh':V})
    for s_ in(-1,1):P=np.array([(s_*.62,.70,1.335),(s_*.68,.95,1.21),(s_*.735,1.22,1.05),(s_*.76,1.42,.93)]);V,F=roehre(P,[.040,.034,.032,.036],12);netz('saeule',V,F,sc,True,attr={'ruh':V})
    a=np.linspace(0,2*np.pi,49);e=lambda w,h:np.stack([np.sign(np.cos(a))*np.abs(np.cos(a))**.6*w,np.sign(np.sin(a))*np.abs(np.sin(a))**.6*h],1)[:-1];n=48;M_=np.array([0,.715,1.335]);R=[(.02,.004,.030),(.090,.024,.028),(.108,.034,.010),(.106,.033,-.004),(.101,.029,-.006)];V=np.concatenate([np.stack([e(w,h)[:,0],np.full(n,y)-e(w,h)[:,1]*.258,e(w,h)[:,1]],1) for w,h,y in R])+M_;import bonsi3d as B3;netz('spiegel',V,B3.gitter2(5,n),glattmat('spk',(.018,.018,.019),.35),True,attr={'ruh':V});q=e(.101,.029);V=np.vstack([[0,-.005,0],np.stack([q[:,0],np.full(n,-.0052)-q[:,1]*.258,q[:,1]],1)])+M_;netz('spglas',V,np.array([(0,1+i,1+(i+1)%n) for i in range(n)]),M('spg').fertig(Base_Color=(.90,.92,.93),Metallic=1.,Roughness=.0),False,attr={'ruh':V});V,F=roehre(np.array([M_+[0,.03,.0],M_+[0,.05,.05],M_+[0,.075,.095]]),[.010,.009,.012],12);netz('spf',V,F,sc,True,attr={'ruh':V})
def blick():n=math.radians(NICK);return kamera(AUGE_,(AUGE_[0],AUGE_[1]+math.cos(n),AUGE_[2]+math.sin(n)),MMQ)
def fahrer():
    """Arme und Hände am Lenkrad, Pullover, Kopf hinter der Kamera"""
    z={'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1}
    return ME.Mensch('fahrer',z,'young_caucasian_male/textures/young_lightskinned_male_diffuse.png',[],[('hoodie',ME.stoff('fpulli',(.055,.060,.068),.0,k=.6))],hautmaske=lambda K,A_:(A_[:,[ME.KI[k] for k in('LeftHand','RightHand','LeftForeArm','RightForeArm')]+[i for i,n in enumerate(ME.KN) if n.startswith('finger')]].sum(1)>.5))
RADMITTE=np.array([0.,.945,.812])
def halten(s,winkel=0.,finger=1.15):
    """Hände bei neun und drei Uhr, am Rad entlang mitgedreht"""
    J=s.J;KI=ME.KI;hoch=AUGE_[2]-np.mean(s.augen,0)[1];tief=AUGE_[1]-.09;z={'LeftUpLeg':(.10,-.10,1),'RightUpLeg':(-.10,-.10,1),'LeftLeg':(.05,-.75,.6),'RightLeg':(-.05,-.75,.6)}
    k=lambda P:np.array([-P[0],P[2]-hoch,P[1]-tief])   # Welt -> Körper (Blick nach +y: links der Figur = -x)
    ne=math.radians(21.7)
    for se,sg in(('Left',-1),('Right',1)):
        a=(math.pi if sg<0 else 0)+sg*0+winkel+(-.10*sg);h=RADMITTE+np.array([math.cos(a)*.180,-math.sin(a)*.180*math.sin(ne)-.030,math.sin(a)*.180*math.cos(ne)+.012]);S_=J[KI[se+'Arm']];l1=np.linalg.norm(J[KI[se+'ForeArm']]-S_);l2=np.linalg.norm(J[KI[se+'Hand']]-J[KI[se+'ForeArm']]);Z=k(h);griff=np.array([-sg*.25,.30,.92]);griff/=np.linalg.norm(griff);Z=Z-griff*.085;d=Z-S_;L=min(np.linalg.norm(d),(l1+l2)*.995);e=d/np.linalg.norm(d);c=(l1*l1+L*L-l2*l2)/(2*l1*L);pol=np.array([-sg*.75,-1.,-.1]);pol-=e*(pol@e);pol/=np.linalg.norm(pol);E_=S_+e*l1*c+pol*l1*math.sqrt(max(0,1-c*c));z[se+'Arm']=E_-S_;z[se+'ForeArm']=(S_+e*L)-E_;z[se+'Hand']=griff
    q=s.richte({a:b/np.linalg.norm(b) for a,b in z.items()});s.stell(q,(0,tief,hoch),math.pi,finger=finger,unten=False);[bpy.data.objects.remove(o) for o in s.o if any(t in o.name for t in('auge','iris','punkt','teeth','tongue'))];s.o=[]
def rendern(px,spp):
    """Vier Bilder mit Deckkraft: Innenraum und Rad mit Händen, je bei Tag und im Tunnel"""
    os.makedirs('ck',exist_ok=True)
    for nacht in(False,True):
        innen(px,spp,nacht);rahmen();blick();s=fahrer();vor=set(W.S.objects);halten(s);neu_=[o for o in W.S.objects if o not in vor];rad=[o for o in W.S.objects if any(o.name.startswith('InteriorSteering'+k) for k in('Wheel','Emblem'))]+neu_
        for o in W.S.objects:
            if 'iper' in o.name:o.hide_render=True
        V=np.array([(-60,-40,0),(60,-40,0),(60,90,0),(-60,90,0)],float);b=netz('b',V,[(0,1,2,3)],glattmat('b',(.1,.1,.1),.8),False,attr={'ruh':V});b.visible_camera=False;n='nacht' if nacht else 'tag'
        for o in rad:o.visible_camera=False
        if not os.path.exists('ck/innen_%s.exr'%n):bild('ck/innen_%s.exr'%n,True,True)
        for o in W.S.objects:
            if o.type=='MESH':o.visible_camera=o in rad
        if not os.path.exists('ck/rad_%s.exr'%n):bild('ck/rad_%s.exr'%n,True,True)
if __name__=='__main__':
    A=sys.argv
    if A[1]=='r':rendern(int(A[2]),int(A[3]))
    if A[1]=='t':
        innen(int(A[2]),int(A[3]));AUGE_=eval(A[4]) if len(A)>4 else AUGE_;V=np.array([(-60,-40,0),(60,-40,0),(60,90,0),(-60,90,0)],float);netz('b',V,[(0,1,2,3)],glattmat('b',(.1,.1,.1),.8),False,attr={'ruh':V});blick();rahmen();halten(fahrer());[setattr(o,'hide_render',True) for o in W.S.objects if 'iper' in o.name];bild('c.png')
        for o in W.S.objects:
            if 'teer' in o.name.lower() or 'wheel' in o.name.lower() or 'seat' in o.name.lower():print('TEIL',o.name,[round(q,2) for q in (o.matrix_world@Vector(o.bound_box[0]))],[round(q,2) for q in (o.matrix_world@Vector(o.bound_box[6]))])
