exec(open('./haare.py').read())
d=lade('./kopfdaten_f.pkl');KOPFV,XM,A,bF,kw=d['KOPFV'],d['XM'],d['A'],d['bF'],d['kw'];J_=B.KI['jaw'];V=d['V'];J=d['J']
W=KOPFV['michelle'];au=(W[B.gruppe('helper-l-eye')].max(0)+W[B.gruppe('helper-l-eye')].min(0))/2;VS=np.array([0,.8225-au[1],.130-au[2]]);MI=np.array([0,.82,.02])-VS
sg=lambda P:np.sign(P[:,0]+1e-9);v3=lambda *a:np.stack(np.broadcast_arrays(*a),1)
o,mu,ki,na=lm('michelle')
def pf(P,N,t,r):
    x=np.abs(P[:,0]);a=sm(x,.012,.034);D=v3(sg(P)*(.35+.65*a),.85-.85*a+.2*np.where(P[:,1]<o[1]+.0225,1,-1)*a,.10+0*x);return linie(D+wirr(P,900,1)*.05,.0068*(.65+.35*a),t,0,N*.35+D*.9)
stil('braue_f','michelle',braue('michelle'),1800,pf,4,.0022,.048,morph=True,buschig=.12,Mi=MI,eng=.7,frei=.02,dunkel=.7,schatten=.35)
# Wimpern: oben lang und geschwungen, unten kurz
def wimper():
    e=dict();P=[];O=[]
    for s in(1,-1):
        W_=W[B.gruppe('helper-%s-eye'%('l' if s>0 else 'r'))];c=(W_.max(0)+W_.min(0))/2;r=(W_.max(0)-W_.min(0))[1]/2
        for ob,n,L in((1,210,.0092),(0,90,.0045)):
            for u in np.linspace(-1,1,n):
                x=u*.0142;y=(.0062*(1-u*u)+.0004 if ob else -.0055*(1-u*u)-.0006)-.0012*u;q=c+np.array([x*s,y,0]);q[2]=c[2]+np.sqrt(max(0,r*r*1.06-x*x*.75-y*y))+.0006;f=(np.sin(u*47)*.12);D=np.array([s*(.75*u+.18+f),(.35 if ob else -.75),.9]);D/=np.linalg.norm(D);t=np.linspace(0,1,4)[:,None];w=D*t*L*(.7+.3*(1-abs(u))+.25*max(0,u));w[:,1]+=(1 if ob else -.4)*t[:,0]**2*L*.75;P.append(q);O.append(w)
    P=np.array(P);O=np.array(O);n=len(P);d,ix=cKDTree(W[np.unique(bF)]).query(P);ix=np.unique(bF)[ix]
    H['wimper_f']=dict(n=n,K=4,g=n,w=.085,locke=(0,0),b=1.,d=.25,brust=0.,s=.0,m=[round(float(x),4) for x in MI],p=ein(np.round((P-MI)/.25*32767).astype('<i2')),l=ein(np.full(n,255,'u1')),q=ein(np.round((P-MI)/.25*32767).astype('<i2')),o=ein(np.round(O[:,1:]/.6*32767).astype('<i2')),mo=ein(np.concatenate([np.round(np.clip(X[ix]/.03,-1,1)*127).astype('i1') for X in XM['michelle'].values()])));print('wimper',n)
wimper()
# Lange Wellen: Mittelscheitel, nach hinten über die Schultern, einzelne Strähnen nach vorn
u=np.unique(bF);K_=kw[u]>.5;HV=np.where((kw[u]>.5)[:,None],W[u],V[u]);nn=norm(np.where((kw>.5)[:,None],W,V),bF)[u]
arm_=A[u][:,[i for n,i in B.KI.items() if 'ForeArm' in n or 'Hand' in n or n.startswith('finger')]].sum(1)<.3
HV,nn=HV[arm_],nn[arm_];baum=cKDTree(HV)
# Arme hängen beim Tanzen: Schulterkugel als Hindernis
def lang(P,N,t,r):
    K=len(t);n=len(P);L=.50*(.86+.2*r.random(n));p=P.copy();x0=np.abs(P[:,0]);Q=P+VS;vo=sm(Q[:,2],.0,.075);hoch_=sm(Q[:,1],.84,.90);vorn=(r.random(n)<.30)&(Q[:,2]>-.01)
    S=60;h=L/S;D=N*.62+v3(sg(P)*(.55*hoch_+.25),.12+.28*hoch_,-.55+.35*(1-vo));D/=np.linalg.norm(D,axis=1,keepdims=True);weg=[p.copy()]
    for i in range(S):
        s=i/S;y=(p+VS)[:,1];z=(p+VS)[:,2];ziel=v3(sg(P)*(.55*np.exp(-s*9)+.10*np.exp(-s*3)),-1.-0*y,np.where(vorn,.10*np.exp(-s*4)+.02,-.75*np.exp(-s*8)-.05));kr=.10+.16*s if 1 else 0
        D=D*(1-kr)+ziel*kr;D/=np.linalg.norm(D,axis=1,keepdims=True);p=p+D*h[:,None]
        dd,ii=baum.query(p,k=4);w=1/(dd+.002);w/=w.sum(1,keepdims=True);c=(HV[ii]*w[:,:,None]).sum(1);m=(nn[ii]*w[:,:,None]).sum(1);m/=np.linalg.norm(m,axis=1,keepdims=True);a=((p-c)*m).sum(1);rand=.006+.020*sm(s*np.ones(n),0,.25)+.012*r.random(n)*0;fe=np.clip(rand-a,0,.03);p=p+m*fe[:,None]*.8;D=D-m*np.minimum((D*m).sum(1),0)[:,None]*(fe>0)[:,None]*.9;D/=np.linalg.norm(D,axis=1,keepdims=True);weg.append(p.copy())
    weg=np.array(weg).transpose(1,0,2);q=t*S;i=np.minimum(q.astype(int),S-1);f=(q-i)[None,:,None];G=weg[:,i]*(1-f)+weg[:,i+1]*f;return G-P[:,None]
unter=lambda P,n:schopf('michelle',.882,.825,.76)(P+VS,n)*sm((P+VS)[:,1],.866-.1*(.12-(P+VS)[:,2])*.2,.852-.1*(.12-(P+VS)[:,2])*.2)
stil('haar_f','michelle',unter,16000,lang,14,.0075,.065,(.0085,2.6),.14,lambda P,m,r:.80+.20*r.random(len(P)),brust=.92,seed=21,Mi=MI,eng=.45,frei=.05,dunkel=1.,schatten=1.1)
schreibe('./web/haare_f')
