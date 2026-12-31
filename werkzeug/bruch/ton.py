# EXR lesen, Film-Tonwertkurve (AgX-Näherung), Korn, Vignette
import numpy as np,OpenEXR,cv2
def lies(p):
    c=OpenEXR.File(p,separate_channels=True).channels();n=list(c);f=lambda e:next((c[k].pixels for k in n if k.endswith(e) and 'Noisy' not in k and 'Denoising' not in k),None)
    R=[k for k in n if k.endswith('Combined.R') or k.endswith('Image.R') or k=='R'];b=R[0][:-1];im=np.stack([c[b+x].pixels for x in 'RGB'],2).astype('f4');a=c[b+'A'].pixels.astype('f4') if b+'A' in c else None;z=f('Depth.Z') if f('Depth.Z') is not None else f('Depth.V');return im,a,(None if z is None else z.astype('f4'))
_I=np.array([[.842479062253094,.0784335999999992,.0792237451477643],[.0423282422610123,.878468636469772,.0791661274605434],[.0423756549057051,.0784336,.879142973793104]],'f4');_O=np.array([[1.19687900512017,-.0980208811401368,-.0990297440797205],[-.0528968517574562,1.15190312990417,-.0989611768448433],[-.0529716355144438,-.0980434501171241,1.15107367264116]],'f4')
def agx(x,ev=0.,punch=(1.32,1.28)):
    x=np.maximum(x*2**ev,1e-10)@_I.T;x=np.clip((np.log2(np.maximum(x,1e-10))+12.47393)/(4.026069+12.47393),0,1);x2=x*x;x4=x2*x2;x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232
    x=np.clip(x,0,1)**punch[0];l=(x@np.array([.2126,.7152,.0722],'f4'))[...,None];x=l+(x-l)*punch[1];x=x@_O.T;return np.clip(x,0,1)  # schon anzeigebezogen (2.2)
