# Gelände als Netz im Blickraster: überall ungefähr gleich viele Punkte pro Bildpunkt
import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import numpy as np,numba as nb,time
from scipy.ndimage import gaussian_filter
from gel import hoehe,SEE
@nb.njit(parallel=True,fastmath=True,cache=True)
def rausch(x,y,okt,rid,seed):
    out=np.zeros(x.shape,np.float32);n=x.size;X=x.ravel();Y=y.ravel();O=out.ravel()
    def h(i,j,s):
        v=(i*374761393+j*668265263+s*982451653)&0xffffffff;v=((v^(v>>13))*1274126177)&0xffffffff;return ((v^(v>>16))&0xffff)/65535.0
    for k in nb.prange(n):
        a=.5;s=0.;f=1.;w=1.
        for o in range(okt):
            u=X[k]*f+o*17.3;v=Y[k]*f-o*9.1;i=int(np.floor(u));j=int(np.floor(v));fu=u-i;fv=v-j;fu=fu*fu*fu*(fu*(fu*6-15)+10);fv=fv*fv*fv*(fv*(fv*6-15)+10)
            q=(h(i,j,seed+o)*(1-fu)+h(i+1,j,seed+o)*fu)*(1-fv)+(h(i,j+1,seed+o)*(1-fu)+h(i+1,j+1,seed+o)*fu)*fv
            if rid:
                q=1-abs(2*q-1);q*=q;s+=a*q*w;w=min(1.,q*1.7)
            else:s+=a*q
            a*=.5;f*=2.03
        O[k]=s
    return out
def netz(NX=2400,NY=1900,R0=640,R1=17500,UEB=1.32):
    t=time.time();tx=np.linspace(-1.20,1.20,NX);R=np.geomspace(R0,R1,NY);T,D=np.meshgrid(tx,R);X=T*D;Y=D
    H=hoehe(X,Y,3).astype(np.float32)-SEE
    gx=np.gradient(H,axis=1)/np.gradient(X,axis=1);gy=np.gradient(H,axis=0)/np.gradient(Y,axis=0);S=np.hypot(gx,gy)
    st=np.clip((S-.45)/.6,0,1)
    # Felsbänder und Runsen, die im 30-Meter-Raster fehlen
    d1=rausch(X/260,Y/260,6,True,3)-.42;d2=rausch(X/62,Y/62+H/90,5,True,11)-.42;d3=rausch(X/900+H/400,H/38,4,False,29)-.47
    H2=H+st*(d1*62+d2*26+d3*24)+(1-st)*(rausch(X/180,Y/180,4,False,5)-.47)*8
    wald=((H<1150)&(H>22))*np.clip((rausch(X/520,Y/520,4,False,41)-.42)*9,0,1)*np.clip((1.05-S)/.3,0,1)
    wald=np.maximum(wald,np.clip((S-.30)/.18,0,1)*(H<1080)*np.clip((1.15-S)/.2,0,1))
    wald*=np.clip((H-25)/40,0,1)
    H2+=wald*(rausch(X/13,Y/13,3,True,77)*20)*np.clip((D-2600)/900,0,1.3)
    # Vor der Stadt flach, links offener See
    ufer=np.clip((-T-.33)/.16,0,1);ufer=ufer*ufer*(3-2*ufer);S0=760+ufer*760+60*np.sin(T*9)
    nah=np.clip((D-S0)/900,0,1);nah=nah*nah*(3-2*nah);H2=np.maximum(H2,0)*nah+1.5-ufer*7.5*np.clip((S0+30-D)/40,0,1)
    hg=np.exp(-(((X-172)/96)**2+((Y-1150)/120)**2)**1.35);H2=np.maximum(H2,1.5+hg*46);wald=np.maximum(wald,np.clip(hg*3-.15,0,1)*np.clip(1-np.exp(-(((X-172)/34)**2+((Y-1130)/34)**2)**2),0,1))
    Z=H2*UEB
    gx=np.gradient(Z,axis=1)/np.gradient(X,axis=1);gy=np.gradient(Z,axis=0)/np.gradient(Y,axis=0);S2=np.hypot(gx,gy)/UEB
    n=rausch(X/45,Y/45,4,False,91)
    schnee=np.clip((1.62-S2+(n-.47)*1.5+np.clip((H-900)/2600,0,.35))/.38,0,1)*np.clip((H+60)/160,.55,1)
    fels=.085+.085*rausch(X/30+H/14,H/9,4,False,7);band=.75+.5*(rausch(X/1400,H/21,3,False,13))
    alb=(1-schnee)*fels*band+schnee*.80
    kr=rausch(X/9,Y/9,3,False,51);w=.028+.11*np.clip((kr-.44)*4,0,1)*np.clip((H+100)/700,.35,1);alb=alb*(1-wald)+w*wald
    print('Netz',Z.shape,time.time()-t,'max tan',((Z-6)/D).max());return X.astype(np.float32),Y.astype(np.float32),Z.astype(np.float32),alb.astype(np.float32),wald.astype(np.float32)
if __name__=='__main__':
    X,Y,Z,a,w=netz();np.savez('netz.npz',X=X,Y=Y,Z=Z,a=a,w=w)
    # schnelle Vorschau mit einfachem Licht
    from PIL import Image
    NX=X.shape[1];tan=(Z-6)/Y;gx=np.gradient(Z,axis=1)/np.gradient(X,axis=1);gy=np.gradient(Z,axis=0)/np.gradient(Y,axis=0);N=np.stack([-gx,-gy,np.ones_like(gx)],-1);N/=np.linalg.norm(N,axis=-1,keepdims=True)
    L=np.array([-.62,-.45,.64]);sh=np.clip((N*L).sum(-1),0,1)*a+.05*a;h=560;im=np.zeros((h,NX));
    for j in range(NX):
        m=-1
        for i in range(X.shape[0]):
            p=int((tan[i,j]+.03)/.33*h)
            if p>m:
                p=min(p,h-1);im[h-1-p:h-1-max(m,0)+1,j]=sh[i,j]*np.exp(-Y[i,j]/16000)+.10*(1-np.exp(-Y[i,j]/16000));m=p
    Image.fromarray((np.clip(im*1.5,0,1)**.45*255).astype(np.uint8)).save('gelv.png')
