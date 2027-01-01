# Fahrzeuge für die Autobahn: bauen, abwickeln, Licht backen (Sonne steht fest, alle fahren in dieselbe Richtung)
# Fahrtrichtung +y, Heck bei y=0 (zur Kamera), Boden z=0
import sys;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.')]
from dinge import *
import welt as W,json,struct
from spital import quader,glattmat,zylinder,leucht
from PIL import Image,ImageDraw,ImageFont
import glob
FT=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'LiberationSans-Bold.ttf' in p or 'DejaVuSans-Bold.ttf' in p][0]
SONNE=(33,140)  # Höhe, Richtung: schräg von hinten rechts
def lk(n,c,r=.30):return glattmat(n,c,r,staub=.12)
def ka(x0,x1,m,f=.02,n='k'):
    """Kiste mit runden Kanten, Fase wirklich im Netz"""
    o=quader(n,x0,x1,m,0);md=o.modifiers.new('b','BEVEL');md.width=f;md.segments=3;md.limit_method='NONE';return o
def rad(x,y,r=.5,b=.28,zwill=False):
    gu=MATS['gummi'];fe=MATS['felge'];O=[]
    for k in((0,1) if zwill else (0,)):
        x_=x-math.copysign(k*(b+.05),x);s=math.copysign(1,x);p=np.array([(x_-b/2,y,r),(x_-b/2+.001,y,r),(x_-b/2+.03,y,r),(x_+b/2-.03,y,r),(x_+b/2-.001,y,r),(x_+b/2,y,r)]);V,F=roehre(p,[.001,r*.93,r,r,r*.93,.001],30);O.append(netz('rad',V,F,gu,False,attr={'ruh':V}))
    x_=x+math.copysign(b/2+.004,x);V,F=roehre(np.array([(x_-.0*1,y,r),(x_+.001*s,y,r),(x_-.03*s,y,r),(x_-.031*s,y,r)]),[r*.62,r*.60,r*.42,.001],24);O.append(netz('felge',V,F,fe,False,attr={'ruh':V}));return O
def schild(txt,w,h,hg,vg,name,fs=.62):
    b=Image.new('RGB',(int(512*w/h) if w>h else 512,512 if w>h else int(512*h/w)),hg);z=ImageDraw.Draw(b);g=int(b.size[1]*fs)
    while z.textlength(txt,font=ImageFont.truetype(FT,g))>b.size[0]*.9:g-=4
    z.text((b.size[0]/2,b.size[1]/2),txt,font=ImageFont.truetype(FT,g),fill=vg,anchor='mm');p='tx_%s.png'%name;b.save(p);return p
def bildplatte(pfad,ecken,name,rau=.35,st=0.):
    m=M(name);im=bpy.data.images.load(pfad);t=m.n('ShaderNodeTexImage',{'Vector':m.n('ShaderNodeUVMap',uv_map='uv').outputs[0]});t.image=im;m.fertig(Base_Color=t.outputs[0],Roughness=rau);return netz(name,np.array(ecken,float),[(0,1,2,3)],m.m,False,uv=np.array([(0,0),(1,0),(1,1),(0,1)],float),attr={'ruh':np.array(ecken,float)})
MATS={}
def grund():
    MATS.update(gummi=glattmat('gummi',(.020,.020,.021),.85),felge=glattmat('felge',(.48,.49,.50),.35,.8),glas=glattmat('fglas',(.012,.016,.018),.05),schw=glattmat('schw',(.030,.031,.033),.6),rot=leucht('rlicht',(.62,.015,.010),.75),ora=leucht('olicht',(.75,.22,.01),.55),wei=glattmat('wlack',(.72,.72,.70),.32),alu=glattmat('falu',(.55,.56,.57),.35,.9))
def heck(b,z,y=0.,h=.30,x=None):
    for s in(-1,1):x_=x or b/2-.18;ka((s*x_-.10,y-.015,z),(s*x_+.10,y+.02,z+h*.55),MATS['rot'],.01);ka((s*x_-.10,y-.015,z+h*.60),(s*x_+.10,y+.02,z+h),MATS['ora'],.01)
