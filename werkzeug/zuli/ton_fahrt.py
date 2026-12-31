# Ton zur Fahrt in den Zuli, vollständig gerechnet: Achtzylinder in drei Drehzahlen, Wind, Reifen, Tunnel, Anlasser, Sirene, Stoss, Musik.
#   python3 ton_fahrt.py   ->  web/aus/klang.m4a, web/aus/musik.m4a und web/src/bogen.js (Lage der Stücke in Sekunden)
# Schleifen sind in sich periodisch und liegen mit etwas Zugabe vor und nach der Schleife in der Datei, darum stört der Vorlauf des m4a nicht.
import numpy as np,os,sys,json,subprocess
from scipy.signal import butter,sosfilt,sosfiltfilt
from scipy.io import wavfile
HIER=os.path.dirname(os.path.abspath(__file__));SR=44100;R=np.random.default_rng(47)
rausch=lambda n:R.normal(0,1,int(n));t_=lambda n:np.arange(int(n))/SR
def fi(x,f,art,o=2):return sosfilt(butter(o,np.minimum(f,SR*.49),art,fs=SR,output='sos'),x)
bp=lambda x,a,b,o=2:fi(x,[a,b],'band',o);hp=lambda x,a,o=2:fi(x,a,'high',o);tp=lambda x,a,o=2:fi(x,a,'low',o)
def norm(x,g=1.):return x/(np.abs(x).max()+1e-9)*g
def spektrum(n,f):
    """Periodisches Rauschen: Amplitude je Frequenz aus f(Hz), zufällige Phase"""
    q=np.fft.rfftfreq(n,1/SR);A=f(np.maximum(q,1.));A[0]=0;return norm(np.fft.irfft(A*np.exp(2j*np.pi*R.random(len(q))),n))
def falt(x,h):
    """Periodisch falten"""
    n=len(x);return np.fft.irfft(np.fft.rfft(x)*np.fft.rfft(np.r_[h,np.zeros(n-len(h))] if len(h)<n else h[:n]),n)
glocke=lambda f,m,b:np.exp(-(np.log2(f/m)/b)**2)
# ---- Achtzylinder: acht Zündungen je zwei Umdrehungen, Auspuffstösse der beiden Bänke ungleich laut (das Blubbern)
def hell(x,f0=34,hoch=1.,um=420.):
    """Periodisch filtern: Gleichanteil weg, Mitten anheben, damit es auch auf Handylautsprechern trägt"""
    n=x.shape[-1];q=np.fft.rfftfreq(n,1/SR);A=1/np.sqrt(1+(f0/np.maximum(q,.01))**8)*(1+hoch*q**2/(q**2+um**2));A[0]=0;return np.fft.irfft(np.fft.rfft(x)*A,n)
def motor(upm,zyk,last=1.):
    P=120/upm;n=int(round(P*zyk*SR));x=[np.zeros(n),np.zeros(n)];bank=[0,1,0,0,1,0,1,1];st=[1.,.86,.92,.62,.95,.70,.88,.74]
    for c in range(zyk):
        for k in range(8):
            t=(c+k/8+R.normal(0,.0035))*P;i=int(t*SR)%n;x[bank[k]][i]+=st[k]*R.normal(1,.10)
    m=int(.22*SR);t=t_(m);o=np.zeros((2,n))
    def rohr(f0,ab,s):   # Auspuff: gedämpfte Eigentöne und ein kurzer Knall
        return sum(a*np.sin(2*np.pi*f*t+p)*np.exp(-t/ab/(1+f/900)) for f,a,p in((f0,.85,0),(f0*1.93,.80,.4),(f0*3.1,.74,1.1),(f0*4.7,.60,2.),(f0*7.3,.46,.3),(f0*11.2,.30,1.7),(f0*17.1,.16,.9)))+bp(R.normal(0,1,m),250,3800,1)*np.exp(-t/.0045)*.55*s
    for b in range(2):o[b]=falt(x[b],rohr(78+b*7,.016,last))+falt(x[b],rohr(152+b*11,.006,last))*.6
    mi=(o[0]+o[1])/2;o=np.stack([mi*.8+o[0]*.35,mi*.8+o[1]*.35]);o=hell(o,34,.9);o=np.tanh(o/np.abs(o).max()*2.6)*.6;o=hell(o,36,.4)
    # Ansaugen und Ventile: Rauschen im Takt der Zündung
    h=np.abs(np.sin(np.pi*np.arange(n)/n*zyk*8))**.7;r=spektrum(n,lambda f:glocke(f,900,1.2)*.9+glocke(f,3200,.9)*.35);o+=r*h*.10*last
    return o/np.abs(o).max()
