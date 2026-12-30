from teile import *
from scipy.spatial import ConvexHull
import scipy.ndimage as ni
for n in KOEPFE:kopf(n)
# Haut: Hände (mit Unterarm), Arme für das Trikot, Beine für Shorts
ha=lambda s:(lambda p,a:a[[KI[n] for n in KN if n==s+'Hand' or n.startswith('finger') and n.endswith('.'+s[0]) or n==s+'ForeArm']].sum()>.5 and hoch(p[None],s)[0]<.06)
haut('haende',lambda p,a:ha('Left')(p,a) or ha('Right')(p,a))
obA=lambda p:np.where(p[0]>0,(p-j('LeftArm'))@((j('LeftForeArm')-j('LeftArm'))/np.linalg.norm(j('LeftForeArm')-j('LeftArm'))),(p-j('RightArm'))@((j('RightForeArm')-j('RightArm'))/np.linalg.norm(j('RightForeArm')-j('RightArm'))))
haut('arme',lambda p,a:aw(a)>.5 and obA(p)>.07)
haut('beine',lambda p,a:bw(a)>.5 and p[1]<j('LeftLeg')[1]+.16 and p[1]>j('LeftFoot')[1]-.01)
haut('dekollete',lambda p,a:abs(p[0])<.16 and p[1]>.55 and p[1]<yN-.055 and aw(a)<.3)
# Kleider
ar=lambda r:np.abs(r[:,0])>.31
sh=lambda r:np.where(r[:,0]>0,hoch(r,'Left'),hoch(r,'Right'))
kleid('hoodie',1,1,ripp=lambda r:np.where(ar(r),sh(r)<.042,r[:,1]<yH-.0))
kleid('trikot',1,1,fein=8000)
kleid('puffer',4,1,fein=15000,grob=4200,form=puff,ripp=lambda r:np.where(ar(r),sh(r)<.03,r[:,1]<yH-.02))
kleid('trainer',4,2,form=huft_ein,ripp=lambda r:(r[:,1]<j('LeftFoot')[1]+.06))
kleid('jeans',3,2,form=huft_ein);kleid('shorts',1,2,form=huft_ein,fein=5000,grob=1600)
def flaeche(n):t=TEILE[n];return t['V'],t['F']
def aufsetzen(P,name,ab=.004,von=None):  # Punkte von aussen auf ein Kleid projizieren
    v,f=flaeche(name);b=baum(v,f);o=[];n=[]
    for p in P:
        r=b.find_nearest(Vector(p)) if von is None else b.ray_cast(Vector(p+np.asarray(von)*-.4),Vector(von),.8)
        if r[0] is None:r=b.find_nearest(Vector(p))
        q=np.array(r[0]);m=np.array(r[1]);m=m if m@(p-q if von is None else -np.asarray(von))>0 else -m;o.append(q+m*ab);n.append(m)
    return np.array(o),np.array(n)
def gvon(name,P):t=TEILE[name];d,i=cKDTree(t['V']).query(P,k=3);w=1/(d+.003);w/=w.sum(1,keepdims=True);return (t['G'][i]*w[:,:,None]).sum(1)
# Kapuze (liegt hinten), Kordeln, Bauchtasche
def kapuze():
    n,m=56,16;W=[];
    for i in range(n):
        a=i/n*2*np.pi;h=(1-np.cos(a))/2;s=np.sin(a) # h=0 vorn, 1 hinten
        c=np.array([.094*s*(1+.1*h),.625+.062*h**.8,.092-.158*h]);aus=np.array([s*.9,0,np.cos(a)]);aus/=np.linalg.norm(aus);r1=.014+.031*h**1.4;r2=.0165+.0465*h**1.3
        for k in range(m):
            b=k/m*2*np.pi;f=1+.16*np.sin(a*5+b*2)*h+.1*np.sin(a*11-b*3)*h;W.append(c+aus*(r1*np.cos(b)*f+r1*.55)+np.array([0,1,0])*(r2*np.sin(b)*f-.012*h)+aus*(-.008*np.sin(b)))
    W=np.array(W);F=[]
    for i in range(n):
        for k in range(m):p,q=i*m+k,i*m+(k+1)%m;s,t=((i+1)%n)*m+k,((i+1)%n)*m+(k+1)%m;F+=[(p,q,t),(p,t,s)]
    F=np.array(F);W,F=subdiv(W,F);W=glatt(W,F,2);return W,F
W,F=kapuze();N=norm(W,F)
if (N*(W-W.mean(0))).sum()<0:F=F[:,::-1];N=-N
teil('kapuze',W,F,gew_von(W,F,4),1,1,uv=W[:,:2]*0+9,ao_=ao(W,N,[baum(W,F),baum(V,bF)],24,.1),N=N)
KO=[];
for s in(-1,1):
    y=np.linspace(.634,.47+.02*s,26);P=np.stack([s*(.028+.012*np.sin(np.linspace(0,2.2,26))),y,np.full(26,.2)],1);P,_=aufsetzen(P,'hoodie',.0045,(0,0,-1));P=ni.gaussian_filter1d(P,1.5,axis=0);KO.append(rohr(P,np.r_[np.full(23,.0032),.0045,.0045,.0045],7))
