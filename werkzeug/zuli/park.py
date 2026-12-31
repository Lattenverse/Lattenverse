# Parkplatz am See: hier steht das Auto. Weg des Spielers von hinten links bis zur Tür
import sys;from land import *
import auto as AU,baum3d as BA
from spital import quader,glattmat,zylinder,leucht
MMK,MM=22,24;N=44
def kam(s):
    """s 0..1: vom Gebüsch zur Autotür, geduckt"""
    e=s;p=np.array([-2.55+.95*e**1.4,-2.6+12.0*e,1.02+.12*np.sin(np.pi*e)+.06*e]);z=np.array([.10+.05*e,13.2+1.6*e,1.22-.05*e]);return p,z
AUTO=(0.,10.5);HERR=(.95,17.15);GAGGI=(-1.32,13.75)
def scheibenmat():
    gl=M('scheibe');g1=gl.n('ShaderNodeBsdfTransparent',{'Color':(.62,.67,.66,1)});g2=gl.n('ShaderNodeBsdfGlossy',{'Roughness':.0});fr=gl.n('ShaderNodeFresnel',{'IOR':1.5});mx=gl.n('ShaderNodeMixShader',{0:fr.outputs[0]});gl.t.links.new(g1.outputs[0],mx.inputs[1]);gl.t.links.new(g2.outputs[0],mx.inputs[2]);gl.t.links.new(mx.outputs[0],gl.out.inputs[0]);return gl.m
def schildmat(text='LU 47474'):
    from PIL import Image,ImageDraw,ImageFont;import glob
    b=Image.new('RGB',(1024,256),(236,236,230));z=ImageDraw.Draw(b);f=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in p and 'Sans' in p and 'Italic' not in p and 'Oblique' not in p][0];z.text((512,128),text,font=ImageFont.truetype(f,190),fill=(16,16,18),anchor='mm');z.rectangle((6,6,1017,249),outline=(20,20,20),width=6);b.save('./schild.png');return './schild.png'
_le={}
def lederm():
    if _le.get('m') in list(bpy.data.materials):return _le['m']
    m=M('leder');g=m.n('ShaderNodeNewGeometry').outputs['Position'];k=m.n('ShaderNodeTexVoronoi',{'Vector':g,'Scale':420.}).outputs[0];f=m.rausch(g,7,5);_le['m']=m.fertig(Base_Color=m.mix(m.r(f,.3,.7),(.115,.052,.024),(.17,.082,.040)),Roughness=.46,Specular_IOR_Level=.4,Normal=m.bump(k,.25,.0006));return _le['m']
def wagen(ort=(0,0),dreh=0.,lack=(.36,.006,.012),hoch=.16):
    o=AU.laden();gm=scheibenmat();l=M('lack');lm=l.fertig(Base_Color=lack,Roughness=.34,Metallic=.35,Coat_Weight=1.,Coat_Roughness=.025,Specular_IOR_Level=.6)
    w=bpy.data.objects.new('wagen',None);W.S.collection.objects.link(w)
    for q in o:
        if q.type!='MESH':
            continue
        for i,m in enumerate(q.data.materials):
            if not m:continue
            n=m.name.split('.')[0]
            if n=='Glass':q.data.materials[i]=gm
            elif n.startswith('Paint 1'):q.data.materials[i]=lm
        if q.name.startswith('License') or 'Emblem' in q.name:q.hide_render=True
        if q.parent is None:q.parent=w
    for q in o:
        w_={'WheelFrontL':(120,0,0),'WheelFrontR':(45,0,0),'InteriorSteeringCylinder':(21.7,0,0)}.get(q.name)
        if w_:q.rotation_mode='XYZ';q.rotation_euler=[math.radians(a) for a in w_]
        if q.type=='MESH' and q.name.startswith('Interior') and not q.name.startswith('InteriorSteering'):
            for i,m in enumerate(q.data.materials):
                if m and 'Carmine' in m.name:q.data.materials[i]=lederm()
    # eigenes Schild hinten
    p=schildmat();sm=M('nummer');im=bpy.data.images.load(p);tx=sm.n('ShaderNodeTexImage',{'Vector':sm.n('ShaderNodeUVMap').outputs[0]});tx.image=im;sm.fertig(Base_Color=tx.outputs[0],Roughness=.35);lp=[q for q in o if q.name.startswith('License')]
    if lp:
        P=np.array([(lp[0].matrix_world@v.co)[:] for v in lp[0].data.vertices]);a,b=P.min(0),P.max(0);y=b[1]+.004;c=(a+b)/2;V=np.array([(c[0]+.24,y,c[2]-.06),(c[0]-.24,y,c[2]-.06),(c[0]-.24,y,c[2]+.06),(c[0]+.24,y,c[2]+.06)]);k=netz('nummer',V,[(0,1,2,3)],sm.m,False,uv=np.array([(0,0),(1,0),(1,1),(0,1)],float));k.parent=w
    w.location=(ort[0],ort[1],hoch);w.rotation_euler=(0,0,dreh);return w
