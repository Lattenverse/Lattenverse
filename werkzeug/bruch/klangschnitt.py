# Tonspuren zu den Filmen A und B und der Klangbogen für das Minispiel
from klang import *
import fall_zeit as FZ
def schritte_kr():
    if os.path.exists('weg/tritte.npy'):return np.load('weg/tritte.npy')
    import mann as MA;q,H=MA.gang('104_19');a,n,_=np.load('weg/schleife.npy');a,n=int(a),int(n);x=MA.MO.vorw(q,H)[1];KI=MA.KI;o=[]
    for s in('Left','Right'):
        d=(x[:,KI[s+'Foot'],2]-x[:,KI['Hips'],2])[a:a+n];k=int(np.argmax(d));o.append(k)
    np.save('weg/tritte.npy',o);return np.array(o)
H1=hall(2.4,4200,.03,1);HZ=hall(.55,3500,.008,2);HH_=hall(1.3,5200,.015,3)
def film_a():
    T=156/24+74/24;s=Spur(T+.1);w=wind(T+.1,1.);n=w.shape[1];s.a[:,:n]+=w[:,:s.a.shape[1]]*.85
    for t,a,g,p in((.4,0,.10,-.7),(2.9,1,.085,.8),(4.6,0,.07,-.5),(1.7,2,.10,.5),(6.9,1,.09,-.6),(8.3,0,.075,.6)):s.setz(vogel(a),t,g,p)
    n=int(np.load('weg/schleife.npy')[1]);tr=schritte_kr()
    for f in range(156):
        for k in tr:
            if f%n==k:s.setz(schritt(True),f/24,.30,.12+.1*(k==tr[0]))
    t=.12
    while t<6.45:s.setz(schritt(False,1.2),t,.50*R.uniform(.8,1.1),-.12 if int(t*1.78)%2 else .12);t+=1/1.78*R.uniform(.97,1.03)
    # Korb knarrt leise
    for t in np.arange(.5,6.3,.62):s.setz(knarz(.28)*.5,t+R.uniform(-.04,.04),.05,.15)
    s.setz(schritt(False,.8),6.62,.35);s.setz(bp(rausch(SR//2),900,4200)*huelle(SR//2,.06,.12),7.0,.05)
    # Bonsai: tiefer, warmer Klang
    n=int(3*SR);q=t_(n);d=sum(np.sin(2*np.pi*f*q+p)*g for f,g,p in((73.4,.5,0),(110,.35,1),(146.8,.28,2),(220.5,.12,.5),(293.7,.07,3)))*np.minimum(1,q/.9)*np.minimum(1,(3-q)/.35);s.setz(tp(d,900),6.5,.13)
    s.raum(H1,.10);sichere('film_a',begrenz(s.a*1.25))
def film_b():
    T1=83/24;T2=T1+155/24;T3=T2+132/24;T4=T3+216/24;T5=T4+108/24;s=Spur(T5+.1)
    # B1: letzter Riss, Erde rieselt, Stille, Kieselstein
    w=wind(2.2,1.)*np.linspace(1,0,int(2.2*SR))**1.5;s.setz(w,0,.8);s.setz(wurzelriss(),.02,.85)
    for i in range(170):t=abs(R.normal(.25,.45));s.setz(stein(R.uniform(.012,.04)),t,.09*R.uniform(.2,1)*np.exp(-t*1.1),R.uniform(-.5,.5))
    s.setz(bp(rausch(SR),400,3000)*huelle(SR,.05,.3),.05,.10);s.setz(bp(rausch(SR//2),900,4200)*huelle(SR//2,.08,.12),.9,.04)
    for t,g in((1.95,.22),(2.10,.12),(2.22,.07),(2.62,.30),(2.72,.18),(2.80,.10)):s.setz(stein(.045),t,g,.3)
    n=int(1.2*SR);q=t_(n);s.setz(np.sin(2*np.pi*np.cumsum(46-14*q)/SR)*np.sin(np.pi*q/1.2)**1.5+tp(rausch(n),90)*np.sin(np.pi*q/1.2)*1.6,2.25,.55)
    n=int(.5*SR);q=t_(n);s.setz(bp(rausch(n),300,2600,1)*np.sin(np.pi*q/.5)**2.5,3.02,.30)
    r=Spur(T2+2.5-0);bergsturz(r,T1,FZ.VOR,FZ.ENDE);r.raum(H1,.16);r.a*=.36/np.percentile(np.abs(r.a),97)
    # Anlauf am Schluss, dann Schlag und Schnitt
    k=int(T2*SR);a=r.a.copy();e=np.ones(a.shape[1]);e[k-int(1.2*SR):k]=np.linspace(1,2.1,int(1.2*SR));e[k:]=np.exp(-np.arange(a.shape[1]-k)/SR/.05);a=a*e;s.a[:,:a.shape[1]]+=begrenz(a*.95,.95)[:,:s.a.shape[1]]
    n=int(2.6*SR);q=t_(n);s.setz(tp(rausch(n),420)*np.exp(-q/.10)*3.2+np.sin(2*np.pi*(58*q-9*q*q))*np.exp(-q/.45)*1.5+tp(rausch(n),110)*np.exp(-q/.7)*2.6,T2-.012,.95)
    # Dunkelheit
    s.setz(tinnitus(5.4,2.1),T2+.03,.075);s.setz(herz(5.0,56,1.,0),T2+.75,.62)
    for i in range(60):t=T2+1.0+R.random()*3.6;s.setz(tp(stein(R.uniform(.02,.09)),900),t,.16*R.uniform(.2,1),R.uniform(-1,1))
    s.setz(tp(braun(5*SR),160)*np.sin(np.pi*np.linspace(0,1,5*SR)),T2+.4,.16)
    # Ein Stein wird weggerollt: Licht
    s.setz(tp(stein(.8),700),T2+2.3,.5,.6);s.setz(tp(bp(rausch(SR),80,500)*huelle(SR,.2,.3),700),T2+2.0,.28,.6)
    k4=s.a.copy();s.a[:]=0
    # Spital
    n=int((T5-T3+.9)*SR);q=t_(n);ra=(np.sin(2*np.pi*100*q)*.10+np.sin(2*np.pi*50*q)*.18+bp(rausch(n),120,520,1)*.10)*np.minimum(1,q/1.8);ab=np.clip((T4-T3+.9+1.0-q)/1.2,0,1);s.setz(ra*ab,T3-.9,.16)
    t0=.29/1.2;t=t0-1/1.2*2
    while t<216/24-.05:
        u=np.clip((t+.8)/3.2,0,1);x=piep();x=tp(x,700+u*7000,1);s.setz(x,T3+t,.05+.15*u,-.45);t+=1/1.2
    s.setz(atem(1.5),T3+1.0,.20);s.setz(atem(1.5,False),T3+2.6,.15);s.setz(atem(1.2),T3+4.6,.10)
    for i in range(3):s.setz(bp(rausch(SR//2),700,3800)*huelle(SR//2,.09,.10),T3+(3.6,5.5,6.1)[i],.05)
    for f_,t in((659,.0),(523,.42)):n=int(1.4*SR);q=t_(n);s.setz(tp((np.sin(2*np.pi*f_*q)+.3*np.sin(2*np.pi*f_*2*q))*np.exp(-q/.45),1600),T3+3.1+t,.045,.7)
    # Hinaus
    s.setz(tuer(1.15),T4+.10,.42);t=T4+.62
    while t<T5-.25:
        n=int(.16*SR);q=t_(n);x=(np.sin(2*np.pi*170*q)*np.exp(-q/.018)+bp(rausch(n),700,3600,1)*np.exp(-q/.010)*.9);s.setz(x,t,.26,.1*(-1)**int(t*1.7));t+=1/1.7
    w=wind(4.6,1.);n=w.shape[1];s.setz(w*np.clip((np.arange(n)/SR-.1)/1.6,0,1),T4,.75)
    for t,a,g,p in((.55,1,.07,.6),(1.3,0,.13,-.5),(2.5,1,.13,.5),(3.2,0,.15,.2)):s.setz(vogel(a),T4+t,g,p)
    n=int(4.4*SR);q=t_(n);d=sum(np.sin(2*np.pi*f*q+p)*g for f,g,p in((146.8,.35,0),(220,.32,1),(293.7,.26,2),(370,.2,.5),(440,.16,3),(587.3,.08,1.5)))*np.minimum(1,q/2.6)**1.6*np.minimum(1,(4.4-q)/.5);s.setz(tp(d,2400),T4+.1,.16)
    s.a=k4+s.a*1.7;e=np.ones(s.a.shape[1]);k=int(.35*SR);e[-k-int(.1*SR):-int(.1*SR)]=np.linspace(1,0,k);e[-int(.1*SR):]=0;sichere('film_b',begrenz(s.a*e*1.12,.94))
def bogen():
    s=Spur(15.8);s.setz(knarz(2.4),0,.7);[s.setz(wurzelriss(),t,.95) for t in(2.5,3.4,4.3)]
    for t in(5.2,5.9):
        for i in range(26):s.setz(stein(R.uniform(.02,.07)),t+abs(R.normal(.12,.12)),.26*R.uniform(.2,1),R.uniform(-.7,.7))
    n=4*SR;x=tp(rausch(n),80)*3.2+braun(n)*1.1+bp(rausch(n),80,240)*.4;f=SR//3;y=x.copy();y[:f]=x[:f]*np.linspace(0,1,f)+0;y[-f:]*=np.linspace(1,0,f);s.setz(y/np.abs(y).max(),6.6,.9);w=wind(5,1.)*1.0;f=SR//2;w[:,:f]*=np.linspace(0,1,f);w[:,-f:]*=np.linspace(1,0,f);s.setz(w,10.7,1.);sichere('bogen',np.clip(s.a,-1,1))
if __name__=='__main__':
    for n in sys.argv[1:]:globals()[n]()
