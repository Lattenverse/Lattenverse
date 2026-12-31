# Blick aus dem Kissen: Drehung im Panorama. neig = Grad über dem Horizont, seit = nach rechts, roll
import numpy as np,cv2,math
from ton import *
def karte(neig,seit,roll,mm,W,H,PW,PH):
    n,a,r=[math.radians(q) for q in(neig,seit,roll)];C=np.array([math.sin(a),math.cos(a)*math.cos(n),math.cos(a)*math.sin(n)]);A=np.array([math.cos(a),-math.sin(a)*math.cos(n),-math.sin(a)*math.sin(n)]);B=np.cross(A,C);A2=A*math.cos(r)+B*math.sin(r);B2=np.cross(A2,C);ty=18/mm;tx=ty*W/H
    u=(2*(np.arange(W)+.5)/W-1)*tx;v=(1-2*(np.arange(H)+.5)/H)*ty;u,v=np.meshgrid(u,v);D=C+A2*u[...,None]+B2*v[...,None];D/=np.linalg.norm(D,axis=2,keepdims=True)
    # Kamera im Panorama: Blick v (42 Grad hoch), Bildrechts r, Bildoben u=+x
    w=math.radians(42);vo=np.array([0,math.cos(w),math.sin(w)]);ob=np.array([1.,0,0]);re=np.cross(vo,ob);lo=np.arctan2(D@re,D@vo);la=np.arcsin(np.clip(D@ob,-1,1));L=math.radians(75);B_=math.radians(40);return ((lo/L*.5+.5)*PW-.5).astype('f4'),((.5-la/B_*.5)*PH-.5).astype('f4')
def blick(P,neig,seit=0,roll=0,mm=24,W=576,H=1024):x,y=karte(neig,seit,roll,mm,W,H,P.shape[1],P.shape[0]);return cv2.remap(P,x,y,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE)
def ort(X,neig,seit,roll,mm,W,H,aug=(0,0,1.14)):
    """Weltpunkt ins Bild"""
    n,a,r=[math.radians(q) for q in(neig,seit,roll)];C=np.array([math.sin(a),math.cos(a)*math.cos(n),math.cos(a)*math.sin(n)]);A=np.array([math.cos(a),-math.sin(a)*math.cos(n),-math.sin(a)*math.sin(n)]);B=np.cross(A,C);A2=A*math.cos(r)+B*math.sin(r);B2=np.cross(A2,C);d=np.asarray(X,float)-np.array(aug);z=d@C;ty=18/mm;return np.stack([(d@A2/z/(ty*W/H)+1)*.5*W,(1-d@B2/z/ty)*.5*H],-1)
if __name__=='__main__':
    P,_,_=lies('zimmer_t.exr');cv2.imwrite('m.png',np.concatenate([(agx(blick(P,*q,mm=22,W=405,H=720),.0)[...,::-1]*255).astype('u1') for q in((74,0,4),(40,-14,3),(14,-16,0),(6,2,0))],1))
