# Föhren-Bonsai: Stamm, Äste, Nadelpolster, Wurzeln. Ursprung am Stammfuss, Meter
from dinge import *
import welt as W
from scipy.interpolate import CubicSpline
def kurve(P,n,s0=0,s1=1):
    P=np.asarray(P,float);t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P,axis=0),axis=1))];t/=t[-1];return CubicSpline(t,P)(np.linspace(s0,s1,n))
STAMM=[(0,0,-.03),(.004,0,.02),(.030,.006,.075),(.078,.012,.125),(.070,.004,.175),(.012,-.010,.215),(-.030,-.006,.255),(-.012,.004,.300),(.030,.002,.335),(.036,0,.365)]
def rad_stamm(t):return .034*(1-t)**.70*(1+.50*np.exp(-t*16))+.006
def borke(P,N,k=1.):
    """Schollige Föhrenrinde"""
    q=P*np.array([1,1,.30])*118+np.stack([fbm(P*40+k*7,4) for k in range(3)],1)*3.2;z=zelle(q,.95);ri=glatt(.02,.30,z[:,1]-z[:,0]);return (ri*.0026+(z[:,2]-.5)*.0020*ri+fbm(P*190,3)*.0012-.0016+fbm(P*24,4)*.0085+fbm(P*[70,70,16],3,2.,.5,True)*.0032)*k
def holz(P,R,n,k=1.,seed=0):
    V,F=roehre(P,R,n);C=np.repeat(P,n,0);N=V-C;l=np.linalg.norm(N,axis=1,keepdims=True)+1e-9;N/=l;a=np.arctan2(N[:,1],N[:,0]);w=np.repeat(np.linspace(0,1,len(P)),n);V=V+N*(borke(V+seed*.7,N,k)+((.13*l[:,0]*np.sin(a*5+w*9+seed)+.20*l[:,0]*np.sin(a*3+1+seed)*np.exp(-w*9))*np.exp(-w*1.6)))[:,None];return V,F
def nadelbuschel(r,c,d,n,L=.026,b=.00055):
    """Nadeln: je ein schmales Viereck, strahlen um die Triebrichtung d"""
    d=d/np.linalg.norm(d);u=np.cross(d,[.3,.5,.8]);u/=np.linalg.norm(u);v=np.cross(d,u);a=r.uniform(0,2*np.pi,n);o=np.arccos(1-r.random(n)**1.1*.93);e=np.cos(o)[:,None]*d+np.sin(o)[:,None]*(np.cos(a)[:,None]*u+np.sin(a)[:,None]*v);s=c-d*r.uniform(0,.016,n)[:,None];l=L*r.uniform(.7,1.2,n)[:,None];kr=np.array([0,0,.10])*l;q=np.cross(e,r.normal(size=(n,3)));q/=np.linalg.norm(q,axis=1,keepdims=True)+1e-9;m=s+e*l*.55+kr*.3;z=s+e*l+kr;return np.stack([s-q*b,s+q*b,m+q*b*1.05,m-q*b*1.05],1),np.stack([m-q*b*1.05,m+q*b*1.05,z+q*b*.25,z-q*b*.25],1)
def bau(seed=3):
    r=np.random.default_rng(seed);t=np.linspace(0,1,150);P=kurve(STAMM,150);SV,SF=holz(P,rad_stamm(t),56,1.);HV=[SV];HF=[SF];o=len(SV);NQ=[];NT=[]
    ST=lambda q:kurve(STAMM,200)[int(q*199)]
    #  Höhe am Stamm, Richtung (Grad), Länge, Fall, Polster (Radius, Höhe)
    A=[(.40,-8,.200,-.055,.085),(.52,172,.165,-.012,.074),(.60,50,.140,.016,.066),(.70,205,.150,.020,.070),(.78,-20,.120,.030,.062),(.86,118,.100,.026,.056),(.90,-75,.105,.012,.056),(.97,20,.030,.028,.066),(.985,190,.030,.030,.060)]
    for i,(q,g,L,fall,pr) in enumerate(A):
        a=np.radians(g);d=np.array([np.cos(a),np.sin(a),0]);p=ST(q);s=np.array([-d[1],d[0],0]);B=kurve([p,p+d*L*.33+s*.012*(-1)**i+[0,0,.012],p+d*L*.66-s*.014*(-1)**i+[0,0,fall*.6-.006],p+d*L+[0,0,fall]],26);R0=.0145*(1-q)**.35+.004;v,f=holz(B,np.linspace(R0,.0045,26)*(1+.2*np.sin(np.linspace(0,14,26))),20,.45,i+1);HV.append(v);HF.append(f+o);o+=len(v);m=B[-1]+[0,0,.004]-d*pr*.25
        n=int(78*(pr/.07)**2)
        for _ in range(n):
            a=r.uniform(0,2*np.pi);w=np.sqrt(r.random());c=m+np.array([np.cos(a)*w*pr*1.18,np.sin(a)*w*pr*.95,0]);c[2]+=(1-w**2)*pr*.40+r.normal(0,.0035)-.004*w;an=B[r.integers(12,26)];K=kurve([an,(an+c)/2+[0,0,-.004],c],7);v,f=roehre(K,np.linspace(.0019,.0010,7),5);HV.append(v);HF.append(f+o);o+=len(v);dd=np.array([np.cos(a)*w*.75,np.sin(a)*w*.75,.72])+r.normal(0,.12,3);q1,q2=nadelbuschel(r,c,dd,46);NQ+=[q1,q2];NT.append(np.clip(np.r_[np.zeros(46*4)+.12,np.zeros(46*4)+.45]+r.normal(.12+.25*(1-w)*r.random(),.10),0,1))
    # Totholz
    p=ST(.33);v,f=roehre(kurve([p,p+[-.05,-.02,.012],p+[-.085,-.035,.040],p+[-.10,-.04,.075]],20),np.linspace(.0075,.0009,20)*(1+.25*np.sin(np.linspace(0,20,20))),12);TV,TF=v+fbm(v*np.array([60,60,14.]),4)[:,None]*.004,f
    Q=np.concatenate(NQ);n=len(Q);return dict(H=(np.concatenate(HV),np.concatenate(HF)),N=(Q.reshape(-1,3),np.arange(n*4).reshape(n,4),np.concatenate(NT)),T=(TV,TF))
