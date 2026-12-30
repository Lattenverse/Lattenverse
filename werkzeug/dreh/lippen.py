import subprocess,numpy as np
from scipy.signal import stft
from scipy.ndimage import gaussian_filter1d as g,percentile_filter
sr=22050;r=subprocess.run(['ffmpeg','-v','error','-i',__import__('glob').glob('lied_original.mp3')[0],'-ac','2','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(r,np.float32).reshape(-1,2);
r2=subprocess.run(['ffmpeg','-v','error','-i','../../lied.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout;y=np.frombuffer(r2,np.float32);m=x.mean(1);from scipy.signal import correlate
a=y[60*sr:80*sr];c_=correlate(m,a,'valid',method='fft');off=(int(np.argmax(np.abs(c_)))-60*sr);print('Versatz',off/sr,'s');x=x[off:off+len(y)] if off>=0 else np.vstack([np.zeros((-off,2),np.float32),x])[:len(y)]
f,t,L=stft(x[:,0],sr,nperseg=1024,noverlap=1024-368);_,_,R=stft(x[:,1],sr,nperseg=1024,noverlap=1024-368)
M=np.abs(L+R)/2;S=np.abs(L-R)/2;V=np.maximum(0,M-1.6*S);print('Stereo',S.mean()/M.mean())
b=lambda a,c:V[(f>=a)&(f<c)].sum(0)
e=b(350,3200);e=g(e,1.);lo=percentile_filter(e,12,90);hi=percentile_filter(e,96,150);o=np.clip((e-lo)/np.maximum(hi-lo,1e-6),0,1);c=g(b(1500,3200)/(b(350,1100)+1e-6),2);c=np.clip((c-np.percentile(c,15))/(np.percentile(c,85)-np.percentile(c,15)),0,1)
T=np.arange(0,x.shape[0]/sr,1/30);O=np.interp(T,t,o);C=np.interp(T,t,c);open('./web/lippen.bin','wb').write(np.stack([O*255,C*255],1).round().astype('u1').tobytes());print(len(T),O.mean(),[round(float(O[int(a*30):int(a*30)+15].mean()),2) for a in range(20,30)])

import json;TA=60/95*4;print('Stimme je Takt',[round(float(O[int((.15+i*TA)*30):int((.15+(i+1)*TA)*30)].mean()),2) for i in range(68)]);ev=[float(e[(t>=.15+i*TA)&(t<.15+(i+1)*TA)].mean()) for i in range(68)];print('Pegel',[round(v,2) for v in ev])
