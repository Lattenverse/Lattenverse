# Strahlengang durch den Staub: Dichte + mitgeführtes Rauschen, Sonne mit Selbstschatten, Schatten auf dem Fels
import numpy as np,numba as nb,sys,time,math
from ton import *;from rausch import *
DX=.30;O=np.array([-15.6,1.2,-.6]);NN=(110,78,112)
def richtung(h,r):h,r=math.radians(h),math.radians(r);return np.array([math.sin(r)*math.cos(h),math.cos(r)*math.cos(h),math.sin(h)])
SON=richtung(30,238)
def rausch3():
    import os
    if os.path.exists('r3.npy'):return np.load('r3.npy')
    n=96;g=np.stack(np.meshgrid(*[np.arange(n)]*3,indexing='ij'),3).reshape(-1,3)/n;o=np.zeros(n**3)
    # kachelbar durch Überblenden; bauschig = 1-|Rauschen|
    def b(P):
        s=0;a=1.;q=0
        for k,f in enumerate((6,12,24)):s=s+a*(1-2.2*np.abs(fbm(P*f+k*31.7,1)));q+=a;a*=.52
        return s/q
    for i in range(2):
        for j in range(2):
            for k in range(2):
                w=[(g[:,a] if (i,j,k)[a]==0 else 1-g[:,a]) for a in range(3)];w=[glatt(0,1,x) for x in w];o+=w[0]*w[1]*w[2]*b(g-np.array([1-0 if q==0 else 0 for q in (i,j,k)])*1.+np.array([1.,1,1])*3)
    o=(o-o.min())/(o.max()-o.min());o=o.reshape(n,n,n).astype('f4');s=np.sort(o.ravel());o=(np.searchsorted(s,o)/n**3).astype('f4');np.save('r3.npy',o);return o
@nb.njit(inline='always')
def rt(N,x,y,z):
    n=N.shape[0];x%=n;y%=n;z%=n;i=int(x);j=int(y);k=int(z);x-=i;y-=j;z-=k;a=(i+1)%n;b=(j+1)%n;c=(k+1)%n;i%=n;j%=n;k%=n
    return ((N[i,j,k]*(1-z)+N[i,j,c]*z)*(1-y)+(N[i,b,k]*(1-z)+N[i,b,c]*z)*y)*(1-x)+((N[a,j,k]*(1-z)+N[a,j,c]*z)*(1-y)+(N[a,b,k]*(1-z)+N[a,b,c]*z)*y)*x
@nb.njit(inline='always')
def tl(F,x,y,z):
    a,b,c=F.shape
    if x<0 or y<0 or z<0 or x>a-1.01 or y>b-1.01 or z>c-1.01:
        if x<-1 or y<-1 or z<-1 or x>a or y>b or z>c:return 0.
        x=min(max(x,0.),a-1.01);y=min(max(y,0.),b-1.01);z=min(max(z,0.),c-1.01)
    i=int(x);j=int(y);k=int(z);x-=i;y-=j;z-=k
    return ((F[i,j,k]*(1-z)+F[i,j,k+1]*z)*(1-y)+(F[i,j+1,k]*(1-z)+F[i,j+1,k+1]*z)*y)*(1-x)+((F[i+1,j,k]*(1-z)+F[i+1,j,k+1]*z)*(1-y)+(F[i+1,j+1,k]*(1-z)+F[i+1,j+1,k+1]*z)*y)*x
@nb.njit(inline='always')
def dichte(R,T1,T2,w,N,x,y,z,okt):
    d=tl(R,x,y,z)
    if d<.010:return 0.
    s=0.
    for q in range(2):
        g=w if q==0 else 1-w
        if g<.02:continue
        T=T1 if q==0 else T2;u=x+tl(T[0],x,y,z);v=y+tl(T[1],x,y,z);t=z+tl(T[2],x,y,z)
        n=.50*rt(N,u*2.3,v*2.3,t*2.3)
        if okt>1:
            n+=.30*rt(N,u*6.1+11,v*6.1+5,t*6.1+31)
            if okt>2:n+=.20*rt(N,u*16.3+40,v*16.3+71,t*16.3+3)
            else:n+=.10
        else:n+=.25
        s+=g*n
    # Rand wird vom Rauschen zerfressen, Kern bleibt dicht
    k=1-math.exp(-d*2.1);e=(k-(1-s)*.80)/.30
    return min(max(e,0.),1.3)*(.22+d*.95)
