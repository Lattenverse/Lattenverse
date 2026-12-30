from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import numpy as np,math
from scipy.ndimage import gaussian_filter as g,map_coordinates,distance_transform_edt as edt
FO='./fonts/';rng=np.random.default_rng(11)
def fo(n,s):return ImageFont.truetype(FO+n+'.ttf',s)
def rauschen(h,w,s):n=g(rng.normal(size=(h,w)),s);return n/n.std()
def misch(b,f,m):m=np.clip(m,0,1)[...,None];b[...,:3]=b[...,:3]*(1-m)+np.asarray(f)*m;b[...,3]=b[...,3]*(1-m[...,0])+m[...,0]
def piece(w,h,t,font,fs,farben,hg,kontur=(12,12,20),tief=(30,8,60),druck=.86,schw=1.):
    b=np.zeros((h,w,4));F=fo(font,fs);M=Image.new('L',(w,h),0);x=0;bs=[]
    tw=sum(F.getlength(c)*druck for c in t);x=(w-tw)/2-F.getlength(t[0])*(1-druck)/2
    lagen=np.zeros((len(t),h,w))
    for i,c in enumerate(t):
        L=Image.new('L',(w,h),0);ImageDraw.Draw(L).text((x+F.getlength(c)/2,h/2+math.sin(i*1.9)*fs*.05),c,font=F,fill=255,anchor='mm');L=L.rotate((-1)**i*5*schw+rng.uniform(-3,3),center=(x+F.getlength(c)/2,h/2),resample=Image.BICUBIC);lagen[i]=np.asarray(L)/255;x+=F.getlength(c)*druck
    yy,xx=np.mgrid[0:h,0:w];d1,d2=rauschen(h,w,fs*.22)*fs*.035*schw,rauschen(h,w,fs*.22)*fs*.035*schw;lagen=np.array([map_coordinates(l,[yy+d1+np.sin(xx/w*6)*fs*.04,xx+d2],order=1) for l in lagen])
    ges=lagen.max(0);D=edt(ges<.5)
    # Hintergrundwolke
    if hg is not None:
        W=np.clip((fs*.42+rauschen(h,w,fs*.16)*fs*.07-D)/3,0,1)*np.clip((np.minimum(np.minimum(xx,w-xx),np.minimum(yy,h-yy))-fs*.09+rauschen(h,w,fs*.12)*fs*.035)/3,0,1);misch(b,kontur,np.clip((fs*.46+0*D-D+rauschen(h,w,fs*.16)*0)/3,0,1)*0);fl=np.array(hg[0])*(1-yy[...,None]/h)+np.array(hg[1])*(yy[...,None]/h);misch(b,fl,W);bl=(rauschen(h,w,fs*.03)>2.1)*W;misch(b,hg[2],g(bl.astype(float),1.2).clip(0,1))
    # Tiefe
    n=int(fs*.11);T=np.zeros((h,w))
    for k in range(n):T=np.maximum(T,np.roll(np.roll(ges,k,0),-int(k*.7),1))
    DT=edt(T<.5);misch(b,(245,245,250),np.clip((fs*.055-DT)/1.6,0,1));misch(b,kontur,np.clip((fs*.03-DT)/1.4,0,1));misch(b,tief,np.clip(1-DT/1.2,0,1))
    for i in list(range(0,len(t),2))+list(range(1,len(t),2)):
        l=lagen[i];d=edt(l<.5);di=edt(l>=.5);misch(b,kontur,np.clip((fs*.028-d)/1.5,0,1));q=np.clip((yy-h/2)/fs+.5,0,1);k=q*(len(farben)-1);k0=np.clip(np.floor(k).astype(int),0,len(farben)-2);u=(k-k0)[...,None];fa=np.array(farben)[k0]*(1-u)+np.array(farben)[k0+1]*u
        fa=fa*(1+.10*rauschen(h,w,fs*.05)[...,None]);misch(b,fa,np.clip(1-d/1.2,0,1));gl=np.clip((di-fs*.03)/1.2,0,1)*np.clip((fs*.052-di)/1.2,0,1)*(np.gradient(g(l,3),axis=0)>.004);misch(b,(255,255,255),gl*.9);sch=np.clip((di-fs*.02)/fs*.0,0,1)
        # Blasen in der Füllung
        bl=np.zeros((h,w))
        for _ in range(4):
            ys,xs=np.where((di>fs*.05));
            if len(ys)==0:break
            z=rng.integers(len(ys));r=rng.uniform(.015,.04)*fs;e=np.hypot(yy-ys[z],xx-xs[z]);bl=np.maximum(bl,np.clip((r-e)/1.2,0,1)*(1-np.clip((r*.55-np.hypot(yy-ys[z]+r*.25,xx-xs[z]+r*.25))/1.2,0,1)*.0))
        misch(b,np.array(farben[0])*.55+110,bl*np.clip(1-d,0,1)*.75)
    # Sterne, Tropfen, Nebel
    for _ in range(7):
        ys,xs=np.where(ges>.5);z=rng.integers(len(ys));cx,cy,r=xs[z],ys[z],fs*rng.uniform(.05,.11);st=np.exp(-np.abs(xx-cx)*np.abs(yy-cy)/(r*r*.018))*np.exp(-np.hypot(xx-cx,yy-cy)/(r*.55));misch(b,(255,255,255),np.clip(st*1.6-.15,0,1))
    for _ in range(9):
        ys,xs=np.where(T>.5);z=rng.integers(len(ys));cx=xs[z];y0=ys[xs==cx].max();l=rng.uniform(.06,.3)*fs;m=np.clip((fs*.008+1.2-np.abs(xx-cx))/1.2,0,1)*((yy>y0-4)&(yy<y0+l));misch(b,kontur,m.astype(float))
    ne=np.exp(-np.maximum(D-fs*.3,0)/(fs*.16))*(rng.random((h,w))<np.exp(-np.maximum(D-fs*.3,0)/(fs*.1))*.5)*(D>fs*.3);misch(b,(hg or [farben[0]])[0],ne*.6);return b