def borkenmat():
    m=M('borke');p=pos_(m);k=m.rausch(p,120,6,.65);g=m.rausch(p,26,6,.6);v=m.n('ShaderNodeTexVoronoi',{'Vector':m.n('ShaderNodeVectorMath',{0:m.n('ShaderNodeVectorMath',{0:p,1:(118,118,35)},operation='MULTIPLY').outputs[0],1:m.n('ShaderNodeVectorMath',{0:m.n('ShaderNodeTexNoise',{'Vector':p,'Scale':38.,'Detail':4.}).outputs[1],1:(5.,5.,5.)},operation='MULTIPLY').outputs[0]},operation='ADD').outputs[0],'Scale':1.},feature='DISTANCE_TO_EDGE').outputs[0];z=m.n('ShaderNodeSeparateXYZ',{0:p}).outputs[2]
    c=m.mix(m.r(g,.35,.68),(.085,.055,.040),(.235,.165,.120));c=m.mix(m.r(z,.10,.32),c,m.mix(g,(.20,.085,.040),(.36,.18,.095)));c=m.mix(m.r(k,.35,.7,.55,0),c,(.03,.02,.015));c=m.mix(m.r(v,0,.11,.62,0),c,(.018,.012,.009));fl=m.r(m.rausch(p,45,5,.6),.60,.68);c=m.mix(m.ma('MULTIPLY',fl,.7),c,(.34,.37,.29));return m.fertig(Base_Color=c,Roughness=.88,Specular_IOR_Level=.25,Normal=m.bump(k,.6,.0012,m.bump(v,.35,.0025)))
def nadelfein():
    m=M('foehre');t=m.at('ton');c=m.mix(t,(.016,.045,.012),(.115,.185,.045));c=m.mix(m.r(t,.72,.95),c,(.23,.21,.07));m.fertig(Base_Color=c,Roughness=.42,Specular_IOR_Level=.5);tr=m.n('ShaderNodeBsdfTranslucent',{0:m.mix(.6,c,(.16,.24,.04))});mi=m.n('ShaderNodeMixShader',{0:.35});m.t.links.new(m.p.outputs[0],mi.inputs[1]);m.t.links.new(tr.outputs[0],mi.inputs[2]);m.t.links.new(mi.outputs[0],m.out.inputs[0]);return m.m
def objekt(seed=3):
    b=bau(seed);e=bpy.data.objects.new('bonsai',None);W.S.collection.objects.link(e);bm=borkenmat();h=netz('bholz',*b['H'],bm,attr={'ruh':b['H'][0]});n=netz('bnadel',b['N'][0],b['N'][1],nadelfein(),attr={'ton':b['N'][2]});m=M('tot');p=pos_(m);f=m.rausch(p,60,6,.6,0,(1,1,.2));tm=m.fertig(Base_Color=m.mix(m.r(f,.35,.65),(.17,.145,.115),(.40,.36,.30)),Roughness=.8,Normal=m.bump(f,.5,.002));t=netz('btot',*b['T'],tm,attr={'ruh':b['T'][0]})
    for q in (h,n,t):q.parent=e
    return e,bm
SOCKEL=np.array([.9,17.15,.12])  # Mitte des Felsens, auf dem er wächst
def sockel(mat):
    V,F=stein(77,7,9,(1.25,1.0,.62),.03);N=V.copy();top=V[:,2]>.50;V[top,2]=.50+(V[top,2]-.5)*.12
    # Riss, in dem er wurzelt
    ri=np.abs(V[:,1]+.10+fbm(V*[2.2,0,0]+3,3)*.18+fbm(V*[9,0,0]+3,3)*.04);k=(V[:,2]>.35)&(np.abs(V[:,0])<.8);sp=(1-glatt(.012,.045,ri))*k*glatt(.8,.45,np.abs(V[:,0]));V[:,2]-=sp*.11;V+=N*(fbm(V*7,5,2.03,.55)*.022+fbm(V*28,4)*.006)[:,None];w=V+SOCKEL;return netz('sockel',w,F,mat,False,attr={'ruh':w+[3,0,0],'spalt':sp,'nr':w[:,0]*0+.4}),w