@nb.njit(parallel=True)
def licht(R,T1,T2,w,N,L,sig):
    a,b,c=R.shape;D=np.zeros((a,b,c),np.float32);S=np.zeros((a,b,c),np.float32);H=np.zeros((a,b,c),np.float32)
    for i in nb.prange(a):
        for j in range(b):
            for k in range(c):D[i,j,k]=dichte(R,T1,T2,w,N,float(i),float(j),float(k),1)
    for i in nb.prange(a):
        for j in range(b):
            for k in range(c):
                s=0.;x=float(i);y=float(j);z=float(k);st=1.2
                for q in range(40):
                    x+=L[0]*st;y+=L[1]*st;z+=L[2]*st
                    if x<0 or y<0 or x>=a or y>=b or z>=c:break
                    s+=tl(D,x,y,z)*st
                    if q>10:st=2.2
                S[i,j,k]=s*sig*.3;s=0.
                for q in range(1,16):
                    if k+q*1.5>=c-1:break
                    s+=D[i,j,int(k+q*1.5)]*1.5
                H[i,j,k]=s*sig*.3
    return S,H
@nb.njit(parallel=True)
def strahl(R,T1,T2,w,N,S,H,cam,A,B,C,tx,ty,dep,Zs,sig,L,wuerf,ks,ka,bod):
    h,wi=dep.shape;o=np.zeros((h,wi,4),np.float32);nz_=Zs.shape[0];sh=np.ones((h,wi),np.float32);a,b,c=R.shape
    for j in nb.prange(h):
        for i in range(wi):
            u=(2*(i+.5)/wi-1)*tx;v=(1-2*(j+.5)/h)*ty;d=C+A*u+B*v;l=math.sqrt((d*d).sum());dz=min(dep[j,i],60.);ds=np.sort(Zs[:,j,i]);dm=min(ds[nz_-1],60.);kq=0
            P=(cam+d*dz)/DX;  # Schatten auf der Fläche
            q=cam+d*(dz-.15);x,y,z=(q-O)/DX-.5;sh[j,i]=math.exp(-tl(S,x,y,z))
            t0=0.;t1=dm
            for e in range(3):
                lo=O[e];hi=O[e]+R.shape[e]*DX
                if abs(d[e])<1e-6:continue
                p=(lo-cam[e])/d[e];r=(hi-cam[e])/d[e]
                if p>r:p,r=r,p
                t0=max(t0,p);t1=min(t1,r)
            if t1<=t0:o[j,i,3]=1;continue
            sr=0.;sg=0.;sb=0.;sT=0.
            st=.13;t=t0+st*wuerf[j%wuerf.shape[0],i%wuerf.shape[1]];T=1.;r=g=bl=0.;cs=(d*L).sum()/l
            ph=.72*(1-.2)/(1+.2-2*.42*cs)**1.5*.9+.32
            while t<t1 and T>.012:
                while kq<nz_ and ds[kq]<t:sr+=r;sg+=g;sb+=bl;sT+=T;kq+=1
                x=(cam[0]+d[0]*t-O[0])/DX-.5;y=(cam[1]+d[1]*t-O[1])/DX-.5;z=(cam[2]+d[2]*t-O[2])/DX-.5
                s=st*(1+t*.03);R0=tl(R,x,y,z)
                if R0<.010:t+=s*1.8;continue
                D=dichte(R,T1,T2,w,N,x,y,z,3)
                if dz-t<1.1:u_=max(0.,(dz-t)/1.1);D*=u_*u_*(3-2*u_)*.92+.08  # weicher Übergang am Fels
                if D>0:
                    au=1-math.exp(-D*sig*s*l);od=tl(S,x,y,z);hi=tl(H,x,y,z)
                    nah=dichte(R,T1,T2,w,N,x+L[0]*1.1,y+L[1]*1.1,z+L[2]*1.1,2);od=od*.8+nah*sig*.55
                    li=(math.exp(-od)+.36*math.exp(-od*.30)+.10*math.exp(-od*.08))*ph;am=.22+.78*math.exp(-hi*.36-nah*.25)
                    for e in range(3):
                        f=(ks[e]*li+ka[e]*am+bod[e]*math.exp(-hi*.12)*max(0.,1-z/28))*T*au
                        if e==0:r+=f
                        elif e==1:g+=f
                        else:bl+=f
                    T*=1-au
                t+=s
            while kq<nz_:sr+=r;sg+=g;sb+=bl;sT+=(T if T>.015 else 0.);kq+=1
            r=sr/nz_;g=sg/nz_;bl=sb/nz_;T=sT/nz_
            o[j,i,0]=r;o[j,i,1]=g;o[j,i,2]=bl;o[j,i,3]=T
    return o,sh