W,F=verbinde(*KO);teil('kordel',W,F,gvon('hoodie',W),6,0,(.86,.86,.84))
v,f=flaeche('hoodie');uvh=TEILE['hoodie']['uv'];cx=uvh[f].mean(1);tn=TEILE['hoodie']['N'][f].mean(1);m=(np.abs(cx[:,0])<.125-.05*np.clip((cx[:,1]-(yH+.02))/.1,0,1))&(cx[:,1]>yH+.015)&(cx[:,1]<yH+.13)&(tn[:,2]>.2);tF=f[m];tV,tF,tN=kompakt(v,tF,TEILE['hoodie']['N']);tV=tV+tN*.006
e=np.sort(np.vstack([tF[:,[0,1]],tF[:,[1,2]],tF[:,[2,0]]]),1);u,c=np.unique(e,axis=0,return_counts=True);n0=len(tV);Fe=[]
for a,b in u[c==1]:Fe+=[(a,b,n0+b),(a,n0+b,n0+a),(b,a,n0+b),(n0+b,a,n0+a)]
tV2=np.vstack([tV,tV-tN*.009]);tF2=np.vstack([tF,Fe]);teil('tasche',tV2,tF2,gvon('hoodie',tV2),1,1,uv=tV2[:,:2]*0+9,N=np.vstack([tN,tN]),ao_=np.r_[np.full(n0,.95),np.full(n0,.35)])
# Seitenstreifen an der Trainerhose
def streifen(vers):
    aus=[]
    for s in(-1,1):
        y=np.linspace(yH-.1,j('LeftFoot')[1]+.07,60);t=(yH-y)/(yH-j('LeftFoot')[1]);z=.0+.02*np.sin(t*3)+.0*t;x=np.full(60,.45*s);W=[];Nn=[]
        for q in(-.5,.5):
            P=np.stack([x,y,z+vers+q*.013],1);o,n=aufsetzen(P,'trainer',.0022,(-s,0,0));W.append(ni.gaussian_filter1d(o,1.,axis=0))
        W=np.vstack(W);F=[]
        for i in range(59):F+=[(i,i+1,60+i),(i+1,61+i,60+i)] if s>0 else [(i,60+i,i+1),(i+1,60+i,61+i)]
        aus.append((W,np.array(F)))
    return verbinde(*aus)
W,F=verbinde(streifen(-.012),streifen(.012));N=norm(W,F);
if (N[:,0]*np.sign(W[:,0])).mean()<0:F=F[:,::-1]
teil('streifen',W,F,gvon('trainer',W),1,0,(.88,.88,.86))
# Kragen am Trikot und an der Pufferjacke
def kragen(name,vorn,hinten,hoehe,rad,typ,zone,farbe=(1,1,1),dick=.006,quer=0):
    n,m=52,10;W=[]
    for i in range(n):
        a=i/n*2*np.pi;h=(1-np.cos(a))/2;s=np.sin(a);c=np.array([rad[0]*s,vorn+(hinten-vorn)*h,rad[2]+rad[1]*np.cos(a)]);aus=np.array([s,0,np.cos(a)])
        for k in range(m):
            t=k/m
            if t<.5:q=t*2;d=dick;y=q
            else:q=(1-t)*2;d=-dick;y=q
            b=dick*2.2*abs(np.sin(y*np.pi*quer))**.5 if quer and d>0 else 0
            W.append(c+aus*(d+b-hoehe*.18*y)+np.array([0,1,0])*(y*hoehe-.008))
    W=np.array(W);F=[]
    for i in range(n):
        for k in range(m):p,q=i*m+k,i*m+(k+1)%m;s_,t=((i+1)%n)*m+k,((i+1)%n)*m+(k+1)%m;F+=[(p,q,t),(p,t,s_)]
    F=np.array(F);W,F=subdiv(W,F);W=glatt(W,F,1);N=norm(W,F)
    if (N[:m*2]*(W[:m*2]-W[:m*2].mean(0))).sum()<0:F=F[:,::-1];N=-N
    teil(name,W,F,gew_von(W,F,4),typ,zone,farbe,uv=W[:,:2]*0+9,N=N,ao_=ao(W,N,[baum(W,F),baum(V,bF)],24,.08))
kragen('kragen_t',.628,.69,.017,(.079,.076,.014),2,0,(.93,.93,.93),.0035)
kragen('kragen_p',.640,.695,.07,(.088,.083,.012),4,1,dick=.012,quer=2)
# ---- Kopfbedeckungen: aus der konvexen Hülle des Kopfes
def huelle_(name):
    W=KOPFV[name];b=[i for i in np.unique(bF) if W[i,1]>.79 and kw[i]>.95];H=ConvexHull(W[b]);C=np.array([0,.845,.028]);n=H.equations[:,:3];d=H.equations[:,3]
    def r(D):
        t=D@n.T;s=-(C@n.T+d)
        with np.errstate(divide='ignore',invalid='ignore'):q=np.where(t>1e-9,s/t,1e9)
        return q.min(1)
    return C,r
def kuppel(name,rand,na=56,ne=18,dreh=0.,a0=0.):
    C,r=huelle_(name);el=np.linspace(-.9,np.pi/2,240);P=[];
    for i in range(na):
        a=i/na*2*np.pi+a0;D=np.stack([np.cos(el)*np.sin(a),np.sin(el),np.cos(el)*np.cos(a)],1);Q=C+D*r(D)[:,None];az=a-dreh;v=Q[:,1]-rand(az);k=np.argmax(v>0);e=np.linspace(el[k],np.pi/2-.0001,ne);D=np.stack([np.cos(e)*np.sin(a),np.sin(e),np.cos(e)*np.cos(a)],1);P.append((C+D*r(D)[:,None],D))
    return C,np.array([p for p,_ in P]),np.array([d for _,d in P])
def gitter(P,zu=True):
    a,b=P.shape[:2];F=[]
    for i in range(a):
        for k in range(b-1):p,q=i*b+k,i*b+k+1;s,t=((i+1)%a)*b+k,((i+1)%a)*b+k+1;F+=[(p,s,t),(p,t,q)]
    return P.reshape(-1,3),np.array(F)
