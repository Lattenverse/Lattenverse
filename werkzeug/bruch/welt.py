# Gemeinsame Bausteine für Blender: Netze, Material, Himmel, Kamera, Rendern
import bpy,numpy as np,math,time,sys,os
from mathutils import Vector,Matrix,Euler
S=None
def neu(w=720,h=1080,spp=24):
    global S
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;S.render.engine='CYCLES';c=S.cycles;c.samples=spp;c.use_adaptive_sampling=False;c.use_denoising=True;c.denoiser='OPENIMAGEDENOISE';c.denoising_input_passes='RGB_ALBEDO_NORMAL';c.denoising_prefilter='FAST';c.max_bounces=5;c.diffuse_bounces=3;c.glossy_bounces=3;c.transmission_bounces=4;c.transparent_max_bounces=12;c.volume_bounces=0;c.sample_clamp_indirect=4;c.caustics_reflective=False;c.caustics_refractive=False
    S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=100;S.render.threads_mode='FIXED';S.render.threads=2;S.render.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast' if 'AgX - Medium High Contrast' in [i.name for i in S.view_settings.bl_rna.properties['look'].enum_items] else 'None';S.render.fps=24;return S
def netz(name,V,F,mat=None,glatt=True,attr=None,uv=None):
    m=bpy.data.meshes.new(name);V=np.asarray(V,'f4');F=np.asarray(F,'i4');k=F.shape[1]
    m.vertices.add(len(V));m.vertices.foreach_set('co',V.ravel());m.loops.add(F.size);m.loops.foreach_set('vertex_index',F.ravel());m.polygons.add(len(F));m.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype='i4'))
    if glatt:m.polygons.foreach_set('use_smooth',np.ones(len(F),bool))
    for n,a in (attr or {}).items():
        a=np.asarray(a,'f4')
        if a.ndim==1:q=m.attributes.new(n,'FLOAT','POINT');q.data.foreach_set('value',a)
        else:q=m.attributes.new(n,'FLOAT_VECTOR','POINT');q.data.foreach_set('vector',a[:,:3].ravel())
    if uv is not None:q=m.uv_layers.new(name='uv');q.data.foreach_set('uv',np.asarray(uv,'f4')[F.ravel()].ravel())
    m.update();m.validate();o=bpy.data.objects.new(name,m);S.collection.objects.link(o)
    if mat:m.materials.append(mat)
    return o
def gitter(nz,nx,o=0):
    i=np.arange((nz-1)*nx).reshape(nz-1,nx)[:,:-1].ravel()+o;return np.stack([i,i+1,i+nx+1,i+nx],1)
class M:
    """Kleiner Helfer für Materialknoten"""
    def __init__(s,name):s.m=bpy.data.materials.new(name);s.m.use_nodes=True;s.t=s.m.node_tree;s.t.nodes.clear();s.out=s.n('ShaderNodeOutputMaterial')
    def n(s,typ,ein={},**k):
        q=s.t.nodes.new(typ)
        for a,b in k.items():setattr(q,a,b)
        for a,b in ein.items():s.set(q,a,b)
        return q
    def set(s,q,a,b):
        e=q.inputs[a]
        if isinstance(b,bpy.types.NodeSocket):s.t.links.new(b,e)
        elif isinstance(b,bpy.types.Node):s.t.links.new(b.outputs[0],e)
        else:e.default_value=b
    def rgb(s,c):return (*c,1) if len(c)==3 else c
    def mix(s,f,a,b,art='MIX'):
        q=s.n('ShaderNodeMix',data_type='RGBA',blend_type=art,clamp_factor=True)
        for i,v in ((0,f),(6,a),(7,b)):s.set(q,i,s.rgb(v) if isinstance(v,(tuple,list)) else v)
        return q.outputs[2]
    def r(s,x,a,b,c=0.,d=1.,glatt=True):q=s.n('ShaderNodeMapRange',interpolation_type='SMOOTHSTEP' if glatt else 'LINEAR');[s.set(q,i,v) for i,v in enumerate((x,a,b,c,d))];return q.outputs[0]
    def ma(s,op,a,b=0.,c=None):
        q=s.n('ShaderNodeMath',operation=op);s.set(q,0,a);s.set(q,1,b)
        if c is not None:s.set(q,2,c)
        return q.outputs[0]
    def at(s,n,vek=False):q=s.n('ShaderNodeAttribute',attribute_name=n);return q.outputs['Vector' if vek else 'Fac']
    def rausch(s,v,sk,det=6.,rau=.55,verz=0.,skal=(1,1,1)):
        if skal!=(1,1,1):v=s.n('ShaderNodeVectorMath',{0:v,1:skal},operation='MULTIPLY').outputs[0]
        q=s.n('ShaderNodeTexNoise',{'Vector':v,'Scale':sk,'Detail':det,'Roughness':rau,'Distortion':verz});return q.outputs[0]
    def bump(s,h,st,ab,n=None):q=s.n('ShaderNodeBump',{'Height':h,'Strength':st,'Distance':ab});(n is not None) and s.set(q,'Normal',n);return q.outputs[0]
    def fertig(s,**k):q=s.n('ShaderNodeBsdfPrincipled');[s.set(q,a.replace('_',' '),s.rgb(b) if isinstance(b,(tuple,list)) and len(b)==3 and 'Radius' not in a else b) for a,b in k.items()];s.t.links.new(q.outputs[0],s.out.inputs[0]);s.p=q;return s.m