class Dunst:
    def __init__(s,kam,ziel,mm,sig=1.35,ks=(1.52,1.20,.80),ka=(.20,.215,.235),bod=(.13,.095,.06)):
        s.N=rausch3();s.cam=np.array(kam,float);C=np.array(ziel,float)-s.cam;C/=np.linalg.norm(C);A=np.cross(C,[0,0,1.]);A/=np.linalg.norm(A);s.A,s.B,s.C=A,np.cross(A,C),C;s.t=18/mm;s.sig=sig;s.ks,s.ka,s.bod=[np.array(q,float) for q in(ks,ka,bod)];r=np.random.default_rng(3);s.w=r.random((64,64))
    def bild(s,im,z,f,nr=0):
        Zs=np.stack(z) if isinstance(z,list) else z[None];z=Zs[len(Zs)//2]
        D=np.load('staub/%03d.npz'%f);R,T1,T2=[D[k].astype('f4') for k in('R','T1','T2')];w=float(D['w']);h,b=z.shape
        if not hasattr(s,'dk'):g=np.stack(np.meshgrid(*[O[i]+(np.arange(NN[i])+.5)*DX-s.cam[i] for i in range(3)],indexing='ij'),3);s.dk=np.linalg.norm(g,axis=3).astype('f4')
        r0=float(np.interp(f,[80,100,114,128],[6.,5.,3.2,1.2]));R=R*(glatt(r0,r0+4.5,s.dk)*float(np.interp(f,[18,42,66,84,110,126],[.22,.50,.80,.90,1.05,1.1])))
        R=np.ascontiguousarray(R.astype('f4'))
        S,H=licht(R,T1,T2,w,s.N,SON,s.sig);o,sh=strahl(R,T1,T2,w,s.N,S,H,s.cam,s.A,s.B,s.C,s.t*b/h,s.t,np.minimum(z,1e4).astype('f8'),np.minimum(Zs,1e4).astype('f8'),s.sig,SON,(s.w+nr*.618)%1,s.ks,s.ka,s.bod)
        sc=cv2.GaussianBlur(sh,(0,0),1.2)[...,None];hell=glatt(.05,.5,im.mean(2,keepdims=True));q=im*(1-(1-sc)*(.35+.4*hell))
        o=o.astype('f4');o=np.dstack([cv2.bilateralFilter(o[...,:3].copy(),5,.10,1.6),cv2.bilateralFilter(o[...,3].copy(),5,.10,1.6)]);v=float(np.interp(f,[44,78],[1,0]))
        if v>0:h_=np.clip(cv2.GaussianBlur(im.mean(2),(0,0),9)/.42,.28,1)[...,None];o[...,:3]*=1-v+v*h_
        o=cv2.GaussianBlur(o,(0,0),.8+1.1*v);return q*o[...,3:]+o[...,:3]
if __name__=='__main__':
    import fall_zeit as FZ
    KAM=(.8,9.,1.5);ZIEL=(-.6,19.,9.4);A=sys.argv;D=Dunst(KAM,ZIEL,19);ims=[]
    for v in eval(A[2]):
        im,a,z=lies('falltest/%03d.exr'%v);t=time.time();x=D.bild(im,z,max(0,v-FZ.VOR));print(v,round(time.time()-t,1),im.mean(),flush=True);ims.append((agx(x,0)[...,::-1]*255).astype('u1'))
    cv2.imwrite(A[1],np.concatenate(ims,1))