glm=lambda P:ni.gaussian_filter(P,(2.2,1.,0),mode=('wrap','nearest','nearest'))
kopfG=lambda P:starr(P,Head=1.)
def muetze(kn,name,pom=True):
    C,P,D=kuppel(kn,lambda a:.835+.02*np.cos(a),64,26,0.,np.pi);P=glm(P);t=np.linspace(0,1,26)[None,:,None];U=P+D*(.0085+.012*np.sin(np.clip((t-.2)/.8,0,1)*np.pi)**1)+np.array([0,.014,-.004])*t**2;fal=np.sin(np.arange(64)/64*2*np.pi*7)[:,None,None]*np.sin(t*np.pi)*.0022;U=U+D*fal;W1=gitter(U)
    # Umschlag: doppelt gelegter Rand
    n=10;pr=[(0,.0062),(.0,.0145),(.06,.0168),(.14,.0172),(.22,.0168),(.285,.0145),(.3,.0095),(.27,.0065)];Q=np.zeros((64,len(pr),3))
    for q,(h,d) in enumerate(pr):
        k=h*25;k0=int(k);u=k-k0;b=P[:,k0]*(1-u)+P[:,min(25,k0+1)]*u;dd=D[:,k0];Q[:,q]=b+dd*d
    W2=gitter(Q);W,F=verbinde(W1,W2);N=norm(W,F)
    if (N[:1600]*D.reshape(-1,3)[:1600]).sum()<0:F=F[:,::-1];N=-N
    uv=np.vstack([np.stack([np.repeat(np.arange(64)/64*4,26),np.tile(np.linspace(0,1.1,26),64)],1),np.stack([np.repeat(np.arange(64)/64*4,len(pr)),np.tile(np.linspace(0,.3,len(pr)),64)],1)])
    teil(name,W,F,kopfG(W),6,4,uv=uv,N=N,ao_=ao(W,N,[baum(W,F),baum(KOPFV[kn],bF)],24,.05))
    return U[:,-1].mean(0)
SP=muetze('mamba','muetze_m');muetze('neutral','muetze_n');muetze('afro','muetze_a')
def kappe(kn,name,dreh):
    C,P,D=kuppel(kn,lambda a:.842+.016*np.cos(a),60,18,dreh);P=glm(P);t=np.linspace(0,1,18)[None,:,None];a=np.arange(60)/60*2*np.pi;nah=np.abs(((a-dreh)*3/np.pi+.5)%1-.5)[:,None,None];U=P+D*(.0098+.0075*np.sin(t*np.pi*.6)-.0012*np.exp(-(nah/.05)**2)*(t<.96));W1=gitter(U);inn=gitter((P+D*.003)[:,:4][:,::-1])
    # Schirm
    m,k_=25,9;S=[]
    for i in range(m):
        w=(i/(m-1)-.5)*2;az=dreh+w*.82;D0=np.array([np.sin(az),0,np.cos(az)]);i_=int(np.round(az/(2*np.pi)*60))%60;b=U[i_,0];vor=np.array([np.sin(dreh),0,np.cos(dreh)]);L=.072*np.sqrt(max(0,1-abs(w)**2.6))+.002
        for k in range(k_):q=k/(k_-1);p=b+vor*L*q+np.array([0,1,0])*(-.004*q**1.5-.007*w*w*q+.001);S.append(p)
    S=np.array(S);F=[]
    for i in range(m-1):
        for k in range(k_-1):p,q,r_,s=i*k_+k,i*k_+k+1,(i+1)*k_+k,(i+1)*k_+k+1;F+=[(p,r_,s),(p,s,q)]
    F=np.array(F);S2=S-np.array([0,.0032,0]);n0=len(S);R=[i*k_+k_-1 for i in range(m)];Fs=[]
    for x,y in zip(R[:-1],R[1:]):Fs+=[(x,y,n0+y),(x,n0+y,n0+x)]
    if norm(S,F)[:,1].mean()<0:F=F[:,::-1];
    SV=np.vstack([S,S2]);SF=np.vstack([F,F[:,::-1]+n0,Fs,np.array(Fs)[:,::-1]]);kn_=dreh_([(.0,.006),(.005,.005),(.0065,.001)],10);kp=U[:,-1].mean(0);W3=(lage(kn_[0],kp),kn_[1]);
    if norm(*W1)[:,1].mean()<0:W1=(W1[0],W1[1][:,::-1])
    W,F=verbinde(W1,(inn[0],inn[1]),(SV,SF),W3);teil(name,W,F,kopfG(W),1,4,uv=W[:,:2]*0+9,ao_=ao(W,norm(W,F),[baum(W,F),baum(KOPFV[kn],bF)],24,.05))
kappe('maho','kappe_m',.62);kappe('neutral','kappe_n',0.);kappe('afro','kappe_a',np.pi)
# Bommel
def bommel():
    n=1100;i=np.arange(n);y=1-2*(i+.5)/n;a=i*2.399963;D=np.stack([np.sqrt(1-y*y)*np.cos(a),y,np.sqrt(1-y*y)*np.sin(a)],1);W=[];F=[]
    c=SP+np.array([0,.03,0])
    W,F=dreh_([(np.sin(q)*.024+1e-4,-np.cos(q)*.024) for q in np.linspace(0,np.pi,9)],14);W=W+c;W2=[];F2=[]
    for k,d in enumerate(D):
        u=np.cross(d,[.3,.9,.1]);u/=np.linalg.norm(u);d2=d+rng.normal(size=3)*.16;l=.036+rng.random()*.004;o=len(W2);W2+=[c+d*.02-u*.0016,c+d*.02+u*.0016,c+d2*l];F2+=[(o,o+1,o+2),(o+1,o,o+2)]
    W2=np.array(W2);N2=np.repeat(D,3,0);A2=np.tile([.35,.35,1.],n);A_=np.r_[np.full(len(W),.3),A2];Wg=np.vstack([W,W2]);Ng=np.vstack([(W-c)/.024,N2]);teil('bommel',Wg,np.vstack([F,np.array(F2)+len(W)]),kopfG(Wg),0,0,(.92,.92,.9),N=Ng/np.linalg.norm(Ng,axis=1,keepdims=True),ao_=A_)