def asphalt():
    m=M('asphalt');p=pos_(m);k=m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':85.}).outputs[0];g=m.rausch(p,.35,6,.6);f=m.rausch(p,4,6,.65);c=m.mix(m.r(g,.35,.65),(.050,.050,.052),(.090,.088,.086));c=m.mix(m.r(k,.05,.30,.55,0),c,(.17,.165,.155));c=m.mix(m.r(f,.62,.75,0,.6),c,(.028,.027,.027));ri=m.n('ShaderNodeTexVoronoi',{'Vector':m.n('ShaderNodeVectorMath',{0:p,1:m.n('ShaderNodeVectorMath',{0:m.n('ShaderNodeTexNoise',{'Vector':p,'Scale':.8,'Detail':5.}).outputs[1],1:(1.1,1.1,1.1)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0],'Scale':.16},feature='DISTANCE_TO_EDGE').outputs[0];rm=m.r(ri,0,.0035,1,0);c=m.mix(m.ma('MULTIPLY',rm,.85),c,(.018,.017,.016))
    q=m.n('ShaderNodeSeparateXYZ',{0:p});x,y=q.outputs[0],q.outputs[1];ab=m.r(m.ma('ABSOLUTE',m.ma('SUBTRACT',m.ma('PINGPONG',m.ma('ADD',x,1.25),1.25),0.)),.060,.066,1,0);li=m.ma('MULTIPLY',ab,m.ma('MULTIPLY',m.r(y,7.9,7.92),m.r(y,13.0,13.02,1,0)));q2=m.ma('MULTIPLY',m.r(y,12.96,12.98),m.r(y,13.08,13.10,1,0));li=m.ma('MAXIMUM',li,q2);li=m.ma('MULTIPLY',li,m.r(m.rausch(p,9,7,.72),.36,.50));c=m.mix(m.ma('MULTIPLY',li,.92),c,(.66,.65,.61));N=m.bump(k,.55,.006);N=m.bump(f,.3,.01,N);return m.fertig(Base_Color=c,Roughness=m.r(g,.3,.7,.62,.88),Specular_IOR_Level=.45,Normal=N)
