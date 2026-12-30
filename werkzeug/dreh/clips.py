from mocap import *
from scipy.interpolate import PchipInterpolator as PI
from scipy.spatial.transform import Slerp
import struct
G_=60/95/2
L=[('rap1','19_10',.7,14.8),('rap2','18_10',1.,14.8),('rap3','13_26',1.2,25),('rap4','14_24',1.2,30.5),('gang1','91_12',4.2,17.5),('gang2','91_33',2.4,20),('gang3','104_44',2.,8.8),
('br1','85_12',3.5,35),('br2','85_03',5,25.5),('ta1','131_04',1.2,7.6),('ta2','113_04',.8,6.6),('ta3','111_05',.9,6.8),
('huhn','20_01',1.,10.4),('maus1','120_05',3.2,11.),('maus2','120_06',2.4,10.4),('maus3','120_07',2.4,8.2),('hippo','55_20',4,37),('hampel','13_29',2.2,20),('froh','79_69',1.2,6.),('robo','120_21',11,25),('steh','18_08',1.5,10),('sal1','61_12',2.,13.),('sal2','61_01',1.8,17.5),('sal3','61_08',2.5,20.)]
def warp(q,H,fps,name):
    x=vorw(q,H)[1];n=len(q);v=np.linalg.norm(np.gradient(gf(x,1.2*fps/30,axis=0),axis=0),axis=2)[:,[KI[k] for k in('LeftHand','RightHand','LeftFoot','RightFoot','Hips','Head')]]@np.array([1,1,.6,.6,1.2,.6]);a=-np.gradient(gf(v,1.2*fps/30));h=[i for i in range(2,n-2) if a[i]>=a[i-1] and a[i]>a[i+1] and a[i]>a.std()*.25];h.sort(key=lambda i:-a[i]);w=[]
    for i in h:
        if all(abs(i-k)>.26*fps for k in w) and i>.15*fps and i<n-.15*fps:w.append(i)
    w=sorted(w);alt=[0.];neu=[0.];
    for i in w+[n-1]:
        d=i/fps-alt[-1];k=max(1,round(d/G_));alt.append(i/fps);neu.append(neu[-1]+k*G_)
    # starke Akzente auf ganze Schläge legen
    st=[a[int(t*fps)] if 0<int(t*fps)<n-1 else 0 for t in alt];g=sum(s for s,t in zip(st,neu) if round(t/G_)%2==0);u=sum(st)-g
    f=PI(neu,alt);ende=neu[-1];S=2*G_;off=0 if g>=u else G_;m=int((ende-off)/(4*S))*4 or int((ende-off)/S);return f,off,m*S,m,len(w)
if __name__=='__main__':
    aus={};dat=bytearray();FP=24
    for nm,c,a,b in L:
        p=glob.glob('./quellen/cmu/data/*/%s.bvh'%c)[0];q,H=ueber(p,int(a*120),int(b*120),2);fps=60
        q=q.copy()
        if nm[:3] in('gan','rap','fro','mau','huh','ste','rob','ham','hip','sal'):  # langsames Wegdrehen herausnehmen, die Figur bleibt der Kamera zugewandt
            r=R.from_quat(q[:,0]);v=r.apply([0,0,1]);y=np.unwrap(np.arctan2(v[:,0],v[:,2]));l=gf(y,fps*.8,mode='nearest');st=.92;c=R.from_rotvec(np.stack([0*l,-l*st,0*l],1));q[:,0]=(c*r).as_quat()
            for t_ in range(1,len(q)):
                if q[t_,0]@q[t_-1,0]<0:q[t_,0]*=-1
        if nm in('gang3','steh'):f=lambda t:t;off=0;T,ac,ph=takt(q[::2],H[::2]);k=max(1,round(T/(2*G_)));r=T/(k*2*G_);D=len(q)/fps/r;m=int(D/(2*G_)//4)*4 or 4;f=(lambda r:lambda t:t*r)(r);dauer=m*2*G_;na=0
        else:f,off,dauer,m,na=warp(q,H,fps,nm)
        t=np.arange(int(round(dauer*FP))+1)/FP;ti=np.clip(np.array([f(u+off) for u in t]),0,(len(q)-1)/fps);tt=np.arange(len(q))/fps;Q=np.stack([Slerp(tt,R.from_quat(q[:,i]))(ti).as_quat() for i in range(q.shape[1])],1);X=np.stack([np.interp(ti,tt,gf(H[:,k],1)) for k in range(3)],1)
        for i in range(Q.shape[1]):
            for k in range(1,len(Q)):
                if Q[k,i]@Q[k-1,i]<0:Q[k,i]*=-1
        X[:,[0,2]]-=X[0,[0,2]];o=len(dat);dat+=np.round(Q*32767).astype('<i2').tobytes();o2=len(dat);dat+=np.round(X/8*32767).astype('<i2').tobytes()
        while len(dat)%4:dat.append(0)
        aus[nm]=dict(n=len(Q),q=o,x=o2,schlaege=m);print(nm,'Schläge',m,'Akzente',na,'Weg',np.ptp(X[:,[0,2]],axis=0).round(1))
    open('web/clips.bin','wb').write(dat);json.dump(dict(fps=FP,k=KOE,c=aus),open('web/clips.json','w'),separators=(',',':'));print(len(dat))
