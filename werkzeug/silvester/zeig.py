import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import sys,numpy as np,bpy
from PIL import Image
def lies(p):
    i=bpy.data.images.load(p);w,h=i.size;a=np.empty(w*h*4,np.float32);i.pixels.foreach_get(a);bpy.data.images.remove(i);return a.reshape(h,w,4)[::-1]
if __name__=='__main__':
    for p in sys.argv[2:]:
        a=lies(p);g=float(sys.argv[1]);x=np.clip(a[...,:3]*g,0,None);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);Image.fromarray((np.clip(x,0,1)**(1/2.2)*255).astype(np.uint8)).save(p.replace('.exr','.png'));print(p,a.shape,a[...,:3].mean(),np.percentile(a[...,:3],[50,95,99.5]))
