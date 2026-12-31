# Laubbäume: Stamm, Astgerüst, Blätter als kleine Vierecke. Dazu Bonsi-Arten für den Zuli
import sys;sys.path[:0]=['../bruch']
from dinge import *
import welt as W
def geaest(r,h=9.,stufen=4,breit=1.,kahl=.28):
    """Verzweigung: Liste (Kurve, Radien), Enden"""
    L=[];E=[]
    def ast(p,d,l,ra,s):
        n=max(5,int(l*3)+3);t=np.linspace(0,1,n);d=d/np.linalg.norm(d);k=r.normal(0,.16,3);k[2]=abs(k[2])*.5+.05;P=p+np.outer(t*l,d)+np.outer(t**2*l*.5,k)+np.cumsum(r.normal(0,.012*l,(n,3)),0)*t[:,None];R=ra*(1-t*.52);L.append((P,R))
        if s==0:E.append((P[-1],d));E.append((P[n//2],d));return
        for i in range(r.integers(3,5)+(s==stufen)*2):
            q=r.uniform(.45 if s==stufen else .30,1.);j=min(n-1,int(q*(n-1)));e=r.normal(0,1,3);e-=d*(e@d);e/=np.linalg.norm(e);w=r.uniform(.45,.95);dd=d*np.cos(w)+e*np.sin(w);dd[2]+=.16;dd[:2]*=breit;ast(P[j],dd,l*r.uniform(.50,.72),R[j]*r.uniform(.50,.68),s-1)
        ast(P[-1],d+r.normal(0,.2,3),l*.62,R[-1]*.9,s-1)
    ast(np.zeros(3),np.array([r.normal(0,.04),r.normal(0,.04),1.]),h*kahl*1.35,h*.021,stufen);return L,E
def laubbaum(seed,h=9.,blaetter=26000,gr=.085,mr=None,ml=None,wolke=.62):
    r=np.random.default_rng(seed);L,E=geaest(r,h);HV=[];HF=[];o=0
    for P,R in L:v,f=roehre(P,R,9 if R[0]>.05 else 5);HV.append(v);HF.append(f+o);o+=len(v)
    e=np.array([p for p,_ in E]);i=r.integers(0,len(e),blaetter);X=e[i]+r.normal(0,wolke*h/9.,(blaetter,3))*[1,1,.75];nr=r.normal(size=(blaetter,3));nr[:,2]=np.abs(nr[:,2])+.4;nr/=np.linalg.norm(nr,axis=1,keepdims=True);u=np.cross(nr,r.normal(size=(blaetter,3)));u/=np.linalg.norm(u,axis=1,keepdims=True);v=np.cross(nr,u);s=gr*r.uniform(.6,1.25,blaetter)[:,None];Q=np.stack([X-u*s,X-v*s*.62,X+u*s,X+v*s*.62],1).reshape(-1,3);V=np.concatenate(HV+[Q]);F=np.concatenate(HF+[np.arange(blaetter*4).reshape(-1,4)+o]);T=np.concatenate([np.zeros(o),np.repeat(np.clip(r.normal(.5,.25,blaetter),0,1),4)]);ob=netz('lb%d'%seed,V,F,mr or rindenmat(),True,attr={'ruh':V,'ton':T});ob.data.materials.append(ml or blattmat());mi=np.zeros(len(F),'i4');mi[sum(map(len,HF)):]=1;ob.data.polygons.foreach_set('material_index',mi);return ob
def blattmat(name='laub',a=(.035,.075,.012),b=(.13,.20,.035),durch=.35,c3=None):
    m=M(name);t=m.at('ton');c=m.mix(t,a,b);c=m.mix(m.r(t,.80,1.),c,c3 or (.26,.24,.05));m.fertig(Base_Color=c,Roughness=.50,Specular_IOR_Level=.35);tr=m.n('ShaderNodeBsdfTranslucent',{'Color':m.mix(.4,c,(b[0]*1.6,b[1]*1.8,b[2]*1.1))});q=m.n('ShaderNodeMixShader',{0:durch});m.t.links.new(m.p.outputs[0],q.inputs[1]);m.t.links.new(tr.outputs[0],q.inputs[2]);m.t.links.new(q.outputs[0],m.out.inputs[0]);return m.m
