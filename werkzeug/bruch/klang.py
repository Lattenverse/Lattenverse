# Ton zu allen Szenen, vollständig gerechnet: Wind, Vögel, Schritte, Holz, Bergsturz (aus den Aufschlägen der Rechnung), Dunkelheit, Spital
import numpy as np,json,os,sys
from scipy.signal import butter,sosfilt,fftconvolve,sosfiltfilt
from scipy.io import wavfile
SR=44100;R=np.random.default_rng(12)
rausch=lambda n:R.normal(0,1,int(n))
def bp(x,a,b,o=2):
    s=butter(o,[a,min(b,SR*.49)],'band',fs=SR,output='sos') if a>0 else butter(o,b,'low',fs=SR,output='sos');return sosfilt(s,x)
hp=lambda x,a,o=2:sosfilt(butter(o,a,'high',fs=SR,output='sos'),x)
tp=lambda x,a,o=2:sosfilt(butter(o,a,'low',fs=SR,output='sos'),x)
def braun(n):x=np.cumsum(rausch(n));x=hp(x,18);return x/np.abs(x).max()
t_=lambda n:np.arange(int(n))/SR
def hall(T=2.,hell=5000,vor=.02,seed=1):
    r=np.random.default_rng(seed);n=int(T*SR);h=[]
    for k in range(2):x=r.normal(0,1,n)*np.exp(-t_(n)*6.9/T);x=tp(x,hell,1);x[:int(vor*SR)]=0;h.append(x/np.sqrt((x**2).sum()))
    return np.array(h)
class Spur:
    def __init__(s,T):s.a=np.zeros((2,int(T*SR)));s.T=T
    def setz(s,x,t,g=1.,pan=0.):
        x=np.atleast_2d(x);x=np.repeat(x,2,0) if len(x)==1 else x;i=int(t*SR);
        if i<0:x=x[:,-i:];i=0
        n=min(x.shape[1],s.a.shape[1]-i)
        if n>0:p=(np.clip(pan,-1,1)+1)*np.pi/4;s.a[0,i:i+n]+=x[0,:n]*g*np.cos(p)*1.414;s.a[1,i:i+n]+=x[1,:n]*g*np.sin(p)*1.414
    def raum(s,h,g):
        w=np.stack([fftconvolve(s.a[k],h[k])[:s.a.shape[1]] for k in range(2)]);s.a+=w*g
def huelle(n,an,ab):
    t=t_(n);return np.minimum(1,t/max(an,1e-4))*np.exp(-np.maximum(0,t-an)/ab)
def wind(T,st=1.):
    n=int(T*SR);o=[]
    for k in range(2):
        x=braun(n)*.6+bp(rausch(n),180,700,1)*.10;m=tp(rausch(n),.35,1);m=m/(np.abs(m).max()+1e-9);y=bp(rausch(n),420,900,1);o.append((x*.5+y*.16*(.35+np.clip(m,0,1)))*(.6+.4*m))
    return np.array(o)*.35*st
def vogel(art=0):
    f=[]
    if art==0:  # Buchfink: fallende Triller
        for i in range(9):n=int(.055*SR);t=t_(n);f0=4600-260*i+300*np.sin(i);f.append(np.sin(2*np.pi*(f0*t-9000*t*t))*np.abs(np.sin(np.pi*t/t[-1]))**1.5*(.5+.05*i));f.append(np.zeros(int(.028*SR)))
        n=int(.20*SR);t=t_(n);f.append(np.sin(2*np.pi*(2700*t+2600*t*t))*np.abs(np.sin(np.pi*t/t[-1]))*.9)
    elif art==1:  # Meise
        for i in range(3):
            for fr,d in((5200,.10),(3900,.13)):n=int(d*SR);t=t_(n);f.append(np.sin(2*np.pi*fr*t+.3*np.sin(2*np.pi*28*t))*np.abs(np.sin(np.pi*t/t[-1]))**.7);f.append(np.zeros(int(.03*SR)))
    else:  # Rabe, fern
        for i in range(3):n=int(.24*SR);t=t_(n);f0=560-60*t/t[-1];s=np.sign(np.sin(2*np.pi*f0*t+2.5*np.sin(2*np.pi*71*t)))*.5+rausch(n)*.35;f.append(bp(s,700,2400)*np.abs(np.sin(np.pi*t/t[-1]))**.6);f.append(np.zeros(int(.20*SR)))
    return np.concatenate(f)