def pos_(m,name='ruh'):  # Ruhelage: Muster bleibt am Stein, auch wenn er fällt
    return m.at(name,True)
def felsmat(name='fels',frisch=False):
    m=M(name);p=pos_(m);sp=m.at('spalt');nr=m.at('nr');z=m.n('ShaderNodeSeparateXYZ',{0:p}).outputs[2]
    g=m.rausch(p,.23,5,.6,.6);f=m.rausch(p,1.7,8,.62,.4);k=m.rausch(p,9,8,.68);s=m.rausch(p,60,5,.7)
    schicht=m.rausch(p,1.,7,.62,.9,(.10,.10,2.1))
    c=m.mix(m.r(g,.35,.65),(.235,.215,.165),(.345,.315,.245));c=m.mix(m.r(schicht,.42,.62,0,.8),c,(.44,.385,.275));c=m.mix(m.r(nr,0,1,-.1,.55,False),c,(.20,.205,.175));c=m.mix(m.r(m.rausch(p,.55,6,.65,1.2,(1,1,1.6)),.56,.70,0,.75),c,(.36,.215,.10))
    c=m.mix(m.r(f,.3,.75,.0,.55),c,(.50,.455,.36));c=m.mix(m.r(k,.35,.7,.55,0),c,(.10,.095,.08));c=m.mix(m.r(s,.3,.7,.28,0),c,(.09,.085,.075))
    if not frisch:
        st=m.rausch(p,1,7,.6,.5,(1.05,.6,.055));lauf=m.r(st,.55,.72);c=m.mix(m.ma('MULTIPLY',lauf,.72),c,(.055,.055,.048))
        n=m.n('ShaderNodeSeparateXYZ',{0:m.n('ShaderNodeNewGeometry').outputs['Normal']}).outputs[2];moos=m.ma('MULTIPLY',m.r(m.ma('ADD',m.ma('MULTIPLY',n,.55),m.rausch(p,2.2,7,.65)),.70,.98),m.r(m.rausch(p,.12,3),.40,.62));c=m.mix(m.ma('MULTIPLY',moos,.85),c,m.mix(k,(.035,.055,.012),(.10,.125,.03)))
        fl=m.r(m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':3.1,'Randomness':1.}).outputs[0],.05,.16,.5,0);c=m.mix(m.ma('MULTIPLY',fl,m.r(f,.5,.6)),c,(.52,.52,.44))
    neu=m.mix(m.r(f,.3,.7),(.34,.295,.215),(.52,.455,.335));neu=m.mix(m.r(k,.35,.7,.5,0),neu,(.13,.11,.085));neu=m.mix(m.r(m.rausch(p,.8,5),.55,.68,0,.7),neu,(.40,.25,.12));c=m.mix(m.at('frisch'),c,neu)
    c=m.mix(m.ma('MULTIPLY',sp,.80),c,(.022,.02,.017))
    ri=m.n('ShaderNodeTexVoronoi',{'Vector':m.n('ShaderNodeVectorMath',{0:p,1:m.n('ShaderNodeVectorMath',{0:m.n('ShaderNodeTexNoise',{'Vector':p,'Scale':1.6,'Detail':5.}).outputs[1],1:(.55,.55,.55)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0],'Scale':1.15},feature='DISTANCE_TO_EDGE').outputs[0];rm=m.ma('MULTIPLY',m.r(ri,0,.018,1,0),m.r(g,.42,.6));c=m.mix(m.ma('MULTIPLY',rm,.7),c,(.03,.028,.024))
    N=m.bump(m.ma('SUBTRACT',m.ma('ADD',m.ma('MULTIPLY',k,.7),m.ma('MULTIPLY',f,1.)),m.ma('MULTIPLY',rm,.5)),.9,.09);N=m.bump(m.rausch(p,34,7,.72),.75,.014,N);N=m.bump(s,.5,.004,N)
    return m.fertig(Base_Color=c,Roughness=m.r(k,.2,.8,.98,.72),Specular_IOR_Level=.35,Normal=N)
def sonne(hoehe=27,richt=205,st=11,himmel=.75,groesse=.6):
    """richt: Himmelsrichtung, aus der das Licht kommt (Grad, 0 = +Y, im Uhrzeigersinn)"""
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;t=w.node_tree;t.nodes.clear();sk=t.nodes.new('ShaderNodeTexSky');sk.sky_type='MULTIPLE_SCATTERING' if 'MULTIPLE_SCATTERING' in sk.bl_rna.properties['sky_type'].enum_items.keys() else 'NISHITA';sk.sun_disc=False;sk.sun_elevation=math.radians(hoehe);sk.sun_rotation=math.radians(richt);sk.altitude=500;b=t.nodes.new('ShaderNodeBackground');b.inputs[1].default_value=himmel*.16;o=t.nodes.new('ShaderNodeOutputWorld');t.links.new(sk.outputs[0],b.inputs[0]);t.links.new(b.outputs[0],o.inputs[0])
    l=bpy.data.lights.new('sonne','SUN');l.energy=st;l.angle=math.radians(groesse);l.color=(1,.80,.56);q=bpy.data.objects.new('sonne',l);S.collection.objects.link(q);a=math.radians(richt);d=Vector((math.sin(a)*math.cos(math.radians(hoehe)),math.cos(a)*math.cos(math.radians(hoehe)),math.sin(math.radians(hoehe))));q.rotation_euler=d.to_track_quat('Z','Y').to_euler();return d
def kamera(p,ziel,mm=28,roll=0,blende=None,fokus=None,sensor=36):
    c=bpy.data.cameras.new('k');c.lens=mm;c.sensor_fit='VERTICAL';c.sensor_height=sensor;c.sensor_width=sensor;c.clip_end=40000;c.clip_start=.02;o=bpy.data.objects.new('k',c);S.collection.objects.link(o);S.camera=o;o.location=p;o.rotation_euler=((Vector(ziel)-Vector(p)).to_track_quat('-Z','Y')@Euler((0,0,math.radians(roll))).to_quaternion()).to_euler()
    if blende:c.dof.use_dof=True;c.dof.aperture_fstop=blende;c.dof.focus_distance=fokus or (Vector(ziel)-Vector(p)).length
    return o
def bild(pfad,exr=False,alpha=False,codec='DWAA',tief='16'):
    t=time.time();im=S.render.image_settings
    if exr:
        if hasattr(im,'media_type'):im.media_type='MULTI_LAYER_IMAGE'
        im.file_format='OPEN_EXR_MULTILAYER';im.color_depth=tief;im.exr_codec=codec
    else:im.file_format='PNG';im.color_mode='RGBA' if alpha else 'RGB';im.color_depth='16'
    S.render.film_transparent=alpha;S.render.filepath=pfad;bpy.ops.render.render(write_still=True);print('BILD',os.path.basename(pfad),round(time.time()-t,1),'s',flush=True)
_bil={}
def billig(art='fels'):
    """Material mit vorgerechneter Farbe (Attribut col) und nur einer Unebenheit: halbe Rechenzeit"""
    if art in _bil and _bil[art] in list(bpy.data.materials):return _bil[art]
    m=M('b_'+art);p=pos_(m);s=dict(fels=(13,.045,1.),boden=(24,.02,.8),wurzel=(60,.003,.6))[art];_bil[art]=m.fertig(Base_Color=m.n('ShaderNodeAttribute',attribute_name='col').outputs['Color'],Roughness=.88,Specular_IOR_Level=.3,Normal=m.bump(m.rausch(p,s[0],5,.7),s[2],s[1]));return _bil[art]
def backe(obs,art='fels'):
    """Grundfarbe aller Körper in einem Zug in ein Eckpunkt-Attribut rechnen (ein einziges Sammelnetz)"""
    t=time.time();sp,dn=S.cycles.samples,S.cycles.use_denoising;S.cycles.samples=1;S.cycles.use_denoising=False;Vs=[];L=[];St=[];A={};nv=nl=0;gr=[]
    for o in obs:
        m=o.data;n=len(m.vertices);k=len(m.loops);v=np.empty(n*3,'f4');m.vertices.foreach_get('co',v);l=np.empty(k,'i4');m.loops.foreach_get('vertex_index',l);p=np.empty(len(m.polygons),'i4');m.polygons.foreach_get('loop_start',p);Vs.append(v);L.append(l+nv);St.append(p+nl);nv+=n;nl+=k;gr.append(n)
        for a in m.attributes:
            if a.domain!='POINT' or a.name in('position','col') or a.name.startswith('.'):continue
            d=3 if a.data_type=='FLOAT_VECTOR' else 1 if a.data_type=='FLOAT' else 0
            if d:x=np.empty(n*d,'f4');a.data.foreach_get('vector' if d==3 else 'value',x);A.setdefault(a.name,{'d':d,'t':{}})['t'][len(gr)-1]=x
    m=bpy.data.meshes.new('sammel');V=np.concatenate(Vs);L=np.concatenate(L);St=np.concatenate(St);m.vertices.add(nv);m.vertices.foreach_set('co',V);m.loops.add(nl);m.loops.foreach_set('vertex_index',L);m.polygons.add(len(St));m.polygons.foreach_set('loop_start',St);m.polygons.foreach_set('use_smooth',np.ones(len(St),bool))
    for n,a in A.items():
        q=m.attributes.new(n,'FLOAT_VECTOR' if a['d']==3 else 'FLOAT','POINT');q.data.foreach_set('vector' if a['d']==3 else 'value',np.concatenate([a['t'].get(i,np.zeros(g*a['d'],'f4')) for i,g in enumerate(gr)]))
    import hashlib;k_=hashlib.md5((art+str(gr)+str([round(float(np.abs(q['t'][min(q['t'])]).sum()),2) for q in A.values()])).encode()).hexdigest()[:12];os.makedirs('back',exist_ok=True);k_='back/%s.npy'%k_
    if not os.path.exists(k_):
        m.update();m.materials.append(obs[0].data.materials[0]);o=bpy.data.objects.new('sammel',m);S.collection.objects.link(o);aus=[q for q in S.objects if q is not o and not q.hide_render]
        for q in aus:q.hide_render=True
        a=m.color_attributes.new('col','FLOAT_COLOR','POINT');m.color_attributes.active_color=a;m.color_attributes.render_color_index=m.color_attributes.find('col');bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.bake(type='DIFFUSE',pass_filter={'COLOR'},target='VERTEX_COLORS',margin=0)
        C=np.empty(nv*4,'f4');m.color_attributes['col'].data.foreach_get('color',C);np.save(k_,C.astype('f2'));bpy.data.objects.remove(o)
        for q in aus:q.hide_render=False
    C=np.load(k_).astype('f4').reshape(-1,4);bpy.data.meshes.remove(m)
    i=0
    for o,g in zip(obs,gr):q=o.data.color_attributes.new('col','FLOAT_COLOR','POINT');q.data.foreach_set('color',C[i:i+g].ravel());o.data.color_attributes.render_color_index=o.data.color_attributes.find('col');i+=g;o.data.materials[0]=billig(art)
    S.cycles.samples,S.cycles.use_denoising=sp,dn;print('gebacken',len(obs),round(time.time()-t,1),'s',C[:,:3].mean(0).round(3),flush=True)
def schnell(spp=8):c=S.cycles;c.samples=spp;c.max_bounces=3;c.diffuse_bounces=2;c.glossy_bounces=1;c.transmission_bounces=2;c.sample_clamp_indirect=3
_tm={}
def tiefenbild(pfad,**k):
    """Zweiter Durchgang: Tiefe entlang der Blickachse als Leuchtfarbe (0 = Himmel)"""
    v=S.view_layers[0]
    if 't' not in _tm or _tm['t'] not in list(bpy.data.materials):m=M('tiefe');e=m.n('ShaderNodeEmission',{'Color':m.n('ShaderNodeCameraData').outputs['View Z Depth'],'Strength':1.});m.t.links.new(e.outputs[0],m.out.inputs[0]);_tm['t']=m.m
    alt=(S.cycles.samples,S.cycles.use_denoising,S.render.use_motion_blur,S.cycles.filter_width,S.camera.data.dof.use_dof,S.cycles.max_bounces,S.world);v.material_override=_tm['t'];S.cycles.samples=1;S.cycles.use_denoising=False;S.render.use_motion_blur=False;S.cycles.filter_width=.01;S.camera.data.dof.use_dof=False;S.cycles.max_bounces=0
    w=bpy.data.worlds.new('leer');S.world=w;w.use_nodes=True;b=w.node_tree.nodes.get('Background');b and setattr(b.inputs[1],'default_value',0.)
    bild(pfad,True,codec='ZIP',tief='32');v.material_override=None;S.cycles.samples,S.cycles.use_denoising,S.render.use_motion_blur,S.cycles.filter_width,S.camera.data.dof.use_dof,S.cycles.max_bounces,S.world=alt
