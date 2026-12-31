import numpy as np,numba as nb
@nb.njit(cache=True,inline='always')
def h3(x,y,z):
    n=(x*374761393+y*668265263+z*1274126177)&0xffffffff;n=((n^(n>>13))*1274126177)&0xffffffff;n=((n^(n>>16))*2246822519)&0xffffffff;return (n^(n>>15))&0xffffffff
@nb.njit(cache=True,inline='always')
def gr(h,x,y,z):
    h&=15;u=x if h<8 else y;v=y if h<4 else (x if h==12 or h==14 else z);return (u if h&1==0 else -u)+(v if h&2==0 else -v)
@nb.njit(cache=True)
def per(x,y,z):
    X=int(np.floor(x));Y=int(np.floor(y));Z=int(np.floor(z));x-=X;y-=Y;z-=Z;u=x*x*x*(x*(x*6-15)+10);v=y*y*y*(y*(y*6-15)+10);w=z*z*z*(z*(z*6-15)+10);r=0.
    for i in range(2):
        for j in range(2):
            for k in range(2):
                r+=(u if i else 1-u)*(v if j else 1-v)*(w if k else 1-w)*gr(h3(X+i,Y+j,Z+k),x-i,y-j,z-k)
    return r
@nb.njit(parallel=True,cache=True)
def fbm(P,okt,lak=2.03,g=.5,grat=False):
    n=len(P);o=np.zeros(n)
    for i in nb.prange(n):
        a=1.;s=0.;x,y,z=P[i];q=0.
        for k in range(okt):
            v=per(x,y,z);s+=a*((1-2*abs(v)) if grat else v);q+=a;a*=g;x=x*lak+17.3;y=y*lak+5.1;z=z*lak+9.7
        o[i]=s/q
    return o
@nb.njit(parallel=True,cache=True)
def zelle(P,jit=.9):  # F1, F2, Nummer
    n=len(P);o=np.zeros((n,3))
    for i in nb.prange(n):
        x,y,z=P[i];X=int(np.floor(x));Y=int(np.floor(y));Z=int(np.floor(z));a=9.;b=9.;m=0
        for dx in range(-1,2):
            for dy in range(-1,2):
                for dz in range(-1,2):
                    h=h3(X+dx,Y+dy,Z+dz);px=X+dx+.5+jit*((h&1023)/1023-.5);py=Y+dy+.5+jit*(((h>>10)&1023)/1023-.5);pz=Z+dz+.5+jit*(((h>>20)&1023)/1023-.5);d=(px-x)**2+(py-y)**2+(pz-z)**2
                    if d<a:b=a;a=d;m=h
                    elif d<b:b=d
        o[i,0]=np.sqrt(a);o[i,1]=np.sqrt(b);o[i,2]=(m%100003)/100003
    return o
glatt=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
