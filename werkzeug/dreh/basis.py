# Menschliches Basisnetz (MakeHuman, CC0), Gewichte, Gelenke. Alles in Metern, Y oben, Blick nach +Z
import numpy as np,json,gzip,os
Q='./quellen/mpfb/src/mpfb/data/'
def lade_obj():
    V=[];VT=[];F=[];FT=[];G=[];g=''
    for z in open(Q+'3dobjs/base.obj'):
        p=z.split()
        if not p:continue
        if p[0]=='v':V.append([float(x) for x in p[1:4]])
        elif p[0]=='vt':VT.append([float(x) for x in p[1:3]])
        elif p[0]=='g':g=p[1]
        elif p[0]=='f':
            a=[q.split('/') for q in p[1:]];F.append([int(q[0])-1 for q in a]);FT.append([int(q[1])-1 if len(q)>1 and q[1] else 0 for q in a]);G.append(g)
    return np.array(V)*.1,np.array(VT),F,FT,G
V0,VT,F,FT,FG=lade_obj()
GR=json.load(open(Q+'mesh_metadata/basemesh_vertex_groups.json'))
def gruppe(n):
    l=[]
    for q in GR[n]:
        if isinstance(q,(list,tuple)):l+=list(range(q[0],q[1]+1))
        else:l.append(q)
    return np.array(l)
def ziel(pfad,w,V):
    p=Q+'targets/'+pfad+'.target.gz'
    for z in gzip.open(p,'rt'):
        if z[0]=='#' or not z.strip():continue
        a=z.split();V[int(a[0])]+=np.array([float(x) for x in a[1:4]])*.1*w
def koerper(ziele):
    V=V0.copy()
    for k,w in ziele.items():ziel(k,w,V)
    return V
lj=lambda p:(lambda d:d.get('bones',d))(json.load(open(p)))
R=json.load(open(Q+'rigs/standard/rig.cmu_mb.json'));RD=json.load(open(Q+'rigs/standard/rig.default.json'))
W=json.load(open(Q+'rigs/standard/weights.cmu_mb.json'))['weights'];WD=json.load(open(Q+'rigs/standard/weights.default.json'))['weights']
def gelenk(V,e):
    s=e['strategy']
    if s=='CUBE':return V[gruppe(e['cube_name'])].mean(0)
    if s=='VERTEX':return V[e['vertex_index']]
    if s=='MEAN':return V[e['vertex_indices']].mean(0)
    raise Exception(s)
# Knochen: CMU-Skelett, dazu Finger (3 Glieder) und Kiefer aus dem Standard-Skelett
KN=['Hips','LowerBack','Spine','Spine1','Neck','Neck1','Head','LeftShoulder','LeftArm','LeftForeArm','LeftHand','RightShoulder','RightArm','RightForeArm','RightHand','LeftUpLeg','LeftLeg','LeftFoot','LeftToeBase','RightUpLeg','RightLeg','RightFoot','RightToeBase']
EL={'Hips':None,'LowerBack':'Hips','Spine':'LowerBack','Spine1':'Spine','Neck':'Spine1','Neck1':'Neck','Head':'Neck1','LeftShoulder':'Spine1','LeftArm':'LeftShoulder','LeftForeArm':'LeftArm','LeftHand':'LeftForeArm','RightShoulder':'Spine1','RightArm':'RightShoulder','RightForeArm':'RightArm','RightHand':'RightForeArm','LeftUpLeg':'Hips','LeftLeg':'LeftUpLeg','LeftFoot':'LeftLeg','LeftToeBase':'LeftFoot','RightUpLeg':'Hips','RightLeg':'RightUpLeg','RightFoot':'RightLeg','RightToeBase':'RightFoot'}
KN.append('jaw');EL['jaw']='Head'
for s,h in(('L','LeftHand'),('R','RightHand')):
    for f in range(1,6):
        for g in range(1,4):n='finger%d-%d.%s'%(f,g,s);KN.append(n);EL[n]=h if g==1 else 'finger%d-%d.%s'%(f,g-1,s)
KI={n:i for i,n in enumerate(KN)}
def gewichte(n=len(V0)):
    A=np.zeros((n,len(KN)))
    for b,l in W.items():
        z={'LHipJoint':'Hips','RHipJoint':'Hips','LThumb':'LeftHand','LeftFingerBase':'LeftHand','LeftHandFinger1':'LeftHand','RThumb':'RightHand','RightFingerBase':'RightHand','RightHandFinger1':'RightHand'}.get(b,b)
        for i,w in l:A[i,KI[z]]+=w
    # Finger und Kiefer: Gewicht vom Standard-Skelett, der Rest bleibt bei Hand und Kopf
    for b,l in WD.items():
        if b in KI and (b.startswith('finger') or b=='jaw'):
            for i,w in l:
                e='Head' if b=='jaw' else ('LeftHand' if b.endswith('.L') else 'RightHand')
                t=min(w,A[i,KI[e]]);A[i,KI[e]]-=t;A[i,KI[b]]+=t
    s=A.sum(1,keepdims=True);A[s[:,0]<1e-6,KI['Hips']]=1;return A/np.maximum(A.sum(1,keepdims=True),1e-9)
def gelenke(V):
    J=np.zeros((len(KN),3));E=np.zeros((len(KN),3))
    for n,i in KI.items():
        b=R.get(n) or RD.get(n);J[i]=gelenk(V,b['head']);E[i]=gelenk(V,b['tail'])
    return J,E
if __name__=='__main__':
    V=koerper({'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1});b=gruppe('body');print('Höhe',np.ptp(V[b][:,1]),V[b].min(0),V[b].max(0));J,E=gelenke(V)
    for n in KN[:24]:print(n,J[KI[n]].round(3),E[KI[n]].round(3))
    A=gewichte();print(A.shape,(A>0).sum(1).max());print({g:len(gruppe(g)) for g in('body','helper-tights','helper-skirt','helper-hair','helper-l-eye')})
