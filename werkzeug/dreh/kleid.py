# Kleider: aus dem Hüllnetz geschnitten, Stoff simuliert (Blender), Falten bleiben als Netz
import bpy,bmesh,numpy as np,sys,math
from mathutils import Vector,noise as NO
from mathutils.bvhtree import BVHTree
sys.path.insert(0,'.');import basis as B
S=None
def neu():
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;return S
zb=lambda V:np.stack([V[:,0],-V[:,2],V[:,1]],1);vb=lambda V:np.stack([V[:,0],V[:,2],-V[:,1]],1)
def netz(name,V,F,glatt=True):
    m=bpy.data.meshes.new(name);m.from_pydata(zb(np.asarray(V,float)).tolist(),[],[list(map(int,f)) for f in F]);m.update();o=bpy.data.objects.new(name,m);S.collection.objects.link(o)
    if glatt:m.polygons.foreach_set('use_smooth',[True]*len(m.polygons))
    return o
def holen(o,ausgewertet=True):
    m=o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh() if ausgewertet else o.data
    V=np.empty(len(m.vertices)*3);m.vertices.foreach_get('co',V);F=[tuple(p.vertices) for p in m.polygons];return vb(V.reshape(-1,3)),F
def teilnetz(V,F,maske):
    F2=[f for f in F if all(maske[i] for i in f)];u=sorted({i for f in F2 for i in f});n={a:b for b,a in enumerate(u)};return V[u],[[n[i] for i in f] for f in F2],np.array(u)
def huelle(maske_fn,V):
    g=[f for f,k in zip(B.F,B.FG) if k=='helper-tights'];idx=np.zeros(len(V),bool);u=B.gruppe('helper-tights');idx[u]=maske_fn(V[u],B.gewichte_[u]);return teilnetz(V,g,idx)
def normalen(V,F):
    N=np.zeros_like(V)
    for f in F:
        p=V[list(f)];n=np.cross(p[1]-p[0],p[2]-p[0]);
        if len(f)>3:n=n+np.cross(p[2]-p[0],p[3]-p[0])
        for i in f:N[i]+=n
    return N/np.maximum(np.linalg.norm(N,axis=1,keepdims=True),1e-9)
def sim(name,V,F,koerper,frames=36,offset=.012,weit=-.12,eng=.10,eng_fn=None,pin_fn=None,stufen=1,dick=.004,masse=.25,steif=12,biege=.4,druck=0.,schwer=1.,dichte=None):
    N=normalen(V,F);o=netz(name,V+N*offset,F)
    if stufen:
        m=o.modifiers.new('u','SUBSURF');m.levels=m.render_levels=stufen;bpy.context.view_layer.objects.active=o;bpy.context.view_layer.update();V2,F2=holen(o);bpy.data.objects.remove(o);o=netz(name,V2,F2)
    V2,_=holen(o,False);g=o.vertex_groups.new(name='eng')
    if eng_fn is not None:
        e=np.clip(eng_fn(V2),0,1)
        for i,w in enumerate(e):
            if w>0:g.add([i],float(w),'REPLACE')
    if pin_fn is not None:
        p=o.vertex_groups.new(name='pin');e=np.clip(pin_fn(V2),0,1)
        for i,w in enumerate(e):
            if w>0:p.add([i],float(w),'REPLACE')
    c=o.modifiers.new('c','CLOTH');s=c.settings;s.quality=6;s.mass=masse;s.tension_stiffness=s.compression_stiffness=steif;s.shear_stiffness=steif*.5;s.bending_stiffness=biege;s.shrink_min=weit;s.shrink_max=eng;s.vertex_group_shrink='eng';s.air_damping=2.;s.effector_weights.gravity=schwer
    if druck:s.use_pressure=True;s.uniform_pressure_force=druck
    if pin_fn is not None:s.vertex_group_mass='pin';s.pin_stiffness=.6
    k=c.collision_settings;k.use_collision=True;k.collision_quality=3;k.distance_min=dick;k.use_self_collision=True;k.self_distance_min=.003
    S.frame_start=1;S.frame_end=frames;c.point_cache.frame_start=1;c.point_cache.frame_end=frames
    for f in range(1,frames+1):S.frame_set(f)
    V3,F3=holen(o);bpy.data.objects.remove(o);print(name,len(V3),len(F3),flush=True);return V3,F3
def kollision(V,F,dick=.004):
    o=netz('koerper',V,F);bpy.context.view_layer.objects.active=o;m=o.modifiers.new('k','COLLISION');o.collision.thickness_outer=dick;o.collision.damping=.5;o.collision.cloth_friction=8.;return o
B.gewichte_=B.gewichte()
