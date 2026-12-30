exec(open('./haare.py').read())
d=lade('./kopfdaten.pkl');KOPFV,XM,A,bF,kw=d['KOPFV'],d['XM'],d['A'],d['bF'],d['kw'];J_=B.KI['jaw']
sg=lambda P:np.sign(P[:,0]+1e-9)
v3=lambda *a:np.stack(np.broadcast_arrays(*a),1)
# Augenbrauen: fein und dicht, innen steil, aussen flach
def brauen(kn,L=.0078,n=2200):
    o,mu,ki,na=lm(kn)
    def pf(P,N,t,r):
        x=np.abs(P[:,0]);a=sm(x,.011,.030);u=(P[:,1]-(o[1]+.0225+.0045*np.sin((x-.01)/.04*2.2)))/.004;D=v3(sg(P)*(.30+.75*a),1.0-1.0*a-.55*np.clip(u,-1,1)*a,.02+0*x);return linie(D+wirr(P,900,1)*.05,L*(.62+.38*a),t,0,N*.35+D*.9)
    stil('braue_'+{'mamba':'m','jeko':'j','maho':'h','neutral':'n','afro':'a'}[kn],kn,braue(kn),n if kn!='afro' else 1200,pf,4,.0022,.052,morph=True,buschig=.12,frei=.02,eng=.7,dunkel=.8,schatten=.35)
for k in('mamba','jeko','maho','neutral','afro'):brauen(k)
# Vollbart: sehr dicht, saubere Kante, nach unten länger
def bartpfad(kn,lang):
    o,mu,ki,na=lm(kn)
    def pf(P,N,t,r):
        u=sm(-P[:,1],-mu[1]-.0,-ki[1]);sch=(P[:,1]>mu[1]+.003)&(np.abs(P[:,0])<.045);D=N*.30+v3(-P[:,0]*3.5,-.92-.1*u,.05+.10*u);D=np.where(sch[:,None],N*.16+v3(sg(P)*.85,-.55+0*u,.05+0*u),D);return linie(D+wirr(P,240,2)*.10,np.where(sch,.0105,lang(u,P)),t,.03,N*.8+D*.6)
    return pf
stil('bart_m','mamba',voll('mamba'),24000,bartpfad('mamba',lambda u,P:.0075+.0165*u),6,.0042,.066,(.0006,1.3),.30,lambda P,m,r:np.clip(.55+.45*m,0,1)*(.88+.12*r.random(len(P))),morph=True,kiefer=True,seed=3,eng=.45,frei=.03,dunkel=.75,schatten=.9)
stil('bart_n','neutral',voll('neutral'),9000,bartpfad('neutral',lambda u,P:.0042+.002*u),4,.005,.055,morph=True,kiefer=True,buschig=.4,seed=4,eng=.8,dunkel=.8,schatten=.4)
for k,n in(('jeko','j'),('maho','h')):
    stil('bart_s'+n,k,schnauz(k),3600 if k=='jeko' else 5200,lambda P,N,t,r:linie(N*.10+v3(sg(P)*np.interp(np.abs(P[:,0]),[0,.010,.03],[.12,.55,1.05]),-.95+.35*sm(np.abs(P[:,0]),.01,.034),.05+0*P[:,0])+wirr(P,500,3)*.05,.0088,t,0,N*.45+v3(sg(P)*.4,-.7,.0)),4,.0024,.055,morph=True,seed=5,buschig=.15,eng=.6,frei=.02,dunkel=.75,schatten=.5)
stil('bart_z','maho',ziege('maho'),6000,lambda P,N,t,r:linie(N*.16+v3(-P[:,0]*22,-1.,.10+0*P[:,0])+wirr(P,400,4)*.05,.022,t,0,N*.6+v3(0*P[:,0],-.7,0*P[:,0])),5,.003,.058,(.0003,1.),.2,morph=True,kiefer=True,seed=6,eng=.6,frei=.02,dunkel=.75,schatten=.8)
# Jeko: definierte Locken oben, sauberer Übergang an den Seiten
def fade(P,h=.846):return sm(P[:,1]-.10*(-(P[:,2]-.02)),h-.014,h+.018)
def lp(P,N,t,r):
    f=fade(P);vo=sm(P[:,2],.035,.09);D=N*.80+v3(.22*sg(P)*(1-vo),-.12+0*f,.55*vo-.05)+wirr(P,60,1.7)*.30;D=np.where(f[:,None]>.12,D,N*.35+v3(0*f,-.8,-.30+0*f));L=np.interp(f,[0,.12,.35,1],[.0028,.006,.022,.050]);return linie(D,L*(.85+.3*r.random(len(P))),t,.30*f,N+v3(0*f,.10*f,0*f))
stil('haar_j','jeko',schopf('jeko',.893),26000,lp,7,.0082,.060,(.0046,2.4),.12,lambda P,m,r:np.clip(.90+.10*r.random(len(P)),0,1),seed=7,eng=.34,frei=.025,dunkel=.75,schatten=2.0)
# Kurzer strukturierter Schnitt mit Übergang (Spieler, Crew)
def schnitt(P,N,t,r):
    f=sm(P[:,1]+.10*(P[:,2]-.02),.828,.866);D=N*.42+v3(.20*np.sin(P[:,0]*22+1.2)+.10,.12+0*f,.95*sm(P[:,2],-.075,.02)-.25)+wirr(P,45,2.3)*.24;D=np.where(f[:,None]>.12,D,N*.25+v3(0*f,-.92,-.36+0*f));return linie(D,np.interp(f,[0,.12,.4,1],[.004,.008,.026,.044])*(.85+.3*r.random(len(P))),t,.16*f,N+v3(0*f,.1*f,.25*f))
stil('haar_n','neutral',schopf('neutral',.888),20000,schnitt,6,.0095,.062,(.0012,.7),.16,seed=8,eng=.42,frei=.03,dunkel=.85,schatten=1.8)
# Unter Kappe und Mütze: nur Seiten und Nacken
def seiten(kn,h=.848):return lambda P,n:schopf(kn,.882)(P,n)*sm(P[:,1],h+.008-.1*(.12-P[:,2])*.2,h-.004-.1*(.12-P[:,2])*.2)
pk=lambda L:lambda P,N,t,r:linie(N*.22+v3(0*P[:,0],-.9,-.32+0*P[:,0])+wirr(P,300,2)*.05,L*(.45+.55*sm(P[:,1],.76,.83)),t,0,N*.6+v3(0*P[:,0],-.7,-.2+0*P[:,0]))
stil('haar_u','neutral',seiten('neutral'),7000,pk(.008),4,.006,.055,buschig=.3,seed=9,eng=.8,dunkel=.85,schatten=.5)
stil('haar_h','maho',seiten('maho',.856),8000,pk(.0065),4,.006,.055,buschig=.3,seed=10,eng=.8,dunkel=.8,schatten=.5)
# Kurzes krauses Haar
stil('haar_a','afro',schopf('afro',.886),14000,lambda P,N,t,r:linie(N+wirr(P,260,5)*.25,.003+.009*sm(P[:,1],.82,.88),t,0,N),4,.0045,.06,(.0013,1.6),.3,seed=11,eng=.5,dunkel=.8,schatten=1.)
schreibe('./web/haare')
