# Zuschauer am Quai von hinten, im Gegenlicht des Feuerwerks
import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import bpy,math,random,sys,numpy as np
from mathutils import Vector
sys.path.insert(0,ORT);from render import glut,GL;from stadt import mat,neu,einfach
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;r=random.Random(21)
def stoff(n,f,sheen=.8,rau=.85,falte=.012,sk=9.):
    m,t=mat(n);b=neu(t,'ShaderNodeBsdfPrincipled');b.inputs['Base Color'].default_value=(*f,1);b.inputs['Roughness'].default_value=rau;b.inputs['Sheen Weight'].default_value=sheen;b.inputs['Sheen Roughness'].default_value=.35;no=neu(t,'ShaderNodeTexNoise');no.inputs['Scale'].default_value=sk;no.inputs['Detail'].default_value=6;no.inputs['Distortion'].default_value=.8;tc=neu(t,'ShaderNodeTexCoord');t.links.new(tc.outputs['Object'],no.inputs['Vector']);bu=neu(t,'ShaderNodeBump');bu.inputs['Distance'].default_value=falte;t.links.new(no.outputs[0],bu.inputs['Height']);t.links.new(bu.outputs[0],b.inputs['Normal']);o=neu(t,'ShaderNodeOutputMaterial');t.links.new(b.outputs[0],o.inputs[0]);return m
JA=[stoff('j%d'%i,f,falte=.03,sk=7) for i,f in enumerate([(.05,.05,.06),(.03,.05,.10),(.10,.03,.03),(.09,.075,.05),(.03,.07,.05),(.13,.12,.11),(.02,.02,.025)])];MU=[stoff('m%d'%i,f,1.,.95,.012,60) for i,f in enumerate([(.16,.03,.03),(.05,.06,.10),(.16,.14,.11),(.03,.03,.035),(.12,.07,.03)])];HA=[stoff('h%d'%i,f,.9,.6,.01,40) for i,f in enumerate([(.03,.018,.01),(.10,.06,.025),(.015,.012,.012),(.16,.11,.05)])];HT=stoff('haut',(.30,.17,.12),.2,.6,.002);PH=einfach('phon',(.01,.01,.012),.3);SC=einfach('schirm',(.02,.02,.02),.2,glut=1.,glutf=(1,1,1));FE=stoff('fell',(.30,.26,.21),1.,.9,.03,70)
nr=[0]
def fertig(o,m,glatt=2):
    for p in o.data.polygons:p.use_smooth=True
    o.data.materials.append(m);return o
def meta(el,m,res=.028):
    nr[0]+=1;b=bpy.data.metaballs.new('mb%dx'%nr[0]);b.resolution=res;b.render_resolution=res;b.threshold=.35;o=bpy.data.objects.new('mb%dx'%nr[0],b);S.collection.objects.link(o)
    for typ,p,ra,sz in el:
        e=b.elements.new(type=typ);e.co=p;e.radius=ra
        if sz:e.size_x,e.size_y,e.size_z=sz
    bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));bpy.data.objects.remove(o);q=bpy.data.objects.new('k%d'%nr[0],me);S.collection.objects.link(q);return fertig(q,m)
def kapsel(a,b,ra,n=5):a=Vector(a);b=Vector(b);return [('BALL',tuple(a.lerp(b,i/(n-1))),ra*2.05,None) for i in range(n)]
def kugel(p,s,m,rx=0,seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=p,rotation=(rx,0,0));o=bpy.context.object;o.scale=s;return fertig(o,m)
from mathutils import noise as NO
def form(o,fn):
    me=o.data;n=len(me.vertices);co=np.empty(n*3,np.float32);no=np.empty(n*3,np.float32);me.vertices.foreach_get('co',co);me.vertices.foreach_get('normal',no);co=co.reshape(-1,3);no=no.reshape(-1,3);co=co+no*fn(co)[:,None];me.vertices.foreach_set('co',co.ravel());me.update();return o
def steppung(k,h,a):
    def f(c):
        w=np.array([NO.noise(Vector((float(x)*5,float(y)*5,float(z)*3))) for x,y,z in c]);u=np.abs(np.sin(np.pi*(c[:,2]/k+w*.018)/h))**.55;return a*(u-.55)+w*.012
    return f
