# Drehteller: jede Art 36 Bilder zu 10 Grad, mit Deckkraft; Schieferteller dreht mit
import sys;from arten import *
from spital import glattmat
def bohne(P,g=.0052,seed=0):
    V,F=ico(4);V=V.copy();V[:,2]*=.62;V[:,1]*=.72;V[:,2]=np.where(V[:,2]>0,V[:,2]-.55*np.exp(-(V[:,1]/.10)**2)*(V[:,2]>.1),V[:,2]);m=M('bohne%d'%seed);p=pos_(m);k=m.rausch(p,8,5);return netz('bohne',V*g+np.array(P)+[0,0,g*.6],F,m.fertig(Base_Color=m.mix(k,(.045,.018,.008),(.11,.048,.022)),Roughness=.34,Coat_Weight=.3),True,attr={'ruh':V+seed})
def szene(i,w=540,h=675,spp=8):
    W.neu(w,h,spp);c=W.S.cycles;c.max_bounces=7 if i==23 else 5;c.diffuse_bounces=3;c.transparent_max_bounces=8;c.transmission_bounces=6 if i==23 else 3;e=art(i);a,b=masse(e);br=max(b[0]-a[0],b[1]-a[1],.02);H=b[2];r=max(br*.46,.028);sf=M('teller');p=pos_(sf);k=sf.rausch(p,9/max(.2,br),8,.7);l=sf.rausch(p,2,6,.6,.8,(1,1,9));sm=sf.fertig(Base_Color=sf.mix(sf.r(k,.3,.7),(.028,.031,.035),(.085,.090,.095)),Roughness=.55,Normal=sf.bump(k,.6,.003*br));d=.028*max(br,.1)/.5
    fu=[o for o in e.children if o.name.startswith(('schale','fuss','platte','bohne'))];R=.5*max([np.hypot(*(np.array((o.matrix_world@Vector(q))[:2]))) for o in fu for q in o.bound_box]) if fu else r;r=max(R*2*1.02,.03);V=np.concatenate([np.stack([r_*np.cos(np.arange(96)*2*np.pi/96),r_*np.sin(np.arange(96)*2*np.pi/96),np.full(96,z)],1) for r_,z in((r*.01,0),(r*.985,0),(r,-d*.15),(r,-d),(r*.2,-d))]);t=netz('teller',V,B3.gitter2(5,96),sm,False,attr={'ruh':V});t.parent=e
    if i<2:
        for j,(x,y) in enumerate(((.70,.42),(.82,.22),(-.55,.66))):q=bohne((x*r,y*r,0),.0052,j);q.rotation_euler=(0,0,0);q.parent=e
    k=max(H*1.22,br*1.36,r*2*1.18);ziel=Vector((0,0,H*.47));fak=1.;kamera((0,-k*2.45,H*.47+k*.44),ziel,72)
    sonne(36,214,5.2,1.35,2.2)
    for p,g,en,far in(((-1.5,-1.8,2.2),1.3,46,(1,.90,.76)),((1.8,.9,1.6),1.,26,(.78,.88,1.)),((.2,2.0,2.4),.9,30,(1,.95,.85))):q=bpy.data.lights.new('l','AREA');q.size=g*max(br,.25);q.energy=en*max(br,.12)**2;q.color=far;o=bpy.data.objects.new('l',q);W.S.collection.objects.link(o);o.location=Vector(p)*max(br,.12);o.rotation_euler=(ziel-o.location).to_track_quat('-Z','Y').to_euler()
    return e
if __name__=='__main__':
    A=sys.argv;os.makedirs('dr',exist_ok=True)
    for i in eval(A[1]):
        fr=[f for f in eval(A[2]) if not os.path.exists('dr/%02d_%02d.exr'%(i,f))]
        if not fr:continue
        e=szene(i,540,675,int(A[3]));g0=.35 if i not in(17,) else 0.
        for f in fr:e.rotation_euler=(0,0,g0+math.radians(10*f));bild('dr/%02d_%02d.exr'%(i,f),True,True)
