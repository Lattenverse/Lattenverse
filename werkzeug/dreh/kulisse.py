# Kulissen: Geometrie aus Flächen mit eigener Licht-UV, Licht in drei Gruppen mit Cycles gebacken
import bpy,numpy as np,json,sys,math,time,gzip
from mathutils import Vector
GR=json.load(open('./graffiti.json'))
# Materialien: 0 Leuchte 1 Asphalt 2 Beton 3 Metall lackiert 4 Kachel 5 Glas 6 Sandstein 7 Stahl 8 Bild (Atlas) 9 Bodenplatten 10 Schwarz 11 Fenster innen 12 Schotter 13 Holz
class Satz:
    def __init__(s):s.P=[];s.F=[];s.U=[];s.K=[];s.M=[];s.C=[];s.G=[];s.n=0;s.l=[]
    def fl(s,fn,nu,nv,lu,lv,mat,farbe=(1,1,1),gr=0,dichte=1.,uv=None,lm=True):
        u,v=np.meshgrid(np.linspace(0,1,nu+1),np.linspace(0,1,nv+1),indexing='ij');u=u.ravel();v=v.ravel();P=np.asarray(fn(u,v),float);F=[]
        for i in range(nu):
            for k in range(nv):a=i*(nv+1)+k;b=a+nv+1;F+=[(a,b,b+1),(a,b+1,a+1)]
        U=np.stack([u*lu,v*lv],1) if uv is None else np.stack([uv[0]+(uv[2]-uv[0])*u,uv[1]+(uv[3]-uv[1])*v],1)
        s.P.append(P);s.F.append(np.array(F)+s.n);s.U.append(U);s.K.append((lu,lv,dichte if lm else 0,np.stack([u,v],1)));s.M.append(np.full(len(P),mat));s.C.append(np.tile(farbe,(len(P),1)));s.G.append(np.full(len(P),gr));s.n+=len(P)
    def ebene(s,a,b,c,mat,farbe=(1,1,1),nu=1,nv=1,**k):  # a Ecke, b-a Breite, c-a Höhe; Normale = (b-a)x(c-a)
        a,b,c=map(lambda x:np.asarray(x,float),(a,b,c));s.fl(lambda u,v:a+u[:,None]*(b-a)+v[:,None]*(c-a),nu,nv,np.linalg.norm(b-a),np.linalg.norm(c-a),mat,farbe,**k)
    def kiste(s,m,g,mat,farbe=(1,1,1),seiten='xXyYzZ',**k):
        x,y,z=m;a,b,c=np.array(g)/2;E=s.ebene
        if 'X' in seiten:E((x+a,y-b,z+c),(x+a,y-b,z-c),(x+a,y+b,z+c),mat,farbe,**k)
        if 'x' in seiten:E((x-a,y-b,z-c),(x-a,y-b,z+c),(x-a,y+b,z-c),mat,farbe,**k)
        if 'Z' in seiten:E((x-a,y-b,z+c),(x+a,y-b,z+c),(x-a,y+b,z+c),mat,farbe,**k)
        if 'z' in seiten:E((x+a,y-b,z-c),(x-a,y-b,z-c),(x+a,y+b,z-c),mat,farbe,**k)
        if 'Y' in seiten:E((x-a,y+b,z+c),(x+a,y+b,z+c),(x-a,y+b,z-c),mat,farbe,**k)
        if 'y' in seiten:E((x-a,y-b,z-c),(x+a,y-b,z-c),(x-a,y-b,z+c),mat,farbe,**k)
    def zyl(s,p,q,r,mat,farbe=(1,1,1),n=14,r2=None,deckel=False,**k):
        p,q=np.asarray(p,float),np.asarray(q,float);t=q-p;L=np.linalg.norm(t);t/=L;u0=np.cross(t,[0,0,1.] if abs(t[2])<.9 else [1.,0,0]);u0/=np.linalg.norm(u0);w=np.cross(t,u0);r2=r if r2 is None else r2
        s.fl(lambda u,v:p+v[:,None]*L*t+(r+(r2-r)*v)[:,None]*(np.cos(u*2*np.pi)[:,None]*u0+np.sin(u*2*np.pi)[:,None]*w),n,1,2*np.pi*r,L,mat,farbe,**k)
        if deckel:s.fl(lambda u,v:q+(v*r2)[:,None]*(np.cos(-u*2*np.pi)[:,None]*u0+np.sin(-u*2*np.pi)[:,None]*w),n,1,2*np.pi*r2*.5,r2,mat,farbe,**k)
    def bild(s,a,b,c,name,hell=1.,gr=0,mat=8):e=GR[name];s.ebene(a,b,c,mat,(hell,)*3,gr=gr,uv=e,dichte=.6)
    def licht(s,p,ziel,gr,watt,gb,gh=None,form='RECT'):s.l.append((p,ziel,gr,watt,gb,gh or gb))
