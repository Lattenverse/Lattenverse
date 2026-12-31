# Autobahn: Fahrbahn von oben, Landschaft rundum, Bäume und Schilder als Bilder. Fahrtrichtung +y, Sonne wie bei den Fahrzeugen
import sys;from land import *
import baum3d as BA
from wagen3d import SONNE
from spital import quader,glattmat
def himmel(st=8.5):return sonne(*SONNE,st,1.1,.6)
def fahrbahn():
    """18 x 36 m: Leitlinien 6 m lang, alle 18 m. x von -8.5 bis 9.5"""
    W.neu(1024,2048,24);m=M('belag');p=pos_(m);q=m.n('ShaderNodeSeparateXYZ',{0:p});x,y=q.outputs[0],q.outputs[1]
    # nahtlos in y: Rauschen auf einem Kreis
    a=m.ma('MULTIPLY',y,2*math.pi/36);kx=m.ma('MULTIPLY',m.ma('COSINE',a),36/2/math.pi);ky=m.ma('MULTIPLY',m.ma('SINE',a),36/2/math.pi);v=m.n('ShaderNodeCombineXYZ',{0:x,1:kx,2:ky}).outputs[0]
    k=m.n('ShaderNodeTexVoronoi',{'Vector':v,'Scale':34.}).outputs[0];g=m.rausch(v,.5,6,.6);f=m.rausch(v,5,6,.65);sp=m.r(m.ma('ABSOLUTE',m.ma('SUBTRACT',m.ma('PINGPONG',m.ma('ADD',x,1.875),1.875),.95)),.10,.55,1,0);c=m.mix(m.r(g,.3,.7),(.070,.070,.071),(.112,.110,.106));c=m.mix(m.ma('MULTIPLY',sp,.45),c,(.055,.054,.054));c=m.mix(m.r(k,.05,.30,.45,0),c,(.20,.195,.185));oel=m.r(m.ma('ABSOLUTE',m.ma('SUBTRACT',m.ma('PINGPONG',m.ma('ADD',x,1.875),1.875),1.875)),.05,.45,.35,0);c=m.mix(m.ma('MULTIPLY',oel,g),c,(.035,.034,.033));qu=m.r(m.ma('ABSOLUTE',m.ma('SUBTRACT',m.ma('ADD',x,m.ma('MULTIPLY',m.rausch(v,.8,3),.25)),4.9)),.0,.018,.9,0);c=m.mix(qu,c,(.022,.021,.021))
    def strich(x0,b,ge=None):
        s=m.r(m.ma('ABSOLUTE',m.ma('SUBTRACT',x,x0)),b/2-.006,b/2+.006,1,0)
        if ge:s=m.ma('MULTIPLY',s,m.r(m.ma('PINGPONG',y,9.),2.99,3.01,1,0))
        return s
    li=strich(-1.875,.15,1)
    for s in(strich(1.875,.15,1),strich(-5.65,.20),strich(5.65,.20)):li=m.ma('MAXIMUM',li,s)
    li=m.ma('MULTIPLY',li,m.r(m.rausch(v,16,6,.7),.34,.46));c=m.mix(m.ma('MULTIPLY',li,.94),c,(.74,.73,.69));N=m.bump(k,.55,.008);mt=m.fertig(Base_Color=c,Roughness=.85,Specular_IOR_Level=.4,Normal=N)
    # Rand rechts: Kies und Gras, links Mittelstreifen
    V=np.array([(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],float);netz('b',V,[(0,1,2,3)],mt,False,attr={'ruh':V});himmel();c=bpy.data.cameras.new('o');c.type='ORTHO';c.ortho_scale=36;o=bpy.data.objects.new('o',c);W.S.collection.objects.link(o);o.location=(.5,0,30);W.S.camera=o;bild('fz/strasse.exr',True)
def wiese():
    """Böschung und Feld, 24 x 24 m nahtlos über Spiegeln"""
    W.neu(1024,1024,24);m=M('wies');p=pos_(m);g=m.rausch(p,.35,6,.62);f=m.rausch(p,6,6,.7);k=m.rausch(p,40,4,.7);c=m.mix(m.r(f,.3,.7),(.045,.085,.016),(.13,.175,.040));c=m.mix(m.r(g,.45,.70),c,m.mix(k,(.16,.15,.055),(.24,.21,.09)));c=m.mix(m.r(k,.3,.7,.6,0),c,(.018,.032,.008));V=np.array([(-20,-20,0),(20,-20,0),(20,20,0),(-20,20,0)],float);netz('b',V,[(0,1,2,3)],m.fertig(Base_Color=c,Roughness=1.,Specular_IOR_Level=.1,Normal=m.bump(k,1.,.05,m.bump(f,.8,.15))),False,attr={'ruh':V});himmel();c=bpy.data.cameras.new('o');c.type='ORTHO';c.ortho_scale=24;o=bpy.data.objects.new('o',c);W.S.collection.objects.link(o);o.location=(0,0,30);W.S.camera=o;bild('fz/wiese.exr',True)
def rundum(w=4096,spp=16):
    """Himmel und Berge, 360 x 180 Grad, Blickmitte = Fahrtrichtung"""
    W.neu(w,w//2,spp)
    for be,na in((196,'b1'),(196+75,'b2'),(196-75,'b3'),(16,'b4')):
        o=berge(47.085,8.285,be,3200,z0=436.,breit=1.12,dunst=(.50,.57,.66),stark=1.25,name=na,schritt=2,fern=45000);o.rotation_euler=(0,0,-math.radians(be-196))
    V=np.array([(-60000,-60000,-8.),(60000,-60000,-8.),(60000,60000,-8.),(-60000,60000,-8.)]);netz('grund',V,[(0,1,2,3)],glattmat('gr',(.075,.11,.035),1.),False,attr={'ruh':V*.01});himmel();c=bpy.data.cameras.new('p');c.type='PANO';c.clip_end=1e6
    (c if hasattr(c,'panorama_type') else c.cycles).panorama_type='EQUIRECTANGULAR';o=bpy.data.objects.new('p',c);W.S.collection.objects.link(o);o.location=(0,0,2.);o.rotation_euler=(math.pi/2,0,0);W.S.camera=o;bild('fz/rundum.exr',True)
def baeume():
    """Sechs Bäume von der Seite, je 512 x 768 mit Deckkraft; Höhe je Bild 14 m"""
    mr,ml=rindenmat('rb',(.14,.11,.09),(.30,.25,.20)),None
    for i in range(6):
        W.neu(512,768,24);mr=rindenmat('rb',(.14,.11,.09),(.30,.25,.20))
        if i<4:o=BA.laubbaum(60+i,(12.5,10.5,13.,7.)[i],(42000,36000,42000,26000)[i],(.125,.115,.12,.10)[i],mr,BA.blattmat('l%d'%i,((.030,.070,.012),(.045,.085,.016),(.026,.060,.014),(.05,.09,.02))[i],((.12,.19,.035),(.17,.22,.045),(.10,.17,.04),(.18,.24,.06))[i]))
        else:o=fichtenobj(70+i,(13.5,11.)[i-4],mr,nadelmat('fn',1.3),1.);W.S.collection.objects.link(o)
        i<4 and setattr(o,'scale',(.74,.74,.86));V=np.array([(-60,-60,0),(60,-60,0),(60,60,0),(-60,60,0)],float);b=netz('b',V,[(0,1,2,3)],glattmat('gr',(.075,.11,.035),1.),False,attr={'ruh':V});b.visible_camera=False;himmel();c=bpy.data.cameras.new('o');c.type='ORTHO';c.ortho_scale=14;c.clip_end=300;q=bpy.data.objects.new('o',c);W.S.collection.objects.link(q);q.location=(0,-80,6.9);q.rotation_euler=(math.pi/2,0,0);W.S.camera=q;bild('fz/baum%d.exr'%i,True,True)
if __name__=='__main__':
    os.makedirs('fz',exist_ok=True)
    for n in sys.argv[1].split(','):
        if n=='rundum':rundum(*[int(a) for a in sys.argv[2:4]])
        else:globals()[n]()
