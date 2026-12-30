import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import bpy,sys,time,math,numpy as np
from mathutils import Vector
sys.path.insert(0,ORT)
import stadt
TX=1.12;T0,T1=-.034,.300
def kamera(S,w):
    c=bpy.data.cameras.new('k');c.sensor_width=36;c.lens=36/(2*TX);c.shift_y=(T0+T1)/2/(2*TX);c.clip_end=60000;c.clip_start=5;o=bpy.data.objects.new('k',c);o.location=(0,0,6);o.rotation_euler=(math.pi/2,0,0);S.collection.objects.link(o);S.camera=o;S.render.resolution_x=w;S.render.resolution_y=int(round(w*(T1-T0)/(2*TX)));S.render.resolution_percentage=100
def einstellen(S,spp):
    S.render.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=spp;C.use_adaptive_sampling=True;C.adaptive_threshold=.012;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=6;C.diffuse_bounces=3;C.glossy_bounces=3;C.sample_clamp_indirect=4;C.use_light_tree=True;S.render.threads_mode='AUTO';S.view_settings.view_transform='Standard';S.view_settings.look='None';S.render.use_persistent_data=True;S.render.film_transparent=True;bpy.data.objects['wasser'].visible_camera=False;S.render.image_settings.file_format='OPEN_EXR';S.render.image_settings.color_depth='16';S.render.image_settings.color_mode='RGBA'
def welt(S,f,s):
    w=S.world or bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;b=[n for n in w.node_tree.nodes if n.type=='BACKGROUND'][0];b.inputs[0].default_value=(*f,1);b.inputs[1].default_value=s
GL={}
def glut(an):
    for m in bpy.data.materials:
        if not m.use_nodes:continue
        for n in m.node_tree.nodes:
            if n.type!='BSDF_PRINCIPLED':continue
            e=n.inputs['Emission Strength'];k=(m.name,n.name)
            if k not in GL:GL[k]=(e.links[0].from_socket if e.is_linked else None,e.default_value)
            q,v=GL[k]
            if an:
                if q and not e.is_linked:m.node_tree.links.new(q,e)
                e.default_value=v
            else:
                if e.is_linked:m.node_tree.links.remove(e.links[0])
                e.default_value=0
def lampen(S):
    ge=bpy.data.collections.new('nur_gel');ge.objects.link(bpy.data.objects['gelaende']);R={}
    def sonne(n,v,st,f=(1,1,1),nur=True,w=.05):
        l=bpy.data.lights.new(n,'SUN');l.energy=st;l.color=f;l.angle=w;o=bpy.data.objects.new(n,l);o.rotation_euler=Vector(v).to_track_quat('-Z','Y').to_euler();S.collection.objects.link(o)
        if nur:o.light_linking.receiver_collection=ge
        R[n]=o
    sonne('mond',(.74,.40,-.54),.16,(.62,.74,1),False,.01)
    for n,x,v in (('L',-150,(.72,.60,-.42)),('C',0,(.08,.86,-.52)),('R',150,(-.72,.60,-.42))):
        l=bpy.data.lights.new('p'+n,'POINT');l.energy=5.2e6;l.shadow_soft_size=30;o=bpy.data.objects.new('p'+n,l);o.location=(x,405,212);S.collection.objects.link(o);R['p'+n]=o;sonne('s'+n,v,1.5,w=.12)
    return R
def schalte(S,R,was):
    for o in S.objects:
        if o.type!='LIGHT':continue
        n=o.name;an={'amb':n=='mond','stadt':n.startswith('stadt_'),'L':n in('pL','sL'),'C':n in('pC','sC'),'R':n in('pR','sR'),'tag':n=='mond'}[was];o.hide_render=not an
    glut(was=='stadt');welt(S,(.32,.45,.95) if was=='amb' else (.6,.75,1),.045 if was=='amb' else .5 if was=='tag' else 0);R['mond'].data.energy=3. if was=='tag' else .16
if __name__=='__main__':
    a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:];w=int(a[0]);spp=int(a[1]);was=a[2].split(',');pre=a[3];bor=[float(x) for x in a[4].split(',')] if len(a)>4 else None
    t=time.time();S=stadt.baue();kamera(S,w);einstellen(S,spp);R=lampen(S);print('Aufbau',time.time()-t,flush=True)
    if bor:S.render.use_border=True;S.render.use_crop_to_border=True;S.render.border_min_x,S.render.border_max_x=[(x+TX)/(2*TX) for x in bor[:2]];S.render.border_min_y,S.render.border_max_y=[(y-T0)/(T1-T0) for y in bor[2:]]
    if 'z' in was:
        was.remove('z');S.view_layers[0].use_pass_z=True;I=S.render.image_settings;I.media_type='MULTI_LAYER_IMAGE';I.file_format='OPEN_EXR_MULTILAYER';I.color_depth='32';p,c,dn=S.render.resolution_percentage,S.cycles.samples,S.cycles.use_denoising;S.cycles.samples=4;S.cycles.use_denoising=False;S.render.resolution_percentage=int(round(340000/w));schalte(S,R,'amb');S.render.filepath=ORT+'%s_z.exr'%pre;bpy.ops.render.render(write_still=True);S.render.resolution_percentage=p;S.cycles.samples=c;S.cycles.use_denoising=dn;I.media_type='IMAGE';I.file_format='OPEN_EXR';I.color_depth='16';S.view_layers[0].use_pass_z=False;print('z',flush=True)
    for q in was:
        S.cycles.samples=spp*2 if q=='stadt' else spp
        t=time.time();schalte(S,R,q);S.render.filepath=ORT+'%s_%s.exr'%(pre,q);bpy.ops.render.render(write_still=True);print(q,time.time()-t,flush=True)
