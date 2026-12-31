# Zwischenbilder aus Stützbildern mit Tiefe: beide Nachbarn als Netz in die neue Ansicht zeichnen und mischen
import numpy as np,numba as nb,cv2,math
from ton import *
def achsen(p,z,roll=0):
    p=np.array(p,float);C=np.array(z,float)-p;C/=np.linalg.norm(C);A=np.cross(C,[0,0,1.]);A/=np.linalg.norm(A);B=np.cross(A,C);r=math.radians(roll);A2=A*math.cos(r)+B*math.sin(r);return p,A2,np.cross(A2,C),C
@nb.njit(parallel=True)
def punkte(z,cam,A,B,C,ty,c2,A2,B2,C2,ty2,W,H):
    h,w=z.shape;o=np.empty((h,w,3),np.float32);tx=ty*w/h;tx2=ty2*W/H
    for j in nb.prange(h):
        for i in range(w):
            u=(2*(i+.5)/w-1)*tx;v=(1-2*(j+.5)/h)*ty;t=z[j,i];x=0.;y=0.;q=0.
            for e in range(3):d=cam[e]+(C[e]+A[e]*u+B[e]*v)*t-c2[e];x+=d*A2[e];y+=d*B2[e];q+=d*C2[e]
            o[j,i,2]=q;q=max(q,1e-3);o[j,i,0]=(x/q/tx2+1)*.5*W;o[j,i,1]=(1-y/q/ty2)*.5*H
    return o
@nb.njit(parallel=True)
def malen(S,F,z,W,H,gr):
    h,w=z.shape;TE=8;ho=H//TE+1;O=np.zeros((H,W,4),np.float32);Z=np.full((H,W),1e9,np.float32)
    for te in nb.prange(TE):
        ya=te*ho;yb=min(H,ya+ho)
        for j in range(h-1):
            for i in range(w-1):
                s0=min(S[j,i,1],S[j+1,i,1],S[j,i+1,1],S[j+1,i+1,1])
                if s0>yb+1:continue
                s1=max(S[j,i,1],S[j+1,i,1],S[j,i+1,1],S[j+1,i+1,1])
                if s1<ya-1:continue
                a=min(z[j,i],z[j+1,i],z[j,i+1],z[j+1,i+1]);b=max(z[j,i],z[j+1,i],z[j,i+1],z[j+1,i+1])
                if b>a*gr+.02:continue
                if min(S[j,i,2],S[j+1,i,2],S[j,i+1,2],S[j+1,i+1,2])<.08:continue
                for k in range(2):
                    if k==0:p0=(j,i);p1=(j,i+1);p2=(j+1,i)
                    else:p0=(j+1,i+1);p1=(j+1,i);p2=(j,i+1)
                    ax,ay=S[p0[0],p0[1],0],S[p0[0],p0[1],1];bx,by=S[p1[0],p1[1],0],S[p1[0],p1[1],1];cx,cy=S[p2[0],p2[1],0],S[p2[0],p2[1],1];D=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax)
                    if D<=1e-9:continue
                    x0=max(0,int(np.floor(min(ax,bx,cx)-.5)));x1=min(W-1,int(np.ceil(max(ax,bx,cx)-.5)));y0=max(ya,int(np.floor(min(ay,by,cy)-.5)));y1=min(yb-1,int(np.ceil(max(ay,by,cy)-.5)))
                    for y in range(y0,y1+1):
                        for x in range(x0,x1+1):
                            px=x+.5;py=y+.5;u=((px-ax)*(cy-ay)-(py-ay)*(cx-ax))/D;v=((bx-ax)*(py-ay)-(by-ay)*(px-ax))/D
                            if u<-1e-4 or v<-1e-4 or u+v>1.0001:continue
                            q=1-u-v;t=q*S[p0[0],p0[1],2]+u*S[p1[0],p1[1],2]+v*S[p2[0],p2[1],2]
                            if t<Z[y,x]:
                                Z[y,x]=t;O[y,x,3]=1
                                for e in range(3):O[y,x,e]=q*F[p0[0],p0[1],e]+u*F[p1[0],p1[1],e]+v*F[p2[0],p2[1],e]
    return O,Z
def fuellen(o,m):
    """Löcher aus der Umgebung schliessen (gröber werdend)"""
    if m.all():return o
    l=[(o*m[...,None],m.astype('f4'))]
    while min(l[-1][1].shape)>4:
        a,b=l[-1];a=cv2.resize(cv2.GaussianBlur(a,(0,0),1),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);b=cv2.resize(cv2.GaussianBlur(b,(0,0),1),None,fx=.5,fy=.5,interpolation=cv2.INTER_AREA);l.append((a,b))
    x=l[-1][0]/(l[-1][1][...,None]+1e-5)
    for a,b in l[-2::-1]:x=cv2.resize(x,(b.shape[1],b.shape[0]),interpolation=cv2.INTER_LINEAR);w=np.clip(b*1.0,0,1)[...,None];x=a+x*(1-w) if b.max()<=1.0001 else a/(b[...,None]+1e-5)*w+x*(1-w)
    return x
class Fahrt:
    def __init__(s,ordner,KEY,grund,mmk,himmel=400.,gr=1.10):
        s.K=KEY;s.g=grund;s.ty=18/mmk;s.d={};s.o=ordner;s.h=himmel;s.gr=gr
    def key(s,f):
        if f not in s.d:
            if len(s.d)>3:s.d.pop(min(s.d,key=lambda k:abs(k-f)*-1))
            im,_,_=lies('%s/k%03d.exr'%(s.o,f));t,_,_=lies('%s/t%03d.exr'%(s.o,f));z=t[...,0].astype('f4');z[(z<=0)|(z>s.h)]=s.h;s.d[f]=(im,z)
        return s.d[f]
    def bild(s,f,p,z,roll,mm,W=720,H=1280):
        K=s.K;i=max(0,min(len(K)-2,int(np.searchsorted(K,f,side='right'))-1));a,b=K[i],K[i+1];u=(f-a)/(b-a);C2=achsen(p,z,roll);R=[]
        for k in((a,b) if 0<u<1 else (a,) if u<=0 else (b,)):
            im,zz=s.key(k);C1=achsen(*s.g(k));S=punkte(zz,*C1,s.ty,*C2,18/mm,W,H);R.append(malen(S,im,zz,W,H,s.gr))
        if len(R)==1:o,Z=R[0];return fuellen(o[...,:3],o[...,3]>0),Z
        (oa,za),(ob,zb)=R;w=glatt_(u);wa=(1-w)*oa[...,3]*(za<zb*1.04+.03);wb=w*ob[...,3]*(zb<za*1.04+.03);q=wa+wb;m=q>1e-4;o=(oa[...,:3]*wa[...,None]+ob[...,:3]*wb[...,None])/np.maximum(q,1e-6)[...,None];return fuellen(o.astype('f4'),m),np.minimum(za,zb)
glatt_=lambda x:x*x*(3-2*x)