def wind(T=4.):n=int(T*SR);return np.stack([spektrum(n,lambda f:glocke(f,170,1.4)+.55*glocke(f,900,1.6)+.10*glocke(f,4200,1.2))*(1+.18*np.sin(2*np.pi*np.arange(n)/n*3+k)) for k in range(2)])
def reifen(T=3.):n=int(T*SR);return np.stack([spektrum(n,lambda f:glocke(f,95,.8)*1.2+glocke(f,680,.9)*.55+glocke(f,1500,.5)*.12) for k in range(2)])
def tunnel(T=4.):n=int(T*SR);return np.stack([spektrum(n,lambda f:glocke(f,62,.5)*1.4+glocke(f,125,.35)+glocke(f,430,.9)*.35)*(1+.12*np.sin(2*np.pi*np.arange(n)/n*2+k*2)) for k in range(2)])
def see(T=6.):
    n=int(T*SR);u=np.arange(n)/n;o=[]
    for k in range(2):w=sum((.5+.5*np.sin(2*np.pi*(c*u+p)))**6*a for c,p,a in((2,.1+k*.1,1.),(3,.6,.7)));o.append(spektrum(n,lambda f:glocke(f,700,1.3)+.4*glocke(f,2600,1.))*w*.6+spektrum(n,lambda f:glocke(f,220,1.2))*.12)
    o=np.array(o)
    for t0,f0,p in((1.1,4300,.3),(1.4,4700,.3),(3.9,3800,.8),(4.15,4200,.8),(4.4,3900,.8)):m=int(.11*SR);t=t_(m);z=np.sin(2*np.pi*(f0*t+2600*t*t))*np.sin(np.pi*t/t[-1])**2*.12;i=int(t0*SR);o[0,i:i+m]+=z*(1-p);o[1,i:i+m]+=z*p
    return norm(o)
def sirene(T=2.4):
    """Auf- und abschwellend, eine Schleife = zwei Schwünge. Weich, ohne schrille Spitzen"""
    n=int(T*SR);u=np.arange(n)/n;f=640*2**(.62*np.sin(2*np.pi*2*u-np.pi/2));ph=np.cumsum(f)/SR;ph*=round(ph[-1])/ph[-1];x=sum(np.sin(2*np.pi*k*ph)/k**1.5 for k in(1,2,3,4,5));x=np.stack([x+.35*np.roll(x,int(.019*SR)),x+.35*np.roll(x,int(.027*SR))]);return norm(x)
def anlasser(T=1.25,start=False):
    n=int(T*SR);t=t_(n);f=215+22*np.sin(2*np.pi*5.4*t)-26*np.exp(-t/.10);ph=np.cumsum(f)/SR;an=np.minimum(1,t/.03)*np.minimum(1,(T-t)/.05);x=(np.sin(2*np.pi*ph*2)*.35+np.sin(2*np.pi*ph*5.02)*.25+np.sin(2*np.pi*ph*9.1)*.16+bp(rausch(n),700,3400,1)*.16)*an;h=(.5+.5*np.sin(2*np.pi*5.4*t-1))**1.6;x=x*(.45+.55*h)+tp(rausch(n),190)*h*an*1.5
    x[:int(.03*SR)]+=hp(rausch(int(.03*SR)),900)*np.exp(-t_(int(.03*SR))/.006)*.9
    if not start:m=int(.16*SR);x[-m:]+=np.sin(2*np.pi*(90*t_(m)-120*t_(m)**2))*np.exp(-t_(m)/.05)*.6
    return norm(x)
