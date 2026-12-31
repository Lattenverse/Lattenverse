# Steine, Fichten, Gras und Streuung über Geometrieknoten
from welt import *
import welt as W
from rausch import *
def ico(n):
    import bmesh;b=bmesh.new();bmesh.ops.create_icosphere(b,subdivisions=n,radius=1);V=np.array([v.co[:] for v in b.verts]);F=np.array([[v.index for v in f.verts] for f in b.faces]);b.free();return V,F
def stein(seed,n=5,kanten=13,streck=(1,.8,.62),rau=.05):
    r=np.random.default_rng(seed);V,F=ico(n)
    for _ in range(kanten):
        d=r.normal(size=3);d/=np.linalg.norm(d);h=r.uniform(.52,.86);q=V@d;m=q>h;V[m]-=np.outer(q[m]-h,d)*.97
    V=V+fbm(V*1.3+seed*3.1,3)[:,None]*.13*V;N=V/np.linalg.norm(V,axis=1,keepdims=True);V=V+N*(fbm(V*5+seed,4,2.03,.55)[:,None]*rau+fbm(V*17+seed,3)[:,None]*rau*.3);return V*np.array(streck)*r.uniform(.85,1.15,3),F
def steinobj(name,mat,**k):
    V,F=stein(**k);o=netz(name,V,F,mat,False,attr={'ruh':V*1.7+k['seed']*9.,'spalt':V[:,0]*0,'nr':V[:,0]*0+(k['seed']*.37)%1});W.S.collection.objects.unlink(o);return o
_gn={}
def streu(name,objs,P,rot,sk,nr):
    """Kopien der Objekte auf Punkte: rot Eulerwinkel (n,3), sk (n,) oder (n,3), nr Index"""
    P=np.asarray(P,'f4');n=len(P);col=bpy.data.collections.new(name+'_c')
    for i,o in enumerate(objs):
        o.name='%s_%03d'%(name,i)
        if o.name not in col.objects:col.objects.link(o)
    m=bpy.data.meshes.new(name);m.vertices.add(n);m.vertices.foreach_set('co',P.ravel());sk=np.asarray(sk,'f4');sk=np.repeat(sk[:,None],3,1) if sk.ndim==1 else sk
    for a,v in (('rot',np.asarray(rot,'f4')),('sk',sk)):q=m.attributes.new(a,'FLOAT_VECTOR','POINT');q.data.foreach_set('vector',v.ravel())
    q=m.attributes.new('ix','INT','POINT');q.data.foreach_set('value',np.asarray(nr,'i4'));m.update();o=bpy.data.objects.new(name,m);W.S.collection.objects.link(o)
    g=bpy.data.node_groups.new(name,'GeometryNodeTree');g.interface.new_socket('G',in_out='INPUT',socket_type='NodeSocketGeometry');g.interface.new_socket('G',in_out='OUTPUT',socket_type='NodeSocketGeometry');N=g.nodes.new;L=g.links.new
    a=N('NodeGroupInput');z=N('NodeGroupOutput');ip=N('GeometryNodeInstanceOnPoints');ci=N('GeometryNodeCollectionInfo');ci.inputs['Collection'].default_value=col;ci.inputs['Separate Children'].default_value=True;ci.inputs['Reset Children'].default_value=True;ip.inputs['Pick Instance'].default_value=True
    def at(nm,t):q=N('GeometryNodeInputNamedAttribute');q.data_type=t;q.inputs[0].default_value=nm;return q.outputs[0]
    L(a.outputs[0],ip.inputs['Points']);L(ci.outputs[0],ip.inputs['Instance']);L(at('ix','INT'),ip.inputs['Instance Index']);er=N('FunctionNodeEulerToRotation');L(at('rot','FLOAT_VECTOR'),er.inputs[0]);L(er.outputs[0],ip.inputs['Rotation']);L(at('sk','FLOAT_VECTOR'),ip.inputs['Scale']);L(ip.outputs[0],z.inputs[0]);md=o.modifiers.new('g','NODES');md.node_group=g;return o
