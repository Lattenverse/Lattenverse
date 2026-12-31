import numpy as np
from rausch import *
import fels as FE
def bodenhoehe(x,y):
    P=np.stack([x,y,x*0],1);lin=FE.linie(x);ab=lin-y;h=fbm(P*.18,4)*.55+fbm(P*1.1+[3,3,0],4)*.10+fbm(P*5,3)*.025
    spur=np.minimum(np.abs(x-1.3-np.sin(y*.2)*.8),np.abs(x+.75-np.sin(y*.2)*.8));h-=.11*np.exp(-(spur/.24)**2)*glatt(14,9,ab*0+y)
    return h+2.6*np.exp(-np.maximum(ab-.3,0)/2.1)*(.55+.6*fbm(P*.22+[9,1,0],2))*glatt(1.2,4.2,np.abs(x-.9))