def kennz(z,y,x=0,t='LU 90210'):bildplatte(schild(t,.52,.11,(236,236,230),(18,18,20),'kz'+t[-3:],.72),[(x-.26,y,z),(x+.26,y,z),(x+.26,y,z+.11),(x-.26,y,z+.11)],'kz'+t[-3:])
def lastwagen():
    """Sattelzug der Lattenfabrik"""
    b=2.5;pl=lk('plane',(.52,.045,.040),.42);k=lk('kabine',(.70,.70,.68),.28);ka((-b/2,.0,1.15),(b/2,13.2,3.95),pl,.05);ka((-b/2-.01,-.02,1.05),(b/2+.01,13.2,1.20),MATS['alu'],.02)
    for x in(-b/2+.03,-.02,b/2-.07):ka((x,-.035,1.18),(x+.04,.0,3.92),MATS['alu'],.008)
    for x in(-.35,.35):zylinder('st',(x,-.05,1.2),.018,2.65,MATS['alu'],10)
    for z in(1.6,2.2,2.9,3.6):ka((-b/2+.05,-.03,z),(b/2-.05,-.005,z+.03),MATS['alu'],.004)
    ka((-b/2+.05,.05,.42),(b/2-.05,.12,.60),MATS['schw'],.02);heck(b,.78,.06,.30);kennz(.66,.03,0,'LU 74747');ka((-b/2,.08,.62),(b/2,.16,1.06),MATS['schw'],.02)
    for y in(2.2,3.5,4.8):
        for s in(-1,1):rad(s*(b/2-.17),y,.50,.34)
    ka((-b/2+.05,6.0,.42),(-b/2+.10,10.2,1.10),MATS['alu'],.01);ka((b/2-.10,6.0,.42),(b/2-.05,10.2,1.10),MATS['alu'],.01);ka((-.45,.3,.75),(.45,13.6,1.05),MATS['schw'],.02);ka((-b/2+.02,13.9,.55),(b/2-.02,16.1,3.55),k,.12);ka((-b/2+.1,13.8,3.4),(b/2-.1,15.4,3.95),k,.18)
    for y in(12.2,15.3):
        for s in(-1,1):rad(s*(b/2-.17),y,.50,.32,y<13)
    p=schild('LATTENFABRIK',12.4,2.2,(150,24,22),(248,240,226),'lf',.42)
    for s in(-1,1):e=[(s*(b/2+.012),.5,1.5),(s*(b/2+.012),12.8,1.5),(s*(b/2+.012),12.8,3.6),(s*(b/2+.012),.5,3.6)];bildplatte(p,e if s>0 else [e[1],e[0],e[3],e[2]],'lf%d'%s,.45)
    return 16.2
def lieferwagen():
    b=1.98;l=lk('liefer',(.045,.10,.22),.25);ka((-b/2,0,.42),(b/2,4.3,2.42),l,.13);ka((-b/2+.02,4.0,.42),(b/2-.02,5.5,1.30),l,.20);V=np.array([(-b/2+.08,4.05,2.36),(b/2-.08,4.05,2.36),(b/2-.03,5.05,1.28),(-b/2+.03,5.05,1.28),(-b/2+.08,3.7,2.36),(b/2-.08,3.7,2.36)]);netz('ws',V,[(0,1,2,3)],MATS['glas'],False,attr={'ruh':V});ka((-.008,-.006,.55),(.008,.01,2.3),MATS['schw'],.002)
    for s in(-1,1):ka((s*.47-.35,-.012,1.42),(s*.47+.35,.02,2.08),MATS['glas'],.05);ka((s*(b/2-.005)-.012,4.05,1.36),(s*(b/2-.005)+.012,4.75,2.02),MATS['glas'],.03);ka((s*(b/2-.09)-.07,-.02,.85),(s*(b/2-.09)+.07,.02,1.50),MATS['rot'],.02);ka((s*(b/2+.11)-.10,4.55,1.34),(s*(b/2+.11)+.10,4.68,1.66),MATS['schw'],.03)
    ka((-b/2+.02,-.07,.34),(b/2-.02,.06,.58),MATS['schw'],.03);kennz(.95,-.018,0,'NW 1291');[rad(s*(b/2-.13),y,.35,.24) for s in(-1,1) for y in(1.0,4.55)];bildplatte(schild('Revision & Sanitär',1.7,.3,(12,26,56),(235,238,240),'san',.5),[(-.80,-.016,1.12),(.80,-.016,1.12),(.80,-.016,1.34),(-.80,-.016,1.34)],'san');return 5.5
