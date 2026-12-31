# Der Steinbruch als ganze Szene
from dinge import *
import welt as W,fels as FE
D=np.load('wand.npz')
from ort_boden import bodenhoehe
def wandteil(mf,x0,x1,z0,z1,name='wand'):
    nx,nz=int(D['nx']),int(D['nz']);i=np.where((D['xs']>=x0)&(D['xs']<=x1))[0];j=np.where((D['zs']>=z0)&(D['zs']<=z1))[0];ix=(j[:,None]*nx+i[None]).ravel();return netz(name,D['V'][ix],gitter(len(j),len(i)),mf,False,attr={'ruh':D['V'][ix],'spalt':D['sp'][ix],'nr':D['nr'][ix]})
def bodenmat():
    m=M('boden');p=pos_(m);a=m.rausch(p,.35,6,.6);b=m.rausch(p,3,8,.65);k=m.rausch(p,26,6,.7);v=m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':22.});vd,vc=v.outputs[0],v.outputs[1];c=m.mix(m.r(a,.35,.65),(.30,.25,.175),(.40,.35,.255));c=m.mix(m.r(b,.35,.7),c,(.23,.19,.135));c=m.mix(.35,c,m.mix(m.n('ShaderNodeSeparateColor',{0:vc}).outputs[0],(.20,.18,.14),(.52,.48,.39)));n=m.at('nass');c=m.mix(m.ma('MULTIPLY',n,.7),c,(.06,.05,.035));N=m.bump(k,.6,.012,m.bump(vd,.8,.02,m.bump(b,.7,.05)));return m.fertig(Base_Color=c,Roughness=m.r(n,0,1,.95,.25),Specular_IOR_Level=.35,Normal=N)
def bau(baeume=True,kies=True,wandobj=True,halde=True,gras=True,fern=True):
    r=np.random.default_rng(5);mf=felsmat();V=D['V'];nx,nz=int(D['nx']),int(D['nz']);O={'fels':mf}
    if wandobj:O['wand']=netz('wand',V,gitter(nz,nx),mf,False,attr={'ruh':V,'spalt':D['sp'],'nr':D['nr']})
    # Plateau oben
    xs=D['xs'][::6];top=V.reshape(nz,nx,3)[-1,::6];ys=np.linspace(0,40,90)**1.0;X=np.repeat(xs[None],90,0);Y=top[:,1][None]+ys[:,None];Pz=np.stack([X.ravel(),Y.ravel(),X.ravel()*0],1);Z=top[:,2][None]+(fbm(Pz*.2,4)*1.3+fbm(Pz*1.5,3)*.2).reshape(X.shape)*np.minimum(1,ys/2)[:,None]+ys[:,None]*.10-.03;PV=np.stack([X,Y,Z],2).reshape(-1,3);me=M('erde');q=pos_(me);erd=me.fertig(Base_Color=me.mix(me.r(me.rausch(q,1.2,6),.4,.6),(.045,.06,.02),(.09,.065,.035)),Roughness=.95);O['oben']=netz('oben',PV,gitter(90,len(xs)),erd,attr={'ruh':PV})
    # Boden
    gx=np.sign(np.linspace(-1,1,520))*np.abs(np.linspace(-1,1,520))**1.7*42;gy=np.linspace(0,1,560)**1.5*46-14;X,Y=np.meshgrid(gx,gy);h=bodenhoehe(X.ravel(),Y.ravel());BV=np.stack([X.ravel(),Y.ravel(),h],1);nass=glatt(-.16,-.27,h+fbm(BV*.5,2)*.06);O['boden']=netz('boden',BV,gitter(560,520),bodenmat(),attr={'ruh':BV,'nass':nass})
    st=[steinobj('s%d'%i,mf,seed=i+1,n=4 if i<8 else 5,streck=[(1,.8,.62),(1,.6,.5),(1,.9,.8),(1,.75,.4)][i%4]) for i in range(12)];O['steine']=st
    if kies:
        n=52000;y=(r.random(n)**1.8)*24-9;x=r.normal(0,1,n)*(2.2+np.abs(y+9)*.42)+.6;z=bodenhoehe(x,y);s=np.clip(.011*r.pareto(2.1,n)+.008,0,.17);streu('kies',st[:8],np.stack([x,y,z+s*.12],1),r.uniform(0,6.28,(n,3)),s,r.integers(0,8,n))
    if halde:
        n=2600;x=r.uniform(-26,26,n);ab=r.exponential(1.9,n)+.1;k=np.abs(x-.9)>2.4;x,ab=x[k],ab[k];n=len(x);y=FE.linie(x)-ab;s=np.clip(.10*r.pareto(1.9,n)+.07,0,1.25);streu('halde',[steinobj('h%d'%i,mf,seed=i+30,n=5) for i in range(6)],np.stack([x,y,bodenhoehe(x,y)+s*.22],1),r.uniform(0,6.28,(n,3)),s,r.integers(0,6,n))
    if gras:
        gm=grasmat();G=[grasobj(i,gm,h=[.30,.42,.22][i%3],n=[70,50,90][i%3]) for i in range(6)];n=900;x=r.normal(0,1,n)*9+.5;y=FE.linie(x)-r.exponential(2.6,n)-.2;k=fbm(np.stack([x,y,x*0],1)*.5,3)>.02;x,y=x[k],y[k];n=len(x);P=np.stack([x,y,bodenhoehe(x,y)-.01],1)
        # Büschel auf Simsen
        W3=V.reshape(nz,nx,3);dz=np.zeros((nz,nx));dz[1:]=np.diff(W3[...,1],axis=0);j,i=np.where(dz>.085);w=r.choice(len(j),min(1500,len(j)),replace=False);S2=W3[j[w],i[w]];S2=S2[(S2[:,2]>4)&(np.abs(S2[:,0])<26)];P=np.concatenate([P,S2,PV[r.choice(90*len(xs)//6,1100)]]);n=len(P);streu('gras',G,P,np.stack([r.uniform(-.25,.25,n),r.uniform(-.25,.25,n),r.uniform(0,6.28,n)],1),r.uniform(.6,1.7,n),r.integers(0,6,n))
    if baeume:
        mr,mn=rindenmat(),nadelmat();T=[fichtenobj(i+1,[19,23,15][i],mr,mn,.8) for i in range(3)];n=74;x=r.uniform(-33,33,n);tief=r.uniform(.9,17,n)**1.0;tx=np.interp(x,D['xs'],V.reshape(nz,nx,3)[-1,:,1]);tz=np.interp(x,D['xs'],V.reshape(nz,nx,3)[-1,:,2]);streu('wald',T,np.stack([x,tx+tief,tz+tief*.10-.25],1),np.stack([r.normal(0,.035,n),r.normal(0,.035,n),r.uniform(0,6.28,n)],1),r.uniform(.45,1.05,n),r.integers(0,3,n))
    return O