def anspringen():
    """Zündet, heult auf, fällt in den Leerlauf"""
    T=2.6;n=int(T*SR);t=t_(n);u=700+4300*np.exp(-((t-.42)/.30)**2)*(t>.05)+500*np.exp(-t/.5);ph=np.cumsum(u/120)/SR;x=np.zeros(n);k=0;st=[1.,.86,.92,.62,.95,.70,.88,.74];z=np.floor(ph*8);w=np.flatnonzero(np.diff(z)>0)
    for q,i in enumerate(w):x[i]+=st[q%8]*R.normal(1,.12)*(.35+.65*min(1,u[i]/3000))
    m=int(.2*SR);q=t_(m);h=sum(a*np.sin(2*np.pi*f*q+p)*np.exp(-q/(.015/(1+f/900))) for f,a,p in((80,1.,0),(154,.8,.4),(262,.6,1),(390,.4,2),(610,.25,.3),(980,.15,1)))+bp(rausch(m),250,4200,1)*np.exp(-q/.004)*.6
    x=np.convolve(x,h)[:n];x=np.tanh(x/np.abs(x).max()*3.2);x=hp(x,38)+1.3*hp(x,420,1);return norm(x*np.minimum(1,(T-t)/.25))
def tuer(zu=True):
    n=int(.55*SR);t=t_(n);x=np.sin(2*np.pi*(84*t-60*t*t))*np.exp(-t/.050)*.9+np.sin(2*np.pi*192*t)*np.exp(-t/.030)*.7+tp(rausch(n),620)*np.exp(-t/.030)*5+bp(rausch(n),1200,4200)*np.exp(-t/.009)*2.2
    if not zu:x=bp(rausch(n),900,3600)*np.exp(-t/.010)*1.2+np.roll(bp(rausch(n),500,2600)*np.exp(-t/.014),int(.07*SR))*.9+np.sin(2*np.pi*160*t)*np.exp(-t/.02)*.5
    else:x+=np.roll(bp(rausch(n),1500,5200)*np.exp(-t/.005)*.6,int(.035*SR))
    return norm(x)
def hupe(f,T=.75,auf=.02):n=int(T*SR);t=t_(n);x=sum(sum(np.sin(2*np.pi*k*g*t+k)/k**.9*np.exp(-((k*g-1500)/2200)**2) for k in range(1,14)) for g in f);x=np.tanh(x*.5)*np.minimum(1,t/auf)*np.minimum(1,(T-t)/.06);return norm(x)
def bremsen(T=1.25):
    n=int(T*SR);t=t_(n);f=930-240*t/T+18*np.cumsum(rausch(n))/SR**.5*3;ph=np.cumsum(f)/SR;x=np.sin(2*np.pi*ph+1.4*np.sin(2*np.pi*ph*.5))*.45+np.sin(2*np.pi*ph*1.52)*.28+np.sin(2*np.pi*ph*2.31)*.12;x*=1+.35*bp(rausch(n),20,90,1)*3;x+=bp(rausch(n),700,2600,1)*.5;h=np.minimum(1,t/.03)*np.minimum(1,(T-t)/.45)**1.4;return norm(tp(x,4200,1)*h)
def stoss():
    n=int(.95*SR);t=t_(n);x=np.sin(2*np.pi*(66*t-22*t*t))*np.exp(-t/.11)*1.2+np.sin(2*np.pi*158*t)*np.exp(-t/.05)*.8+tp(rausch(n),480)*np.exp(-t/.05)*6+bp(rausch(n),400,2600)*np.exp(-t/.032)*3
    for i in range(26):i0=int((.01+R.exponential(.09))*SR);m=int(.03*SR);q=t_(m);f=R.uniform(600,3400);x[i0:i0+m]+=np.sin(2*np.pi*f*q)*np.exp(-q/.006)*R.uniform(.05,.35) if i0+m<n else 0
    return norm(np.tanh(x*.8))
