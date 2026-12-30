# Luzern bei Nacht: Szene für Blender (bpy). Kamera im Ursprung, x rechts, y vorwärts, z hoch, Meter.
import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import bpy,numpy as np,math,random,sys
from mathutils import Vector
rnd=random.Random(5)
class G:
    def __init__(s):s.v=[];s.f=[];s.uv=[];s.m=[];s.r=[]
    def face(s,p,uv=None,m=0,r=0.):
        i=len(s.v);s.v+=[tuple(map(float,q)) for q in p];s.f.append(tuple(range(i,i+len(p))));s.uv+=uv or [(0,0)]*len(p);s.m.append(m);s.r.append(r)
    # Quader mit Ecke, Achsen als Richtungsvektoren in der Ebene
    def kasten(s,o,a,b,h,m=0,r=0.,deckel=None,v0=0.):
        o=Vector(o);a=Vector(a);b=Vector(b);z=Vector((0,0,h));e=[o,o+a,o+a+b,o+b]
        u=0.
        for i in range(4):
            p,q=e[i],e[(i+1)%4];l=(q-p).length;s.face([p,q,q+z,p+z],[(u,v0),(u+l,v0),(u+l,v0+h),(u,v0+h)],m,r);u+=l+.7
        s.face([x+z for x in e],None,m if deckel is None else deckel,r)
    def dach(s,o,a,b,h,ue,m,r=0.,dicke=.35):  # Satteldach, First entlang a
        o=Vector(o);a=Vector(a);b=Vector(b);ah=a.normalized()*ue;bh=b.normalized()*ue;k=h/(b.length/2);dz=Vector((0,0,-ue*k))
        p0=o-ah-bh+dz;p1=o+a+ah-bh+dz;p2=o+a+ah+b+bh+dz;p3=o-ah+b+bh+dz;f0=o-ah+b*.5+Vector((0,0,h));f1=o+a+ah+b*.5+Vector((0,0,h));L=a.length+2*ue;W=(f0-p0).length;t=Vector((0,0,dicke))
        for q in ([p0,p1,f1,f0],[p2,p3,f0,f1]):s.face([x+t for x in q],[(0,0),(L,0),(L,W),(0,W)],m,r);s.face(q[::-1],None,m,r)
        for q in ([p0,p1],[p1,f1],[f1,p2],[p2,p3],[p3,f0],[f0,p0]):s.face([q[0],q[1],q[1]+t,q[0]+t],None,m,r)
    def rot(s,c,prof,n,m,r=0.,dreh=0.,uvm=1.):  # Drehkörper aus (Radius,Höhe)
        c=Vector(c)
        for (r0,z0),(r1,z1) in zip(prof,prof[1:]):
            for i in range(n):
                a=dreh+i/n*2*math.pi;b=dreh+(i+1)/n*2*math.pi;P=lambda q,w,z:c+Vector((math.cos(w)*q,math.sin(w)*q,z));l=2*math.pi/n*max(r0,r1)
                p=[P(r0,a,z0),P(r0,b,z0),P(r1,b,z1),P(r1,a,z1)];uv=[(i*l,z0),((i+1)*l,z0),((i+1)*l,z1),(i*l,z1)]
                if r1<1e-4:p=p[:3];uv=uv[:3]
                elif r0<1e-4:p=[p[0],p[2],p[3]];uv=[uv[0],uv[2],uv[3]]
                s.face(p,uv,m,r)
    def rohr(s,p,q,r0,r1,m,n=4,r=0.):
        p=Vector(p);q=Vector(q);d=(q-p).normalized();a=d.orthogonal().normalized();b=d.cross(a)
        for i in range(n):
            w=i/n*2*math.pi;x=(i+1)/n*2*math.pi;A=a*math.cos(w)+b*math.sin(w);B=a*math.cos(x)+b*math.sin(x);s.face([p+A*r0,p+B*r0,q+B*r1,q+A*r1],None,m,r)
    def objekt(s,name,mats):
        me=bpy.data.meshes.new(name);nv=len(s.v);nf=len(s.f);nl=sum(map(len,s.f));me.vertices.add(nv);me.vertices.foreach_set('co',np.array(s.v,np.float32).ravel());me.loops.add(nl);me.loops.foreach_set('vertex_index',np.arange(nl,dtype=np.int32));me.polygons.add(nf);st=np.cumsum([0]+[len(f) for f in s.f[:-1]]).astype(np.int32);me.polygons.foreach_set('loop_start',st);me.polygons.foreach_set('material_index',np.array(s.m,np.int32));me.update(calc_edges=True)
        uv=me.uv_layers.new(name='uv');uv.data.foreach_set('uv',np.array(s.uv,np.float32).ravel());at=me.attributes.new('zuf','FLOAT','FACE');at.data.foreach_set('value',np.array(s.r,np.float32));me.validate();o=bpy.data.objects.new(name,me)
        for m in mats:me.materials.append(m)
        bpy.context.scene.collection.objects.link(o);return o
# ===== Materialien =====
def mat(name):
    m=bpy.data.materials.new(name);m.use_nodes=True;t=m.node_tree;t.nodes.clear();return m,t
def neu(t,typ,**k):
    n=t.nodes.new(typ)
    for a,b in k.items():
        if a[0]=='_':n.inputs[int(a[1:])].default_value=b
        else:setattr(n,a,b)
    return n
def rechne(t,op,a,b=None,c=None):
    n=t.nodes.new('ShaderNodeMath');n.operation=op
    for i,x in enumerate((a,b,c)):
        if x is None:continue
        if hasattr(x,'is_output'):t.links.new(x,n.inputs[i])
        else:n.inputs[i].default_value=x
    return n.outputs[0]
