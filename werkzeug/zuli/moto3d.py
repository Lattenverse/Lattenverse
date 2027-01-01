# Motorrad mit Michelle fürs Spiel: vereinfachen, abwickeln, Licht backen. -> fz/michelle.npy, fz/michelle.npz, fz/s_michelle.png
from mi_film import *
import wagen3d as WA
VOR=.285                 # Hinterkante des Motorrads liegt dann bei y=0
def weniger(o,ziel,fest=False):
    """Objekt auf höchstens ziel Dreiecke bringen"""
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me;me.calc_loop_triangles();n=len(me.loop_triangles)
    if n>ziel:
        import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=.0004);bm.to_mesh(me);bm.free();q=o.modifiers.new('d','DECIMATE');q.ratio=max(.004,ziel/n);bpy.context.view_layer.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get()));o.modifiers.clear();o.data=me
    return len(o.data.polygons)
def strang(s,hoch,n=620,gl=9):
    """Haar als breite Bänder, im Fahrtwind"""
    w=s.wurz;s.wurz=w[np.random.default_rng(2).permutation(len(w))[:n*6]][:n];V,F,T_=s.haarlauf();s.wurz=w;S_=30;V=V.reshape(n,S_,2,3);c=V.mean(2);k=np.linspace(0,S_-1,gl).round().astype(int);c=c[:,k];ta=np.gradient(c,axis=1);ta/=np.linalg.norm(ta,axis=2,keepdims=True)+1e-9;mi=np.array([0,s.au[1]+.01,s.au[2]-.09]);nn=c-mi;nn-=ta*(nn*ta).sum(2,keepdims=True);nn/=np.linalg.norm(nn,axis=2,keepdims=True)+1e-9;q=np.cross(ta,nn);b=(.0085*(1-np.linspace(0,1,gl)**2*.72))[None,:,None];P=np.stack([c-q*b,c+q*b],2).reshape(-1,3)+np.repeat(np.repeat(nn.reshape(-1,3)*.002,2,0),1,0);o=(np.arange(n)*gl*2)[:,None]+np.arange(gl-1)[None]*2;F=np.stack([o,o+1,o+3,o+2],2).reshape(-1,4);t=np.repeat(T_.reshape(n,S_*2)[:,0],gl*2);return s.kn('Head')(P)+[0,0,hoch],F,t,n,gl
