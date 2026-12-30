# Michelle: eigener Körper und eigenes Skelett, gleiche Knochennamen, damit alle Tänze passen
q=open('./teile.py').read()
q=q.replace("GRUND={'macrodetails/caucasian-male-young':1,'macrodetails/universal-male-young-averagemuscle-averageweight':1}","GRUND={'macrodetails/caucasian-female-young':1,'macrodetails/universal-female-young-averagemuscle-averageweight':.8,'macrodetails/universal-female-young-averagemuscle-minweight':.2}")
q=q.replace("B.ziel('macrodetails/caucasian-male-young',1,B_G)","B.ziel('macrodetails/caucasian-female-young',1,B_G)")
exec(q)
KOEPFE.clear();KOEPFE['michelle']={'head/head-oval':.35,'head/head-invertedtriangular':.25,'cheek/l-cheek-bones-incr':.5,'cheek/r-cheek-bones-incr':.5,'mouth/mouth-lowerlip-volume-incr':.55,'mouth/mouth-upperlip-volume-incr':.55,'mouth/mouth-cupidsbow-incr':.4,'nose/nose-scale-horiz-decr':.35,'chin/chin-width-decr':.3,'mouth/mouth-angles-up':.35}
import scipy.ndimage as ni
kopf('michelle')
W=KOPFV['michelle'];t=TEILE['kopf_michelle'];P=t['V'];c=t['farbe'];za=W[B.gruppe('helper-upper-teeth')];my=za[:,1].min()+.002;au=(W[B.gruppe('helper-l-eye')].max(0)+W[B.gruppe('helper-l-eye')].min(0))/2
s_=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));ha=t['typ']==7
print('Mund',my,za[:,2].max(),'Auge',au)
li=(1-s_(np.hypot(P[:,0]/.0275,(P[:,1]-my+.0025)/.0125),.86,1.06))*s_(P[:,2],.105,.115)*ha
e=np.hypot((np.abs(P[:,0])-au[0]-.004)/.0235,(P[:,1]-au[1]-.0055)/.0125);li2=(1-s_(e,.55,1.15))*s_(P[:,1],au[1]-.004,au[1]+.002)*ha
wa=(1-s_(np.hypot((np.abs(P[:,0])-.044)/.02,(P[:,1]-au[1]+.036)/.016),.2,1.2))*ha
for m,f in((wa,(1.0,.80,.80)),(li2,(.52,.34,.50)),(li,(.78,.20,.26))):c[:]=c*(1-m[:,None])+c*np.array(f)*m[:,None]
hand=lambda s:(lambda p,a:a[[KI[n] for n in KN if n==s+'Hand' or n.startswith('finger') and n.endswith('.'+s[0]) or n==s+'ForeArm']].sum()>.5 and hoch(p[None],s)[0]<.05)
haut('haende_f',lambda p,a:hand('Left')(p,a) or hand('Right')(p,a))
haut('dekollete_f',lambda p,a:abs(p[0])<.17 and p[1]>yN-.17 and p[1]<yN-.05 and aw(a)<.4)
k=open('./kleider.py').read();exec(k[k.index('def schnitt('):k.index('def hoch(')])
F0=bF;m=(kw[F0]<.98).any(1);P0,F1,A1=kompakt(V,F0[m],A);P0,F1,A1=subdiv(P0,F1,A1);P0=glatt(P0,F1,2,.5);
sei=lambda P,f:np.where(P[:,0]>0,f(P,'Left'),f(P,'Right'))
def stoff(name,feld,ab,typ,zone,gl=3,farbe=(1,1,1),dick=.004,teiler=0):
    P,F,G=schnitt(P0,F1,A1,feld(P0,A1));P,F,G=groesste(P,F,G) if name!='stiefel_f' else (P,F,G)
    for _ in range(teiler):P,F,G=subdiv(P,F,G)
    P=glatt(P,F,gl,.5);N=norm(P,F);P=P+N*(ab(P)[:,None] if callable(ab) else ab)
    gz=dict(anzug_f=13000,stiefel_f=6500).get(name,1e9)
    if len(F)>gz:
        N0=norm(P,F);p_,f_=weniger(P,F,gz/len(F));p_,f_=kompakt(p_,np.asarray(f_));dd,ii=cKDTree(P).query(p_,k=3);ww=1/(dd+.0005);ww/=ww.sum(1,keepdims=True);G=(G[ii]*ww[:,:,None]).sum(1);P,F=p_,f_
    N=norm(P,F);a=ao(P,N,[baum(P,F),baum(V,bF)],28,.12)
    ka=np.vstack([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.sort(ka,1);u,ix,c=np.unique(e,axis=0,return_index=True,return_counts=True);rd=ka[ix[c==1]];ri=np.unique(rd);n0=len(P);ab_=np.zeros(n0,int);ab_[ri]=np.arange(len(ri));P=np.vstack([P,P[ri]-N[ri]*dick]);uv=np.stack([P[:,0]*1.18,(P[:,1]-(yN-.30))*1.18+.34],1) if name=='anzug_f' else P[:,:2]*0+9;x,y=ab_[rd[:,0]],ab_[rd[:,1]];F=np.vstack([F,np.stack([rd[:,1],rd[:,0],n0+x],1),np.stack([rd[:,1],n0+x,n0+y],1)]);teil(name,P,F,np.vstack([G,G[ri]]),typ,zone,farbe,uv=uv,N=np.vstack([N,N[ri]]),ao_=np.r_[a,a[ri]*.6])
hu=j('LeftFoot')[1]
def anzug(P,G):  # hochgeschlossen an den Seiten, V-Ausschnitt, lange Ärmel
    x=np.abs(P[:,0]);aus=np.where(P[:,2]>-.01,yN-.055-np.clip(.085-x*1.25,0,1)*1.05,yN-.05+np.clip(.02-x*.1,0,1))
    r=np.minimum(aus-P[:,1],sei(P,hoch)-.018+1e3*(np.abs(P[:,0])<.2));return np.minimum(r,P[:,1]-(hu+.17))
stoff('anzug_f',anzug,.0062,26,1,4)
# Reissverschluss vorn
b_=baum(TEILE['anzug_f']['V'],TEILE['anzug_f']['F']);y=np.linspace(yN-.158,yH-.045,60);zi=[]
for q_ in y:
    r_=b_.ray_cast(Vector((0,q_,.6)),Vector((0,0,-1)),.9);zi.append(np.array(r_[0])+[0,0,.0012] if r_[0] else zi[-1]-[0,.004,0])
zi=ni.gaussian_filter1d(np.array(zi),1.5,axis=0);Z1=rohr(zi,.0030,6);an=lage(quader(.007,.026,.0035,.001)[0],zi[0]+np.array([0,-.012,.006])),quader(.007,.026,.0035,.001)[1];W_,F_=verbinde(Z1,an);d_,i_=cKDTree(TEILE['anzug_f']['V']).query(W_);teil('zip_f',W_,F_,TEILE['anzug_f']['G'][i_],22,0,(1.,.76,.32))
stoff('stiefel_f',lambda P,G:hu+.24-P[:,1],lambda P:.0065+.004*s_(P[:,1],hu+.1,hu+.23),14,3,8,(1,1,1),.004)
# Plateausohle aus dem Umriss des Fusses
from scipy.spatial import ConvexHull
yb=V[bF].reshape(-1,3)[:,1].min();SO=[]
for s,n in((1,'Left'),(-1,'Right')):
    b=P0[(np.sign(P0[:,0])==s)&(P0[:,1]<yb+.05)];h=ConvexHull(b[:,[0,2]]);u=b[:,[0,2]][h.vertices];ce=u.mean(0);t=np.linspace(0,1,48,False);d=np.r_[0,np.cumsum(np.linalg.norm(np.diff(np.vstack([u,u[:1]]),axis=0),axis=1))];u=np.stack([np.interp(t*d[-1],d,np.r_[u[:,k],u[0,k]]) for k in(0,1)],1);u=ni.gaussian_filter1d(u,1.2,axis=0,mode='wrap');di=u-ce;di/=np.linalg.norm(di,axis=1,keepdims=True)
    ring=lambda o,y,auf:np.stack([u[:,0]+di[:,0]*o,np.full(48,y)+auf,u[:,1]+di[:,1]*o],1);z=u[:,1];spi=.012*s_(z,E[KI[n+'Foot']][2]+.02,E[KI[n+'Foot']][2]+.09);R=[ring(-.02,yb+.012,0),ring(.0075,yb+.014,0),ring(.0095,yb+.008,0),ring(.0085,yb-.030,spi),ring(.005,yb-.036,spi),ring(-.03,yb-.037,spi)];Q_=np.vstack(R+[np.array([[ce[0],yb-.037,ce[1]]])]);F=[]
    for i in range(5):
        for k in range(48):p,q=i*48+k,i*48+(k+1)%48;F+=[(p,p+48,q),(q,p+48,q+48)]
    for k in range(48):F.append((240+k,288,240+(k+1)%48))
    F=np.array(F)
    if ((norm(Q_,F)[48:96]*np.hstack([di[:,:1],di[:,:1]*0,di[:,1:]])).sum(1)).mean()<0:F=F[:,::-1]
    G=np.zeros((len(Q_),len(KN)));tz=np.clip((Q_[:,2]-(E[KI[n+'Foot']][2]-.012))/.03,0,1);G[:,KI[n+'Foot']]=1-tz;G[:,KI[n+'ToeBase']]=tz;SO.append((Q_,F,G))
W_,F_=verbinde(*[(a,b) for a,b,_ in SO]);teil('sohle_f',W_,F_,np.vstack([g for *_,g in SO]),14,3,(1,1,1),ao_=np.where(W_[:,1]<yb-.034,.3,.9))
# Schmuck: Creolen, Armreifen, Gürtelkette
W=KOPFV['michelle'];oh=[]
for s in(1,-1):
    b=np.unique(bF);b=b[(kw[b]>.95)&(np.abs(W[b,1]-(au[1]-.036))<.008)&(np.sign(W[b,0])==s)&(np.abs(W[b,2]-.015)<.03)];p=W[b[np.argmax(np.abs(W[b,0]))]];a=np.linspace(0,2*np.pi,40,False);oh.append(rohr(np.stack([np.full(40,p[0]+s*.002),p[1]-.024+.0245*np.cos(a),p[2]+.0245*np.sin(a)],1),.0019,8,True))
W_,F_=verbinde(*oh);teil('creolen_f',W_,F_,starr(W_,Head=1.),22,0,(1.,.76,.32))
RE=[]
for s in('Left','Right'):
    a_,b_=j(s+'ForeArm'),j(s+'Hand');d=(b_-a_)/np.linalg.norm(b_-a_);u=np.cross(d,[0,0,1]);u/=np.linalg.norm(u);w=np.cross(d,u);t=np.linspace(0,2*np.pi,32,False)
    for h,r,x in((.022,.0325,.0028),(.034,.034,.0024),(.046,.0355,.0028)):c0=b_-d*h;RE.append(rohr(c0+np.cos(t)[:,None]*u*r*1.12+np.sin(t)[:,None]*w*r*.9,x,7,True))
W_,F_=verbinde(*RE);teil('reifen_f',W_,F_,starr(W_,**{}) if 0 else (lambda P:np.stack([ (P[:,0]>0)*1. if n=='LeftForeArm' else (P[:,0]<0)*1. if n=='RightForeArm' else 0*P[:,0] for n in KN],1))(W_),22,0,(1.,.76,.32))
b=baum(TEILE['anzug_f']['V'],TEILE['anzug_f']['F']);a=np.linspace(0,2*np.pi,150,False);gu=[]
for x in a:
    d=Vector((np.sin(x),0,np.cos(x)));r=b.ray_cast(Vector((0,yH+.045-.03*np.cos(x)-.0,.0))+d*.4,-d,.5);gu.append(np.array(r[0])+np.array(d)*.004)
gu=ni.gaussian_filter1d(np.array(gu),2,axis=0,mode='wrap');L=[];n=len(gu)
for i in range(n):
    t_=gu[(i+1)%n]-gu[i-1];t_/=np.linalg.norm(t_);o=np.array([gu[i][0],0,gu[i][2]]);o/=np.linalg.norm(o);u=np.cross(t_,o);w=o if i%2 else u;z=np.linspace(0,2*np.pi,7,False);L.append(rohr(gu[i]+np.cos(z)[:,None]*t_*.0062+np.sin(z)[:,None]*w*.0045,.0016,4,True))
W_,F_=verbinde(*L);d,i=cKDTree(TEILE['anzug_f']['V']).query(W_);teil('guertel_f',W_,F_,TEILE['anzug_f']['G'][i],22,0,(1.,.76,.32))
q=open('./teile2.py').read();exec(q[q.index('def pelz('):q.index("pelz('bart_m'")].replace("for k in KOEPFE:print(k,*[x.round(3) for x in lm(k)])",""))
VS=np.array([0,.8225-au[1],.130-au[2]]);ri_=lambda P,n:n
pelz('braue_f','michelle',braue('michelle'),.005,ri_,1);pelz('haar_f','michelle',lambda P,n:schopf('michelle',.882,.825,.76)(P+VS,n),.01,ri_,1)
KOPFV['mi']=KOPFV['michelle']+VS
exec(q[q.index('# ---- Kopfbedeckungen'):q.index('SP=muetze(')]+q[q.index('def kappe('):q.index("kappe('maho'")]+q[q.index('def brille('):q.index("for k,n in(('mamba','brille_m')")])
kappe('mi','kappe_f',0.);brille('mi','brille_f')
for n in('kappe_f','brille_f'):TEILE[n]['V']=TEILE[n]['V']-VS
KOPFV.pop('mi')
exec(q[q.index('def lod('):q.index("for n,z in(('kopf_neutral'")])
for n,z in(('kopf_michelle',2600),('haende_f',1100),('anzug_f',3200),('stiefel_f',1300),('sohle_f',400),('creolen_f',300),('reifen_f',500),('guertel_f',1500),('kappe_f',800),('brille_f',600)):
    if len(TEILE[n]['F'])>z:lod(n,z)
exec(q[q.index('S_=1.2/32767'):q.index("schreib('/home")]);schreib('./web/frau')
import pickle;pickle.dump(dict(KOPFV=KOPFV,XM=XM,A=A,bF=bF,kw=kw,V=V,J=J),open('./kopfdaten_f.pkl','wb'));print('unten',yb-.037+.0,'Hüfte',j('Hips'),'Zehe',j('LeftToeBase'))
