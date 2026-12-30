import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter,uniform_filter
d=np.load(ORT+'dem.npz');A=d['A'];lat0=float(d['lat0']);lon0=float(d['lon0'])
V=(47.0535,8.3165);AZ=np.radians(209.0);KX=np.cos(np.radians(47.05))*111320;KY=111200
SEE=434.
def hoehe(x,y,o=1):  # x rechts, y vorwärts in Metern
    e=x*np.cos(AZ)+y*np.sin(AZ);n=-x*np.sin(AZ)+y*np.cos(AZ)
    lo=V[1]+e/KX;la=V[0]+n/KY
    return map_coordinates(A,[(la-lat0)*3600,(lo-lon0)*3600],order=o,mode='nearest')
if __name__=='__main__':
    tx=np.linspace(-1.12,1.12,1120);D=np.geomspace(300,19000,900)
    T,R=np.meshgrid(tx,D);H=hoehe(T*R,R)-SEE
    tanh=(H*1.0-6)/R
    sky=np.maximum.accumulate(tanh,0)
    im=np.zeros((420,1120),np.float32)
    # Sichtbarkeit: Entfernung je Bildpunkt
    for j in range(1120):
        s=sky[:,j]
        ys=np.linspace(.30,-.03,420)
        k=np.searchsorted(s,ys);im[:,j]=np.where(k>=900,0,np.log(D[np.minimum(k,899)]))
    from PIL import Image
    im=np.where(im>0,60+195*(im-5.6)/(9.9-5.6),0).clip(0,255).astype(np.uint8);Image.fromarray(im).save('pano.png')
    print('max',sky[-1].max(),tx[sky[-1].argmax()]);
    land=(np.abs(H)>2);print([ (round(float(tx[j]),2),int(D[np.argmax(land[:,j])])) for j in range(0,1120,80)])
