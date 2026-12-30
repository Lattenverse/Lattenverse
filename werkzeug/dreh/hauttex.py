from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np
P='./quellen/mhd/skins/';W='./web/'
from scipy.ndimage import gaussian_filter as g
rng=np.random.default_rng(3)
for n,p in(('f','young_caucasian_female/textures/young_lightskinned_female_diffuse.png'),('h','young_caucasian_male/textures/young_lightskinned_male_diffuse.png'),('d','young_african_male/textures/young_darkskinned_male_diffuse.png')):
    a=np.asarray(Image.open(P+p).convert('RGB').resize((1024,1024),Image.LANCZOS)).astype(float);s=g(rng.normal(size=(1024,1024)),1.1)*2.6;s2=g(rng.normal(size=(1024,1024)),3)*6;a=a*(1+(s+s2)[:,:,None]*.028);a[600:,970:]=a[590,960];Image.fromarray(a.clip(0,255).astype('u1')).save(W+'haut_%s.png'%n)
    # Rumpf neutral füllen, gebraucht werden nur Kopf, Hände, Arme und Unterschenkel
    b=np.asarray(Image.open(W+'haut_%s.png'%n)).astype(float);m=np.zeros((1024,1024));m[215:835,285:492]=1;m=g(m,16)[:,:,None];f=b[330:420,120:170].mean((0,1));Image.fromarray((b*(1-m)+(f+(s+s2)[:,:,None]*1.2)*m).clip(0,255).astype('u1')).save(W+'haut_%s.png'%n)