bommel()
# Kopfhörer
def hoerer(kn,name):
    C,r=huelle_(kn);a=np.linspace(-.12,np.pi+.12,40);D=np.stack([np.cos(a),np.sin(a),np.full(40,.0)],1);P=C+np.array([0,-.004,-.004])+D*(r(D)[:,None]+.012+.012*np.sin(np.clip(a,0,np.pi))[:,None]);W,F=rohr(P,.0075,10);W[:,2]=(W[:,2]-P[0,2])*1.9+P[0,2];l=[(W,F,0)];W,F=rohr(P[7:-7]-D[7:-7]*.008,.007,8);W[:,2]=(W[:,2]-P[0,2])*1.7+P[0,2];l.append((W,F,1))
    for s in(1,-1):
        x=P[0 if s>0 else -1];R=rz(-s*np.pi/2);k=dreh_([(.0,.030),(.022,.030),(.030,.026),(.034,.018),(.034,.006),(.031,.002)],28);l.append((lage(k[0],(s*(abs(x[0])-.008),x[1]-.012,x[2]),R),k[1],0));k=dreh_([(.032,.004),(.037,-.002),(.035,-.013),(.024,-.016),(.0,-.013)],28);l.append((lage(k[0],(s*(abs(x[0])-.008),x[1]-.012,x[2]),R),k[1],1))
    W=[];F=[];Z=[];C_=[];T=[];o=0
    for w,f,z in l:
        c=w.mean(0) if len(w)>300 else None;W.append(w);n=norm(w,f);f=np.asarray(f);
        F.append(f+o);o+=len(w);Z+=[4 if z==0 else 0]*len(w);C_+=[[1,1,1] if z==0 else [.06,.06,.065]]*len(w);T+=[14 if z==0 else 5]*len(w)
    W=np.vstack(W);F=np.vstack(F);teil(name,W,F,kopfG(W),np.array(T),np.array(Z),np.array(C_,float))
hoerer('jeko','hoerer_j');hoerer('neutral','hoerer_n')
# Sonnenbrille
def brille(kn,name):
    W=KOPFV[kn];y=(W[B.gruppe('helper-l-eye')][:,1].mean())+.001;vz=lambda x,y0:max([W[i,2] for i in np.unique(bF) if abs(W[i,0]-x)<.012 and abs(W[i,1]-y0)<.014 and kw[i]>.9] or [.1]);z0=max(vz(0,y+.004),vz(.03,y+.02),vz(.03,y-.018)-.002)+.004;ohr=max(abs(W[i,0]) for i in np.unique(bF) if abs(W[i,1]-y)<.02 and abs(W[i,2]-.05)<.03 and kw[i]>.9);l=[]
    zf=lambda x:z0-(abs(x)/.075)**2.4*.03
    for s in(1,-1):
        t=np.linspace(0,2*np.pi,40,False);ex=lambda t,a,b:(np.sign(np.cos(t))*np.abs(np.cos(t))**.55*a,np.sign(np.sin(t))*np.abs(np.sin(t))**.6*b);u,v=ex(t,.0275,.0205);v=np.where(v<0,v*1.05,v*.92);x=s*(.0345+u+.002*(v/.02));P=np.stack([x,y+v,[zf(q) for q in x]],1);w,f=rohr(P,.0024,7,True);l.append((w,f,5,(.02,.02,.022)))
        G_=[];n=8
        for i in range(n+1):
            q=1-i/n
            for k in range(40):xx=s*.0345+(P[k,0]-s*.0345)*q;yy=y+(P[k,1]-y)*q;G_.append([xx,yy,zf(xx)+.0012*(1-q*q)])
        F=[]
        for i in range(n):
            for k in range(40):p,q,r_,t_=i*40+k,i*40+(k+1)%40,(i+1)*40+k,(i+1)*40+(k+1)%40;F+=[(p,q,t_),(p,t_,r_)]
        F=np.array(F);G_=np.array(G_)
        if norm(G_,F)[:,2].mean()<0:F=F[:,::-1]
        l.append((G_,F,11,(.015,.015,.02)));B_=np.array([[s*.064,y+.012,zf(.064)],[s*(ohr*.93),y+.012,zf(.064)-.02],[s*(ohr+.001),y+.01,.075],[s*(ohr+.0005),y+.004,.03],[s*(ohr-.004),y-.02,.012]]);tt=np.linspace(0,1,5);ti=np.linspace(0,1,18);from scipy.interpolate import PchipInterpolator as PI
        Pb=PI(tt,B_)(ti);w,f=rohr(Pb,.0021,6);l.append((w,f,5,(.02,.02,.022)))
    P=np.array([[x,y+.005,zf(x)+.001] for x in np.linspace(-.009,.009,7)]);w,f=rohr(P,.0026,6);l.append((w,f,5,(.02,.02,.022)))
    W_=np.vstack([q[0] for q in l]);o=np.cumsum([0]+[len(q[0]) for q in l]);F=np.vstack([np.asarray(q[1])+o[i] for i,q in enumerate(l)]);teil(name,W_,F,kopfG(W_),np.concatenate([np.full(len(q[0]),q[2]) for q in l]),0,np.vstack([np.broadcast_to(q[3],(len(q[0]),3)) for q in l]))