def schritt(barfuss=True,g=1.):
    n=int(.34*SR);x=np.zeros(n)
    for i in range(46):
        t0=abs(R.normal(.05,.045));m=int(R.uniform(.003,.014)*SR);k=bp(rausch(m+200),R.uniform(900,2600),R.uniform(3200,8500),1)[:m]*np.exp(-t_(m)*SR/m*4.5);i0=int(t0*SR)
        if i0+m<n:x[i0:i0+m]+=k*R.uniform(.15,.8)
    x+=tp(rausch(n),160)*huelle(n,.006,.045)*3.2;return x*.32*g
def stein(gr=.2,hart=1.):
    """Aufschlag eines Steins, gr in Metern"""
    T=.10+min(1.4,gr*.9);n=int(T*SR);t=t_(n);f=min(2400,260/gr**.75);x=bp(rausch(n),f*.45,min(f*3.2,14000),1)*np.exp(-t/(.012+gr*.055));x+=np.sin(2*np.pi*(f*.30*t*np.exp(-t*3)))*np.exp(-t/(.02+gr*.09))*1.1
    for k in range(3):x+=np.sin(2*np.pi*f*R.uniform(1.1,3.4)*t+R.uniform(0,6))*np.exp(-t/(.006+gr*.012))*.35*hart
    return x/np.abs(x).max()
def knack(st=1.,T=.9):
    """Riss: scharfer Schlag mit Splittern"""
    n=int(T*SR);t=t_(n);x=hp(rausch(n),900)*np.exp(-t/.004)*1.6+bp(rausch(n),220,1800)*np.exp(-t/.022)+np.sin(2*np.pi*(95*t-30*t*t))*np.exp(-t/.07)*1.2
    for i in range(int(16*st)):
        i0=int(R.exponential(.10)*SR);m=int(.012*SR)
        if i0+m<n:x[i0:i0+m]+=hp(rausch(m),1500)*np.exp(-t_(m)/.0022)*R.uniform(.1,.6)*np.exp(-i0/SR*3)
    return x/np.abs(x).max()*st
def wurzelriss():
    n=int(.8*SR);t=t_(n);x=hp(rausch(n),700)*np.exp(-t/.007)*1.2+bp(rausch(n),160,900)*np.exp(-t/.03)*1.5+np.sin(2*np.pi*(190*t-160*t*t))*np.exp(-t/.05)
    for i in range(26):
        i0=int(abs(R.normal(.03,.07))*SR);m=int(R.uniform(.002,.008)*SR);x[i0:i0+m]+=bp(rausch(m+60),700,5200,1)[60:]*np.linspace(1,0,m)*R.uniform(.2,1.1)
    for i in range(20):
        i0=int((.12+abs(R.normal(0,.18)))*SR);m=int(.010*SR)
        if i0+m<n:x[i0:i0+m]+=bp(rausch(m+100),1200,7000,1)[100:]*np.exp(-t_(m)/.003)*R.uniform(.04,.22)
    return x/np.abs(x).max()
def knarz(T=2.4):
    """Zähes Holz unter Zug: dichte Folge kleiner Ruckler"""
    n=int(T*SR);x=np.zeros(n);t=0.
    while t<T-.05:
        m=int(.030*SR);i=int(t*SR);f=R.uniform(260,420);q=t_(m);k=(np.sin(2*np.pi*f*q)+.6*np.sin(2*np.pi*f*2.72*q+1)+.4*bp(rausch(m+100),500,3800,1)[100:])*np.exp(-q/.0055)*R.uniform(.25,1);x[i:i+m]+=k;t+=R.uniform(.008,.030)*(1+.7*np.sin(t*4))
    x+=bp(rausch(n),300,1500,1)*.03;f=int(.12*SR);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);return x/np.abs(x).max()
def begrenz(a,ziel=.92):
    p=np.abs(a).max(0);from scipy.ndimage import maximum_filter1d,uniform_filter1d
    q=uniform_filter1d(maximum_filter1d(p,int(.012*SR)),int(.012*SR));g=np.minimum(1,ziel/(q+1e-9));g=uniform_filter1d(g,int(.02*SR));return np.tanh(a*g*1.02)
def sichere(n,a):
    os.makedirs('ton',exist_ok=True);wavfile.write('ton/%s.wav'%n,SR,(np.clip(a.T,-1,1)*32767).astype('i2'));print(n,round(a.shape[1]/SR,2),'s  max',np.abs(a).max().round(2),'eff',np.sqrt((a**2).mean()).round(3))