def einfach(name,farbe,rau=.8,metall=0,glut=0,glutf=(1,.7,.4)):
    m,t=mat(name);b=neu(t,'ShaderNodeBsdfPrincipled');b.inputs['Base Color'].default_value=(*farbe,1);b.inputs['Roughness'].default_value=rau;b.inputs['Metallic'].default_value=metall
    if glut:b.inputs['Emission Color'].default_value=(*glutf,1);b.inputs['Emission Strength'].default_value=glut
    o=neu(t,'ShaderNodeOutputMaterial');t.links.new(b.outputs[0],o.inputs[0]);return m
def schneedach(name,farbe):
    m,t=mat(name);L=t.links.new;g=neu(t,'ShaderNodeNewGeometry');n=neu(t,'ShaderNodeTexNoise');n.inputs['Scale'].default_value=.22;n.inputs['Detail'].default_value=9;L(g.outputs['Position'],n.inputs['Vector']);uv=neu(t,'ShaderNodeUVMap');sp=neu(t,'ShaderNodeSeparateXYZ');L(uv.outputs[0],sp.inputs[0])
    zi=rechne(t,'FRACT',rechne(t,'MULTIPLY',sp.outputs[1],2.6));k=neu(t,'ShaderNodeMapRange');k.inputs[1].default_value=.31;k.inputs[2].default_value=.43;L(n.outputs[0],k.inputs[0]);c=neu(t,'ShaderNodeMix',data_type='RGBA');c.inputs[6].default_value=(*farbe,1);c.inputs[7].default_value=(.78,.80,.84,1);L(k.outputs[0],c.inputs[0]);b=neu(t,'ShaderNodeBsdfPrincipled');L(c.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.75
    bu=neu(t,'ShaderNodeBump');bu.inputs['Strength'].default_value=.5;bu.inputs['Distance'].default_value=.12;L(rechne(t,'MULTIPLY',zi,rechne(t,'SUBTRACT',1.,k.outputs[0])),bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal']);o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
def fassade(name,farben,bw=2.7,bh=3.25,lit=.30,stark=1.25,laden=True,ww=.42,wh=.56,kalt=.12,ruhig=False):
    m,t=mat(name);L=t.links.new;uv=neu(t,'ShaderNodeUVMap');sp=neu(t,'ShaderNodeSeparateXYZ');L(uv.outputs[0],sp.inputs[0]);u,v=sp.outputs[0],sp.outputs[1];z=neu(t,'ShaderNodeAttribute',attribute_name='zuf').outputs['Fac']
    U=rechne(t,'DIVIDE',u,bw);V=rechne(t,'DIVIDE',v,bh);fu=rechne(t,'FRACT',U);fv=rechne(t,'FRACT',V);iu=rechne(t,'FLOOR',U);iv=rechne(t,'FLOOR',V)
    co=neu(t,'ShaderNodeCombineXYZ');L(iu,co.inputs[0]);L(iv,co.inputs[1]);L(rechne(t,'MULTIPLY',z,917.),co.inputs[2]);wn=neu(t,'ShaderNodeTexWhiteNoise',noise_dimensions='3D');L(co.outputs[0],wn.inputs[0]);ws=neu(t,'ShaderNodeSeparateColor');L(wn.outputs['Color'],ws.inputs[0]);r1,r2,r3=ws.outputs
    du=rechne(t,'ABSOLUTE',rechne(t,'SUBTRACT',fu,.5));dv=rechne(t,'ABSOLUTE',rechne(t,'SUBTRACT',fv,.52))
    g=lambda a,b:rechne(t,'LESS_THAN',a,b);mal=lambda a,b:rechne(t,'MULTIPLY',a,b)
    eg=g(v,bh) if laden else None
    fen=mal(g(du,ww/2),g(dv,wh/2));rah=mal(g(du,ww/2+.045),g(dv,wh/2+.05));spr=rechne(t,'MAXIMUM',g(du,.014),g(rechne(t,'ABSOLUTE',rechne(t,'SUBTRACT',fv,.62)),.012))
    if laden:
        la=mal(g(du,.40),g(rechne(t,'ABSOLUTE',rechne(t,'SUBTRACT',fv,.42)),.36));fen=rechne(t,'ADD',mal(la,eg),mal(fen,rechne(t,'SUBTRACT',1.,eg)))
    glas=mal(fen,rechne(t,'SUBTRACT',1.,spr));an=g(r1,rechne(t,'ADD',lit,mal(eg,.35)) if laden else lit)
    ra=neu(t,'ShaderNodeValToRGB');e=ra.color_ramp.elements;e[0].position=0;e[0].color=(*farben[0],1);e[1].position=.999;e[1].color=(*farben[-1],1);ra.color_ramp.interpolation='CONSTANT'
    for i,f in enumerate(farben[1:-1],1):q=e.new(i/(len(farben)-1));q.color=(*f,1)
    L(rechne(t,'FRACT',mal(z,13.7)),ra.inputs[0]);no=neu(t,'ShaderNodeTexNoise');no.inputs['Scale'].default_value=.7;no.inputs['Detail'].default_value=8;ge=neu(t,'ShaderNodeNewGeometry');L(ge.outputs['Position'],no.inputs['Vector'])
    sch=neu(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');sch.inputs[0].default_value=.55;L(ra.outputs[0],sch.inputs[6]);L(no.outputs[0],sch.inputs[7]);h=neu(t,'ShaderNodeMix',data_type='RGBA');L(mal(rah,rechne(t,'SUBTRACT',1.,fen)),h.inputs[0]);L(sch.outputs[2],h.inputs[6]);h.inputs[7].default_value=(.55,.53,.50,1)
    f2=neu(t,'ShaderNodeMix',data_type='RGBA');L(glas,f2.inputs[0]);L(h.outputs[2],f2.inputs[6]);f2.inputs[7].default_value=(.02,.022,.03,1);b=neu(t,'ShaderNodeBsdfPrincipled');L(f2.outputs[2],b.inputs['Base Color']);ro=neu(t,'ShaderNodeMapRange');L(glas,ro.inputs[0]);ro.inputs[3].default_value=.85;ro.inputs[4].default_value=.06;L(ro.outputs[0],b.inputs['Roughness'])
    w=neu(t,'ShaderNodeValToRGB');k=w.color_ramp.elements;k[0].position=0;k[0].color=(1,.66,.36,1) if ruhig else (1,.46,.14,1);k[1].position=1;k[1].color=(.55,.75,1,1) if kalt else (1,.78,.50,1);q=k.new(1-max(kalt,.3));q.color=(1,.74,.42,1);L(r2,w.inputs[0]);L(w.outputs[0],b.inputs['Emission Color'])
    vor=mal(rechne(t,'ADD',.80,rechne(t,'MULTIPLY',r3,.35)) if ruhig else rechne(t,'ADD',.35,rechne(t,'POWER',r3,2.2)),rechne(t,'ADD',.55,mal(fv,.6)));L(mal(mal(glas,an),mal(vor,stark)),b.inputs['Emission Strength']);o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
def stein(name,farbe,fug=.9):
    m,t=mat(name);L=t.links.new;uv=neu(t,'ShaderNodeUVMap');br=neu(t,'ShaderNodeTexBrick');br.inputs['Scale'].default_value=fug;br.inputs['Mortar Size'].default_value=.018;br.inputs['Color1'].default_value=(*farbe,1);br.inputs['Color2'].default_value=(*[c*.62 for c in farbe],1);br.inputs['Mortar'].default_value=(*[c*.35 for c in farbe],1);L(uv.outputs[0],br.inputs['Vector']);b=neu(t,'ShaderNodeBsdfPrincipled');no=neu(t,'ShaderNodeTexNoise');no.inputs['Scale'].default_value=.9;no.inputs['Detail'].default_value=9;ge=neu(t,'ShaderNodeNewGeometry');L(ge.outputs['Position'],no.inputs['Vector']);mi=neu(t,'ShaderNodeMix',data_type='RGBA',blend_type='MULTIPLY');mi.inputs[0].default_value=.8;L(br.outputs[0],mi.inputs[6]);L(no.outputs[0],mi.inputs[7]);he=neu(t,'ShaderNodeMix',data_type='RGBA',blend_type='ADD');he.inputs[0].default_value=.35;L(mi.outputs[2],he.inputs[6]);L(br.outputs[0],he.inputs[7]);L(he.outputs[2],b.inputs['Base Color']);b.inputs['Roughness'].default_value=.92;bu=neu(t,'ShaderNodeBump');bu.inputs['Distance'].default_value=.10;bu.inputs['Strength'].default_value=.8;L(rechne(t,'ADD',rechne(t,'MULTIPLY',br.outputs[1],-1.),no.outputs[0]),bu.inputs['Height']);L(bu.outputs[0],b.inputs['Normal']);o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
def gelaendemat():
    m,t=mat('gelaende');L=t.links.new;w=neu(t,'ShaderNodeAttribute',attribute_name='wald').outputs['Fac'];g=neu(t,'ShaderNodeNewGeometry');pos=g.outputs['Position']
    def no(sc,det,typ='FBM',str_=None,r=.55):
        n=neu(t,'ShaderNodeTexNoise',noise_type=typ);n.inputs['Scale'].default_value=sc;n.inputs['Detail'].default_value=det;n.inputs['Roughness'].default_value=r;v=pos
        if str_:mp=neu(t,'ShaderNodeMapping');mp.inputs['Scale'].default_value=str_;L(pos,mp.inputs[0]);v=mp.outputs[0]
        L(v,n.inputs['Vector']);return n.outputs[0]
    ma=lambda a,b:rechne(t,'MULTIPLY',a,b);ad=lambda a,b:rechne(t,'ADD',a,b)
    gross=no(.006,8,r=.62);fein=no(.045,7,r=.65);band=no(.0065,6,'FBM',(1,1,5.5));vo=neu(t,'ShaderNodeTexVoronoi',feature='F1');vo.inputs['Scale'].default_value=.105;L(pos,vo.inputs['Vector'])
    ho=ad(ad(ma(gross,30.),ma(fein,9.)),ma(band,7.));bu=neu(t,'ShaderNodeBump');bu.inputs['Strength'].default_value=1.;bu.inputs['Distance'].default_value=1.;L(ho,bu.inputs['Height'])
    baumh=ma(rechne(t,'SUBTRACT',1.,vo.outputs['Distance']),9.);bw=neu(t,'ShaderNodeBump');bw.inputs['Strength'].default_value=.9;bw.inputs['Distance'].default_value=1.;L(ad(baumh,ma(fein,5.)),bw.inputs['Height'])
    sn=neu(t,'ShaderNodeSeparateXYZ');L(bu.outputs[0],sn.inputs[0]);zz=neu(t,'ShaderNodeSeparateXYZ');L(pos,zz.inputs[0]);hoch=neu(t,'ShaderNodeMapRange');L(zz.outputs[2],hoch.inputs[0]);hoch.inputs[1].default_value=300;hoch.inputs[2].default_value=2100;hoch.inputs[3].default_value=0;hoch.inputs[4].default_value=.10
    k=neu(t,'ShaderNodeMapRange',interpolation_type='SMOOTHSTEP');k.inputs[1].default_value=.53;k.inputs[2].default_value=.68;at=neu(t,'ShaderNodeAttribute',attribute_name='alb').outputs['Fac'];L(ad(ad(ad(ma(at,.50),ma(sn.outputs[2],.42)),ma(rechne(t,'SUBTRACT',fein,.5),.85)),ad(ma(rechne(t,'SUBTRACT',band,.5),.35),hoch.outputs[0])),k.inputs[0])
    fe=neu(t,'ShaderNodeValToRGB');e=fe.color_ramp.elements;e[0].position=.3;e[0].color=(.035,.034,.036,1);e[1].position=.72;e[1].color=(.20,.185,.165,1);L(ad(ma(band,.6),ma(fein,.4)),fe.inputs[0])
    a=neu(t,'ShaderNodeMix',data_type='RGBA');L(k.outputs[0],a.inputs[0]);L(fe.outputs[0],a.inputs[6]);a.inputs[7].default_value=(.80,.83,.89,1)
    wf=neu(t,'ShaderNodeValToRGB');e=wf.color_ramp.elements;e[0].position=.12;e[0].color=(.17,.18,.20,1);e[1].position=.55;e[1].color=(.007,.010,.009,1);L(ad(vo.outputs['Distance'],ma(rechne(t,'SUBTRACT',fein,.5),.7)),wf.inputs[0])
    f=neu(t,'ShaderNodeMix',data_type='RGBA');L(w,f.inputs[0]);L(a.outputs[2],f.inputs[6]);L(wf.outputs[0],f.inputs[7]);nm=neu(t,'ShaderNodeMix',data_type='VECTOR');L(w,nm.inputs[0]);L(bu.outputs[0],nm.inputs[4]);L(bw.outputs[0],nm.inputs[5])
    b=neu(t,'ShaderNodeBsdfDiffuse');L(f.outputs[2],b.inputs[0]);L(nm.outputs[1],b.inputs['Normal']);o=neu(t,'ShaderNodeOutputMaterial');L(b.outputs[0],o.inputs[0]);return m
def tannen(S,X,Y,Z,W,M):
    r=random.Random(8);V=[]
    for k in range(4):
        g=G();h=16.;n=9;g.rohr((0,0,-1),(0,0,h*.9),.28,.05,0,4)
        for i in range(n):
            t=i/n;z=h*(.10+.86*t);ra=(1-t)**.85*3.4+.25;m=9
            for j in range(m):
                a=(j+r.uniform(-.25,.25))/m*2*math.pi;b=a+2*math.pi/m*r.uniform(.8,1.15);q=ra*r.uniform(.72,1.12);p=[(0,0,z+h*.17),(math.cos(a)*q,math.sin(a)*q,z-ra*.34*r.uniform(.8,1.3)),(math.cos((a+b)/2)*q*1.12,math.sin((a+b)/2)*q*1.12,z-ra*.42),(math.cos(b)*q,math.sin(b)*q,z-ra*.34)];g.face(p,None,1)
                if r.random()<.72:e=.10;g.face([(0,0,z+h*.17+e),tuple(np.array(p[1])*(.86,.86,1)+(0,0,e+.05)),tuple(np.array(p[2])*(.84,.84,1)+(0,0,e+.05)),tuple(np.array(p[3])*(.86,.86,1)+(0,0,e+.05))],None,2)
        o=g.objekt('tanne%d'%k,[M['rinde'],einfach('nadel%d'%k,(.012,.022,.013),.9),M['schnee']]);o.location=(0,-900,-300);V.append(o)
    ny,nx=X.shape;rg=np.random.default_rng(4);nm=int(np.searchsorted(Y[:,0],3400));P=np.clip(W[:nm],0,1)*(X[:nm]/Y[:nm]>-1.14)*(X[:nm]/Y[:nm]<1.14);fl=np.gradient(X[:nm],axis=1)*np.gradient(Y[:nm],axis=0);n=0
    wa=rg.random(P.shape)<np.clip(P*fl*.0125,0,.9)
    for i,j in np.argwhere(wa):
        o=bpy.data.objects.new('t',V[(i*7+j)%4].data);k=r.uniform(.65,1.35);o.location=(X[i,j],Y[i,j],Z[i,j]-.5);o.scale=(k*r.uniform(.9,1.2),)*2+(k*1.25,);o.rotation_euler[2]=r.uniform(0,6.28);S.collection.objects.link(o);n+=1
    print('Tannen',n)
# ===== Aufbau =====
def baue():
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
    M=dict(putz=fassade('putz',[(.62,.55,.42),(.70,.66,.58),(.55,.36,.26),(.66,.52,.34),(.48,.50,.46),(.74,.70,.64),(.58,.44,.36),(.68,.58,.40)]),hotel=fassade('hotel',[(.72,.66,.54),(.76,.72,.62)],bw=3.1,bh=3.9,lit=.50,stark=1.5,ww=.40,wh=.60,kalt=.02),
     dach=schneedach('dach',(.16,.07,.045)),dachg=schneedach('dachg',(.07,.075,.085)),stein=stein('stein',(.42,.34,.25)),holz=einfach('holz',(.12,.065,.035),.7),schnee=einfach('schnee',(.80,.82,.86),.6),weiss=einfach('weiss',(.80,.77,.70),.8),burg=fassade('burg',[(.74,.70,.62),(.78,.74,.66)],bw=3.6,bh=4.6,lit=.30,stark=1.3,laden=False,ww=.30,wh=.46,kalt=0.),kupfer=einfach('kupfer',(.10,.17,.15),.5,.3),dunkel=einfach('dunkel',(.03,.032,.038),.5),lampe=einfach('lampe',(1,.8,.5),glut=60.,glutf=(1,.62,.27)),laterne=einfach('laterne',(1,.8,.5),glut=22.,glutf=(1,.55,.20)),licht=einfach('licht',(1,.8,.5),glut=9.,glutf=(1,.72,.38)),kette=einfach('kette',(1,.8,.5),glut=14.,glutf=(1,.66,.30)),rot=einfach('rot',(1,.1,.05),glut=40.,glutf=(1,.08,.03)),
     kkl=fassade('kkl',[(.05,.06,.08),(.06,.07,.09)],bw=1.9,bh=3.1,lit=.90,stark=.34,laden=False,ww=.93,wh=.92,kalt=0.,ruhig=True),blech=einfach('blech',(.32,.34,.38),.25,.8),rinde=einfach('rinde',(.055,.045,.038),.9),gold=einfach('gold',(.9,.6,.2),.3,1.))
    # Gelände
    d=np.load(ORT+'netz.npz');X,Y,Z=d['X'],d['Y'],d['Z'];ny,nx=X.shape;WA=d['w'].copy();me=bpy.data.meshes.new('gel');me.vertices.add(nx*ny);me.vertices.foreach_set('co',np.stack([X,Y,Z],-1).astype(np.float32).ravel());i=np.arange(nx*ny).reshape(ny,nx);q=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4).astype(np.int32);me.loops.add(q.size);me.loops.foreach_set('vertex_index',q.ravel());me.polygons.add(len(q));me.polygons.foreach_set('loop_start',np.arange(len(q),dtype=np.int32)*4);me.polygons.foreach_set('use_smooth',np.ones(len(q),bool));me.update(calc_edges=True)
    for n,k in (('alb','a'),('wald','w')):at=me.attributes.new(n,'FLOAT','POINT');at.data.foreach_set('value',d[k].ravel())
    gel=bpy.data.objects.new('gelaende',me);S.collection.objects.link(gel);me.materials.append(gelaendemat())
    zg=lambda x,y:float(Z[min(ny-1,np.searchsorted(Y[:,0],y)),int(np.clip((x/y+1.2)/2.4*(nx-1),0,nx-1))]) if y>650 else 1.5
    LI=[]  # Lampen: Ort, Watt, Farbe, Radius
    warm=(1,.58,.24);hell=(1,.76,.48)
    U=lambda x:(470+26*math.sin(x*.006+.5)-(max(0,x-170)*.20)) if x>-190 else 505+(-190-x)*.35  # Uferlinie
    # Boden der Stadt und Quaimauer
    b=G();P=list(range(-190,620,10));
    for x0,x1 in zip(P,P[1:]):
        y0,y1=U(x0),U(x1);b.face([(x0,y0,2.3),(x1,y1,2.3),(x1*1.9,900,2.4),(x0*1.9,900,2.4)],None,0);b.face([(x0,y0,-.4),(x1,y1,-.4),(x1,y1,2.3),(x0,y0,2.3)],[(x0,0),(x1,0),(x1,5),(x0,5)],1);b.kasten((x0,y0-.1,2.3),(x1-x0,y1-y0,0),(0,.5,0),.55,1,deckel=0)
    b.face([(-190,U(-190),2.3),(-190,U(-190),-.4),(-360,900,-.4),(-360,900,2.3)],None,1);b.objekt('boden',[M['schnee'],M['stein']])
    # Wohnhäuser
    H=G();mw,mh,mr,mg,mk=0,1,2,3,4
    def haus(x,y,br,ti,h,wi=0.,mw=0,dach=None,quer=False,steil=1.,gauben=True,z0=None):
        z0=zg(x,y)+.6 if z0 is None else z0;r=rnd.random();ca,sa=math.cos(wi),math.sin(wi);a=Vector((br*ca,br*sa,0));bb=Vector((-ti*sa,ti*ca,0));o=Vector((x,y,z0))-a*.5;H.kasten(o-Vector((0,0,3)),a,bb,h+3,mw,r,v0=-3.);dm=(mr if rnd.random()<.72 else mg) if dach is None else dach;dh=(ti if not quer else br)*.5*steil
        top=o+Vector((0,0,h))
        if quer:  # Giebel zum See
            H.dach(top+a,bb,-a,dh,.7,dm,r);
            for q in (top,top+bb):H.face([q,q+a,q+a*.5+Vector((0,0,dh))],[(0,h),(br,h),(br/2,h+dh)],mw,r)
        else:
            H.dach(top,a,bb,dh,.7,dm,r)
            for q in (top,top+a):H.face([q,q+bb,q+bb*.5+Vector((0,0,dh))],[(0,h),(ti,h),(ti/2,h+dh)],mw,r)
            if gauben and br>9:
                n=int(br/4.2);nb=-Vector((-sa,ca,0))
                for i in range(n):
                    p=top+a*((i+.5)/n)-a.normalized()*.8+bb*.12+Vector((0,0,.12*2*dh*.5));H.kasten(p,a.normalized()*1.6,bb.normalized()*2.4,2.0,mw,rnd.random(),v0=3.3);H.dach(p+Vector((0,0,2.)),a.normalized()*1.6,bb.normalized()*2.6,.8,.25,dm,r,.2)
        for i in range(rnd.randint(1,2)):
            p=top+a*rnd.uniform(.15,.85)+bb*rnd.uniform(.55,.7)+Vector((0,0,dh*.45));H.kasten(p,(.9,0,0),(0,.9,0),dh*.55+1.6,mk,deckel=5)
    # Linke Bachseite und Altstadt am Wasser
    x=-58
    while x<66:
        br=rnd.uniform(8,13);haus(x+br/2,U(x)+rnd.uniform(46,52),br,12,rnd.uniform(11,16),rnd.uniform(-.03,.03),quer=rnd.random()<.4,steil=rnd.uniform(1,1.35));x+=br+.1
    x=108
    while x<215:
        br=rnd.uniform(8.5,14);haus(x+br/2,U(x+br/2)+rnd.uniform(15,18),br,14,rnd.uniform(12,18),math.atan((U(x+br)-U(x))/br),quer=rnd.random()<.45,steil=rnd.uniform(1,1.4));x+=br+.1
    # Grandhotels
    def hotel(x,br,h,n):
        y=U(x)+26;w=math.atan((U(x+20)-U(x-20))/40);haus(x,y,br,19,h,w,mw=1,dach=mg,steil=.75);ca,sa=math.cos(w),math.sin(w)
        for s in (-1,0,1):
            q=(x+s*br*.42*ca,y+s*br*.42*sa-1.2)
            haus(q[0],q[1],br*.12,20,h+3.2,w,mw=1,dach=mg,quer=True,steil=.7,gauben=False,z0=2.4)
        for i in range(int(br/7)):
            t=(i+.5)/int(br/7)-.5;LI.append(((x+t*br*ca,y+t*br*sa-5,2.9),260,hell,.4,(x+t*br*ca,y+t*br*sa+2,h)))
    hotel(262,78,20,5);hotel(372,64,22,4);hotel(475,70,19,4)
    # Reihen dahinter, den Hang hinauf
    for y0,y1,n,lo,hi in ((560,640,150,9,17),(650,820,230,8,16),(830,1200,330,7,13)):
        for i in range(n):
            y=rnd.uniform(y0,y1);x=rnd.uniform(-.30,1.12)*y
            if -178<x<-52 and y<660:continue
            if abs(x-160)<34 and 1000<y:continue
            haus(x,y,rnd.uniform(8,17),rnd.uniform(9,13),rnd.uniform(lo,hi),rnd.uniform(-.5,.5),quer=rnd.random()<.4,steil=rnd.uniform(.8,1.3),gauben=rnd.random()<.4)
    for i in range(420):
        y=rnd.uniform(1250,2900);x=rnd.uniform(-.55,1.12)*y;z=zg(x,y)
        if z>260 or z<1.2:continue
        haus(x,y,rnd.uniform(9,18),rnd.uniform(9,14),rnd.uniform(6,14),rnd.uniform(-.6,.6),gauben=False)
    H.objekt('haeuser',[M['putz'],M['hotel'],M['dach'],M['dachg'],M['stein'],M['schnee']])
    # ===== Wasserturm und Kapellbrücke, für das Bild etwas grösser als echt =====
    W=G();tx,ty=-23,474;s=1.42
    W.rot((tx,ty,-3),[(7.4*s,2.7),(7.2*s,4*s),(6.3*s,4.3*s),(5.9*s,22*s),(6.35*s,22.4*s),(6.35*s,25.2*s)],8,0,dreh=math.pi/8)
    W.rot((tx,ty,-3),[(8.1*s,24.6*s),(7.7*s,25.6*s),(5.0*s,30.6*s),(2.2*s,36.2*s),(.35*s,40.0*s),(0,40.4*s)],8,1,dreh=math.pi/8);W.rot((tx,ty,-3+40.2*s),[(.12,0),(.12,3.4)],5,2);W.rot((tx,ty,-3+42.1*s),[(0,-.6),(.55,0),(0,.6)],8,3)
    for i in range(8):
        w=math.pi/8+(i+.5)*math.pi/4;n=Vector((math.cos(w),math.sin(w),0));e=Vector((-n.y,n.x,0))
        for hz,br in ((12,.55),(17,.55),(23.8,1.5)):
            p=Vector((tx,ty,-3+hz*s))+n*(5.75*s if hz<20 else 6.0*s);W.face([p-e*br*s*.5+Vector((0,0,0)),p+e*br*s*.5,p+e*br*s*.5+Vector((0,0,1.5*s)),p-e*br*s*.5+Vector((0,0,1.5*s))],None,4 if hz>20 or i%3==1 else 2)
    B=[(-84,498),(-34,482),(-10,474),(40,470),(96,463)];BB=[Vector((x,y,0)) for x,y in B];hb=1.35;off=0
    for p,q in zip(BB,BB[1:]):
        d=q-p;l=d.length;e=d.normalized();n=Vector((-e.y,e.x,0));W.kasten(p-n*2.3*hb+Vector((0,0,2.1*hb)),e*l,n*4.6*hb,.45*hb,5);W.dach(p-n*2.5*hb+Vector((0,0,5.6*hb)),e*l,n*5.0*hb,2.5*hb,.75*hb,1,r=.3)
        k=max(2,int(l/3.1))
        for i in range(k+1):
            c=p+e*(l*i/k)
            for si in (-1,1):W.kasten(c+n*si*2.2*hb-Vector((.17,.17,0))+Vector((0,0,2.2*hb)),(.34,0,0),(0,.34,0),3.6*hb,5)
            if i<k:
                c2=p+e*(l*(i+1)/k);W.kasten(c-n*2.35*hb+Vector((0,0,2.3*hb)),c2-c,n*.22,1.15*hb,5);W.kasten(c-n*2.75*hb+Vector((0,0,3.1*hb)),c2-c,n*.4,.42,6 if i%2 else 5)
                W.rohr(c-n*2.2*hb+Vector((0,0,5.6*hb)),(c+c2)*.5-n*2.2*hb+Vector((0,0,4.6*hb)),.10,.10,5);W.rohr(c2-n*2.2*hb+Vector((0,0,5.6*hb)),(c+c2)*.5-n*2.2*hb+Vector((0,0,4.6*hb)),.10,.10,5)
            if i%2==0:
                for si in (-1,0,1):W.rohr(c+n*si*1.9*hb+Vector((0,0,2.2*hb)),c+n*si*2.2*hb+Vector((0,0,-.4)),.24,.28,5,6)
            if i%2==1:
                q_=c+Vector((0,0,5.0*hb));W.rot(q_-Vector((0,0,.25)),[(0,0),(.22,.2),(0,.42)],6,7);LI.append((tuple(q_-Vector((0,0,.6))),34,warm,.22,None))
    W.objekt('bruecke',[M['stein'],M['dach'],M['dunkel'],M['gold'],M['licht'],M['holz'],M['schnee'],M['laterne']])
    for w in (-2.35,-1.57,-.8,-3.0,-.1):
        c=(tx+math.cos(w)*13.5,ty+math.sin(w)*13.5,1.2);LI.append((c,3000,warm,.5,(tx,ty,28)))
    # ===== Jesuitenkirche: weisse Barockfront mit zwei Zwiebeltürmen =====
    J=G();jx,jy=41,512;J.kasten((jx-13,jy,0),(26,0,0),(0,44,0),22,0,deckel=2);J.dach((jx-13,jy,22),(26,0,0),(0,44,0),1,.6,2);J.dach((jx+13,jy+1,22),(0,43,0),(-26,0,0),11,.9,2);J.face([(jx-13,jy-.1,22),(jx+13,jy-.1,22),(jx+7,jy-.1,29),(jx,jy-.1,33.5),(jx-7,jy-.1,29)],None,0);J.kasten((jx-13.6,jy-.7,21.6),(27.2,0,0),(0,1.4,0),1.0,0);J.kasten((jx-13.6,jy-.7,11),(27.2,0,0),(0,1.4,0),.7,0)
    for k in (-12.4,-7.4,-2.8,1.6,6.2,11.2):J.kasten((jx+k,jy-.75,1),(1.2,0,0),(0,.8,0),20.6,0)
    for k,z,wx,wz in ((-5.2,3,2.4,5),(0,2.2,3.4,7.2),(5.2,3,2.4,5),(-5.2,13,2.1,4.6),(0,13,2.8,5.6),(5.2,13,2.1,4.6)):J.face([(jx+k-wx/2,jy-.12,z),(jx+k+wx/2,jy-.12,z),(jx+k+wx/2,jy-.12,z+wz),(jx+k,jy-.12,z+wz+.9),(jx+k-wx/2,jy-.12,z+wz)],None,3 if k==0 else 4)
    for si in (-1,1):
        c=(jx+si*10.4,jy+4.2);J.kasten((c[0]-3.5,c[1]-3.5,22),(7,0,0),(0,7,0),12.5,0)
        for z in (26,):J.face([(c[0]-1.1,c[1]-3.6,z),(c[0]+1.1,c[1]-3.6,z),(c[0]+1.1,c[1]-3.6,z+4.6),(c[0],c[1]-3.6,z+5.5),(c[0]-1.1,c[1]-3.6,z+4.6)],None,3)
        J.kasten((c[0]-3.9,c[1]-3.9,34.2),(7.8,0,0),(0,7.8,0),.9,0);J.rot((c[0],c[1],35.1),[(3.5,0),(4.1,1.2),(4.25,2.6),(3.6,4.4),(2.2,5.9),(1.35,6.8),(1.2,8.2),(1.75,9.2),(1.55,10.3),(.7,11.6),(.16,12.9),(.10,15.6),(0,15.8)],14,1)
    J.objekt('jesuiten',[M['weiss'],M['kupfer'],M['dach'],M['licht'],M['dunkel']])
    for k in (-12,-4,4,12):LI.append(((jx+k,jy-5.5,2.6),820,hell,.4,(jx+k,jy+1.5,24)))
    for si in (-1,1):LI.append(((jx+si*10.4,jy-5,22.6),420,hell,.3,(jx+si*10.4,jy+2.5,40)))
    # ===== KKL: weites Dach über dem Wasser =====
    K=G();K.kasten((-186,486,23.4),(112,-6,0),(8,96,0),1.5,0,deckel=1);
    for kx,br in ((-170,26),(-138,30),(-102,22)):K.kasten((kx,516,1),(br,-1,0),(0,52,0),21,2)
    for kx in (-181,-80):K.rohr((kx,494,0),(kx,494,23.5),.45,.45,3,8)
    K.objekt('kkl',[M['blech'],M['schnee'],M['kkl'],M['dunkel']])
    for kx in (-165,-140,-115,-92):LI.append(((kx,503,3.0),900,(.72,.82,1),1.2,(kx,500,24)))
    # ===== Gütsch auf dem Hügel =====
    Q=G();gx,gy=164,1120;gz=max(zg(gx,gy),0);g0=gz-1;s=1.5
    Q.kasten((gx-14*s,gy-4,g0),(28*s,0,0),(0,12*s,0),15*s,0,.3);Q.dach((gx-14*s,gy-4,g0+15*s),(28*s,0,0),(0,12*s,0),7*s,.8,1)
    for ox,r,h in ((-15,3.6,24),(15,4.2,30),(3,2.6,22)):Q.rot((gx+ox*s,gy-3,g0-2),[(r*s,0),(r*s,h*s),(r*1.12*s,h*s+1),(r*1.12*s,h*s+2.6)],12,0,.6);Q.rot((gx+ox*s,gy-3,g0+h*s),[(r*1.25*s,0),(r*.55*s,6.5*s),(.1,12*s),(0,12.2*s)],12,4)
    Q.objekt('guetsch',[M['burg'],M['dachg'],M['dunkel'],M['schnee'],M['dachg'],M['schnee']])
    for ox in (-22,-10,2,14,24):LI.append(((gx+ox*s,gy-26,g0-1),5200,hell,.8,(gx+ox*s*.8,gy,g0+24)))
    # ===== Museggmauer und Hofkirche =====
    Mu=G();T_=[(285,905),(345,900),(405,895),(462,885),(520,870),(580,850),(640,826),(700,800),(765,770)];hb_=[max(zg(x,y),0)+30+12*math.sin(i*.8+.4) for i,(x,y) in enumerate(T_)]
    for i,((x,y),h) in enumerate(zip(T_,hb_)):
        th=[27,33,30,38,28,35,31,26,30][i]
        if i%3==0:Mu.rot((x,y,h-20),[(5,0),(4.8,20+th)],14,0,.1);Mu.rot((x,y,h+th),[(5.8,0),(2.6,7),(0,14)],14,1)
        else:Mu.kasten((x-4.6,y-4.6,h-20),(9.2,0,0),(0,9.2,0),20+th,0,.2);Mu.rot((x,y,h+th),[(7.4,0),(3.2,5.5),(0,13)],4,1,dreh=math.pi/4)
        LI.append(((x-3,y-15,h+1),2600,warm,.5,(x,y,h+th*.8)))
        if i:
            (a,b_),k=T_[i-1],hb_[i-1];n=6
            for j in range(n):t0,t1=j/n,(j+1)/n;p=Vector((a+(x-a)*t0,b_+(y-b_)*t0,k+(h-k)*t0-14));q=Vector((a+(x-a)*t1,b_+(y-b_)*t1,0));Mu.kasten(p,(q.x-p.x,q.y-p.y,0),(0,1.6,0),24,0,.4,deckel=2)
            LI.append((((a+x)/2,(b_+y)/2-10,(h+k)/2),1100,warm,.5,((a+x)/2,(b_+y)/2,(h+k)/2+8)))
    hx,hy=430,560;Mu.kasten((hx-13,hy,4),(26,0,0),(0,50,0),26,3);Mu.dach((hx+13,hy,30),(0,50,0),(-26,0,0),14,.8,1);Mu.face([(hx-13,hy-.05,30),(hx+13,hy-.05,30),(hx,hy-.05,44)],None,3)
    for si in (-1,1):Mu.kasten((hx+si*16-5,hy-2,4),(10,0,0),(0,10,0),44,3);Mu.rot((hx+si*16,hy+3,48),[(6.4,0),(5.2,3),(2.2,20),(.5,42),(0,44)],8,4,dreh=math.pi/8);LI.append(((hx+si*16,hy-14,8),3800,hell,.5,(hx+si*16,hy,52)))
    Mu.objekt('mauer',[M['stein'],M['dach'],M['schnee'],M['weiss'],M['kupfer']])
    # ===== Quai: Laternen, Bäume mit Lichterketten =====
    L_=G();x=-186
    while x<600:
        y=U(x)+2.2
        if not(-90<x<30 and False):
            L_.rohr((x,y,2.3),(x,y,7.2),.11,.07,0,6);L_.rot((x,y,7.0),[(0,0),(.34,.3),(.30,.85),(0,1.0)],8,1);LI.append(((x,y-.1,7.3),210,warm,.3,None))
        x+=17+rnd.uniform(-1,1)
    L_.objekt('laternen',[M['dunkel'],M['lampe']])
    def baum(seed,kette):
        r=random.Random(seed);g=G()
        def ast(p,d,l,ra,t):
            q=p+d*l;g.rohr(p,q,ra,ra*.72,0,5 if t<2 else 3)
            if t>1 and d.z<.95:g.face([p+Vector((-ra,0,ra)),q+Vector((-ra*.7,0,ra)),q+Vector((ra*.7,0,ra)),p+Vector((ra,0,ra))],None,1)
            if kette and t>1:
                for i in range(int(l/.42)):
                    c=p.lerp(q,(i+r.random())/max(1,int(l/.42)));g.rot(c-Vector((0,0,.06)),[(0,0),(.055,.06),(0,.12)],4,2)
            if t<6:
                for i in range(3 if t<3 else 2):
                    e=(d+Vector((r.uniform(-1,1),r.uniform(-1,1),r.uniform(-.25,.8)))*.72).normalized();ast(p.lerp(q,r.uniform(.6,1)),e,l*r.uniform(.62,.84),ra*.62,t+1)
        ast(Vector((0,0,0)),Vector((0,0,1)),3.1,.24,0);o=g.objekt('baum%d'%seed,[M['rinde'],M['schnee'],M['kette']]);o.location=(0,-500,-100);return o
    BA=[baum(i,i%2==0) for i in range(5)]
    x=-178
    while x<600:
        if not(-62<x<62):
            o=rnd.choice(BA).copy();o.location=(x,U(x)+rnd.uniform(7,10),2.3);k=rnd.uniform(.85,1.2);o.scale=(k,k,k);o.rotation_euler[2]=rnd.uniform(0,6.28);S.collection.objects.link(o)
        x+=rnd.uniform(9,14)
    # ===== Dampfschiff und Flösse =====
    # Wasser nur als dunkler Spiegel für Licht auf Mauern und Brücke
    wa=G();wa.face([(-2200,20,0),(2200,20,0),(2200,2300,0),(-2200,2300,0)],None,0);o=wa.objekt('wasser',[einfach('wasser',(.004,.008,.012),.12)])
    ha=G();ha.face([(-2600,20,-.32),(2600,20,-.32),(2600,2300,-.32),(-2600,2300,-.32)],None,0);h=ha.objekt('halt',[M['dunkel']]);h.is_holdout=True;h.visible_diffuse=h.visible_glossy=h.visible_shadow=False
    tannen(S,X,Y,Z,WA,M)
    # Lampen
    for i,(p,wt,f,r,z) in enumerate(LI):
        l=bpy.data.lights.new('l%d'%i,'SPOT' if z else 'POINT');l.energy=wt*(1.25 if z else 8.);l.color=f;l.shadow_soft_size=r
        if z:l.spot_size=1.5;l.spot_blend=.9
        o=bpy.data.objects.new('stadt_l%d'%i,l);o.location=p
        if z:o.rotation_euler=(Vector(z)-Vector(p)).to_track_quat('-Z','Y').to_euler()
        S.collection.objects.link(o)
    print('Lampen',len(LI),'Häuser',len(H.f));return S