def wuschel(a,sk,z=1.):
    return lambda c:np.array([NO.fractal(Vector((float(x)*sk,float(y)*sk,float(q)*sk*z)),.6,2.1,4) for x,y,q in c])*a
def mensch(x,y,g=1.75,art=0,arm=0,dreh=0.):
    k=g/1.75;O=[];z=lambda h:h*k;w=lambda *p:(p[0]*k,p[1]*k,p[2]*k);ja=r.choice(JA);br=r.uniform(.80,.98);hf=r.choice(HA)
    el=kapsel(w(-.17*br,0,1.40),w(.17*br,0,1.40),.105*k,5)+kapsel(w(0,0,.95),w(0,0,1.30),.165*k*br,5)+kapsel(w(-.10,0,1.0),w(-.12*br,0,1.32),.128*k,4)+kapsel(w(.10,0,1.0),w(.12*br,0,1.32),.128*k,4)
    if arm!=-1 and arm!=2:el+=kapsel(w(-.235*br,0,1.36),w(-.29*br,.02,1.02),.066*k,6)
    if arm!=1 and arm!=2:el+=kapsel(w(.235*br,0,1.36),w(.29*br,.02,1.02),.066*k,6)
    for s in ([1] if arm==1 else [-1] if arm==-1 else [-1,1] if arm==2 else []):el+=kapsel(w(s*.235*br,0,1.37),w(s*.33,.16,1.43),.062*k,5)+kapsel(w(s*.33,.16,1.43),w(s*.17 if arm!=2 else s*.10,.35,1.66),.046*k,6)
    el+=kapsel(w(-.06,-.01,1.47),w(.06,-.01,1.47),.080*k,3)
    if art==4:el+=[('BALL',w(0,-.050,1.57),.215*k,None),('BALL',w(0,-.02,1.66),.225*k,None),('BALL',w(0,-.005,1.73),.185*k,None)]
    o=meta(el,ja,.019);form(o,steppung(k,r.choice([.085,.11,.14]),.017) if r.random()<.62 else wuschel(.022,4.5));O.append(o);kx=r.uniform(-.02,.02);hz=1.655
    if art!=4:
        O.append(kugel(w(kx,.012,hz),(.078*k,.096*k,.118*k),HT));o=kugel(w(kx,-.012,hz+.026),(.087*k,.101*k,.108*k),hf,seg=64);bpy.context.view_layer.update();form(o,wuschel(.025 if art in(1,5) else .09,3.2 if art!=2 else 2.2,.45));O.append(o);
        for s in (-1,1):O.append(kugel(w(kx+s*.083,.015,hz-.005),(.014*k,.022*k,.032*k),HT,seg=12))
    if art==1:
        mu=r.choice(MU);O.append(kugel(w(kx,-.004,hz+.052),(.099*k,.112*k,.100*k),mu));O.append(kugel(w(kx,-.004,hz+.012),(.104*k,.117*k,.030*k),mu));p=kugel(w(kx,-.01,hz+.172),(.040*k,.040*k,.038*k),FE,seg=64);form(p,wuschel(.42,4.5));O.append(p)
    if art==5:mu=r.choice(MU);O.append(kugel(w(kx,-.004,hz+.050),(.098*k,.111*k,.092*k),mu));O.append(kugel(w(kx,-.004,hz+.008),(.103*k,.116*k,.026*k),mu))
    if art==2:O.append(meta(kapsel(w(kx,-.040,hz+.0),w(kx,-.085,hz-.21),.066*k,6)+kapsel(w(kx-.045,-.04,hz),w(kx-.055,-.075,hz-.19),.055*k,5)+kapsel(w(kx+.045,-.04,hz),w(kx+.055,-.075,hz-.19),.055*k,5),hf,.014));form(O[-1],lambda c:np.array([NO.fractal(Vector((float(x)*38,float(y)*38,float(q)*3)),.6,2.1,3) for x,y,q in c])*.010)
    if art==3:O.append(kugel(w(kx,-.03,hz+.125),(.045*k,.045*k,.042*k),r.choice(HA)))
    if art in(0,2,3) and r.random()<.6:O.append(meta(kapsel(w(-.07,-.02,1.52),w(.07,-.02,1.52),.066*k,5)+kapsel(w(.05,-.10,1.49),w(.07,-.14,1.25),.040*k,5),r.choice(MU),.02))
    if art==4:o=meta([('BALL',w(math.cos(a)*.112,.045,1.65+math.sin(a)*.130),.052*k,None) for a in [i/18*2*math.pi for i in range(18)]],FE,.012);form(o,wuschel(.030,40));O.append(o)
    if arm:
        for s in ([1] if arm==1 else [-1] if arm==-1 else [0]):
            hx=s*.17;c=w(hx,.325,1.815);O.append(kugel(w(hx+(.022 if s>=0 else -.022),.352,1.745),(.036*k,.020*k,.052*k),HT if r.random()<.5 else r.choice(MU),seg=16))
            if s==0:O.append(kugel(w(-.055,.352,1.765),(.030*k,.020*k,.040*k),HT,seg=16))
            bpy.ops.mesh.primitive_cube_add(size=1,location=c);q=bpy.context.object;q.scale=(.076,.009,.156) if s else (.156,.009,.076);q.data.materials.append(PH);O.append(q);bpy.ops.mesh.primitive_plane_add(size=1,location=(c[0],c[1]-.0056,c[2]),rotation=(math.pi/2,0,0));q=bpy.context.object;q.scale=(.069,.147,1) if s else (.147,.069,1);q.data.materials.append(SC);O.append(q)
    e=bpy.data.objects.new('p',None);S.collection.objects.link(e)
    for o in O:o.parent=e
    e.location=(x,y,0);e.rotation_euler[2]=dreh;return e