if __name__=='__main__':
    px,spp=int(sys.argv[1]),int(sys.argv[2]);W.neu(256,256,spp);s=Michelle('a');s.griff={1:1.,-1:1.};z,d=reiter(s,neig=.10);s.stell(z,d,OB[:2],math.pi,zeit=5.5,wind=(.05,.5,-2.6),brille=1,ziel=(0,30,1.2),hoch=OB[2]);bpy.context.view_layer.update()
    for o in list(s.o):
        n=o.name.split('.')[0]
        if n in('haar','wimper','brauen','punkt','iris','auge','marke2','sbg','st') or 'teeth' in n or 'tongue' in n:s.o.remove(o);bpy.data.objects.remove(o)
    V,F,t,n,gl=strang(s,OB[2]);hm=s.M['haar'];haar=netz('haar',V,F,hm,True,attr={'ruh':V,'ton':t});F2=F[:,::-1]
    grenze={'haut':9000,'stiefelLeft':700,'stiefelRight':700,'sohle':60}
    for o in s.o:weniger(o,grenze.get(o.name.split('.')[0],120))
    T=motorrad(0.,(0.,0.));gr={'reifen':700,'felge':420,'schutz':260,'tank':700,'maske':420,'heck':420,'sitz':420,'gehaeuse':420,'feder':300,'kette':12,'loch':6,'speiche':20,'rippe':24,'k':24,'goldrand':96,'scheibe':96,'stern':64,'nabe':64}
    weg=('loch','goldrand','zier')
    for k_,O in T.items():
        for o in O:
            n_=o.name.split('.')[0]
            if n_=='loch':bpy.data.objects.remove(o);continue
            weniger(o,gr.get(n_,90))
    for o in [q for q in W.S.objects if q.type=='MESH']:
        m=o.matrix_world.copy();o.data.transform(m);o.matrix_world.identity();o.data.transform(__import__('mathutils').Matrix.Translation((0,VOR,0)));o.data.update()
    O=[o for o in W.S.objects if o.type=='MESH'];print('Dreiecke',sum(len(p.vertices)-2 for o in O for p in o.data.polygons),flush=True)
    for o in O:
        if not o.data.uv_layers:o.data.uv_layers.new(name='uv')
        else:o.data.uv_layers[0].name='uv'
        while len(o.data.uv_layers)>1:o.data.uv_layers.remove(o.data.uv_layers[-1])
    # Alles ohne Haar abwickeln und in die oberen drei Viertel legen, Haarbänder in Reihen darunter
    R_=[o for o in O if o is not haar];bpy.ops.object.select_all(action='DESELECT');[o.select_set(True) for o in R_];bpy.context.view_layer.objects.active=R_[0];bpy.ops.object.join();o=bpy.context.view_layer.objects.active;lm=o.data.uv_layers.new(name='licht');o.data.uv_layers.active=lm;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.quads_convert_to_tris();bpy.ops.uv.smart_project(angle_limit=math.radians(62),island_margin=.0016,area_weight=.0,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT');q=np.empty(len(o.data.loops)*2,'f4');lm=o.data.uv_layers['licht'];lm.data.foreach_get('uv',q);q=q.reshape(-1,2);q=(q-q.min(0))/(q.max(0)-q.min(0)).max();q=q*[.995,.795]+[.002,.203];lm.data.foreach_set('uv',q.ravel().astype('f4'))
    hl=haar.data.uv_layers.new(name='licht');sp=62;zl=int(np.ceil(n/sp));li=np.empty(len(haar.data.loops),'i4');haar.data.loops.foreach_get('vertex_index',li);b=li//(gl*2);r=li%(gl*2);u=(b%sp+.18+.64*(r%2))/sp;v=(b//sp+.06+.88*(r//2)/(gl-1))/zl*.196;hl.data.foreach_set('uv',np.stack([u,v],1).astype('f4').ravel())
    bpy.ops.object.select_all(action='DESELECT');haar.select_set(True);o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.join();lm=o.data.uv_layers['licht'];o.data.uv_layers.active=lm;lm.active_render=False;o.data.uv_layers['uv'].active_render=True;bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.quads_convert_to_tris();bpy.ops.object.mode_set(mode='OBJECT')
    V=np.array([(-40,-40,0),(40,-40,0),(40,60,0),(-40,60,0)],float);bo=netz('boden',V,[(0,1,2,3)],glattmat('strasse',(.075,.075,.077),.85),False,attr={'ruh':V});sonne(*SONNE,8.5,1.1,.6);im=bpy.data.images.new('b',px,px,float_buffer=True);im.generated_color=(0,0,0,0)
    for m in o.data.materials:k_=m.node_tree.nodes.new('ShaderNodeTexImage');k_.image=im;m.node_tree.nodes.active=k_
    bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;t0=time.time();bpy.ops.object.bake(type='COMBINED',pass_filter={'EMIT','DIRECT','INDIRECT','DIFFUSE'},margin=3,use_clear=True);P=np.empty(px*px*4,'f4');im.pixels.foreach_get(P);P=P.reshape(px,px,4)[::-1];np.save('fz/michelle.npy',P[...,:3].astype('f2'));L=2.05
    me=o.data;me.calc_loop_triangles();nl=len(me.loops);co=np.empty(len(me.vertices)*3,'f4');me.vertices.foreach_get('co',co);co=co.reshape(-1,3);li=np.empty(nl,'i4');me.loops.foreach_get('vertex_index',li);uv=np.empty(nl*2,'f4');me.uv_layers['licht'].data.foreach_get('uv',uv);uv=uv.reshape(-1,2);no=np.empty(nl*3,'f4');me.corner_normals.foreach_get('vector',no);no=no.reshape(-1,3);tr_=np.empty(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('loops',tr_)
    def rau(m):
        if m.name.startswith('mhaut'):return .55
        if m.name.startswith('mhaar'):return .7
        return next((q.inputs['Roughness'].default_value for q in m.node_tree.nodes if q.type=='BSDF_PRINCIPLED' and not q.inputs['Roughness'].is_linked),.55)
    ro=np.array([rau(m) for m in me.materials]);mi=np.empty(len(me.polygons),'i4');me.polygons.foreach_get('material_index',mi);lp=np.empty(nl,'i4')
    for p in me.polygons:lp[p.loop_start:p.loop_start+p.loop_total]=p.index
    A_=np.concatenate([co[li],no,uv,ro[mi[lp]][:,None]],1);Q=np.round(A_*np.array([2000]*3+[40]*3+[30000]*2+[50])).astype('i4');u_,ix,inv=np.unique(Q,axis=0,return_index=True,return_inverse=True);np.savez('fz/michelle.npz',v=A_[ix].astype('f4'),i=inv.ravel()[tr_].astype('u4'),l=L);print('FZ michelle',len(u_),len(tr_)//3,round(time.time()-t0,1),flush=True)
    o.visible_camera=False;bo.is_shadow_catcher=True;B2=12.;W.S.render.resolution_x,W.S.render.resolution_y=256,int(256*(L+6)/B2);c=bpy.data.cameras.new('o');c.type='ORTHO';c.sensor_fit='HORIZONTAL';c.ortho_scale=B2;q=bpy.data.objects.new('o',c);W.S.collection.objects.link(q);q.location=(-2.,L/2,60);W.S.camera=q;c.clip_end=200;bild('fz/s_michelle.png',False,True)