def wohnmobil():
    b=2.3;w=lk('wmobil',(.74,.71,.64),.35);d=lk('streif',(.40,.20,.09),.4);ka((-b/2,0,.55),(b/2,5.2,3.0),w,.14);ka((-b/2+.05,5.0,2.05),(b/2-.05,6.2,2.95),w,.22);ka((-b/2+.12,5.1,.50),(b/2-.12,7.0,1.35),w,.18);V=np.array([(-b/2+.2,5.6,2.08),(b/2-.2,5.6,2.08),(b/2-.15,6.35,1.33),(-b/2+.15,6.35,1.33)]);netz('ws',V,[(0,1,2,3)],MATS['glas'],False,attr={'ruh':V});ka((-b/2-.006,.12,1.10),(b/2+.006,5.0,1.22),d,.01);ka((-b/2-.006,.12,1.27),(b/2+.006,5.0,1.31),d,.005);ka((-.75,-.014,1.75),(.75,.02,2.50),MATS['glas'],.08)
    for s in(-1,1):ka((s*(b/2)-.012,1.0,1.7),(s*(b/2)+.012,2.3,2.35),MATS['glas'],.05)
    heck(b,.70,-.01,.42);ka((-b/2+.04,-.06,.42),(b/2-.04,.04,.62),MATS['schw'],.03);kennz(.70,-.03,0,'UR 4711');[rad(s*(b/2-.14),y,.36,.25) for s in(-1,1) for y in(1.5,5.7)]
    # Velos am Heck
    for k,(c,y) in enumerate((((.45,.02,.02),-.16),((.02,.20,.30),-.28))):
        vm=lk('velo%d'%k,c,.3)
        for x in(-.52,.52):a=np.linspace(0,2*np.pi,33);P=np.stack([x+.33*np.cos(a),0*a+y,1.10+.33*np.sin(a)],1);v,f=roehre(P,[.018]*33,6);netz('reif',v,f,MATS['gummi'],True,attr={'ruh':v})
        for p,q in(((-.52,1.10),(-.12,1.08)),((-.12,1.08),(-.22,1.55)),((-.52,1.10),(-.22,1.50)),((-.22,1.48),(.38,1.50)),((-.12,1.08),(.38,1.46)),((.52,1.10),(.36,1.64)),((.30,1.66),(.44,1.70)),((-.30,1.60),(-.12,1.61))):v,f=roehre(np.array([(p[0],y,p[1]),((p[0]+q[0])/2,y,(p[1]+q[1])/2),(q[0],y,q[1])]),[.016]*3,6);netz('rohr',v,f,vm,True,attr={'ruh':v})
    for z in(.95,1.62):ka((-.62,-.34,z),(-.58,.0,z+.03),MATS['alu'],.004);ka((.58,-.34,z),(.62,.0,z+.03),MATS['alu'],.004)
    return 7.
def reisecar():
    b=2.55;l=lk('car',(.62,.60,.55),.22);l2=lk('car2',(.030,.16,.13),.25);ka((-b/2,0,.45),(b/2,12.4,3.7),l,.16);ka((-b/2-.008,-.008,.45),(b/2+.008,12.41,1.45),l2,.14)
    for s in(-1,1):ka((s*b/2-.012,.6,2.0),(s*b/2+.012,12.0,3.25),MATS['glas'],.06)
    ka((-1.02,-.014,2.15),(1.02,.02,3.25),MATS['glas'],.10);ka((-.85,-.016,.85),(.85,.02,1.35),MATS['schw'],.04);heck(b,1.35,-.012,.55);kennz(.62,-.03,0,'LU 1332');ka((-b/2+.03,-.05,.36),(b/2-.03,.05,.56),MATS['schw'],.03);[rad(s*(b/2-.17),y,.48,.32,y<5) for s in(-1,1) for y in(2.6,9.6)];bildplatte(schild('Rentnerreisen',1.7,.3,(206,200,186),(20,80,66),'ren',.62),[(-.85,-.02,1.62),(.85,-.02,1.62),(.85,-.02,1.92),(-.85,-.02,1.92)],'ren');return 12.4