def tag(w,h,t,font,fs,f,rot=0,tropf=5):
    L=Image.new('L',(w,h),0);F=fo(font,fs)
    while F.getlength(t)>w*.88:fs-=4;F=fo(font,fs)
    ImageDraw.Draw(L).text((w/2,h/2),t,font=F,fill=255,anchor='mm');L=L.rotate(rot,resample=Image.BICUBIC);a=np.asarray(L)/255.;yy,xx=np.mgrid[0:h,0:w];b=np.zeros((h,w,4));D=edt(a<.5);misch(b,f,np.clip(a*(.93+.1*rauschen(h,w,2)),0,1));misch(b,f,(rng.random((h,w))<np.exp(-D/6)*.35)*(D>0)*.8)
    for _ in range(tropf):
        ys,xs=np.where(a>.5);z=rng.integers(len(ys));cx=xs[z];y0=ys[xs==cx].max();m=np.clip((2.6-np.abs(xx-cx))/1.2,0,1)*((yy>y0-3)&(yy<y0+rng.uniform(15,70)));misch(b,f,m)
    return b
A=np.zeros((2048,2048,4));PL={}
def rein(n,x,y,b):h,w=b.shape[:2];A[y:y+h,x:x+w]=b;PL[n]=(x/2048,1-(y+h)/2048,(x+w)/2048,1-y/2048)
P1=[(60,230,255),(40,110,255),(150,40,255),(255,60,190)];P2=[(255,240,90),(255,150,20),(240,30,60)];P3=[(190,255,90),(20,200,90),(0,110,110)];P4=[(255,190,230),(255,60,150),(120,20,160)];P5=[(245,245,255),(150,170,200),(70,80,120)]
rein('ultimates',0,0,piece(2048,430,'ULTIMATES','bungee',250,P1,((250,220,60),(255,110,30),(255,250,200))))
rein('latte',0,430,piece(1024,400,'LATTE','rubik-mono-one',220,P2,((30,190,200),(20,60,160),(200,255,255)),tief=(110,10,20)))
rein('luzern',1024,430,piece(1024,400,'LUZERN','bungee',210,P3,((255,120,190),(130,40,190),(255,230,250)),tief=(8,50,40)))
rein('mamba',0,830,piece(1024,380,'MAMBA','lilita-one',270,P5,((140,20,30),(30,10,30),(255,90,90)),tief=(20,20,26)))
rein('jeko',1024,830,piece(1024,380,'JEKO','rubik-mono-one',230,P4,((255,200,40),(255,90,20),(255,250,200)),tief=(60,8,80)))
rein('maho',0,1210,piece(1024,380,'MAHO','bungee',250,P2,((40,60,200),(10,20,80),(120,190,255)),tief=(110,0,20)))
rein('6000',1024,1210,piece(700,380,'6000','lilita-one',260,P3,None,tief=(8,50,40)))
rein('t1',1724,1210,tag(324,190,'Latte','sedgwick-ave-display',130,(240,240,245),8));rein('t2',1724,1400,tag(324,190,'ULTIS','permanent-marker',110,(255,60,140),-6))
rein('t3',0,1590,tag(512,220,'Lattenverse','sedgwick-ave-display',150,(20,20,26),4));rein('t4',512,1590,tag(512,220,'LUZERN','permanent-marker',130,(60,230,255),-4));rein('t5',1024,1590,tag(512,220,'Gleis 0','knewave',150,(255,220,40),5));rein('t6',1536,1590,tag(512,220,'BIG LATTE','rubik-wet-paint',110,(255,60,50),0,8))
def schild(w,h,fn):im=Image.new('RGB',(w,h));fn(ImageDraw.Draw(im));a=np.zeros((h,w,4));a[...,:3]=np.asarray(im);a[...,3]=1;return a
def tafel(d):
    d.rectangle((0,0,512,238),fill=(10,14,40));y=16
    for z,o,gl in(('19:27','Emmen','0'),('19:30','Kriens','1'),('19:35','Ebikon','2'),('19:42','Horw','3'),('19:58','Ibiza','99')):
        d.text((18,y),z,font=fo('anton',34),fill=(255,214,60));d.text((130,y),o,font=fo('anton',34),fill=(240,240,250));d.text((455,y),gl,font=fo('anton',34),fill=(255,214,60));y+=43