def bergsturz(sp,t0,VOR,ENDE,FPS=24,n_=1700):
    """t0 = Zeitpunkt des ersten Bildes der Folge in der Spur"""
    D=np.load('sturz.npz');K=D['K'];P=D['P'];nt=int(D['nt']);tr=D['tr'];tv=t0+VOR/FPS;kam=np.array([.8,9,1.5])
    v=np.linalg.norm(np.diff(P,axis=0),axis=2)*FPS;ge=np.r_[np.full(nt,14.),D['sg']**3*2.6*3];E=(v**2*ge).sum(1);E=np.r_[E,E[-1]];E=np.sqrt(E/E.max())
    # Risse
    for q,g in((-.95,.55),(-.45,.8),(-.12,.7),(tr.min(),1.),(np.percentile(tr,8),.9),(np.percentile(tr,25),.95),(np.percentile(tr,45),.8),(np.percentile(tr,70),.7)):sp.setz(knack(g,1.1),tv+q+.05,.75*g,R.uniform(-.4,.4))
    T=ENDE/FPS;n=int(T*SR);e=np.interp(np.arange(n)/SR,np.arange(len(E))/FPS,E);e=e**1.25*np.minimum(1,np.arange(n)/SR/.6)
    for k in range(2):
        s=np.zeros((2,n));s[k]=(braun(n)*1.5+tp(rausch(n),75)*3.4+bp(rausch(n),70,260,1)*.42*(1+.8*tp(rausch(n),9,1)/.02*.02)+bp(rausch(n),260,1400,1)*.15)*e;s[k]+=bp(rausch(n),1500,7500,1)*.070*e**1.6;sp.setz(s,tv+.05,1.)
    sub=np.sin(2*np.pi*np.cumsum(34+9*np.sin(np.arange(n)/SR*5.1)+4*tp(rausch(n),3,1))/SR)*e*.45;sp.setz(sub,tv+.05)
    k=K[K[:,0]<ENDE];o=np.argsort(-k[:,4]);gr=k[o[:260]];kl=k[R.choice(o[260:9000],min(n_,len(o)-261),replace=False)]
    for S_,gg in((gr,.55),(kl,.16)):
        for f,x,y,z,im in S_:
            d=np.linalg.norm(np.array([x,y,z])-kam);g=min(1.,(im/3e5)**.33);s=stein(np.clip(.10+.9*g*R.uniform(.5,1.2),.08,1.4));sp.setz(s,tv+f/FPS+R.uniform(0,.04)+d/340,gg*(.25+g)*min(1.6,9/d),(x-.8)/(abs(y-9)+4))
    for i in range(900):  # Kies und Splitter
        t=R.random()*T;q=np.interp(t,np.arange(len(E))/FPS,E)
        if R.random()<q:sp.setz(stein(R.uniform(.02,.07)),tv+t,.10*R.uniform(.3,1),R.uniform(-1,1))
def herz(T,bpm=58,g=1.,start=0.):
    n=int(T*SR);x=np.zeros(n);t=start
    while t<T-.6:
        for d,f,a in((0,52,1.),(.28,66,.62)):
            m=int(.16*SR);q=t_(m);i=int((t+d)*SR);x[i:i+m]+=np.sin(2*np.pi*(f*q-60*q*q))*np.sin(np.pi*np.minimum(1,q/.14))**1.2*a
        t+=60/bpm
    return tp(x,150)*g
def tinnitus(T,ab=2.6):n=int(T*SR);t=t_(n);return (np.sin(2*np.pi*3420*t)*.7+np.sin(2*np.pi*3447*t)*.5+np.sin(2*np.pi*6110*t)*.12)*np.exp(-t/ab)*np.minimum(1,t/.05)
def piep(f=988,T=.12):n=int(T*SR);t=t_(n);return np.sin(2*np.pi*f*t)*np.minimum(1,np.minimum(t,T-t)/.006)*.5+np.sin(2*np.pi*f*2*t)*.06*np.minimum(1,np.minimum(t,T-t)/.006)
def tuer(T=1.5):
    n=int(T*SR);t=t_(n);v=np.sin(np.pi*np.clip(t/T,0,1))**.6;ph=2*np.pi*np.cumsum(90+120*v)/SR;x=(np.sin(ph)*.25+np.sin(ph*2.01)*.12+bp(rausch(n),500,2600,1)*.20+bp(rausch(n),120,400,1)*.3)*v;x[-int(.05*SR):]+=tp(rausch(int(.05*SR)),300)*2*np.exp(-t_(int(.05*SR))/.012);return x
def atem(T=1.6,ein=True):n=int(T*SR);t=t_(n);h=np.sin(np.pi*np.clip(t/T,0,1))**1.4;x=bp(rausch(n),500 if ein else 300,2400 if ein else 1500,1);return x*h*.5