def nadelmat(name='nadel',hell=1.):
    m=M(name);q=m.n('ShaderNodeObjectInfo').outputs['Random'];c=m.mix(m.at('ton'),(.012*hell,.030*hell,.010*hell),(.050*hell,.085*hell,.022*hell));c=m.mix(m.ma('MULTIPLY',q,.5),c,(.03*hell,.045*hell,.012*hell));m.fertig(Base_Color=c,Roughness=.62,Specular_IOR_Level=.4);tr=m.n('ShaderNodeBsdfTranslucent',{0:m.mix(.5,c,(.10*hell,.15*hell,.02*hell))});mi=m.n('ShaderNodeMixShader',{0:.28});m.t.links.new(m.p.outputs[0],mi.inputs[1]);m.t.links.new(tr.outputs[0],mi.inputs[2]);m.t.links.new(mi.outputs[0],m.out.inputs[0]);return m.m
def rindenmat(name='rinde',c1=(.10,.07,.05),c2=(.22,.17,.13),sk=1.):
    m=M(name);p=pos_(m);a=m.rausch(p,9*sk,7,.65,1.,(1,1,.22));b=m.rausch(p,40*sk,5,.65);c=m.mix(m.r(a,.35,.65),c1,c2);c=m.mix(m.r(a,.42,.30),c,(.02,.014,.01));c=m.mix(m.r(m.rausch(p,3*sk,5),.58,.72,0,.5),c,(.10,.12,.06));return m.fertig(Base_Color=c,Roughness=.92,Specular_IOR_Level=.2,Normal=m.bump(b,.4,.004/sk,m.bump(a,1.,.03/sk)))
def roehre(P,R,n=8):
    P=np.asarray(P,float);T=np.gradient(P,axis=0);_l=np.linalg.norm(T,axis=1);_g=np.where(_l>1e-9)[0]
    if len(_g)<len(P):T=T[_g[np.argmin(np.abs(np.arange(len(P))[:,None]-_g[None]),1)]]
    T=T/(np.linalg.norm(T,axis=1,keepdims=True)+1e-9);u=np.cross(T[0],[0.31,.2,.93]);u/=np.linalg.norm(u);V=[]
    for p,t,r in zip(P,T,R):u=u-t*(u@t);u/=np.linalg.norm(u);w=np.cross(t,u);a=np.arange(n)*2*np.pi/n;V.append(p+r*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*w))
    V=np.concatenate(V);F=[]
    for i in range(len(P)-1):
        for j in range(n):F.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    return V,np.array(F)
