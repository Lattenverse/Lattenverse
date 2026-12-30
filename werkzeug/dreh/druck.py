from PIL import Image,ImageDraw,ImageFont,ImageFilter
import numpy as np,math
FO='./fonts/';CW,CH=320,416
def fo(n,s):return ImageFont.truetype(FO+n+'.ttf',s)
def text(d,x,y,t,n,s,f,rand=0,rf=None,maxw=None):
    F=fo(n,s)
    while maxw and d.textlength(t,font=F)>maxw:s-=2;F=fo(n,s)
    d.text((x,y),t,font=F,fill=f,anchor='mm',stroke_width=rand,stroke_fill=rf)
def blatt(d,x,y,r,f):
    for a,l in((-90,1),(-50,.9),(-130,.9),(-12,.7),(-168,.7),(22,.42),(158,.42)):
        a=math.radians(a);P=[];Q=[]
        for k in range(13):
            u=k/12;b=math.sin(math.pi*u**.8)*.13*l*r*(1+.25*(k%2));X=x+math.cos(a)*u*l*r;Y=y+math.sin(a)*u*l*r;P.append((X-math.sin(a)*b,Y+math.cos(a)*b));Q.append((X+math.sin(a)*b,Y-math.cos(a)*b))
        d.polygon(P+Q[::-1],fill=f)
    d.line((x,y,x+r*.05,y+r*.4),fill=f,width=max(2,int(r*.05)))
def becher(d,x,y,s,f,g):
    d.polygon([(x-s*.42,y-s*.5),(x+s*.42,y-s*.5),(x+s*.3,y+s*.6),(x-s*.3,y+s*.6)],fill=f);d.rounded_rectangle((x-s*.5,y-s*.66,x+s*.5,y-s*.48),s*.06,fill=g);d.rectangle((x-s*.4,y-s*.1,x+s*.4,y+s*.2),fill=g)
A=Image.new('RGBA',(CW*9,CH*2),(0,0,0,0))
def zelle(i,hinten,fn):
    im=Image.new('RGBA',(CW,CH),(0,0,0,0));fn(ImageDraw.Draw(im),im);A.paste(im,(i*CW,0 if hinten else CH))
# Zelle: Breite .48 m, Höhe .62 m, y=.08 unten bis .70 oben; Brust etwa y=.5 -> Zeile .32*CH
def st(im,f):
    d=ImageDraw.Draw(im)
    for k in range(-5,6):x=CW/2+k*47;d.rectangle((x-11,0,x+12,CH),fill=f)
W=(238,236,230,255)
def z0(d,im):st(im,W);d.rounded_rectangle((CW/2-62,92,CW/2+62,232),18,fill=(150,12,24,255));text(d,CW/2,160,'7','graduate',150,W);
def z0h(d,im):st(im,W);d.rectangle((CW/2-104,58,CW/2+104,100),fill=(150,12,24,255));text(d,CW/2,79,'MAHO','anton',36,W);d.rounded_rectangle((CW/2-76,112,CW/2+76,290),20,fill=(150,12,24,255));text(d,CW/2,200,'7','graduate',200,W)
def z1(d,im):text(d,CW/2,140,'LATTE','bungee',74,(244,240,255,255),maxw=250);text(d,CW/2,186,'MADE IN LUZERN','anton',20,(244,240,255,255))
def z1h(d,im):text(d,CW/2,120,'ULTIMATES','unifrakturcook',62,(244,240,255,255),maxw=260);blatt(d,CW/2,240,72,(110,230,120,255))
def z2(d,im):blatt(d,CW/2,190,66,(238,236,230,255))
def z2h(d,im):text(d,CW/2,120,'STATIST','bungee',60,W,maxw=250);text(d,CW/2,166,'NR. 1','anton',34,W)
def z3(d,im):text(d,CW/2,150,'ULTIMATES','unifrakturcook',56,W,maxw=240)
def z3h(d,im):text(d,CW/2,130,'WORLD TOUR','anton',44,W);[text(d,CW/2,176+i*26,t,'anton',20,W) for i,t in enumerate(['EMMEN','KRIENS','HORW','EBIKON','ROOT D4','BAHNHOF LUZERN'])]
def z4(d,im):becher(d,CW/2,160,96,(196,30,40,255),(245,240,232,255))
def z4h(d,im):text(d,CW/2,140,'LATTENVERSE','bungee',50,W,maxw=258)
def z5(d,im):text(d,CW/2-64,120,'CREW','anton',30,W)
def z5h(d,im):text(d,CW/2,130,'FILM','anton',84,W);text(d,CW/2,200,'CREW','anton',84,W)
def z6(d,im):text(d,CW/2,150,'6000','graduate',110,(250,205,60,255),maxw=240)
def z6h(d,im):text(d,CW/2,140,'LUZERN','bungee',70,(250,205,60,255),maxw=250)
def z7(d,im):text(d,CW/2-64,120,'REGIE','anton',28,W)
def z7h(d,im):text(d,CW/2,150,'REGIE','anton',110,W)
def z8(d,im):text(d,CW/2-52,150,'DEA','anton',38,(250,196,20,255))
def z8h(d,im):text(d,CW/2,165,'DEA','anton',150,(250,196,20,255),maxw=250);text(d,CW/2,262,'LUZERN','anton',34,(250,196,20,255))
for i,(a,b) in enumerate(((z0,z0h),(z1,z1h),(z2,z2h),(z3,z3h),(z4,z4h),(z5,z5h),(z6,z6h),(z7,z7h),(z8,z8h))):zelle(i,0,a);zelle(i,1,b)
# Druck leicht rissig
a=np.asarray(A).copy();rng=np.random.default_rng(1);from scipy.ndimage import gaussian_filter as g
n=g(rng.normal(size=a.shape[:2]),1.2);n/=n.std();a[:,:,3]=(a[:,:,3]*np.clip(1.02-.5*(n>1.9),0,1)).astype('u1');Image.fromarray(a).save('./web/druck.png')