for k,n in(('mamba','brille_m'),('neutral','brille_n'),('afro','brille_a'),('jeko','brille_j'),('maho','brille_h')):brille(k,n)
# Kette mit Medaillon
def kette(auf,name,unten=.485,dicke=.0052,med=True):
    a=np.linspace(0,2*np.pi,240,False);h=(1+np.cos(a))/2;P=np.stack([np.sin(a)*(.1-.02*h),.7-(.7-unten)*h**2.5,.02+(-.075+.4*h)*1.],1);o=[]
    v,f=flaeche(auf);b=baum(np.vstack([v,TEILE['kapuze']['V']]) if auf=='hoodie' else v,np.vstack([f,TEILE['kapuze']['F']+len(v)]) if auf=='hoodie' else f)
    for p in P:
        von=np.array([p[0]*.9,.62,.02]);d=p-np.array([0,p[1],.015]);d[1]=0;d/=np.linalg.norm(d);r=b.ray_cast(Vector(p*[0,1,0]+[0,0,.015]+d*.5),Vector(-d),.6);hh=(1+np.cos(np.arctan2(p[0],p[2]-.02)))/2;nk=np.array([np.sin(np.arctan2(p[0],p[2]-.02))*.084,.655+.02*(1-hh),.014+np.cos(np.arctan2(p[0],p[2]-.02))*.08]);q=np.array(r[0])+d*.008 if r[0] else nk;u=np.clip((hh-.5)/.22,0,1);o.append(nk*(1-u)+q*u)
    P=ni.gaussian_filter1d(np.array(o),3,axis=0,mode='wrap');s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.vstack([P,P[:1]]),axis=0),axis=1))];n=int(s[-1]/(dicke*1.55));L=[]
    q=np.linspace(0,s[-1],n,False);Pi=np.stack([np.interp(q,s,np.r_[P[:,k],P[0,k]]) for k in range(3)],1);T=np.roll(Pi,-1,0)-np.roll(Pi,1,0);T/=np.linalg.norm(T,axis=1,keepdims=True)
    for i in range(n):
        t=T[i];au=Pi[i]-np.array([0,Pi[i][1],0]);au/=np.linalg.norm(au);u=np.cross(t,au);u/=np.linalg.norm(u);w=np.cross(t,u);k=.62;e1=u*np.cos(k)+w*np.sin(k);z=np.linspace(0,2*np.pi,7,False);R=Pi[i]+np.cos(z)[:,None]*t*dicke*1.35+np.sin(z)[:,None]*e1*dicke;L.append(rohr(R,dicke*.38,4,True))
    W,F=verbinde(*L)
    if med:
        c=P[np.argmin(P[:,1])];k=dreh_([(0,.0045),(.026,.0045),(.0275,.0075),(.031,.0075),(.0325,.004),(.0325,-.003),(0,-.003)],40);m0=lage(k[0],c+np.array([0,-.04,.012]),rx(np.pi/2-.05));
        # Becher als Relief
        be=dreh_([(.0,-.014),(.0085,-.014),(.0125,.012),(.0145,.0125),(.0145,.0155),(.011,.018),(0,.019)],18);bv=be[0]*[1,1,.32];bv=lage(bv,c+np.array([0,-.041,.0165]));r=rohr(np.stack([.0055*np.cos(a[::12]),.0055*np.sin(a[::12]),0*a[::12]],1)+c+np.array([0,-.007,.007]),.0016,6,True);W,F=verbinde((W,F),(m0,k[1]),(bv,be[1]),r)
    teil(name,W,F,gvon(auf,W),10,0,(1.,.72,.24),ao_=np.full(len(W),.9))
kette('hoodie','kette_m');kette('trikot','kette_t',.52,.0042,False);kette('puffer','kette_p',.5,.0052)
# Mehr Eis: dicke Panzerkette eng am Hals, Uhr, Armband, Ringe
def vereist(n):TEILE[n]['typ']=np.where(np.asarray(TEILE[n]['typ'])==10,22,TEILE[n]['typ'])
for auf,name,y,di in(('hoodie','panzer_m',.565,.0088),('trikot','panzer_t',.575,.0088)):kette(auf,name,y,di,False)
kette('trikot','kette_h',.470,.0052)
for n in('kette_m','kette_h','panzer_m','panzer_t','kette_t','kette_p'):vereist(n)
def schmuck():
    l=[];g=[]
    for s in('Left','Right'):
        a_,b_=j(s+'ForeArm'),j(s+'Hand');d=(b_-a_)/np.linalg.norm(b_-a_);z=j('finger2-1.'+s[0])-b_;k=j('finger5-1.'+s[0])-b_;hr=np.cross(z,k);hr/=np.linalg.norm(hr);hr=hr if hr[1]>0 else -hr;w=np.cross(d,hr);w/=np.linalg.norm(w);hr=np.cross(w,d);m=(A[:,KI[s+'ForeArm']]+A[:,KI[s+'Hand']]>.6);m=m&np.isin(np.arange(len(V)),np.unique(bF))
        def ring(h,r_,n,auf):
            c=b_-d*h;q=V[m]-c;q=q[np.abs(q@d)<.012];t=np.linspace(0,2*np.pi,n,False);u=np.cos(t)[:,None]*w+np.sin(t)[:,None]*hr;rr=np.array([np.percentile(np.maximum(q@x,0)[(q@x)>.8*np.linalg.norm(q,axis=1)],80) if ((q@x)>.8*np.linalg.norm(q,axis=1)).any() else .028 for x in u]);rr=ni.gaussian_filter1d(rr,2,mode='wrap')+auf;return c,c+u*rr[:,None],u
        G1=np.zeros(len(KN));G1[KI[s+'ForeArm']]=.75;G1[KI[s+'Hand']]=.25
        def dazu(v,f,t,c,G=G1):l.append((v,np.asarray(f),t,c));g.append(np.broadcast_to(G,(len(v),len(KN))))
        for h in((.040,) if s=='Left' else (.032,.046)):
            c,P,u=ring(h,0,34,.0045)
            for i in range(34):
                R=np.stack([d,np.cross(u[i],d),u[i]],1);v,f=quader(.013 if s=='Left' else .0085,.0078,.0045,.0012);dazu(v@R.T+P[i],f,22,GOLD)
        if s=='Left':
            c,P,u=ring(.040,0,34,.0045);i=int(np.argmax(u@hr));R=np.stack([w,d,hr],1);R=R if np.linalg.det(R)>0 else np.stack([-w,d,hr],1);o=P[i]
            for pr,t,co in((dreh_([(.0,.0),(.0195,.0),(.0205,.003),(.0205,.008),(.0185,.0105),(.0160,.0105)],36),22,GOLD),(dreh_([(.0162,.0098),(.0,.0102)],36),11,(.02,.03,.07))):v=pr[0][:,[0,2,1]]*[1,-1,1];f=np.asarray(pr[1]);n=norm(v,f);f=f if (n[:,2]*np.sign(1)).mean()>0 else f[:,::-1];dazu(v@R.T+o,f,t,co)
            for a,L,x in((.5,.012,.0011),(-1.1,.0085,.0014)):v,f=rohr(np.stack([np.zeros(3),np.array([np.sin(a)*L,np.cos(a)*L,0])])+[0,0,.0112],x*.6,5);dazu(v@R.T+o,f,10,(.9,.9,.92))
        for fi in((2,4) if s=='Left' else (3,5)):
            n1='finger%d-1.%s'%(fi,s[0]);a1=j(n1);b1=j('finger%d-2.%s'%(fi,s[0]));e=b1-a1;L=np.linalg.norm(e);e/=L;p=np.cross(e,[0,1,0]);p/=np.linalg.norm(p);q_=np.cross(p,e);q_=q_ if q_@hr>0 else -q_;c=a1+e*L*.62;t=np.linspace(0,2*np.pi,20,False);r_=.0094 if fi<5 else .0082;P=c+np.cos(t)[:,None]*p*r_+np.sin(t)[:,None]*q_*r_;G2=np.zeros(len(KN));G2[KI[n1]]=1;v,f=rohr(P,.0017,6,True);dazu(v,f,22,GOLD,G2);v,f=quader(.012,.011,.0052,.0016);R=np.stack([p,e,q_],1);R=R if np.linalg.det(R)>0 else np.stack([-p,e,q_],1);dazu(v@R.T+c+q_*(r_+.0022),f,22,GOLD,G2)
    W=np.vstack([x[0] for x in l]);o=np.cumsum([0]+[len(x[0]) for x in l]);F=np.vstack([x[1]+o[i] for i,x in enumerate(l)]);teil('schmuck',W,F,np.vstack(g),np.concatenate([np.full(len(x[0]),x[2]) for x in l]),0,np.vstack([np.broadcast_to(x[3],(len(x[0]),3)) for x in l]))