def dea():
    """Schwarzer Geländewagen der DEA mit Blaulicht"""
    b=1.94;l=lk('dlack',(.012,.013,.016),.16);sw=MATS['schw'];gl=MATS['glas'];ka((-b/2,.02,.55),(b/2,4.62,1.18),l,.07);ka((-b/2+.05,.10,1.14),(b/2-.05,3.18,1.98),l,.09);ka((-b/2+.10,3.0,1.14),(b/2-.10,4.55,1.23),l,.04);V=np.array([(-b/2+.14,3.14,1.90),(b/2-.14,3.14,1.90),(b/2-.10,3.42,1.24),(-b/2+.10,3.42,1.24)]);netz('ws',V,[(0,1,2,3)],gl,False,attr={'ruh':V});ka((-b/2+.06,3.05,1.88),(b/2-.06,3.20,1.98),l,.02)
    for s in(-1,1):
        for y0,y1 in((.30,1.02),(1.12,1.98),(2.08,3.0)):ka((s*(b/2-.045)-.012,y0,1.30),(s*(b/2-.045)+.012,y1,1.82),gl,.03)
        ka((s*(b/2+.03)-.05,.30,.50),(s*(b/2+.03)+.05,1.50,.62),sw,.02);ka((s*(b/2+.02)-.05,1.6,.42),(s*(b/2+.02)+.05,3.1,.52),MATS['alu'],.02);ka((s*(b/2+.13)-.10,2.95,1.28),(s*(b/2+.13)+.10,3.06,1.50),l,.03)
        for y in(.95,3.75):a=np.linspace(math.pi*.02,math.pi*.98,20);P=np.stack([0*a+s*(b/2+.012),y+.50*np.cos(a),.43+.50*np.sin(a)],1);V,F=roehre(P,[.055]*20,8);netz('bogen',V,F,sw,True,attr={'ruh':V});rad(s*(b/2-.09),y,.42,.27)
        ka((s*.80-.08,-.02,.78),(s*.80+.08,.05,1.02),MATS['rot'],.02);V,F=roehre(np.array([(s*.70,4.60,.98),(s*.70,4.61,.98),(s*.70,4.66,.98),(s*.70,4.665,.98)]),[.001,.13,.13,.001],24);netz('licht',V,F,leucht('schein',(1.,.96,.88),2.4),False,attr={'ruh':V});ka((s*.93-.05,4.35,1.20),(s*.93+.05,4.52,1.28),MATS['ora'],.02)
    ka((-.44,4.60,.80),(.44,4.66,1.12),sw,.02);[ka((-.42,4.655,z),(.42,4.675,z+.025),MATS['alu'],.005) for z in(.86,.94,1.02)];ka((-b/2+.03,4.56,.52),(b/2-.03,4.78,.74),sw,.04);ka((-b/2+.03,-.14,.52),(b/2-.03,.08,.72),sw,.04)
    for q in(((-.62,4.80,.62),(-.62,4.84,1.14),(.62,4.84,1.14),(.62,4.80,.62)),):V,F=roehre(kurve_(q),[.032]*40,10);netz('buegel',V,F,sw,True,attr={'ruh':V})
    V,F=roehre(np.array([(.0,.0,1.12),(.0,-.001,1.12),(.0,-.20,1.12),(.0,-.201,1.12)]),[.001,.38,.38,.001],30);netz('ersatz',V,F,l,False,attr={'ruh':V});ka((-.72,.04,1.40),(.72,.105,1.84),gl,.05);ka((-.70,1.55,2.0),(.70,1.85,2.03),sw,.01)
    for s,c in((-1,(.02,.10,1.)),(1,(.02,.10,1.))):ka((s*.36-.30,1.58,2.03),(s*.36+.30,1.82,2.15),leucht('blau%d'%s,c,1.6),.03)
    w=(238,238,236);k=(8,9,11);p=schild('DEA',1.0,.34,k,w,'dea',.95)
    for s in(-1,1):e=[(s*(b/2+.004),1.35,.76),(s*(b/2+.004),2.75,.76),(s*(b/2+.004),2.75,1.12),(s*(b/2+.004),1.35,1.12)];bildplatte(p,e if s>0 else [e[1],e[0],e[3],e[2]],'dea%d'%s,.25)
    bildplatte(p,[(.42,4.2,1.236),(-.42,4.2,1.236),(-.42,3.75,1.236),(.42,3.75,1.236)],'deah',.25);bildplatte(p,[(-.26,-.206,1.02),(.26,-.206,1.02),(.26,-.206,1.20),(-.26,-.206,1.20)],'deab',.25);kennz(.58,-.145,0,'DEA 420');return 4.8
