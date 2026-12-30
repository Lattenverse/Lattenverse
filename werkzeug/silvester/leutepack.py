import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import sys,numpy as np,os
from PIL import Image
from scipy.ndimage import gaussian_filter as G_
sys.path.insert(0,ORT);from zeig import lies
Z=ORT+'../../fest/';B,H=2560,320
E={k:lies('leute_%s.exr'%k) for k in('L','C','R','phon')};g=lambda a:a[...,:3]@np.array([.3,.55,.15],np.float32)
kl=lambda a:np.maximum(np.asarray(Image.fromarray(a).resize((B,H),Image.LANCZOS)),0)
# leichte Unschärfe, die Kamera stellt auf den Himmel scharf
un=lambda a:G_(kl(a),1.3)
l=np.stack([un(g(E[k])) for k in 'LCR'],-1);m=un(np.clip(E['C'][...,3],0,1));t=un(g(E['phon']))
print('licht',np.percentile(l,[50,90,99,99.9]),'phon',np.percentile(t,[90,99,99.9]))
Image.fromarray((np.clip(l/1.0,0,1)**(1/2.2)*255).round().astype(np.uint8)).save(Z+'leute.webp',quality=80,method=6)
Image.fromarray((np.stack([m,np.clip(t/max(t.max()*.8,1e-3),0,1)**.5,m*0],-1).clip(0,1)*255).round().astype(np.uint8)).save(Z+'lmaske.webp',quality=82,method=6);os.system('ls -la '+Z+'l*.webp')