def schrammen():n=int(.8*SR);t=t_(n);x=bp(rausch(n),900,5200,1)*(.4+.6*np.abs(bp(rausch(n),25,70,1))*8)+np.sin(2*np.pi*np.cumsum(1700+300*np.sin(2*np.pi*23*t))/SR)*.12;return norm(x*np.minimum(1,t/.02)*np.exp(-t/.30))
def kamera():
    n=int(.35*SR);t=t_(n);x=hp(rausch(n),1800)*np.exp(-t/.0035)+np.sin(2*np.pi*320*t)*np.exp(-t/.012)*.7;x+=np.roll(hp(rausch(n),1500)*np.exp(-t/.005),int(.085*SR))*.8;return norm(x)
def schritt():
    n=int(.22*SR);t=t_(n);x=tp(rausch(n),240)*np.exp(-t/.022)*2.4+np.zeros(n)
    for i in range(22):i0=int(abs(R.normal(.03,.025))*SR);m=int(.006*SR);x[i0:i0+m]+=bp(rausch(m+80),900,4200,1)[80:]*np.linspace(1,0,m)*R.uniform(.1,.6)
    return norm(x)
def vorbei():
    """Wagen auf der Gegenfahrbahn"""
    n=int(.7*SR);t=t_(n);h=np.exp(-((t-.26)/.12)**2);x=np.stack([bp(rausch(n),180,1500,1),bp(rausch(n),180,1500,1)])*h;return norm(x)
def schwere(T=1.9):n=int(T*SR);t=t_(n);return norm(np.tanh((np.sin(2*np.pi*np.cumsum(52+60*np.exp(-t/.10))/SR)*np.exp(-t/.50)*1.6+tp(rausch(n),320)*np.exp(-t/.12)*5+bp(rausch(n),300,1400,1)*np.exp(-t/.25)*.6)*1.4))
def pochen():
    n=int(.8*SR);x=np.zeros(n)
    for t0 in(0,.17,.36):m=int(.10*SR);q=t_(m);i=int(t0*SR);x[i:i+m]+=(np.sin(2*np.pi*(260*q-300*q*q))*np.exp(-q/.016)+bp(rausch(m),900,4000,1)*np.exp(-q/.004)*.6)
    return norm(x)
# ---- Musik: 138 Schläge, acht Takte, d-Moll. Drei Spuren, die gleichzeitig laufen: Puls, Akkorde, Hochspannung
BPM=138;TA=60/BPM;TAKT=4*TA;MT=8*TAKT;MN=int(round(MT*SR))
class Spur:
    def __init__(s):s.a=np.zeros((2,MN))
    def setz(s,x,t,g=1.,p=0.):
        x=np.atleast_2d(x);x=np.repeat(x,2,0) if len(x)==1 else x;i=(int(round(t*SR))+np.arange(x.shape[1]))%MN;w=(np.clip(p,-1,1)+1)*np.pi/4
        for k,q in((0,np.cos(w)),(1,np.sin(w))):np.add.at(s.a[k],i,x[k]*g*q*1.414)
hz=lambda n:440*2**((n-69)/12)
def saege(f,T,hell,ab,det=(.997,1.003),q=.0):
    n=int(T*SR);t=t_(n);x=np.zeros(n)
    for d in det:
        for k in range(1,int(min(40,9000/f))+1):gr=hell*np.exp(-t/ab)+260;x+=np.sin(2*np.pi*f*d*k*t+k*d)/k/np.sqrt(1+(k*f*d/gr)**4)
    return x*np.minimum(1,t/.004)*np.minimum(1,(T-t)/.02)/len(det)