KURZ=len(sys.argv)>1
B=9.6 if not KURZ else 3.2
x=-B/2-.1;i=0;AR=[1,2,0,4,1,3,5,2,1,0,4,2,1,5];AM=[0,0,1,0,2,0,0,-1,0,0,0,1,0,0]
while x<B/2+.2:mensch(x,1.05+r.uniform(-.1,.1),r.uniform(1.60,1.86),AR[(i*3+1)%14],[0,0,0,1,0,0,0,-1,0][i%9],r.uniform(-.25,.25));x+=r.uniform(.50,.74);i+=1
x=-B/2+.1;i=0
while x<B/2+.2:
    if False:
        mensch(x,0,1.84,0,0);mensch(x,-.02,1.02,1,2).location=(x,-.03,1.02)
    elif i%6==4:mensch(x,-.05,1.18,1,0,r.uniform(-.2,.2))
    else:mensch(x,r.uniform(-.1,.1),r.uniform(1.58,1.90),AR[i%14],AM[i%14],r.uniform(-.3,.3))
    x+=r.uniform(.58,.98);i+=1
c=bpy.data.cameras.new('k');c.type='ORTHO';c.ortho_scale=B;o=bpy.data.objects.new('k',c);o.location=(0,-6,1.675);o.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(o);S.camera=o
S.render.resolution_x=3840 if not KURZ else 1280;S.render.resolution_y=480;S.render.engine='CYCLES';C=S.cycles;C.samples=40 if not KURZ else 10;C.use_denoising=True;S.render.film_transparent=True;S.view_settings.view_transform='Standard';S.render.image_settings.file_format='OPEN_EXR'
w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True
LL={}
for n,v in (('L',(.78,-.62,-.34)),('C',(.06,-.92,-.52)),('R',(-.78,-.62,-.34))):
    l=bpy.data.lights.new(n,'SUN');l.energy=6;l.angle=.20;q=bpy.data.objects.new(n,l);q.rotation_euler=Vector(v).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(q);LL[n]=q
bg=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0];bg.inputs[0].default_value=(1,1,1,1)
print('Netze',sum(len(m.vertices) for m in bpy.data.meshes),flush=True)
for was in ('L','C','R','phon') if not KURZ else ('C','phon'):
    for n,q in LL.items():q.hide_render=n!=was
    glut(was=='phon');bg.inputs[1].default_value=0. if was=='phon' else .045;S.render.filepath=ORT+'leute%s_%s.exr'%('k' if KURZ else '',was);bpy.ops.render.render(write_still=True);print(was,flush=True)