def packen(S,N=2048,rand=2):
    ks=[(i,k) for i,k in enumerate(S.K)];lo,hi=1.,400.
    def versuch(d):
        R=[]
        for i,(lu,lv,q,_) in ks:
            if q==0:R.append((i,2,2,0));continue
            w,h=max(2,int(math.ceil(lu*d*q)))+rand*2,max(2,int(math.ceil(lv*d*q)))+rand*2;R.append((i,w,h,0) if w>=h else (i,h,w,1))
        R.sort(key=lambda r:(-r[2],-r[1]));x=y=zh=0;o={}
        for i,w,h,dr in R:
            if w>N:return None
            if x+w>N:y+=zh;x=0;zh=0
            if y+h>N:return None
            o[i]=(x,y,w,h,dr);x+=w;zh=max(zh,h)
        return o
    for _ in range(22):
        m=(lo+hi)/2
        if versuch(m):lo=m
        else:hi=m
    o=versuch(lo);L=[]
    for i,(lu,lv,q,uv) in ks:x,y,w,h,dr=o[i];t=uv[:,::-1] if dr else uv;L.append(np.stack([x+rand+t[:,0]*(w-2*rand),y+rand+t[:,1]*(h-2*rand)],1)/N)
    print('Lichtkarte',round(lo,1),'Pixel/m',flush=True);return np.vstack(L)
zb=lambda V:np.stack([V[:,0],-V[:,2],V[:,1]],1)
def backen(S,name,N=2048,spp=96,EM=(4,4,4),welt=.02,albedo={1:.10,2:.42,3:.35,4:.72,5:.05,6:.45,7:.4,8:.4,9:.38,10:.04,11:.3,12:.2,13:.3,0:.8}):
    P=np.vstack(S.P);F=np.vstack(S.F);LM=packen(S,N);M=np.concatenate(S.M);C=np.vstack(S.C);G=np.concatenate(S.G);U=np.vstack(S.U)
    bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.device='CPU';sc.cycles.samples=spp;sc.cycles.max_bounces=6;sc.cycles.diffuse_bounces=5;sc.cycles.use_adaptive_sampling=False;sc.render.threads_mode='AUTO'
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
    m=bpy.data.meshes.new('s');m.from_pydata(zb(P).tolist(),[],F.tolist());uvl=m.uv_layers.new(name='LM');uvl.data.foreach_set('uv',LM[F.ravel()].ravel());ca=m.color_attributes.new('f','FLOAT_COLOR','POINT');alb=np.array([albedo[int(x)] for x in M]);ca.data.foreach_set('color',np.hstack([np.clip(C*alb[:,None],0,.9),np.ones((len(P),1))]).ravel())
    o=bpy.data.objects.new('s',m);sc.collection.objects.link(o);bpy.context.view_layer.objects.active=o;o.select_set(True);im=bpy.data.images.new('b',N,N,float_buffer=True,is_data=True)
    # Materialien: Leuchten je Gruppe, sonst Farbe
    fm=M[F[:,0]];fg=G[F[:,0]];fc=C[F[:,0]].max(1);idx=np.where(fm==0,1+fg,np.where((fm==11)|((fm==8)&(fc>1.2)),5+fg,0)).astype(int);mats=[]
    for k in range(9):
        t=bpy.data.materials.new('m%d'%k);t.use_nodes=True;nt=t.node_tree;b=nt.nodes['Principled BSDF'];b.inputs['Roughness'].default_value=.8;b.inputs['Specular IOR Level'].default_value=.2;a=nt.nodes.new('ShaderNodeVertexColor');a.layer_name='f';nt.links.new(a.outputs[0],b.inputs['Base Color']);ti=nt.nodes.new('ShaderNodeTexImage');ti.image=im;nt.nodes.active=ti;m.materials.append(t);mats.append((b,a,nt))
    m.polygons.foreach_set('material_index',idx.tolist());m.update();LI=[]
    for p,z,g,wa,gb,gh in S.l:
        d=bpy.data.lights.new('l','AREA');d.shape='RECTANGLE';d.size=gb;d.size_y=gh;d.energy=wa;q=bpy.data.objects.new('l',d);sc.collection.objects.link(q);a=np.array([p,z],float);a=zb(a);q.location=a[0];q.rotation_euler=(Vector(a[1])-Vector(a[0])).to_track_quat('-Z','Y').to_euler();LI.append((q,g))
    AUS=[]
    for g in range(3):
        t=time.time()
        for k in range(1,5):
            b,a,nt=mats[k];b.inputs['Emission Color'].default_value=(1,1,1,1);b.inputs['Emission Strength'].default_value=EM[g] if k-1==g else 0
            b,a,nt=mats[k+4];b.inputs['Emission Color'].default_value=(1,1,1,1);b.inputs['Emission Strength'].default_value=(2.2 if name!='vorplatz' else 3.5) if k-1==g else 0
        for q,gg in LI:q.hide_render=gg!=g
        w.node_tree.nodes['Background'].inputs[0].default_value=(welt,welt,welt,1) if g==0 else (0,0,0,1)
        bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=3,use_clear=True);x=np.empty(N*N*4,np.float32);im.pixels.foreach_get(x);AUS.append(x.reshape(N,N,4)[...,0].copy());print(name,'Gruppe',g,round(time.time()-t),'s Mittel',AUS[-1].mean(),np.percentile(AUS[-1],[50,95,99.5]).round(3),flush=True)
    # Umgebungslicht in der Mitte der Szene je Gruppe (Rundumbild für Spiegelungen und Figurenlicht)
    np.savez('./b_%s.npz'%name,L=np.array(AUS),P=P,F=F,U=U,LM=LM,M=M,C=C,G=G);return AUS
def rundum(S,name,punkt,mats_licht=None,B=256):
    pass