def trommel(f0=150,f1=47,ab=.16,kl=.4):n=int(.42*SR);t=t_(n);return np.tanh((np.sin(2*np.pi*(f1*t+(f0-f1)*.028*(1-np.exp(-t/.028))))*np.exp(-t/ab)+hp(rausch(n),2000)*np.exp(-t/.0025)*kl)*1.6)
def klatsch():n=int(.3*SR);t=t_(n);x=bp(rausch(n),900,5200,1);return norm(x*(np.exp(-t/.07)+.8*np.exp(-np.abs(t-.012)/.004))+np.sin(2*np.pi*190*t)*np.exp(-t/.05)*.5)
def hut(ab=.025):n=int(.16*SR);t=t_(n);return hp(rausch(n),6500)*np.exp(-t/ab)
GR=[38,38,34,34,41,41,36,37]           # Grundtöne je Takt: d d B B F F C Cis
AK=[(62,65,69),(62,65,69),(58,62,65),(58,62,65),(60,65,69),(60,65,69),(60,64,67),(61,64,67)]
def musik():
    A,B,C=Spur(),Spur(),Spur();S=TA/4
    for b in range(32):
        A.setz(trommel(),b*TA,.50)
        if b%2:A.setz(klatsch(),b*TA,.36);A.setz(klatsch(),b*TA+.011,.10,.6)
        for h in range(4):A.setz(hut(.016 if h%2 else .034),b*TA+h*S,(.16,.07,.20,.085)[h]*R.uniform(.85,1.1),.35*(-1)**h)
    for q in range(128):       # Bass in Sechzehnteln, zwischen Grundton und Oktave
        g=GR[q//16];m=(0,0,12,0,0,7,0,12,0,0,12,0,3 if q//16<6 else 4,0,7,12)[q%16];f=hz(g+m-0);k=np.exp(-((q%4)==0)*.0);A.setz(np.tanh(saege(f*2,S*.92,1500+1100*((q%8)/8),.07)*1.6),q*S,.24*(1.1 if q%4==0 else .82),0);A.setz(saege(f,S*.92,900+700*((q%8)/8),.07),q*S,.26,0);A.setz(np.sin(2*np.pi*hz(g)*t_(int(S*.9*SR)))*np.minimum(1,(S*.9-t_(int(S*.9*SR)))/.01),q*S,.20)
    for k in range(8):         # Akkordflächen und kurze Stösse
        for n_ in AK[k]:
            x=saege(hz(n_),TAKT*1.02,1500,1.4,(.994,1.0,1.006));x*=np.minimum(1,t_(len(x))/.05)*np.minimum(1,(TAKT*1.02-t_(len(x)))/.12);B.setz(x,k*TAKT,.075,(n_%3-1)*.5)
            for st in(0,1.5,3,4.5,6.5):B.setz(saege(hz(n_+12),.16,3600,.05),k*TAKT+st*TA/2,.10,(n_%3-1)*.6)
        for q in range(16):n_=AK[k][(0,1,2,1)[q%4]]+(24 if q%8>3 else 12);B.setz(saege(hz(n_),S*.8,2600,.045,(1.,)),k*TAKT+q*S,.050,.7*np.sin(q*1.7));B.setz(saege(hz(n_),S*.8,1800,.045,(1.,)),k*TAKT+q*S+TA*.75,.022,-.7*np.sin(q*1.7))
    # Leitstimme, eigene Linie: Quinte, Sexte, kleine Schritte abwärts
    L=[(0,1.5,74),(1.5,.5,72),(2,2,69),(4,1.5,70),(5.5,.5,69),(6,1.5,65),(7.5,.5,67),(8,3,69),(11,1,72),(12,1.5,74),(13.5,.5,77),(14,1,76),(15,1,73),(16,1.5,77),(17.5,.5,76),(18,2,72),(20,1,74),(21,1,72),(22,2,69),(24,1.5,76),(25.5,.5,74),(26,2,72),(28,1,73),(29,1,76),(30,2,79)]
    for t,d,n_ in L:
        n=int(d*TA*SR*1.0);q=t_(n);v=1+.006*np.sin(2*np.pi*5.6*q)*np.minimum(1,q/.25);ph=np.cumsum(hz(n_)*v)/SR;x=sum(np.sin(2*np.pi*k*ph+k)/k*np.exp(-k*hz(n_)/4200) for k in range(1,14))+.6*sum(np.sin(2*np.pi*k*ph*1.005)/k*np.exp(-k*hz(n_)/3000) for k in range(1,12));x*=np.minimum(1,q/.015)*np.minimum(1,(d*TA-q)/.05);C.setz(x,t*TA,.105,.1);C.setz(x,t*TA+TA*.75,.034,-.6);C.setz(x,t*TA+TA*1.5,.016,.6)
    for b in range(64):C.setz(hut(.05),b*TA/2+TA/4,.09,-.3)
    for k in range(8):
        for i,q in enumerate((10,11,13,14,15) if k%2 else (14,15)):C.setz(trommel(230-i*22,92-i*8,.13,.15),k*TAKT+q*S,.34,.6-.3*i)
    return A.a,B.a,C.a
def begrenz(a,z=.95):return np.tanh(a/z*1.02)*z
def schreib(name,L,rate):
    """L: (Name, Ton, Schleife). Schleifen bekommen .15 s Zugabe vorn und hinten"""
    t=0;S=[];B={};V=int(.15*SR);lu=np.zeros((2,int(.12*SR)))
    for n,x,sch in L:
        x=np.atleast_2d(x);x=np.repeat(x,2,0) if len(x)==1 else x
        if sch:q=np.concatenate([x[:,-V:],x,x[:,:V]],1);B[n]=[round(t/SR+.15,5),round(x.shape[1]/SR,5),1]
        else:q=x;B[n]=[round(t/SR,5),round(x.shape[1]/SR,5),0]
        S+=[q,lu];t+=q.shape[1]+lu.shape[1]
    a=np.concatenate(S,1);w='/tmp/%s.wav'%name;wavfile.write(w,SR,(np.clip(a.T,-1,1)*32767).astype('i2'));z=os.path.join(HIER,'web','aus',name+'.m4a');subprocess.run(['ffmpeg','-y','-loglevel','error','-i',w,'-map_metadata','-1','-fflags','+bitexact','-c:a','aac','-b:a',rate,'-movflags','+faststart',z],check=True);print(name,round(a.shape[1]/SR,1),'s',os.path.getsize(z)//1000,'kB');return B
if __name__=='__main__':
    K=schreib('klang',[('motor0',motor(1250,18,.6)*.80,1),('motor1',motor(3000,48)*.80,1),('motor2',motor(5400,90)*.80,1),('wind',wind()*.8,1),('reifen',reifen()*.8,1),('tunnel',tunnel()*.8,1),('see',see()*.7,1),('sirene',sirene()*.6,1),('anlasser',anlasser()*.7,0),('anlasser2',anlasser(1.0)*.7,0),('anlasser3',anlasser(.55,True)*.7,0),('anspringen',anspringen()*.9,0),('tuerauf',tuer(False)*.6,0),('tuerzu',tuer()*.8,0),('hupe',hupe((415,523))*.6,0),('hupelang',hupe((311,392),1.5)*.6,0),('hupelaster',hupe((155,185,233),1.3,.05)*.7,0),('bremsen',bremsen()*.6,0),('stoss',stoss()*.95,0),('schrammen',schrammen()*.5,0),('kamera',kamera()*.8,0),('schritt0',schritt()*.6,0),('schritt1',schritt()*.6,0),('schritt2',schritt()*.6,0),('vorbei',vorbei()*.6,0),('schwere',schwere()*.9,0),('pochen',pochen()*.7,0)],'104k')
    a,b,c=musik();g=.62;M=schreib('musik',[('puls',begrenz(a*g),1),('akkorde',begrenz(b*g*1.25),1),('spannung',begrenz(c*g*1.1),1)],'104k')
    print({k:(round(float(np.abs(x).max()),2),round(float(np.sqrt((x**2).mean())),3)) for k,x in(('puls',a),('akkorde',b),('spannung',c))})
    open(os.path.join(HIER,'web','src','bogen.js'),'w').write('// Von ton_fahrt.py geschrieben: Anfang, Dauer, Schleife (1). Nicht von Hand ändern\nexport const BOGEN='+json.dumps({**K},separators=(',',':'))+';\nexport const MUSIK='+json.dumps({**M,'takt':round(TAKT,6)},separators=(',',':'))+';\n')