GOLD=(1.,.74,.28);schmuck()
# Schuhe
sd,_=PX.lade('clothes/shoes06/shoes06.json');sF,_u=PX.faces(sd);sS,so,sr,sw=PX.setze(sd,V,B.V0);P=sS+so*.1;F=tri(sF);y=P[:,1];yb=y.min();print('Schuh',yb,y.max());N=norm(P,F);so_=y<yb+.026;G=np.zeros((len(P),len(KN)))
for s,n in((1,'Left'),(-1,'Right')):
    m=np.sign(P[:,0])==s;tz=np.clip((P[:,2]-(E[KI[n+'Foot']][2]-.012))/.03,0,1);kn=np.clip((y-(j(n+'Foot')[1]+.0))/.06,0,1)*.7;G[m,KI[n+'Foot']]=(1-tz[m])*(1-kn[m]);G[m,KI[n+'ToeBase']]=tz[m]*(1-kn[m]);G[m,KI[n+'Leg']]=kn[m]
# Sohle dicker machen
P=P+N*np.where(so_,.004,0)[:,None];teil('schuh',P,F,G,np.where(so_,0,np.where(y>yb+.115,2,5)),np.where(so_|(y>yb+.115),0,3),np.where(so_[:,None],[.86,.85,.82],np.where((y>yb+.115)[:,None],[.85,.85,.84],[1,1,1])),uv=P[:,[2,1]],ao_=ao(P,norm(P,F),[baum(P,F)],24,.05))
# Schnürsenkel und Nähte
SL=[]
for s in(1,-1):
    m=np.sign(P[:,0])==s;cx=P[m&(P[:,2]>.05)&(P[:,2]<.12)][:,0].mean()
    for k in range(6):
        z=.052+k*.0125;x=np.linspace(-.017+.0012*k,.017-.0012*k,9);q=np.stack([cx+x,np.full(9,-.62),z+.004*np.sin(x*90)*(1 if k%2 else -1)],1);o,_=aufsetzen(q,'schuh',.0022,(0,-1,0));SL.append(rohr(o,.0024,6))
W_,F_=verbinde(*SL);teil('senkel',W_,F_,gvon('schuh',W_),6,0,(.9,.9,.88))
def lod(n,z):
    t=TEILE[n];V_,F_=t['V'],t['F'];p,f=weniger(V_,F_,z/len(F_));p,f=kompakt(p,f);d,i=cKDTree(V_).query(p,k=1);teil(n+'_g',p,f,t['G'][i],t['typ'][i],t['zone'][i],t['farbe'][i],t['uv'][i],t['ao'][i],t['N'][i],**({'auge':t['auge']} if 'auge' in t else {}))
for n,z in(('kopf_neutral',3000),('kopf_afro',3000),('haende',1100),('arme',900),('schuh',900),('beine',500)):lod(n,z)
# ---- Haare in Schalen
def pelz(name,kn,maske,laenge,richt,lagen,farbe=(1,1,1),zone=5,teiler=1,dichte=900.):  # nur noch der Haaransatz, die Strähnen kommen aus haare.py
    lagen=1;kraft=dict(bart_m=.97,bart_n=.72,bart_sj=.66,bart_sh=.80,bart_z=.90).get(name,.62 if name[:5]=='braue' else .97)
    W=KOPFV[kn];N=norm(W,bF);m=maske(W,N)*(kw>.9);f=bF[(m[bF]>.02).any(1)]
    P,F,n,q=kompakt(W,f,N,m)
    for _ in range(teiler):P,F,n,q=subdiv(P,F,n,q);n/=np.linalg.norm(n,axis=1,keepdims=True)
    q=np.clip(maske(P,n),0,1) if teiler else q;L=laenge(P) if callable(laenge) else np.full(len(P),laenge);D=richt(P,n);D/=np.linalg.norm(D,axis=1,keepdims=True)
    f_=F[(q[F]>.02).any(1)];P,f_,n,q,L,D=kompakt(P,f_,n,q,L,D);k=len(P);VV=np.tile(P,(lagen,1));t=np.repeat((np.arange(lagen)+1)/lagen,k);kr=np.tile(D,(lagen,1))*0
    vs=n*(.0009 if name[:4]=='haar' else .0004)
    di,ii=cKDTree(W[np.unique(bF)]).query(P);ii=np.unique(bF)[ii];MO=[(mn,np.tile(X[ii],(lagen,1)),np.zeros((len(VV),3))) for mn,X in XM[kn].items()];nn=np.tile(n,(lagen,1));FF=np.vstack([f_+i*k for i in range(lagen)]);teil(name,VV,FF,starr(VV,Head=1.) if name[:4]!='bart' else np.tile(A_kopf(kn,P),(lagen,1)),14,zone,farbe,N=nn,ao_=np.ones(len(VV)),pelz=dict(v=vs,k=t,d=np.tile(q,lagen),s=kraft),uv=None,morph=MO if name[:4]!='haar' else None)
