# Ton zur Filmszene mit Michelle: Vorbeifahrt, Brille, Schlag, Zweizylinder, Abfahrt. -> mf/film.wav
from ton_fahrt import *
from scipy.ndimage import gaussian_filter1d as gf
T=8.5;N=int(T*SR);t=t_(N);A=np.zeros((2,N))
def drauf(x,t0,g=1.,p=0.):
    x=np.stack([x,x]) if x.ndim==1 else x;i=int(t0*SR);a=max(0,-i);m=min(x.shape[1]-a,N-max(i,0))
    if m>0:A[:,max(i,0):max(i,0)+m]+=x[:,a:a+m]*g*np.array([[min(1,1-p)],[min(1,1+p)]])
def zwei(u,last,n,zuend=(0,.375),st=(1.,.84),f0=96,seed=3):
    """Motor mit laufender Drehzahl: u Umdrehungen je Minute, last 0..1 je Abtastwert"""
    r=np.random.default_rng(seed);ph=np.cumsum(u/120)/SR;x=np.zeros(n)
    for z,s in zip(zuend,st):
        q=np.floor(ph-z);w=np.flatnonzero(np.diff(q)>0);x[w]+=s*(1+r.normal(0,.10,len(w)))*(.30+.70*last[w])
    m=int(.16*SR);q=t_(m);h=sum(a*np.sin(2*np.pi*f*q+p)*np.exp(-q/(.013/(1+f/900))) for f,a,p in((f0,1.,0),(f0*1.9,.9,.4),(f0*3.05,.75,1),(f0*4.6,.55,2),(f0*7.2,.42,.3),(f0*11.5,.30,1),(f0*17.,.20,.5)))+bp(r.normal(0,1,m),300,4600,1)*np.exp(-q/.0035)*.6
    from scipy.signal import fftconvolve;y=fftconvolve(x,h)[:n];y=y/(np.abs(y).max()+1e-9);y=np.tanh(y*3.4);y=hp(y,45)+1.2*hp(y,480,1);an=bp(r.normal(0,1,n),900,5200,1)*(.3+.7*np.abs(np.sin(np.pi*ph*2)))*last*.10;return (y+an)/(np.abs(y).max()+1e-9)
def doppler(x,d,c=343.):
    """d: Abstand in Metern je Abtastwert; Laufzeit und Lautstärke"""
    n=len(x);z=np.arange(n)-d/c*SR;return np.interp(z,np.arange(n),x,left=0)*np.minimum(1.,3.2/np.maximum(d,1.))