def kurve_(P,n=40):
    from bonsai import kurve
    return kurve(P,n)
ALLE=dict(dea=dea,laster=lastwagen,liefer=lieferwagen,mobil=wohnmobil,car=reisecar)
def backen(name,px=1024,spp=48):
    W.neu(256,256,spp);grund();L=ALLE[name]();O=[o for o in W.S.objects if o.type=='MESH'];bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get()
    for o in O:
        me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
        if not me.uv_layers:me.uv_layers.new(name='uv')
        else:me.uv_layers[0].name='uv'
    bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in O];bpy.context.view_layer.objects.active=O[0];bpy.ops.object.join();o=bpy.context.view_layer.objects.active;lm=o.data.uv_layers.new(name='licht');o.data.uv_layers.active=lm;lm.active_render=False;o.data.uv_layers['uv'].active_render=True;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.quads_convert_to_tris();bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0025,area_weight=.0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
    V=np.array([(-40,-40,0),(40,-40,0),(40,60,0),(-40,60,0)],float);bo=netz('boden',V,[(0,1,2,3)],glattmat('strasse',(.075,.075,.077),.85),False,attr={'ruh':V});sonne(*SONNE,8.5,1.1,.6);im=bpy.data.images.new('b',px,px,float_buffer=True);im.generated_color=(0,0,0,0)
    for m in o.data.materials:n=m.node_tree.nodes.new('ShaderNodeTexImage');n.image=im;m.node_tree.nodes.active=n
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;t=time.time();bpy.ops.object.bake(type='COMBINED',pass_filter={'EMIT','DIRECT','INDIRECT','DIFFUSE'},margin=6,use_clear=True);P=np.empty(px*px*4,'f4');im.pixels.foreach_get(P);P=P.reshape(px,px,4)[::-1];np.save('fz/%s.npy'%name,P[...,:3].astype('f2'))
    me=o.data;me.calc_loop_triangles();n=len(me.loops);co=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',co);co=co.reshape(-1,3);li=np.empty(n,'i4');me.loops.foreach_get('vertex_index',li);uv=np.empty(n*2,'f4');me.uv_layers['licht'].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);no=np.empty(n*3,'f4');me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3);tr_=np.empty(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('loops',tr_);ro=np.array([next((q.inputs['Roughness'].default_value for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED' and not q.inputs['Roughness'].is_linked),.6) for m in me.materials]);mi=np.empty(len(me.polygons),'i4');me.polygons.foreach_get('material_index',mi);lp=np.empty(n,'i4')
    for p in me.polygons:lp[p.loop_start:p.loop_start+p.loop_total]=p.index
    A=np.concatenate([co[li],no,uv,ro[mi[lp]][:,None]],1);Q=np.round(A*np.array([500]*3+[100]*3+[30000]*2+[100])).astype('i4');u,ix,inv=np.unique(Q,axis=0,return_index=True,return_inverse=True);np.savez('fz/%s.npz'%name,v=A[ix].astype('f4'),i=inv.ravel()[tr_].astype('u4'),l=L);print('FZ',name,len(u),len(tr_)//3,round(time.time()-t,1),flush=True)
    # Schatten auf der Strasse, von oben
    o.visible_camera=False;bo.is_shadow_catcher=True;B_=12.;W.S.render.resolution_x,W.S.render.resolution_y=256,int(256*(L+6)/B_);c=bpy.data.cameras.new('o');c.type='ORTHO';c.sensor_fit='HORIZONTAL';c.ortho_scale=B_;q=bpy.data.objects.new('o',c);W.S.collection.objects.link(q);q.location=(-2.,L/2,60);W.S.camera=q;c.clip_end=200;bild('fz/s_%s.png'%name,False,True)
if __name__=='__main__':
    os.makedirs('fz',exist_ok=True)
    for n in sys.argv[1].split(','):backen(n,int(sys.argv[2]),int(sys.argv[3]))
