import sys,os,time;from fall import *
from tiefe import Tiefe
from dunst import Dunst
from ton import *
import fall_zeit as FZ
def netze():
    d={}
    for i in range(8):V,F=stein(i+90,4,14);d['V%d'%i],d['F%d'%i]=V,F
    V,F=stein(99,6,15,(1.0,.9,.85),.07);d['V8'],d['F8']=V*1.12,F;np.savez('steine_netz.npz',**d)
def wegliste():
    sg=D2['sg'];kam=np.array(KAM);w=set()
    for i in range(n):
        if np.linalg.norm(PO[:ENDE+6,i]-kam,axis=1).min()<1.5+(sg[i-nt] if i>=nt else 1.6):w.add(i)
    return w
if __name__=='__main__':
    A=sys.argv
    if not os.path.exists('steine_netz.npz'):netze()
    T=Tiefe(KAM,ZIEL,MM,pose,brocken,wegliste());D=Dunst(KAM,ZIEL,MM);aus=A[3] if len(A)>3 else None;ein=A[2];ims=[]
    for v in eval(A[1]):
        if aus and os.path.exists('%s/%03d.npy'%(aus,v)):continue
        im,_,_=lies('%s/%03d.exr'%(ein,v));t=time.time();z=T.mehr(v);t1=time.time();x=D.bild(im,z,max(0,v-FZ.VOR),v);print(v,'Tiefe',round(t1-t,1),'Staub',round(time.time()-t1,1),flush=True)
        if aus:os.makedirs(aus,exist_ok=True);np.save('%s/%03d.npy'%(aus,v),x.astype('f2'))
        else:ims.append((agx(x,0)[...,::-1]*255).astype('u1'))
    if not aus:cv2.imwrite('m.png',np.concatenate(ims,1))