def bau(mit_wagen=True):
    fl=lambda n,V,m:netz(n,np.array(V,float),[(0,1,2,3)],m,False,attr={'ruh':np.array(V,float)})
    fl('asphalt',[(-60,-40,0),(60,-40,0),(60,14.0,0),(-60,14.0,0)],asphalt());st=glattmat('granit',(.42,.41,.39),.7,staub=.6);quader('rand',(-60,14.0,-.1),(60,14.22,.13),st,.01)
    ki=M('kiesweg');p=pos_(ki);v=ki.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':46.});c=ki.mix(ki.n('ShaderNodeSeparateXYZ',{0:v.outputs[1]}).outputs[0],(.33,.30,.25),(.56,.52,.45));c=ki.mix(ki.r(ki.rausch(p,1.3,5),.45,.7,0,.35),c,(.20,.18,.14));fl('kiesweg',[(-60,14.22,.12),(60,14.22,.12),(60,18.1,.12),(-60,18.1,.12)],ki.fertig(Base_Color=c,Roughness=.95,Normal=ki.bump(v.outputs[0],.8,.012)));quader('mauer',(-60,18.1,-2.2),(60,18.55,.17),st,.02)
    # Geländer
    ei=glattmat('eisen',(.018,.030,.026),.42)
    for x in np.arange(-24,24.1,2.0):quader('gp',(x-.03,18.28,.15),(x+.03,18.34,1.16),ei,.006)
    for z,r_ in((1.14,.026),(.88,.012),(.62,.012),(.36,.012)):V,F=roehre(np.array([(-24,18.31,z),(0,18.31,z),(24,18.31,z)]),np.full(3,r_),10);netz('gs',V,F,ei,True,attr={'ruh':V})
    # Laternen
    for x in(-7.2,6.6):
        V,F=roehre(np.array([(x,17.5,.12),(x,17.5,.5),(x,17.5,.55),(x,17.5,3.4),(x,17.5,3.5)]),[.10,.09,.055,.040,.05],14);netz('lat',V,F,ei,True,attr={'ruh':V});V,F=roehre(np.array([(x,17.5,3.5),(x,17.5,3.55),(x,17.5,4.0),(x,17.5,4.12),(x,17.5,4.28)]),[.06,.13,.20,.17,.02],8);netz('lat2',V,F,glattmat('milch',(.80,.78,.70),.25),False,attr={'ruh':V})
    # Bank
    ho=glattmat('bankholz',(.20,.10,.045),.55,staub=.5)
    for i in range(4):quader('bs',(3.6,16.2+i*.115,.55),(5.5,16.30+i*.115,.585),ho,.006)
    for i in range(3):quader('bl',(3.6,16.10-.03*i,.70+i*.13),(5.5,16.13-.03*i,.80+i*.13),ho,.006)
    for x in(3.8,5.3):quader('bf',(x-.03,16.12,.12),(x+.03,16.62,.55),ei,.006)
    # Parkuhr und Schild
    bl=glattmat('blau',(.015,.10,.42),.4);gr=glattmat('kasten',(.30,.32,.33),.4);ws=glattmat('ws',(.82,.82,.80),.5);quader('pu',(3.0,14.5,.12),(3.42,14.85,1.62),gr,.03);quader('pub',(3.05,14.485,1.25),(3.37,14.50,1.50),glattmat('dun',(.02,.025,.03),.12),.004);quader('pus',(3.10,14.488,.95),(3.32,14.50,1.10),ws,.004);zylinder('pst',(-3.9,14.6,.1),.028,2.5,glattmat('zink',(.50,.51,.52),.4,1.));quader('psc',(-4.22,14.56,2.05),(-3.58,14.58,2.69),bl,.02);cu=bpy.data.curves.new('p','FONT');cu.body='P';cu.size=.62;cu.align_x='CENTER';cu.align_y='CENTER';o=bpy.data.objects.new('p',cu);W.S.collection.objects.link(o);o.location=(-3.90,14.553,2.37);o.rotation_euler=(math.radians(90),0,0);cu.extrude=.002;cu.materials.append(ws)
    # Bäume, Gebüsch vorn links als Versteck
    mr,ml=rindenmat('rinde2',(.16,.13,.10),(.34,.29,.23)),BA.blattmat();T=[BA.laubbaum(i+1,h,b,.095,mr,ml) for i,(h,b) in enumerate(((9.5,30000),(8.2,26000)))]
    for o in T:W.S.collection.objects.unlink(o)
    for i,(x,y,s,r_) in enumerate(((-5.6,16.0,1.,.3),(7.4,15.9,1.05,2.),(-13.5,16.3,1.1,4.),(15.5,16.2,1.,1.),(-22,15.8,1.2,2.6),(24,16,1.1,5.))):q=bpy.data.objects.new('baum%d'%i,T[i%2].data);W.S.collection.objects.link(q);q.location=(x,y,.1);q.scale=(s,)*3;q.rotation_euler=(0,0,r_)
    bu=BA.laubbaum(9,2.6,26000,.036,mr,BA.blattmat('buchs',(.018,.055,.012),(.06,.13,.025),.25),wolke=1.35);W.S.collection.objects.unlink(bu)
    for i,(x,y,s) in enumerate(((-4.1,-.2,.95),(-4.6,1.8,1.1),(-4.4,3.9,1.),(-4.9,6.0,1.15),(-.75,-1.75,.52),(3.2,1.2,.9),(4.4,3.0,1.1))):q=bpy.data.objects.new('busch%d'%i,bu.data);W.S.collection.objects.link(q);q.location=(x,y,-.55*s);q.scale=(s,s,s);q.rotation_euler=(0,0,i*1.7)
    # Zweites Fahrzeug: weisser Lieferwagen rechts
    lw=glattmat('lieferlack',(.70,.71,.70),.28,staub=.2);x0=4.1;quader('lk',(x0,8.0,.42),(x0+1.95,12.2,2.35),lw,.14);quader('lk2',(x0+.03,12.1,.42),(x0+1.92,13.1,1.25),lw,.16);quader('ls',(x0-.02,8.0,.36),(x0+1.97,13.1,.50),glattmat('plastik',(.03,.03,.032),.6),.03);du=glattmat('lglas',(.015,.02,.022),.06);quader('lf',(x0-.004,10.9,1.32),(x0+.02,11.95,2.0),du,.03);quader('lh1',(x0+.18,7.985,1.40),(x0+.90,8.01,2.05),du,.03);quader('lh2',(x0+1.05,7.985,1.40),(x0+1.77,8.01,2.05),du,.03);ro=leucht('ruecklicht',(.55,.01,.01),.6)
    for x in(x0+.06,x0+1.77):quader('rl',(x,7.98,.85),(x+.12,8.01,1.35),ro,.02)
    gu=glattmat('gummi',(.018,.018,.019),.8)
    for x in(x0+.05,x0+1.72):
        for y in(8.95,12.3):V,F=roehre(np.array([(x,y,.34),(x+.001,y,.34),(x+.18,y,.34),(x+.181,y,.34)]),[.001,.34,.34,.001],36);netz('rad',V,F,gu,False,attr={'ruh':V})
    see(18.4,-1.35);berge(47.0528,8.3185,200,1500,z0=437.,dunst=(.52,.55,.60),stark=.9)
    if mit_wagen:return wagen(AUTO,math.pi)
def licht():sonne(21,238,10.5,1.15,.55)
if __name__=='__main__':
    A=sys.argv
    if A[1]=='t':
        W.neu(432,768,int(A[2]));bau();licht();c=W.S.cycles;c.max_bounces=5;c.transparent_max_bounces=12
        for s in eval(A[3]):p,z=kam(s);kamera(p,z,MM);bild('p_%02d.png'%int(s*10))
