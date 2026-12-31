# Bildschnitt: setzt die gerechneten Folgen zusammen, Kamera, Blende, Korn. Jeder Teil wird einzeln als fast verlustfreies Stück geschrieben
import sys,os,subprocess,math;from ton import *
import numba as nb
W_,H_=720,1280;FPS=24;os.makedirs('teil',exist_ok=True)
gl=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
_r=np.random.default_rng(3);KORN=[cv2.GaussianBlur(_r.normal(0,1,(H_+64,W_+64)).astype('f4'),(0,0),.62)*1.55 for _ in range(4)]
_y,_x=np.mgrid[0:H_,0:W_].astype('f4');VIG=(((_x/W_-.5)/.72)**2+((_y/H_-.5)/.80)**2)
def fertig(x,nr,ev=0.,korn=.015,schein=.07,vig=.42,scharf=.35,waerme=0.):
    """lineares Bild -> fertiges 8-Bit-Bild"""
    if x.shape[:2]!=(H_,W_):x=np.maximum(cv2.resize(x.astype('f4'),(W_,H_),interpolation=cv2.INTER_CUBIC),0)
    x=x.astype('f4')*2**ev
    if schein:k=cv2.resize(x,(W_//4,H_//4),interpolation=cv2.INTER_AREA);h=np.clip(k-.85,0,12);b=cv2.GaussianBlur(h,(0,0),3)*.5+cv2.GaussianBlur(h,(0,0),11)*.35+cv2.GaussianBlur(h,(0,0),34)*.25;x=x+cv2.resize(b,(W_,H_),interpolation=cv2.INTER_LINEAR)*schein*4+0
    x=x*(1-vig*np.clip(VIG,0,1.4))[...,None];y=agx(x).astype('f4')
    if scharf:y=y+(y-cv2.GaussianBlur(y,(0,0),1.1))*scharf
    if waerme:y=y*np.array([1+waerme,1,1-waerme],'f4')
    # Farbsaum am Rand, sehr klein
    for c,s in((0,1.0011),(2,.9989)):M=np.array([[s,0,W_/2*(1-s)],[0,s,H_/2*(1-s)]],'f4');y[...,c]=cv2.warpAffine(np.ascontiguousarray(y[...,c]),M,(W_,H_),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    r=np.random.default_rng(nr);a,b=r.integers(0,64,2);k=KORN[nr%4][a:a+H_,b:b+W_];l=y.mean(2);return (np.clip(y+(k*korn*(.45+1.1*np.sqrt(np.clip(l,0,1))*(1-.55*l)))[...,None],0,1)*255+.5).astype('u1')
def dreh(x,dx,dy,rot=0,gr=1.):
    h,w=x.shape[:2];c,s=math.cos(rot)*gr,math.sin(rot)*gr;M=np.array([[c,-s,w/2-c*w/2+s*h/2+dx],[s,c,h/2-s*w/2-c*h/2+dy]],'f4');return cv2.warpAffine(x.astype('f4'),M,(w,h),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REFLECT)
class Datei:
    def __init__(s,n):s.n=n;s.k=0;s.p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','%dx%d'%(W_,H_),'-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','8','-pix_fmt','yuv444p','teil/%s.mkv'%n],stdin=subprocess.PIPE)
    def __call__(s,b):s.p.stdin.write(b.tobytes());s.k+=1;s.k%24==0 and print(s.n,s.k,flush=True)
    def zu(s):s.p.stdin.close();s.p.wait();print(s.n,'fertig',s.k,'Bilder',s.k/FPS,'s',flush=True)
wackel=lambda t,a=1.,b=0:np.array([math.sin(t*1.9+b)+.6*math.sin(t*3.1+1+b)+.25*math.sin(t*7.3+b),math.cos(t*1.6+b)+.6*math.sin(t*2.7+2+b)+.25*math.cos(t*6.1+b)])*a
# ---- Zwischenbilder über optischen Fluss
def fluss(a,b):g=lambda x:(np.clip(agx(x),0,1)*255).astype('u1');A,B=[cv2.cvtColor(g(q),cv2.COLOR_RGB2GRAY) for q in(a,b)];d=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM);d.setFinestScale(0);return d.calc(A,B,None),d.calc(B,A,None)
def zwischen(a,b,u,f=None):
    if u<=0:return a
    if u>=1:return b
    fa,fb=f or fluss(a,b);h,w=a.shape[:2];y,x=np.mgrid[0:h,0:w].astype('f4');A=cv2.remap(a.astype('f4'),x-fa[...,0]*u,y-fa[...,1]*u,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);B=cv2.remap(b.astype('f4'),x-fb[...,0]*(1-u),y-fb[...,1]*(1-u),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE);return A*(1-u)+B*u
ZF={}
def zieh(k):
    k=int(k)
    if k not in ZF:ZF[k]=lies('zieh/%03d.exr'%k)[0]
    return ZF[k]
def ziehF(x):
    a=int(min(59,math.floor(x)));b=min(59,a+1)
    if ('f',a) not in ZF:ZF['f',a]=fluss(zieh(a),zieh(b)) if b>a else None
    return zwischen(zieh(a),zieh(b),x-a,ZF['f',a]) if b>a else zieh(a)
EVZ=.32
def zugbilder():
    """Bilder für das Minispiel: je Wurzel 9 Spannung + 6 Riss, als WebP in einer Datei"""
    import struct;l=[]
    for s in range(5):
        for k in [s*8+i*.5 for i in range(9)]+[s*8+4+q for q in(.55,1.1,1.7,2.3,2.7,3.)]:
            # ab Bild 5 der Gruppe beginnt der Riss: 4 -> 5 -> 6 -> 7
            y=fertig(ziehF(k),int(k*7),EVZ,korn=.005);ok,b=cv2.imencode('.webp',y[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,66]);l.append(b.tobytes())
        print('Wurzel',s,sum(map(len,l))//1024,'kB',flush=True)
    os.makedirs('fertig',exist_ok=True);open('fertig/zug.bin','wb').write(struct.pack('<I',len(l))+b''.join(struct.pack('<I',len(b)) for b in l)+b''.join(l))
# ---- Teil A1: der Weg
def weg():
    import weg as WE;from warp import Fahrt,achsen
    F=Fahrt('weg',WE.KEY,WE.grund,WE.MM_K);a,n,tempo=np.load('weg/schleife.npy');n=int(n);d=Datei('a1');M={k:lies('weg/m%03d.exr'%k)[:2] for k in range(n)}
    p0,zi=WE.grund(0);nom=achsen((0,0,WE.HOEHE),(zi[0]-p0[0],zi[1]-p0[1],zi[2]-p0[2]+WE.HOEHE));ty=18/WE.MM
    def proj(X,K,w,h):q=np.asarray(X,float)-K[0];z=q@K[3];return np.array([(q@K[1]/z/(ty*w/h)+1)*.5*w,(1-q@K[2]/z/ty)*.5*h]),z
    for f in range(WE.TA):
        p,z,ro=WE.kam(f);bg,Z=F.bild(f,p,z,ro,WE.MM,W_,H_);t=f/24
        # Figur: geht im festen Abstand voraus, wird auf den echten Boden gestellt
        m,al=M[f%n];h,w=al.shape;yo=-3.2+WE.V0*t+WE.ABST+.10*math.sin(t*.8);xo=.05+.16*t/6.5+.28+.10*math.sin(t*.7);bo=float(np.mean([WE.OB.bodenhoehe(np.array([xo+e]),np.array([yo+g]))[0] for e in(-.15,0,.15) for g in(-.2,0,.2)]))+.012
        K=achsen(p,z,ro);a0,_=proj((.28,WE.ABST,0),nom,W_,H_);a1,_=proj((.28,WE.ABST,1.),nom,W_,H_);b0,_=proj((xo,yo,bo),K,W_,H_);b1,_=proj((xo,yo,bo+1.),K,W_,H_);va,vb=a1-a0,b1-b0;s=np.linalg.norm(vb)/np.linalg.norm(va);r=math.atan2(vb[1],vb[0])-math.atan2(va[1],va[0]);c_,s_=math.cos(r)*s,math.sin(r)*s;R=np.array([[c_,-s_],[s_,c_]]);sk=np.array([[W_/w,0],[0,H_/h]]);R2=R@sk;T=b0-R@a0;Mx=np.c_[R2,T].astype('f4')
        fi=cv2.warpAffine(np.dstack([m,al]).astype('f4'),Mx,(W_,H_),flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_CONSTANT,borderValue=0);A=np.clip(fi[...,3:],0,1);x=bg*(1-A)+np.maximum(fi[...,:3],0)
        ev=.10;d(fertig(x,f,ev,korn=.014,waerme=.012))
    d.zu()
# ---- Teil A2: der Bonsai, langsam näher
def held():
    d=Datei('a2');x=lies('held.exr')[0];x=np.maximum(cv2.resize(x,(W_,H_),interpolation=cv2.INTER_AREA),0) if x.shape[1]>W_*1.4 else x;n=74
    for f in range(n):
        t=f/24;u=f/n;w=wackel(t,3.2,2);g=1.06+.11*u;un=2.6*(1-gl(0,.42,t));y=dreh(x,w[0],w[1]-6*u,.0022*math.sin(t*1.7),g)
        if un>.3:y=cv2.GaussianBlur(y,(0,0),un)
        d(fertig(y,f+300,.05,korn=.014,waerme=.01))
    d.zu()
# ---- Teil B1: herausheben, halten, Schwenk nach oben
def heben():
    d=Datei('b1');nr=0;HAUF=44;HALT=30
    for f in range(HAUF):
        u=f/(HAUF-1);x=ziehF(39.+20*u);t=f/24;w=wackel(t,2.4,5);k=math.exp(-t*2.6);y=dreh(x,w[0]+math.sin(t*70)*7*k,w[1]+math.cos(t*61)*6*k,.002*math.sin(t*1.8),1.03);d(fertig(y,nr:=nr+1,EVZ,korn=.013))
    l=zieh(59)
    for f in range(HALT):
        t=f/24+HAUF/24;w=wackel(t,2.4,5);b=gl(.70,1.0,f/24)*(1+.6*math.sin(f*2.2))*3.2;d(fertig(dreh(l,w[0]+b*math.sin(f*2.9),w[1]+b*math.cos(f*2.3),.002*math.sin(t*1.8),1.03+.008*f/HALT),nr:=nr+1,EVZ,korn=.013))
    # Reissschwenk: Bonsai fällt nach unten weg, Wand kommt
    o=np.load('fk/000.npy').astype('f4');L=dreh(l,0,0,0,1.035);h=L.shape[0]
    for f in range(9):
        u=(f+1)/10;p=u*u*(3-2*u)*h*2.0;P=np.concatenate([o,cv2.resize(cv2.GaussianBlur((o[-90:]+L[:90])/2,(0,0),20),(L.shape[1],h//1)),L]);v=6*u*(1-u)*h*2.0/10*.62;n=14;q=np.zeros_like(L);
        for i in range(n):
            y0=2*h-p+(i/(n-1)-.5)*v;M=np.array([[1,0,0],[0,1,-y0]],'f4');q+=cv2.warpAffine(P,M,(L.shape[1],h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)/n
        d(fertig(q,nr:=nr+1,EVZ,korn=.013,scharf=.1))
    d.zu()
# ---- Teil B2: der Bergsturz
def beben():
    import fall_zeit as FZ
    D=np.load('sturz.npz');P=D['P'];nt=int(D['nt']);ge=np.r_[np.full(nt,14.),D['sg']**3*8];v=np.linalg.norm(np.diff(P,axis=0),axis=2)*24;E=np.sqrt((v**2*ge).sum(1));E=E/E.max();return np.r_[np.zeros(FZ.VOR),E,E[-1:]]
def sturz():
    d=Datei('b2');E=beben();N=155;ph=0.
    for v in range(N):
        x=np.load('fk/%03d.npy'%v).astype('f4');t=v/24;e=float(E[min(v,len(E)-1)]);w=wackel(t,2.6,9);nah=gl(118,152,v);a=1.2*(gl(2,10,v)-gl(14,24,v)*.6)+13*e**.8+16*nah;q=lambda s,b:math.sin(t*s+b)
        dx=(q(47,0)+.7*q(71,1)+.5*q(103,2))*a*.55+w[0];dy=(q(53,3)+.7*q(67,4)+.5*q(97,5))*a*.62+w[1];r=(q(41,6)+.5*q(59,7))*a*.00055
        # vor Schreck einen Schritt zurück, Blick folgt nach unten
        y=dreh(x,dx,dy-26*gl(50,110,v),r,1.045+.012*gl(60,120,v));s=a*.10
        if s>.5:
            n=5;z=np.zeros_like(y)
            for i in range(n):M=np.array([[1,0,(i/(n-1)-.5)*s*1.6*q(23,1)],[0,1,(i/(n-1)-.5)*s*2.0]],'f4');z+=cv2.warpAffine(y,M,(y.shape[1],y.shape[0]),borderMode=cv2.BORDER_REFLECT)/n
            y=z
        ev=.05-.35*gl(100,150,v)-1.2*gl(147,154,v);d(fertig(y,900+v,ev,korn=.015+.006*nah,vig=.42+.5*nah))
    d.zu()
# ---- Teil B3: Dunkelheit. Ganz schwach: Staubteilchen und ein Schimmer
SCHWARZ=132
def dunkel():
    d=Datei('b3');r=np.random.default_rng(5);n=90;P=r.random((n,2))*[W_,H_];V=r.normal(0,5,(n,2))+[3,-6];S=r.uniform(.8,2.4,n);T=r.uniform(.2,1,n)
    for f in range(SCHWARZ):
        t=f/24;x=np.zeros((H_,W_,3),'f4');s=gl(1.6,3.2,t)*(1-gl(4.6,5.4,t))
        if s>0:
            g=np.exp(-(((_x/W_-.72)/.42)**2+((_y/H_-.10)/.30)**2)*1.6);x+=(g*.020*s*(1+.08*math.sin(t*3)))[...,None]*np.array([1.,.86,.66],'f4');L=np.zeros((H_,W_),'f4')
            for k in range(n):p=(P[k]+V[k]*t*1.6)%[W_,H_];cv2.circle(L,(int(p[0]*4),int(p[1]*4)),int(S[k]*4),float(T[k]),-1,cv2.LINE_AA,2)
            x+=(cv2.GaussianBlur(L,(0,0),1.2)*g*.10*s)[...,None]*np.array([1.,.9,.74],'f4')
        d(fertig(x,2000+f,0,korn=.010*min(1,t*.8),vig=0,scharf=0,schein=0))
    d.zu()
# ---- Teil B4: Spital, Augen auf
SPITAL=216
def monitorbild(t):
    from PIL import Image,ImageDraw,ImageFont;import glob
    F=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in p and 'Sans' in p and 'Italic' not in p and 'Oblique' not in p][0];b=Image.new('RGB',(640,432));z=ImageDraw.Draw(b);f1=ImageFont.truetype(F,96);f2=ImageFont.truetype(F,30);x=np.arange(0,452)
    def ekg(u):u=u%1;return .10*np.exp(-((u-.18)/.028)**2)-.14*np.exp(-((u-.265)/.010)**2)+1.0*np.exp(-((u-.29)/.011)**2)-.26*np.exp(-((u-.315)/.012)**2)+.22*np.exp(-((u-.50)/.045)**2)
    def puls(u):u=u%1;return np.exp(-((u-.42)/.09)**2)+.42*np.exp(-((u-.62)/.08)**2)
    def atem_(u):return .5+.5*np.sin(u*2*np.pi)
    kopf=(t*150)%452;bis=np.where(x<=kopf,t-(kopf-x)/150,t-(kopf+452-x)/150)
    for g,y0,hh,c,ra in((ekg,118,92,(70,255,110),1.2),(puls,232,60,(70,200,255),1.2),(lambda u:atem_(u),350,46,(255,220,90),.24)):
        Y=y0-g(bis*ra)*hh;l=(x>kopf)&(x<kopf+26);pts=[(int(a)+14,float(q)) for a,q in zip(x,Y)]
        for a in range(len(pts)-1):
            if not l[a] and not l[a+1] and abs(x[a]-kopf)>1:z.line([pts[a],pts[a+1]],fill=c,width=4)
    an=(t*1.2)%1<.28
    z.text((486,26),'72',font=f1,fill=(70,255,110));z.text((486,146),'98',font=f1,fill=(70,200,255));z.text((486,268),'14',font=f1,fill=(255,220,90))
    if an:z.ellipse((604,20,622,38),fill=(255,70,70))
    z.line((474,10,474,420),fill=(30,60,62),width=2);return (np.asarray(b).astype('f4')/255)**2.2
def lid(t):
    """Öffnung der Lider 0..1"""
    K=[(0,0),(.95,0),(1.25,.20),(1.5,.16),(1.72,0),(2.1,0),(2.45,.52),(2.75,.46),(2.92,0),(3.05,.0),(3.4,1.05),(4.55,1.05),(4.63,.0),(4.70,.0),(4.86,1.05),(20,1.05)];k=np.array(K);j=int(np.searchsorted(k[:,0],t,side='right'))-1;j=min(j,len(K)-2);u=(t-k[j,0])/(k[j+1,0]-k[j,0]);u=u*u*(3-2*u);return k[j,1]*(1-u)+k[j+1,1]*u
def schw_(k):
    p='schw/%03d.exr'%k
    if os.path.exists(p) and os.path.getsize(p)>999:return lies(p)[0]
    return zwischen(schw_(k-2),schw_(k+2),.5)
def spital():
    import pano as PA,schwester_zeit as SF
    SB={};d=Datei('b4');P=lies('zimmer.exr')[0];MQ=np.load('monitor.npy')
    for f in range(SPITAL):
        t=f/24;a=gl(3.5,5.2,t);b=gl(5.35,6.7,t);w=wackel(t,.42,3);n=76+3*math.sin(t*.7)*(1-a)-a*61-b*8.5;se=0-18.5*a+9.5*b;ro=7*(1-gl(2.8,5.5,t))-1.5*b;mm=22.5+3.6*gl(6.4,9,t);n+=w[0]*.5;se+=w[1]*.6;x=PA.blick(P,n,se,ro,mm,W_,H_);x=np.maximum(x,0)
        if f>=SF.F0 and os.path.exists('schw/%03d.exr'%SF.F0):
            k=SF.F0+(f-SF.F0)//2*2
            if k not in SB:SB.clear() if len(SB)>3 else None;SB[k]=schw_(k)
            y=SB[k]
            if (f-SF.F0)%2 and os.path.exists('schw/%03d.exr'%(k+2)):
                if k+2 not in SB:SB[k+2]=schw_(k+2)
                y=zwischen(SB[k],SB[k+2],.5)
            mx,my=PA.einsatz(n,se,ro,mm,W_,H_,SF.BW,SF.BH,SF.PN,SF.PS,SF.PMM);q=cv2.remap(np.maximum(y,0).astype('f4'),mx,my,cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE);x0,x1,y0,y1=SF.RAND;w=np.clip(np.minimum(np.minimum(mx-x0*SF.BW,x1*SF.BW-mx),np.minimum(my-(1-y1)*SF.BH,(1-y0)*SF.BH-my))/8,0,1)[...,None];x=x*(1-w)+np.maximum(q,0)*w
        q=PA.ort(MQ,n,se,ro,mm,W_,H_,(0,0,1.14)).astype('f4')
        if np.abs(q).max()<9000 and ((q[:,0]>-400)&(q[:,0]<W_+400)).any() and (q[:,1]<H_+500).any() and (q[:,1]>-500).any():
            m=monitorbild(t);H=cv2.getPerspectiveTransform(np.array([(0,0),(640,0),(640,432),(0,432)],'f4'),q);x=x+cv2.warpPerspective(m,H,(W_,H_),flags=cv2.INTER_AREA)*1.5
        un=11*(1-gl(2.2,4.4,t))+6*max(0,.35-abs(t-4.95))/.35*.5
        if un>.4:
            dp=un*1.5;x1=cv2.GaussianBlur(x,(0,0),un);x=.62*x1+.38*dreh(x1,dp*math.cos(t*2),dp*.5*math.sin(t*1.4))
        ev=.35+1.5*(1-gl(1.0,4.2,t));y=fertig(x,2300+f,ev,korn=.013,schein=.09+.10*(1-gl(2,5,t)),vig=.45)
        o=lid(t)
        if o<1.04:
            u=(_x/W_-.5)*2;k=1-.62*np.abs(u)**2.1;ho=.5*o*k*1.25;yy=_y/H_-.5+.03;m=np.clip((ho-np.abs(yy)*np.where(yy<0,1.,1.12))/.055+ .1,0,1)*min(1,o*8);m=m*m*(3-2*m);rand=np.stack([m**.75,m**1.08,m**1.18],2);y=(y*rand).astype('u1')
        d(y)
    d.zu()
# ---- Teil B5: hinaus in die Sonne
def aus():
    import ausgang as AU;from warp import Fahrt,achsen
    F=Fahrt('aus',AU.KEY,AU.grund,22,himmel=30000.,gr=1.12);d=Datei('b5');T0=[lies('aus/d%03d.exr'%i)[0] for i in range(21)];k0,z0=F.key(0)
    for f in range(AU.TB):
        i=int(round(np.clip((f-3)/24,0,1)*20));k=T0[i];h,w=k.shape[:2];x0,x1=int(w*.16)+2,int(w*.84)-2;y0,y1=int(h*.34)+2,int(h*.74)-2;b=k0.copy()
        if i<20:b[y0:y1,x0:x1]=k[y0:y1,x0:x1]
        F.d[0]=(b,z0);p,z,ro=AU.kam(f);x,Z=F.bild(f,p,z,ro,25,W_,H_);m,a,_=lies('aus/m%03d.exr'%f);m=cv2.resize(m,(W_,H_),interpolation=cv2.INTER_CUBIC);a=np.clip(cv2.resize(a,(W_,H_),interpolation=cv2.INTER_CUBIC),0,1);dm=AU.MANN[1]-p[1];vor=cv2.GaussianBlur((Z>dm*.62).astype('f4'),(0,0),.7);A=(a*vor)[...,None];x=x*(1-A)+np.maximum(m,0)*vor[...,None]
        t=f/24;hell=gl(3.45,4.45,t);ev=.55*(1-gl(.4,2.6,t))+.05+2.6*hell**2;y=fertig(x,2600+f,ev,korn=.013,schein=.10+.25*hell,vig=.40*(1-hell));y=(y+(255-y.astype('f4'))*hell**1.6*.96).clip(0,255).astype('u1')
        if f<5:y=(y*((f+1)/6)).astype('u1')
        d(y)
    d.zu()
def zusammen():
    """Teile zu zwei Filmen mit Ton"""
    os.makedirs('fertig',exist_ok=True);crf=sys.argv[2] if len(sys.argv)>2 else '25'
    for n,l in(('a',('a1','a2')),('b',('b1','b2','b3','b4','b5'))):
        open('teil/%s.txt'%n,'w').write(''.join("file '%s.mkv'\n"%q for q in l));c=['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i','teil/%s.txt'%n]
        if os.path.exists('ton/film_%s.wav'%n):c+=['-i','ton/film_%s.wav'%n,'-c:a','aac','-b:a','144k','-shortest']
        subprocess.run(c+['-c:v','libx264','-preset','slow','-crf',crf,'-maxrate','5200k','-bufsize','9000k','-profile:v','high','-pix_fmt','yuv420p','-g','48','-movflags','+faststart','fertig/%s.mp4'%n],check=True);print(n,os.path.getsize('fertig/%s.mp4'%n)//1024,'kB')
if __name__=='__main__':
    globals()[sys.argv[1]]() if len(sys.argv)<3 or sys.argv[1]=='zusammen' else [globals()[n]() for n in sys.argv[1:]]