FUSS=SOCKEL+np.array([.02,-.115,.485])

SK=1.5  # Grösse des Baums
WA=[-155,-28,95,-95,28]  # Himmelsrichtung der fünf Hauptwurzeln
def wurzel(i,E,los,mat,name,seed=0):
    """Wurzel i vom Stammfuss (Weltmatrix E) zum Anker im Fels. los: None = fest, 0..1 = gerissen und zurückgeschnellt"""
    r=np.random.default_rng(100+i+seed);a=np.radians(WA[i]);d=np.array([np.cos(a),np.sin(a),0]);M4=np.array(E);w=lambda p:(M4@np.append(p,1))[:3];an=w(d*.020+[0,0,.006]);ra=M4[:3,:3]@d;ru=M4[:3,:3]@np.array([0,0,1.]);L=r.uniform(.15,.21);an0=FUSS+d*.045;A=FUSS+d*(L+.03)+[0,0,-.022];sp=(np.linalg.norm(an-FUSS));zick=lambda n,s:np.stack([fbm(np.stack([np.linspace(0,3.2,n)+i*7+k*31,np.zeros(n)+s,np.zeros(n)],1),3) for k in range(3)],1)
    n=60;t=np.linspace(0,1,n);R=(.0135-.0062*t)*(1+.18*np.sin(t*23+i))
    if los is None:
        st=min(1,sp/.10);B=kurve([an,an+ra*.055*(1-.4*st)+[0,0,-.004*(1-st)],FUSS*(1-.62)+A*.62+(an-FUSS)*.30*st+[0,0,.012*(1-st)],A],n);B+=zick(n,0)*.030*(1-.8*st)*np.sin(np.pi*t)[:,None];R=R*(1-.22*st*np.sin(np.pi*t));T=[(B,R)]
    else:
        q=1-np.exp(-los*4);l=L*.62;B=kurve([an,an+ra*.05-ru*.012,an+ra*(.095-.03*q)-ru*(.03+.035*q)+[0,0,-.02*q],an+ra*(l-.055*q)-ru*(.04+.06*q)+[0,0,-.05*q]],n);B+=zick(n,2)*.040*np.sin(np.pi*t*.5)[:,None];T=[(B,R*np.where(t>.97,.45,1))];n2=24;C=kurve([A,A-d*.05+[0,0,.024],A-d*.075+[0,0,.045+.02*q]],n2);C+=zick(n2,3)*.012*np.linspace(0,1,n2)[:,None];T.append((C,np.linspace(.0085,.0070,n2)))
    HV=[];HF=[];o=0;hell=[]
    for k,(B,R) in enumerate(T):
        V,F=roehre(B,R,20);N=V-np.repeat(B,20,0);N/=np.linalg.norm(N,axis=1,keepdims=True);ru_=np.repeat(np.linspace(0,.4,len(B)),20);X=np.stack([np.tile(np.cos(np.arange(20)*np.pi/10),len(B))*.012,np.tile(np.sin(np.arange(20)*np.pi/10),len(B))*.012,ru_+i*3+k],1);V+=N*(borke(X,N,.55))[:,None];HV.append(V);HF.append(F+o);o+=len(V);hell.append(np.where((los is not None)&(np.repeat(np.linspace(0,1,len(B)),20)>.955),1.,0.))
        # Feinwurzeln
        for m in range(26 if k==0 else 6):
            j=r.integers(8,len(B)-2);e=r.normal(size=3)+[0,0,-.6];e/=np.linalg.norm(e);le=r.uniform(.018,.060);P=np.array([B[j],B[j]+e*le*.5+[0,0,-.004],B[j]+e*le+[0,0,-.016*(1 if los is not None else .3)]]);P=kurve(P,8);v,f=roehre(P,np.linspace(.0014,.0004,8),5);HV.append(v);HF.append(f+o);o+=len(v);hell.append(np.zeros(len(v))+.35)
    V=np.concatenate(HV);return netz(name,V,np.concatenate(HF),mat,attr={'ruh':V*.0+np.concatenate([v-v.mean(0) for v in HV])*[1,1,1]+i*.7,'hell':np.concatenate(hell)})
def wurzelmat():
    m=M('wurzel');p=pos_(m);g=m.rausch(p,60,6,.6);k=m.rausch(p,220,4);c=m.mix(m.r(g,.35,.65),(.10,.062,.038),(.25,.165,.10));c=m.mix(m.r(k,.4,.7,.6,0),c,(.035,.024,.016));c=m.mix(m.at('hell'),c,(.72,.58,.36));return m.fertig(Base_Color=c,Roughness=.85,Specular_IOR_Level=.3,Normal=m.bump(g,.6,.002))