# A: rotes Auto von hinten an der Kamera vorbei, dann Blick hinauf
m=int(1.9*SR);q=t_(m);y=-35+44*q+30.;d=np.hypot(y,2.9);u=np.full(m,5600.)+500*q;car=zwei(u,np.ones(m),m,(0,.125,.25,.375,.5,.625,.75,.875),(1.,.86,.92,.62,.95,.7,.88,.74),80,5);car=doppler(np.r_[np.zeros(0),car],d);drauf(car,0,1.05,-.15)
w=bp(rausch(m),220,2600,1)*np.minimum(1,3./d)**1.2;drauf(norm(w),0,.42,-.1)
n=int(1.0*SR);q=t_(n);v=np.sin(np.pi*np.clip(q/1.,0,1))**2;s=rausch(n);z=np.stack([bp(np.roll(s,k*40),500,3200,1) for k in(0,1)])*v;drauf(norm(z),.36,.20)
# Luft auf der Brücke
W_=wind(4.);L=np.tile(W_,(1,3))[:,:N];h=np.interp(t,[0,1.2,1.6,3.85,3.93,5.3,5.42,6.12,6.2,8.2,8.5],[.05,.10,.20,.20,.03,.03,.10,.10,.52,.42,.1]);A+=L*h
# B: Leder, Bügel, leises Klingen
n=int(.35*SR);q=t_(n);drauf(norm(bp(rausch(n),500,2600,1)*np.exp(-((q-.14)/.07)**2)),1.62,.13,-.3);drauf(norm(bp(rausch(n),700,3600,1)*np.exp(-((q-.12)/.05)**2)),2.18,.12,-.2)
for t0,f,g in((2.14,3900,.10),(2.17,5200,.07),(2.62,4300,.05)):n=int(.3*SR);q=t_(n);drauf(sum(a*np.sin(2*np.pi*f*k*q) for k,a in((1,1),(1.53,.6),(2.31,.4)))*np.exp(-q/.045),t0,g,-.25)
# Anlauf zum Standbild, Schlag und Verschluss
n=int(.55*SR);q=t_(n);x=bp(rausch(n),300,6000,1)*(q/.55)**3;drauf(norm(x),3.917-.55,.34)
drauf(schwere(1.6),3.917,1.0);drauf(kamera(),3.917,.55);n=int(1.5*SR);q=t_(n);b=sum(np.sin(2*np.pi*f*q+f)*a for f,a in((55,1.),(55.4,.8),(82.5,.45),(110.3,.35)));drauf(norm(np.tanh(b))*np.exp(-q/1.1)*np.minimum(1,q/.02),3.917,.34)
# C und D: Motorrad. Drehzahl und Abstand zur Kamera wie im Bild
t0=5.417;m=N-int(t0*SR);q=t_(m);tc=q;td=q-.75
u=np.interp(tc,[0,.16,.20,.34,.44,.60,.66,.74,.76,1.35,1.40,2.05,2.10,3.2],[1250,1250,1300,5200,4300,3000,3800,5600,6400,9400,7100,9300,7500,8700]);la=np.interp(tc,[0,.16,.20,.34,.40,.58,.62,1.35,1.36,1.40,1.42,2.05,2.06,2.10,2.12,3.2],[.18,.18,.9,1,.25,.2,1,1,.1,.1,1,1,.1,.1,1,1]);u=gf(u,SR*.012);eng=zwei(u,gf(la,SR*.006),m)
yc=np.where(tc<.62,0,26*(np.maximum(tc,.62)-.62)**2);dc=np.hypot(2.62-yc-.6,.9)
R_=np.interp(td,[0,.8,1.25,1.6,2.4],[3.7,3.3,4.0,8.0,24.]);d=np.where(tc<.75,dc,R_);d=gf(d,SR*.02);y=doppler(eng,d)*np.where(tc<.75,1.,1.25);pan=np.where(tc<.75,-.1,np.interp(td,[0,.9,1.4,2.3],[.0,-.1,.25,0]));g=.92*np.minimum(1,q/.01)
A[:,-m:]+=np.stack([y*(1-np.maximum(pan,0)),y*(1+np.minimum(pan,0))])*g
n=int(.10*SR);q=t_(n);drauf(norm(hp(rausch(n),1500)*np.exp(-q/.003)+np.sin(2*np.pi*900*q)*np.exp(-q/.006)),t0+.205,.20)   # Licht an
drauf(vorbei(),t0+.50,.85,-.3);n=int(.5*SR);q=t_(n);drauf(norm(bp(rausch(n),650,1500,2)*np.exp(-q/.16)),t0+.60,.22)                              # Reifen, Vorbeifahrt
S_=sirene();drauf(S_[:,:int(.95*SR)]*np.minimum(1,np.arange(int(.95*SR))[::-1]/SR/.15) if S_.ndim==2 else S_[:int(.95*SR)]*np.minimum(1,np.arange(int(.95*SR))[::-1]/SR/.15),t0+1.2,.16,.15)
drauf(vorbei(),t0+.87,.50,.5);drauf(vorbei(),t0+2.5,.55,.5)
# Kurzer Hall, Begrenzer, Ende
h=np.stack([rausch(int(.9*SR))*np.exp(-t_(int(.9*SR))/.16) for _ in range(2)]);from scipy.signal import fftconvolve
for k in range(2):A[k]+=norm(fftconvolve(tp(A[k],5200,1),h[k])[:N])*.10*np.abs(A[k]).max()
A*=np.minimum(1,np.minimum(t/.004,(T-t)/.20));A=begrenz(A/np.percentile(np.abs(A),99.85)*.92,.96);wavfile.write('mf/film.wav',SR,(A.T*32000).astype('<i2'));print('Spitze',np.abs(A).max(),'RMS je Abschnitt',[round(float(np.sqrt((A[:,int(a*SR):int(b*SR)]**2).mean())),3) for a,b in((0,.7),(.7,1.5),(1.5,3.9),(3.9,5.4),(5.4,6.17),(6.17,7.4),(7.4,8.5))])