def A_kopf(kn,P):d,i=cKDTree(KOPFV[kn]).query(P,k=3);g=A[i].mean(1);return g/g.sum(1,keepdims=True)
sm=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def lm(kn):  # Gesichtspunkte
    W=KOPFV[kn];o=W[B.gruppe('helper-l-eye')].mean(0);z=W[B.gruppe('helper-upper-teeth')];mu=np.array([0,z[:,1].min()+.002,z[:,2].max()]);r=np.unique(bF);r=r[kw[r]>.9];vorn=r[np.abs(W[r,0])<.006];ki=W[vorn[(W[vorn,1]<mu[1]-.015)&(W[vorn,2]>.1)]];ki=ki[np.argmax(ki[:,2]-ki[:,1]*.4)] if len(ki) else mu-[0,.05,0];na=W[vorn[np.argmax(W[vorn,2])]];return o,mu,ki,na
for k in KOEPFE:print(k,*[x.round(3) for x in lm(k)])
def voll(kn):
    o,mu,ki,na=lm(kn)
    def f(P,n):
        x=np.abs(P[:,0]);y,z=P[:,1],P[:,2];ob=mu[1]+.012+np.clip((x-.03)/.045,0,1)**1.5*.045;m=sm(ob-y,-.003,.007)*sm(y,ki[1]-.05,ki[1]-.028)*sm(z,.028,.048);lip=((x/.029)**2+((y-mu[1]+.004)/.0145)**2);m*=sm(lip,.95,1.35)
        sch=sm(x,.043,.034)*sm(y,mu[1]+.006,mu[1]+.0105)*sm(y,na[1]-.011,na[1]-.0165)*sm(z,.1,.12);return np.maximum(m,sch)
    return f
def schnauz(kn,b=.036):
    o,mu,ki,na=lm(kn);return lambda P,n:sm(np.abs(P[:,0]),b,b-.008)*sm(P[:,1],mu[1]+.0045-.25*np.clip(np.abs(P[:,0])-.02,0,1),mu[1]+.0095-.25*np.clip(np.abs(P[:,0])-.02,0,1))*sm(P[:,1],na[1]-.0105,na[1]-.0165)*sm(P[:,2],.09,.11)
def ziege(kn):
    o,mu,ki,na=lm(kn);return lambda P,n:np.maximum(sm(np.abs(P[:,0]),.019,.012)*sm(P[:,1],ki[1]-.03,ki[1]-.02)*sm(P[:,1],mu[1]-.0165,mu[1]-.0215)*sm(P[:,2],.09,.11),0)
def braue(kn):
    o,mu,ki,na=lm(kn);return lambda P,n:(lambda x,y:sm(x,.009,.014)*sm(x,.051,.043)*sm(np.abs(y-(o[1]+.0225+.0045*np.sin((x-.01)/.04*2.2)-.05*np.clip(x-.038,0,1)*4)),.0052,.0025))(np.abs(P[:,0]),P[:,1])*sm(P[:,2],.08,.1)
def schopf(kn,vorn=.885,ohr=.83,hint=.765):
    return lambda P,n:sm(P[:,1]-np.interp(P[:,2],[-.1,.0,.055,.085,.15],[hint,hint+.02,ohr+.005,vorn-.02,vorn]),-.002,.012)*sm(np.where((np.abs(P[:,0])>.071)&(P[:,1]<.835)&(P[:,2]<.075),0,1),.2,.8)
ab=lambda x,y,z,k:(lambda P,n:n*k+np.array([x,y,z]))
pelz('bart_m','mamba',voll('mamba'),lambda P:.007+.013*sm(-P[:,1],-lm('mamba')[1][1]+.01,-lm('mamba')[2][1]+.0),ab(0,-.8,.25,.35),10,teiler=0)
pelz('bart_n','neutral',voll('neutral'),.0045,ab(0,-.7,.2,.6),4,teiler=0)
for k,n in(('jeko','j'),('maho','h')):pelz('bart_s'+n,k,schnauz(k),.008,lambda P,n_:n_*.35+np.stack([np.sign(P[:,0])*.7,np.full(len(P),-.55),np.full(len(P),.15)],1),7,teiler=1)
pelz('bart_z','maho',ziege('maho'),.02,ab(0,-.9,.25,.3),8,teiler=1)
for k,n in(('mamba','m'),('jeko','j'),('maho','h'),('neutral','n'),('afro','a')):pelz('braue_'+n,k,braue(k),.0055,lambda P,n_:n_*.35+np.stack([np.sign(P[:,0])*.9,np.full(len(P),.25),np.zeros(len(P))],1),4,teiler=1)
def klump(P):
    return np.clip(.5+.25*(np.sin(P[:,0]*150+np.sin(P[:,2]*90)*2)+np.sin(P[:,2]*170+np.sin(P[:,0]*110+P[:,1]*80)*2)),0,1)
