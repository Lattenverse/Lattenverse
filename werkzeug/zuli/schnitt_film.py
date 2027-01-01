# Schnitt der Filmszene: Filmkurve, Leuchten, Korn, Standbild mit blauem Balken. mf/*.exr + mf/film.wav -> web/aus/michelle.mp4
import sys,subprocess,os;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../bruch'))
from ton import *
import numpy as np,cv2
W_,H_=720,1280;N=dict(A=36,B=58,C=24,D=56);FR=36
yy,xx=np.mgrid[0:H_,0:W_].astype('f4');vig=1-.25*np.clip((((xx/W_-.5)*1.05)**2+((yy/H_-.5)*.92)**2)*2.1,0,1)**1.3
def auf(a,inter=cv2.INTER_LANCZOS4):return cv2.resize(a.astype('f4'),(W_,H_),interpolation=inter)
def laden(k,f):
    while True:
        p='mf/%s_%03d.exr'%(k,f)
        if os.path.exists(p):return np.maximum(auf(lies(p)[0]),0)
        f-=1
        if f<0:raise SystemExit('fehlt: '+k)
def leuchten(x,st=.10,ab=1.5,strahl=1.):
    h=np.minimum(np.maximum(x-ab,0),12.);k=cv2.resize(h,(W_//4,H_//4),interpolation=cv2.INTER_AREA);s=sum(cv2.GaussianBlur(k,(0,0),q)*w for q,w in((2,.6),(7,.3),(22,.16)));k=np.maximum(k-4.,0);s+=strahl*1.5*cv2.GaussianBlur(k,(0,0),40,sigmaY=.8)*.55*np.array([.55,.8,1.25],'f4');return x+cv2.resize(s,(W_,H_),interpolation=cv2.INTER_LINEAR)*st*6
def farbe(x,ev=.12,f=0,korn=.016):
    """Filmlook: kräftiger Kontrast, kühle Schatten, warme Lichter"""
    x=agx(x,ev,(1.42,1.34));l=(x@np.array([.2126,.7152,.0722],'f4'))[...,None];x=x+(1-l)**2.2*np.array([-.020,.002,.030],'f4')+l**1.6*np.array([.022,.006,-.020],'f4');x=x*vig[...,None];r=np.random.default_rng(f);g=cv2.GaussianBlur(r.normal(0,1,(H_,W_)).astype('f4'),(0,0),.7)*korn*1.6;return np.clip(x+(g*(.55+.45*(1-np.abs(l[...,0]*2-1))))[...,None],0,1)
def zoom(a,z,dx=0,dy=0,cx=.5,cy=.36):M=np.array([[z,0,W_*cx*(1-z)+dx],[0,z,H_*cy*(1-z)+dy]],'f4');return cv2.warpAffine(a,M,(W_,H_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
def halt_vor():
    a=laden('B',57);q=lies('mf/B_frei.exr');c=np.maximum(auf(q[0]),0);m=np.clip(auf(q[1] if q[1].ndim==2 else q[1][...,0],cv2.INTER_LINEAR),0,1)
    hg=a.copy();k=cv2.dilate((m>.02).astype('u1'),np.ones((15,15),'u1'));w=1-k.astype('f4');z=np.zeros_like(a);n=np.zeros((H_,W_),'f4')
    for s in(6,14,34,80,200):
        u=cv2.GaussianBlur(w,(0,0),s);v=cv2.GaussianBlur(a*w[...,None],(0,0),s);neu=(n<.5)&(u>.02);z[neu]=(v/np.maximum(u,1e-4)[...,None])[neu];n[neu]=1
    hg=np.where(k[...,None]>0,cv2.GaussianBlur(z,(0,0),9),a);return c,m,hg
_v=None
def standbild(i):
    """i 0..35: Figur bleibt farbig, Hintergrund blau, Balken fährt ein"""
    global _v
    if _v is None:_v=halt_vor()
    c,m,hg=_v;t=i/FR;e=1-(1-min(1,i/7))**3;zf=1.0+.030*e+.045*t;zh=1.0+.012*t
    h=farbe(zoom(hg,zh),.0,i,.0);l=h@np.array([.3,.59,.11],'f4');l=np.clip((l-.18)*1.35,0,1);b=l[...,None]**1.1*np.array([.34,.58,1.0],'f4')*.86+np.array([.010,.022,.070],'f4');b=b*(1-e)*0+b
    # schräger Balken und feine Linien
    s=(yy-H_*.868)+(xx-W_/2)*.16;br=H_*.072;u=np.clip(br-np.abs(s),0,1.5)/1.5;weg=np.clip((e*1.9*W_-(xx+s*.3))/40,0,1);B_=u*weg;vorn=[]
    for o,d,a_ in((1.13,3.,1.),(1.24,1.6,.7),(-1.16,2.2,.8)):w=np.clip(d-np.abs(s-br*o),0,1)*np.clip((e*2.2*W_-np.abs(xx-(0 if o>0 else W_)))/60,0,1)*a_;vorn.append(w)
    fz=zoom(np.dstack([c,m]),zf,dy=6*t);a=np.clip(fz[...,3:],0,1);f=farbe(fz[...,:3]/np.maximum(a,.02),.16+.9*np.exp(-i/2.2),i,.0)
    rand=cv2.GaussianBlur(cv2.dilate(a[...,0],cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))),(0,0),1.2);b=b*(1-rand[...,None]*.95)+rand[...,None]*.95
    x=b*(1-a)+f*a;x=x*(1-B_[...,None])+np.array([.070,.225,.80],'f4')*(1-.25*np.clip((s+br)/(2*br),0,1))[...,None]*B_[...,None]
    for w in vorn:x=x*(1-w[...,None])+w[...,None]
    r=np.random.default_rng(900+i);return np.clip(x*(.90+.10*vig[...,None])+cv2.GaussianBlur(r.normal(0,1,(H_,W_)).astype('f4'),(0,0),.7)[...,None]*.02,0,1)
def bild(i):
    if i<36:return farbe(leuchten(laden('A',i),.05,2.2,0.),.34,i)
    if i<94:return farbe(leuchten(laden('B',i-36),.04,2.2,0.),.20,i)
    if i<130:return standbild(i-94)
    if i<148:return farbe(leuchten(laden('C',i-130),.13,2.6),.42,i)
    return farbe(leuchten(laden('D',i-148),.11,2.6),.32,i)
if __name__=='__main__':
    if len(sys.argv)>1:
        L=eval(sys.argv[1]);cv2.imwrite('m.png',np.concatenate([(cv2.resize(bild(i),(360,640),interpolation=cv2.INTER_AREA)[...,::-1]*255).astype('u1') for i in L],1));sys.exit()
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W_,H_),'-r','24','-i','-','-i','mf/film.wav','-c:v','libx264','-profile:v','high','-preset','veryslow','-crf','23','-pix_fmt','yuv420p','-g','48','-c:a','aac','-b:a','128k','-movflags','+faststart','-shortest','web/aus/michelle.mp4'],stdin=subprocess.PIPE)
    for i in range(204):p.stdin.write((bild(i)*255+.5).astype('u1').tobytes())
    p.stdin.close();p.wait();print(os.path.getsize('web/aus/michelle.mp4'))
