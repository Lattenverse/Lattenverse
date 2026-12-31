# Tiefe der bewegten Brocken: kleiner Dreiecksrasterer
import numpy as np,numba as nb
from ton import *
import fall_zeit as FZ
@nb.njit
def raster(V,F,p,q,cam,A,B,C,tx,ty,Z,jx=0.,jy=0.):
    h,w=Z.shape;x,y,z,s=q[0],q[1],q[2],q[3];n=np.sqrt(x*x+y*y+z*z+s*s);x/=n;y/=n;z/=n;s/=n
    R=np.array([[1-2*(y*y+z*z),2*(x*y-z*s),2*(x*z+y*s)],[2*(x*y+z*s),1-2*(x*x+z*z),2*(y*z-x*s)],[2*(x*z-y*s),2*(y*z+x*s),1-2*(x*x+y*y)]]);m=len(V);S=np.empty((m,3))
    for i in range(m):
        d0=R[0,0]*V[i,0]+R[0,1]*V[i,1]+R[0,2]*V[i,2]+p[0]-cam[0];d1=R[1,0]*V[i,0]+R[1,1]*V[i,1]+R[1,2]*V[i,2]+p[1]-cam[1];d2=R[2,0]*V[i,0]+R[2,1]*V[i,1]+R[2,2]*V[i,2]+p[2]-cam[2]
        c=d0*C[0]+d1*C[1]+d2*C[2];S[i,2]=c;c=max(c,1e-3);S[i,0]=((d0*A[0]+d1*A[1]+d2*A[2])/c/tx+1)*.5*w+jx;S[i,1]=(1-(d0*B[0]+d1*B[1]+d2*B[2])/c/ty)*.5*h+jy
    for f in range(len(F)):
        a,b,c=S[F[f,0]],S[F[f,1]],S[F[f,2]]
        if a[2]<.05 or b[2]<.05 or c[2]<.05:continue
        x0=max(0,int(np.floor(min(a[0],b[0],c[0])-.5)));x1=min(w-1,int(np.ceil(max(a[0],b[0],c[0])-.5)));y0=max(0,int(np.floor(min(a[1],b[1],c[1])-.5)));y1=min(h-1,int(np.ceil(max(a[1],b[1],c[1])-.5)));D=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        if abs(D)<1e-9:continue
        for j in range(y0,y1+1):
            for i in range(x0,x1+1):
                px=i+.5;py=j+.5;u=((px-a[0])*(c[1]-a[1])-(py-a[1])*(c[0]-a[0]))/D;v=((b[0]-a[0])*(py-a[1])-(b[1]-a[1])*(px-a[0]))/D
                if u<-1e-6 or v<-1e-6 or u+v>1+1e-6:continue
                t=1/((1-u-v)/a[2]+u/b[2]+v/c[2])
                if t<Z[j,i]:Z[j,i]=t
class Tiefe:
    def __init__(s,kam,ziel,mm,pose,brocken,weg,w=576,h=1024):
        s.r,_,_=lies('ruhtiefe.exr');s.r=s.r[...,0].astype('f8');s.r[s.r<=0]=1e4;s.r=cv2.resize(s.r,(w,h),interpolation=cv2.INTER_NEAREST) if s.r.shape!=(h,w) else s.r
        s.cam=np.array(kam,float);C=np.array(ziel,float)-s.cam;C/=np.linalg.norm(C);A=np.cross(C,[0,0,1.]);A/=np.linalg.norm(A);s.K=(s.cam,A,np.cross(A,C),C,18/mm*w/h,18/mm);s.pose,s.brocken,s.weg=pose,brocken,weg
        D=np.load('sturz.npz');TE=np.load('teile.npz');s.nt=int(D['nt']);tri=lambda F:F if F.shape[1]==3 else np.concatenate([F[:,:3],F[:,[0,2,3]]]);s.T=[(TE['V%d'%i].astype('f8')-D['C'][i],tri(TE['F%d'%i]).astype('i8')) for i in range(s.nt)]
        Z=np.load('steine_netz.npz');s.S=[(Z['V%d'%i].astype('f8'),tri(Z['F%d'%i]).astype('i8')) for i in range(9)];s.ix,s.sg,s.tr=D['ix'],D['sg'],D['tr'];s.n=D['P'].shape[1]
    def mehr(s,v):return [s.bild(v+d,a,b) for d,a,b in((-.2,.3,-.1),(-.1,-.3,.3),(0.,0.,0.),(.1,.1,-.35),(.2,-.1,.15))]
    def bild(s,v,jx=0.,jy=0.):
        Z=s.r.copy();t=(v-FZ.VOR)/FZ.FPS
        for i in range(s.n):
            if i in s.weg:continue
            if i>=s.nt and t<s.tr[i]:continue
            p,q=s.pose(i,v);V,F=s.T[i] if i<s.nt else s.S[s.ix[i-s.nt]]
            if i>=s.nt:V=V*s.sg[i-s.nt]*1.05
            raster(V,F,np.asarray(p,float),np.asarray(q,float),*s.K,Z,jx,jy)
        p,q=s.brocken(v);raster(*s.S[8],np.asarray(p,float),np.array([q[1],q[2],q[3],q[0]],float),*s.K,Z,jx,jy);return Z