def wuschel(P,n):
    a=np.sin(P[:,0]*61+P[:,2]*37)+np.sin(P[:,1]*53-P[:,2]*41+1.7);b=np.sin(P[:,2]*57+P[:,0]*29+.6)+np.sin(P[:,0]*47-P[:,1]*35);return n*.5+np.stack([a*.42,.12+b*.28,.55+a*.2],1)*np.array([1,1,1])
pelz('haar_j','jeko',schopf('jeko',.893),lambda P:(.012+.026*sm(P[:,1],.83,.9))*(.55+.75*klump(P)),wuschel,14,teiler=1)
pelz('haar_n','neutral',schopf('neutral',.888),lambda P:.006+.016*sm(P[:,1],.84,.91),lambda P,n:wuschel(P,n)*.6+n*.4,11)
pelz('haar_u','neutral',lambda P,n:schopf('neutral',.882)(P,n)*sm(P[:,1],.848-.1*(.12-P[:,2])*.2,.838-.1*(.12-P[:,2])*.2),.007,ab(0,-.3,.1,.8),5)
pelz('haar_h','maho',lambda P,n:schopf('maho',.882)(P,n)*sm(P[:,1],.856-.1*(.12-P[:,2])*.2,.846-.1*(.12-P[:,2])*.2),.007,ab(0,-.3,.1,.8),6)
pelz('haar_a','afro',schopf('afro',.886),lambda P:.004+.022*sm(P[:,1],.82,.88),lambda P,n:n,13)
# Fernfassungen für Schatten, Spiegelung und weite Einstellungen
for n,z in(('kopf_mamba',2600),('kopf_jeko',2600),('kopf_maho',2600),('kapuze',1100),('kordel',300),('tasche',700),('muetze_m',900),('muetze_n',800),('muetze_a',800),('brille_m',700),('brille_n',600),('brille_a',600),('kette_m',1900),('kette_h',1900),('kette_t',1500),('kette_p',1500),('panzer_m',1100),('panzer_t',1100),('schmuck',2200),('kragen_t',700),('kragen_p',900),('kappe_m',900),('kappe_n',800),('kappe_a',800),('hoerer_j',800),('hoerer_n',700),('senkel',500),('bommel',500)):
    if len(TEILE[n]['F'])>z:lod(n,z)
exec(open('./requisiten.py').read())
# ---- schreiben
S_=1.2/32767
def schreib(pfad):
    kopf_={'knochen':KN,'eltern':[KI[B.EL[n]] if B.EL[n] else -1 for n in KN],'gelenk':J.round(5).tolist(),'ende':E.round(5).tolist(),'teile':{}};dat=bytearray()
    def ein(a):
        while len(dat)%4:dat.append(0)
        o=len(dat);dat.extend(a.tobytes());return o
    for n,t in TEILE.items():
        G=t['G'];i=np.argsort(-G,1)[:,:4];w=np.take_along_axis(G,i,1);w/=w.sum(1,keepdims=True);wq=np.round(w*255).astype(int);wq[:,0]+=255-wq.sum(1);N=t['N']/np.maximum(np.linalg.norm(t['N'],axis=1,keepdims=True),1e-9);m=len(t['V']);S_=float(np.abs(t['V']).max()/32760)
        for q_ in('V','N','G','ao','uv'):
            if not np.isfinite(t[q_]).all():print('NAN',n,q_,(~np.isfinite(t[q_])).sum());t[q_]=np.nan_to_num(t[q_])
        e=dict(n=m,f=len(t['F']),s=S_);e['p']=ein(np.hstack([np.round(t['V']/S_),np.zeros((m,1))]).astype('<i2'));e['nr']=ein(np.hstack([np.round(N*127),np.zeros((m,1))]).astype('i1'));e['bi']=ein(i.astype('u1'));e['bg']=ein(wq.astype('u1'))
        sei=(N[:,2:3]>-.05)*255 if t['uv'].max()<8 else np.zeros((m,1));e['fa']=ein(np.hstack([np.round(np.clip(t['farbe'],0,1)*255),sei]).astype('u1'));e['pa']=ein(np.stack([t['typ'],t['zone'],np.round(t['ao']*255),np.zeros(m)],1).astype('u1'));e['uv']=ein(np.round(np.clip(t['uv'],-7.9,7.9)*4096).astype('<i2'));F=t['F'];e['i']=ein(F.astype('<u2' if m<65536 else '<u4'))
        if t.get('morph'):e['mo']={k:[ein(np.hstack([np.round(a/.06*32767).clip(-32767,32767),np.zeros((m,1))]).astype('<i2')),ein(np.hstack([np.round(np.clip(b,-1,1)*127),np.zeros((m,1))]).astype('i1'))] for k,a,b in t['morph']}
        if 'auge' in t:e['auge']=t['auge'][0].round(5).tolist()
        if 'pelz' in t:q=t['pelz'];e['pz']=ein(np.hstack([np.round(q['v']/.06*32767).clip(-32767,32767),np.round(q['k']*32767)[:,None]]).astype('<i2'));e['pd']=ein(np.stack([np.round(q['d']*255),np.full(m,round(q['s']*255)),np.zeros(m),np.zeros(m)],1).astype('u1'))
        kopf_['teile'][n]=e
    import gzip;open(pfad+'.bin','wb').write(dat);open(pfad+'.bin.gz','wb').write(gzip.compress(bytes(dat),9));print('gz',len(gzip.compress(bytes(dat),9)));json.dump(kopf_,open(pfad+'.json','w'),separators=(',',':'));print('Bytes',len(dat),'Dreiecke',sum(len(t['F']) for t in TEILE.values()))
schreib('./web/teile')
import pickle;pickle.dump(dict(KOPFV=KOPFV,XM=XM,A=A,bF=bF,kw=kw,V=V,J=J),open("./kopfdaten.pkl","wb"))
