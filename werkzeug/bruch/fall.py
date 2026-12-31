# Bergsturz als Bildfolge (EXR mit Tiefe). VOR Bilder Ruhe und Risse, dann die Rechnung aus sturz.npz
import sys,os;sys.path.insert(0,'.')
from ort import *
import bonsai as BO
KAM=(.8,9.,1.5);ZIEL=(-.6,19.,9.4);MM=19;VOR=26;ENDE=128;FPS=24
D2=np.load('sturz.npz');nt=int(D2['nt']);PO,RO=D2['P'],D2['R'];tr=D2['tr'];n=PO.shape[1]
def pose(i,v):
    """Lage von Körper i im Bild v (kann gebrochen sein)"""
    f=v-VOR;t=f/FPS;a=max(0.,min(f,PO.shape[0]-1.001));k=int(a);u=a-k;p=PO[k,i]*(1-u)+PO[k+1,i]*u;q0,q1=RO[k,i],RO[k+1,i];q1=q1 if q0@q1>0 else -q1;q=q0*(1-u)+q1*u;q=q/np.linalg.norm(q)
    if i<nt and t<tr[i]:
        o=glatt(tr[i]-1.05,tr[i]+.02,np.array([t]))[0];r=np.random.default_rng(i);p=p+np.array([r.normal(0,.012),-.050-.05*r.random(),-.022])*o
    return p,q
# der letzte Brocken: springt aus dem Staub auf die Kamera zu
HB=[(94,(2.3,17.0,12.)),(107,(1.85,15.0,1.25)),(118,(1.35,12.0,1.1)),(128,(.86,9.15,1.62))]
def brocken(v):
    f=v-VOR
    if f<HB[0][0]:return (0,60,-20),(1,0,0,0)
    for (a,A),(b,B_) in zip(HB,HB[1:]):
        if f<=b or b==HB[-1][0]:
            u=min(1.,(f-a)/(b-a));T=(b-a)/FPS;A,B_=np.array(A),np.array(B_);p=A*(1-u)+B_*u;p[2]+=.5*9.81*T*T*u*(1-u);break
    w=(f-94)/FPS*5.2;q=Euler((w,w*.23,.4)).to_quaternion();return tuple(p),tuple(q)
class Fall:
    def __init__(s,w,h,spp,bewegung=True):
        W.neu(w,h,spp);O=bau(wandobj=False,baeume=True,kies=True,halde=True,gras=True);mf=O['fels'];NA=np.load('narbe.npz');nx,nz=int(NA['nx']),int(NA['nz']);wand_=netz('narbe',NA['V'],gitter(nz,nx),mf,False,attr={'ruh':NA['V'],'spalt':NA['sp'],'nr':NA['nr'],'frisch':NA['fr']});so,_=BO.sockel(mf)
        TE=np.load('teile.npz');C=D2['C'];s.o=[]
        for i in range(nt):V=TE['V%d'%i];s.o.append(netz('teil%d'%i,V-C[i],TE['F%d'%i],mf,False,attr={'ruh':V,'spalt':TE['sp%d'%i],'nr':TE['nr%d'%i],'frisch':TE['fr%d'%i]}))
        SF=[]
        for i in range(8):V,F=stein(i+90,4,14);SF.append(netz('sf%d'%i,V,F,mf,False,attr={'ruh':V*1.3+i*5.,'spalt':V[:,0]*0,'nr':V[:,0]*0+.3,'frisch':V[:,0]*0+1}))
        V,F=stein(99,6,15,(1.0,.9,.85),.07);br=netz('brocken',V*1.12,F,mf,False,attr={'ruh':V*1.12+7,'spalt':V[:,0]*0,'nr':V[:,0]*0+.3,'frisch':glatt(-.3,.4,fbm(V*1.2,3))})
        sonne(30,238);backe([wand_,so]+s.o+SF+[br]+O['steine'][:8]);backe([O['boden']],'boden')
        for o in bpy.data.objects:
            if o.name.startswith('halde_'):backe([o])
        sg,ix=D2['sg'],D2['ix'];kam=np.array(KAM);weg=set()
        for j in range(n-nt):
            i=nt+j;q=bpy.data.objects.new('st%d'%j,SF[ix[j]].data);W.S.collection.objects.link(q);q.scale=(sg[j]*1.05,)*3;s.o.append(q)
        for q in SF:W.S.collection.objects.unlink(q)
        for i in range(n):
            d=np.linalg.norm(PO[:ENDE+6,i]-kam,axis=1).min()
            if d<1.5+(sg[i-nt] if i>=nt else 1.6):weg.add(i)
        print('ausgeblendet',len(weg),flush=True);s.br=br;s.weg=weg
        t=time.time();vs=np.arange(0,VOR+ENDE+3)
        for i,o in enumerate(s.o+[br]):
            o.rotation_mode='QUATERNION'
            if i<n and i in weg:o.hide_render=True;continue
            ps=[pose(i,v) if i<n else brocken(v) for v in vs];act=bpy.data.actions.new('a%d'%i);o.animation_data_create();o.animation_data.action=act
            if hasattr(act,'fcurves') and not hasattr(act,'layers'):neu=lambda dp,k:act.fcurves.new(dp,index=k)
            else:
                sl=act.slots.new(id_type='OBJECT',name='o');o.animation_data.action_slot=sl;st=act.layers.new('l').strips.new(type='KEYFRAME');cb=st.channelbag(sl,ensure=True);neu=lambda dp,k:cb.fcurves.new(dp,index=k)
            def kurve_(dp,k,w,art='LINEAR'):
                fc=neu(dp,k);fc.keyframe_points.add(len(vs));co=np.empty(len(vs)*2,'f4');co[0::2]=vs;co[1::2]=w;fc.keyframe_points.foreach_set('co',co);fc.keyframe_points.foreach_set('interpolation',np.full(len(vs),{'CONSTANT':0,'LINEAR':1}[art],'i4'));fc.update()
            P=np.array([p for p,_ in ps]);Q=np.array([q for _,q in ps])
            if i<n:Q=Q[:,[3,0,1,2]]  # Bullet: x y z w
            for k in range(1,len(Q)):
                if Q[k]@Q[k-1]<0:Q[k]=-Q[k]
            for k in range(3):kurve_('location',k,P[:,k])
            for k in range(4):kurve_('rotation_quaternion',k,Q[:,k])
            if nt<=i<n:
                z=np.where(vs-VOR>=tr[i]*FPS,sg[i-nt]*1.05,1e-4)
                for k in range(3):kurve_('scale',k,z,'CONSTANT')
        print('Schlüssel',round(time.time()-t,1),flush=True);kamera(KAM,ZIEL,MM);r=W.S.render;r.use_motion_blur=bewegung;r.motion_blur_shutter=.5;W.S.view_layers[0].use_pass_z=True;schnell(spp);W.S.cycles.max_bounces=2
if __name__=='__main__':
    A=sys.argv;os.makedirs(A[5],exist_ok=True);Z=Fall(int(A[2]),int(A[3]),int(A[4]))
    for v in eval(A[1]):
        p='%s/%03d.exr'%(A[5],v)
        if os.path.exists(p):continue
        W.S.frame_set(v);bild(p,True)
