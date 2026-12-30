import sys;sys.path.insert(0,'.')
import numpy as np,json,glob,os
import basis as B
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d as gf
KN,KI=B.KN,B.KI
V=B.koerper({'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1});J,E=B.gelenke(V)
KOE=KN[:23];BODEN=-.8347
def bvh(p):
    z=open(p,errors='ignore').read().replace('\r','').split('\n');N=[];O=[];P=[];C=[];st=[];i=0;k=0;last=None
    while not z[i].startswith('MOTION'):
        w=z[i].split();i+=1
        if not w:continue
        if w[0] in('ROOT','JOINT'):N.append(w[1]);P.append(st[-1] if st else -1);O.append(None);C.append(None);last=len(N)-1
        elif w[0]=='End':last=-2
        elif w[0]=='{':st.append(last)
        elif w[0]=='}':st.pop()
        elif w[0]=='OFFSET' and last!=-2:O[last]=[float(x) for x in w[1:4]]
        elif w[0]=='CHANNELS':C[last]=(k,w[2:]);k+=int(w[1])
    n=int(z[i+1].split()[1]);D=np.array([[float(x) for x in l.split()] for l in z[i+3:i+3+n]]);return N,np.array(O),P,C,D
def norm(a):return a/np.linalg.norm(a,axis=-1,keepdims=True)
def zwischen(a,b):
    a,b=norm(a),norm(b);c=np.cross(a,b);s=np.linalg.norm(c);return R.identity() if s<1e-8 else R.from_rotvec(c/s*np.arctan2(s,a@b))
KIND={'LeftShoulder':'LeftArm','LeftArm':'LeftForeArm','LeftForeArm':'LeftHand','RightShoulder':'RightArm','RightArm':'RightForeArm','RightForeArm':'RightHand','LeftUpLeg':'LeftLeg','LeftLeg':'LeftFoot','LeftFoot':'LeftToeBase','RightUpLeg':'RightLeg','RightLeg':'RightFoot','RightFoot':'RightToeBase'}
def ueber(p,a=0,e=None,schritt=4,drehen=True):
    N,O,P,C,D=bvh(p);D=D[a:e:schritt];n=len(D);G={};pos={}
    for i,nm in enumerate(N):
        k,c=C[i];o=''.join(x[0] for x in c if 'rot' in x);q=[k+c.index(x) for x in c if 'rot' in x];r=R.from_euler(o,D[:,q],degrees=True);t=O[i] if len(c)==3 else None
        if P[i]<0:G[nm]=r;pos[nm]=D[:,k:k+3] if len(c)==6 else np.tile(O[i],(n,1))
        else:v=N[P[i]];G[nm]=G[v]*r;pos[nm]=pos[v]+G[v].apply(O[i])
    ob=dict(zip(N,O));LB=np.linalg.norm(ob['LeftLeg'])+np.linalg.norm(ob['LeftFoot']);j=lambda x:J[KI[x]];LM=np.linalg.norm(j('LeftLeg')-j('LeftUpLeg'))+np.linalg.norm(j('LeftFoot')-j('LeftLeg'));s=LM/LB
    glob_={};loc=np.zeros((n,len(KOE),4))
    for nm in KOE:
        A=R.identity()
        if nm in('LeftShoulder','RightShoulder'):A=R.from_rotvec([0,0,-.13 if nm[0]=='L' else .13])
        elif nm in KIND:A=zwischen(j(KIND[nm])-j(nm),ob[KIND[nm]])
        elif 'Hand' in nm:A=glob_A[nm.replace('Hand','ForeArm')]
        elif 'Toe' in nm:A=glob_A[nm.replace('ToeBase','Foot')]
        glob_A=globals().setdefault('glob_A',{}) ;glob_A[nm]=A;glob_[nm]=G[nm]*A
    # Blickrichtung am Anfang nach +z drehen
    H=pos['Hips']*s
    if drehen:
        v=glob_['Hips'].apply([0,0,1]).mean(0);d=R.from_rotvec([0,-np.arctan2(v[0],v[2]),0])
        for k in glob_:glob_[k]=d*glob_[k]
        H=d.apply(H)
    H=H-np.array([H[:,0].mean(),0,H[:,2].mean()])
    for i,nm in enumerate(KOE):
        e=B.EL[nm];l=glob_[nm] if e is None else glob_[e].inv()*glob_[nm];q=l.as_quat();
        for t in range(1,n):
            if q[t]@q[t-1]<0:q[t]=-q[t]
        loc[:,i]=q
    # Boden: tiefster Fusspunkt
    X=vorw(loc,H)[1];fy=np.minimum.reduce([X[:,KI['LeftToeBase'],1],X[:,KI['RightToeBase'],1],X[:,KI['LeftFoot'],1]-.06,X[:,KI['RightFoot'],1]-.06]);soll=J[KI['LeftToeBase'],1];H[:,1]+=soll-np.percentile(fy,6);return loc,H
def vorw(q,H):
    n=len(q);g=[None]*len(KOE);x=np.zeros((n,len(KOE),3))
    for i,nm in enumerate(KOE):
        e=B.EL[nm];r=R.from_quat(q[:,i])
        if e is None:g[i]=r;x[:,i]=H
        else:p=KI[e];g[i]=g[p]*r;x[:,i]=x[:,p]+g[p].apply(J[i]-J[p])
    return g,x
def takt(q,H,fps=30):  # Grundschlag der Bewegung in Sekunden, Phase
    x=vorw(q,H)[1];v=np.linalg.norm(np.gradient(gf(x,1.5,axis=0),axis=0),axis=2)[:,[KI[k] for k in('LeftHand','RightHand','Head','LeftFoot','RightFoot','Hips')]].sum(1);y=gf(x[:,KI['Hips'],1],1);s=v-gf(v,25);s/=s.std()+1e-9;h=y-gf(y,25);h/=h.std()+1e-9;l=np.arange(9,60);ac=np.array([(s[:-k]*s[k:]).mean()*.5+(h[:-k]*h[k:]).mean() for k in l]);i=np.argmax(ac[2:-2]*np.exp(-((np.log((l[2:-2]/fps)/.63))/.5)**2))+2;T=l[i]/fps;t=np.arange(len(h))/fps;ph=np.angle((h*np.exp(-2j*np.pi*t/T)).sum());return T,ac[i],ph
if __name__=='__main__':
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
    l=sys.argv[2:];fig,ax=plt.subplots(len(l),1,figsize=(20,1.9*len(l)));
    for a,nm in zip(np.atleast_1d(ax),l):
        p=glob.glob('./quellen/cmu/data/*/%s.bvh'%nm)[0];q,H=ueber(p);x=vorw(q,H)[1];T,c,ph=takt(q,H);n=len(q);a.set_title('%s  %.1fs  Takt %.2f (%.2f)  Weg %.1f'%(nm,n/30,T,c,np.ptp(H[:,[0,2]],axis=0).max()),fontsize=9,loc='left',pad=1);a.axis('off');a.set_aspect('equal')
        for k,t in enumerate(np.linspace(0,n-1,22).astype(int)):
            for i,b in enumerate(KOE):
                e=B.EL[b]
                if e:u,w=x[t,KI[e]]-H[t]*[1,0,1],x[t,i]-H[t]*[1,0,1];a.plot([k*1.25+u[0]+u[2]*.35,k*1.25+w[0]+w[2]*.35],[u[1],w[1]],color='crimson' if 'Right' in b else 'navy' if 'Left' in b else 'k',lw=1.4)
    plt.tight_layout();plt.savefig(sys.argv[1],dpi=62)