def fichte(seed,h=20.,fein=1.):
    """Stamm und Zweige: ein Netz für Holz, eines für Nadeln (schmale Vierecke)"""
    r=np.random.default_rng(seed);z=np.linspace(0,h,24);ax=np.stack([np.sin(z*.13+seed)*.12,np.cos(z*.1)*.1,z],1);V,F=roehre(ax,.24*(1-z/h)**.8*(h/20)+.012,9);HV=[V];HF=[F];o=len(V);Q=[];TON=[];y=h*.10
    while y<h*.985:
        q=y/h;L=(1-q)**.82*h*.19*r.uniform(.8,1.12)+.12
        for k in range(r.integers(4,7)):
            a=r.uniform(0,2*np.pi);d=np.array([np.cos(a),np.sin(a),0]);s=np.linspace(0,1,7);l=L*r.uniform(.6,1.1);P=np.array([0,0,y+r.uniform(-.12,.12)])+np.outer(s*l,d);P[:,2]+=l*(-.42*s*(1-q*.9)+.22*s**2.6+ .25*q*s);v,f=roehre(P,.022*(1-s*.85)*(.5+l*.35),4);HV.append(v);HF.append(f+o);o+=len(v)
            nt=int(l*13*fein)+4;st=np.sort(r.uniform(.10,1,nt));B=np.stack([np.interp(st,s,P[:,i]) for i in range(3)],1);seite=np.array([-d[1],d[0],0])
            for b,t in zip(B,st):
                for sg in (-1,1):
                    e=d*r.uniform(.35,.8)+seite*sg*r.uniform(.6,1.)+np.array([0,0,r.uniform(-.75,-.05)]);e/=np.linalg.norm(e);le=(.16+.36*(1-t)*min(1,l/2))*r.uniform(.7,1.25);nn=np.cross(e,[0,0,1.]);nn/=np.linalg.norm(nn)+1e-6;up=np.cross(nn,e)
                    # Zweiglein: Nadelbüschel als schmale Dreiecke quer zum Trieb
                    m=int(9*fein)+4;u=np.linspace(.04,1,m)
                    for w in u:
                        c=b+e*le*w;wd=(.040+.02*r.random())*(1.15-w*.5);an=r.uniform(-1.2,1.2);x=(nn*np.cos(an)+up*np.sin(an));Q.append((c-x*wd-e*.012,c+e*.030,c+x*wd-e*.012,c-e*.016));TON.append(np.clip(.15+t*.5+r.normal(0,.18),0,1))
        y+=h*.0185*r.uniform(.8,1.2)*(1.15-q*.55)
    Q=np.array(Q);n=len(Q);return np.concatenate(HV),np.concatenate(HF),Q.reshape(-1,3),np.arange(n*4).reshape(n,4),np.repeat(TON,4)
def fichtenobj(seed,h,mr,mn,fein=1.):
    HV,HF,NV,NF,T=fichte(seed,h,fein);V=np.concatenate([HV,NV]);F=np.concatenate([HF,NF+len(HV)]);o=netz('fi%d'%seed,V,F,mr,True,attr={'ruh':V,'ton':np.concatenate([np.zeros(len(HV)),T])});o.data.materials.append(mn);o.data.polygons.foreach_set('material_index',np.concatenate([np.zeros(len(HF),'i4'),np.ones(len(NF),'i4')]));W.S.collection.objects.unlink(o);return o
def grasobj(seed,mat,n=70,h=.32,breit=.006,aus=.10):
    r=np.random.default_rng(seed);V=[];F=[];T=[]
    for i in range(n):
        a=r.uniform(0,2*np.pi);b=np.array([np.cos(a),np.sin(a)]);p=b*r.uniform(0,aus)*r.random();l=h*r.uniform(.45,1.15);k=r.uniform(.15,.95);s=np.linspace(0,1,6);P=np.stack([p[0]+b[0]*l*k*s**1.9,p[1]+b[1]*l*k*s**1.9,l*(s-.42*k*s**2.4)],1);q=np.array([-b[1],b[0],0]);w=breit*(1-s**1.6)*r.uniform(.6,1.3);o=len(V);V+=list(P-q*w[:,None])+list(P+q*w[:,None]);F+=[(o+j,o+j+1,o+7+j,o+6+j) for j in range(5)];T+=[r.random()]*12
    o=netz('gr%d'%seed,np.array(V),np.array(F),mat,True,attr={'ton':T});W.S.collection.objects.unlink(o);return o
def grasmat(name='gras',duerr=.9):
    m=M(name);t=m.at('ton');q=m.n('ShaderNodeObjectInfo').outputs['Random'];c=m.mix(t,(.05,.085,.018),(.14,.17,.045));c=m.mix(m.r(q,.45,.9,0,duerr),c,(.26,.20,.09));m.fertig(Base_Color=c,Roughness=.55,Specular_IOR_Level=.3);tr=m.n('ShaderNodeBsdfTranslucent',{0:c});mi=m.n('ShaderNodeMixShader',{0:.4});m.t.links.new(m.p.outputs[0],mi.inputs[1]);m.t.links.new(tr.outputs[0],mi.inputs[2]);m.t.links.new(mi.outputs[0],m.out.inputs[0]);return m.m