rein('tafel',0,1810,schild(512,238,tafel))
def auto_(d):
    d.rectangle((0,0,238,238),fill=(180,20,30));d.text((119,40),'LATTE',font=fo('bungee',50),fill=(255,250,240),anchor='mm')
    for r in range(3):
        for k in range(5):x=26+k*46;y=78+r*52;d.polygon([(x-13,y),(x+13,y),(x+9,y+38),(x-9,y+38)],fill=[(245,240,230),(250,200,60),(90,200,110)][(r+k)%3]);d.rectangle((x-15,y-5,x+15,y),fill=(60,20,20))
rein('automat',512,1810,schild(238,238,auto_))
rein('gleis',750,1810,schild(300,119,lambda d:(d.rectangle((0,0,300,119),fill=(16,40,120)),d.text((150,58),'GLEIS 0',font=fo('anton',72),fill=(250,250,255),anchor='mm'))))
rein('stadt',750,1929,schild(300,119,lambda d:(d.rectangle((0,0,300,119),fill=(16,40,120)),d.text((150,58),'Luzern',font=fo('anton',72),fill=(250,250,255),anchor='mm'))))
def plak(t,f1,f2,u):
    def z(d):
        for y in range(238):k=y/238;d.line((0,y,170,y),fill=tuple(int(a*(1-k)+b*k) for a,b in zip(f1,f2)))
        s=64
        while fo('anton',s).getlength(t)>150:s-=2
        d.text((85,80),t,font=fo('anton',s),fill=(255,250,240),anchor='mm');d.text((85,200),u,font=fo('anton',22),fill=(255,250,240),anchor='mm');d.ellipse((55,115,115,175),outline=(255,250,240),width=6)
    return z
for i,(t,a,b,u) in enumerate((('CASINO',(120,10,40),(30,0,40),'TÄGLICH OFFEN'),('FAUNA',(40,10,120),(200,20,140),'NUR NACHTS'),('MÄÄS',(250,140,20),(200,30,60),'MÜNZSCHIEBER'),('LATTE',(20,120,120),(10,30,70),'IMMER KALT'))):rein('plakat%d'%i,1060+i*172,1810,schild(170,238,plak(t,a,b,u)))
b=A.copy();b[...,:3]/=np.maximum(b[...,3:],1e-3);b[...,3]*=255;a=b[...,3:]/255;ohne=np.stack([g(b[...,k]*a[...,0],6)/np.maximum(g(a[...,0],6),1e-3) for k in range(3)],2);b[...,:3]=np.where(a>.02,b[...,:3],ohne);im=Image.fromarray(b.clip(0,255).astype('u1'));im.save('./web/graffiti.png');im.save('./web/graffiti.webp',quality=82,method=6)
import json,os;json.dump(PL,open('./graffiti.json','w'));print(os.path.getsize('./web/graffiti.webp'));v=Image.new('RGBA',im.size,(70,74,82,255));v.alpha_composite(im);v.convert('RGB').resize((1300,1300)).save('./gr.jpg')
