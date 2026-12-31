# Steinbruch: Wand als dichtes Netz aus Bänken, Klüften, Bohrlöchern und Rauschen. Blender: Z oben, Blick nach +Y
import numpy as np
from rausch import *
rng=np.random.default_rng(7)
XW=(-34.,34.);HOCH=31.
def linie(x):  # Verlauf der Wand (y am Fuss)
    return 19.5+.010*x*x*np.where(x<0,-1.15,-.75)*np.where(np.abs(x)>7,1,.55)+1.5*np.sin(x*.21+1)
def bloecke(x,z,seed,dicke,breite,tief):
    """Schichten mit senkrechten Klüften: Versatz je Block, Abstand zur Kante"""
    r=np.random.default_rng(seed);g=[-3.]
    while g[-1]<HOCH+6:g.append(g[-1]+dicke*r.uniform(.45,1.75))
    g=np.array(g);i=np.clip(np.searchsorted(g,z)-1,0,len(g)-2);dz=np.minimum(z-g[i],g[i+1]-z)
    off=np.zeros_like(x);dx=np.zeros_like(x);nr=np.zeros_like(x)
    for k in range(len(g)-1):
        m=i==k
        if not m.any():continue
        b=[-60+r.uniform(0,3)]
        while b[-1]<60:b.append(b[-1]+breite*r.uniform(.35,1.9))
        b=np.array(b);j=np.clip(np.searchsorted(b,x[m])-1,0,len(b)-2);o=r.normal(0,1,len(b))*tief+r.normal(0,.35)*tief;tx=r.normal(0,.12,len(b));tz=r.normal(0,.10,len(b))
        off[m]=o[j]+tx[j]*(x[m]-(b[j]+b[j+1])/2)+tz[j]*(z[m]-(g[k]+g[k+1])/2);dx[m]=np.minimum(x[m]-b[j],b[j+1]-x[m]);nr[m]=((k*131+j*17)%997)/997
    return off,np.minimum(dx,dz),nr,dz
def wand(x,z):
    """Versatz zur Kamera hin (m), Spalt 0..1, Blocknummer, Bohrloch"""
    P=np.stack([x,np.zeros_like(x),z],1)
    wx=fbm(P*.16+[3,0,0],3)*1.3+fbm(P*.8,2)*.16;wz=fbm(P*.09+[0,9,0],2)*1.1+fbm(P*.7+[7,7,0],2)*.12+x*.075
    X,Z=x+wx,z+wz
    a,da,na,_=bloecke(X,Z,11,3.6,4.6,.55);b,db,nb_,dzb=bloecke(X+fbm(P*2.3,2)*.12,Z+fbm(P*2.1+[4,1,2],2)*.10,23,1.15,1.5,.15);c,dc,nc,_=bloecke(X*1.02+Z*.05+fbm(P*5,2)*.05,Z+fbm(P*4+[2,3,2],2)*.05,37,.38,.55,.05)
    # Neigung und Bänke
    d=-z*.10-1.55*glatt(10.2,10.9,z+fbm(P*.4,3)*1.2)-1.9*glatt(20.4,21.2,z+fbm(P*.35+[5,0,0],3)*1.4)
    d+=fbm(P*.075+[1,2,3],4)*4.2+a+b+c+fbm(P*.55+[8,0,1],5)*.6+fbm(P*2.6,5,2.03,.5,True)*.13+fbm(P*11,4)*.045+(np.round(fbm(P*1.4+[2,5,2],3)*7)/7)*.22
    of=glatt(-.25,.25,fbm(P*.5+[1,8,1],3));sp=np.maximum.reduce([(1-glatt(.0,.055,da))*of,(1-glatt(0,.03,db))*.85*of,(1-glatt(0,.018,dc))*.5*of]);kan=fbm(P*6+[3,3,3],3)*.5+.5;d-=of*(.34*(1-glatt(0,.05,da))+.13*(1-glatt(0,.032,db))+.035*(1-glatt(0,.02,dc)))+(.07*(1-glatt(0,.16,da))+.035*(1-glatt(0,.10,db)))*glatt(.35,.75,kan)
    # Bohrpfeifen auf einigen Blöcken
    bo=np.zeros_like(x);m=(na>.60)&(da>.15);q=((X+9)%.62)-.31;h=np.sqrt(np.maximum(0,.052**2-q[m]**2));d[m]-=h*1.25;bo[m]=(np.abs(q[m])<.052)*1.
    return d,sp,na*.6+nb_*.4,bo
if __name__=='__main__':
    import time;t=time.time();nx,nz=1500,1150
    # dichter in der Mitte
    u=np.linspace(-1,1,nx);xs=np.sign(u)*(np.abs(u)*.42+np.abs(u)**2.6*.58)*34;v=np.linspace(0,1,nz);zs=-1.2+(v*.62+v**1.8*.38)*(HOCH+1.2)
    X,Z=np.meshgrid(xs,zs);x,z=X.ravel(),Z.ravel();d,sp,nr,bo=wand(x,z);kante=HOCH-1.5+fbm(np.stack([x*.12,x*0,x*0],1),4)*4
    y=linie(x)-d+.6;np.savez('wand.npz',V=np.stack([x,y,np.minimum(z,kante+0*z)],1).astype('f4'),sp=sp.astype('f4'),nr=nr.astype('f4'),bo=bo.astype('f4'),nx=nx,nz=nz,xs=xs,zs=zs,kante=kante.reshape(nz,nx)[0]);print(time.time()-t,d.min(),d.max())
