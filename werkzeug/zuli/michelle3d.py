# Michelle Fuchs (erfunden): Körper und Zuschnitt wie die Lattenschwester, Farben wie in der Stadt: Dunkelblau, Gold, langes braunes Haar, schwarze Stiefel
import sys;sys.path[:0]=[__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),p) for p in('../bruch','.','../dreh')]
import schwester as SW
from schwester import *
from PIL import Image,ImageDraw,ImageFont
import glob
class Michelle(SW.Schwester):
    def __init__(s,art='a'):s.art=art;s.halt=({},{});s.wind=(0.,0.,0.);s.zeit=0.;s.brille_=False;super().__init__();s.stiefel();s.leder_();s.zeichen()
    def mat(s):
        super().mat();s.M['weissst']=s.blauleder();s.M['rotst']=M('mgold').fertig(Base_Color=(.80,.52,.12),Roughness=.34,Metallic=1.);h=M('mhaar');t=h.at('ton');s.M['haar']=h.fertig(Base_Color=h.mix(t,(.018,.0075,.004),(.20,.088,.036)),Roughness=.44,Specular_IOR_Level=.45)
        i=M('miris');t=i.at('ton');wi=i.at('winkel');fa=i.rausch(i.n('ShaderNodeCombineXYZ',{0:i.ma('MULTIPLY',wi,9.),1:i.ma('MULTIPLY',t,1.4)}).outputs[0],3.,5,.7);c=i.mix(i.r(fa,.34,.66),(.010,.050,.12),(.055,.17,.29));c=i.mix(i.r(t,.80,.99),c,(.006,.020,.045));c=i.mix(i.r(t,.33,.37,1,0),c,(.002,.002,.002));s.M['iris']=i.fertig(Base_Color=c,Roughness=.35,Coat_Weight=1.,Coat_Roughness=.02);l=M('mleder');p=pos_(l);k=l.rausch(p,190,4,.6);s.M['leder']=l.fertig(Base_Color=(.012,.012,.013),Roughness=l.r(k,.3,.7,.26,.42),Specular_IOR_Level=.55,Normal=l.bump(k,.25,.0008));s.M['sohle']=M('msohle').fertig(Base_Color=(.02,.02,.02),Roughness=.8);s.M['glas']=M('mglas').fertig(Base_Color=(.006,.007,.009),Roughness=.04,Coat_Weight=1.,Coat_Roughness=.0)
    def blauleder(s,name='mblau'):
        m=M(name);p=pos_(m);v=m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':1150.,'Randomness':1.});n=v.outputs[0];n2=m.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':430.},feature='DISTANCE_TO_EDGE').outputs[0];g=m.rausch(p,9,6,.6);l=m.rausch(p,34,7,.68,.8);fa=m.rausch(p,11,5,.55,.5,(1.,.22,1.));na=m.at('naht');c=m.mix(m.r(g,.3,.7),(.0050,.0135,.052),(.0095,.027,.098));c=m.mix(m.r(l,.58,.74,0,.35),c,(.030,.060,.150));c=m.mix(m.r(n2,0,.10,.45,0),c,(.0025,.006,.022));c=m.mix(m.ma('MULTIPLY',na,.75),c,(.002,.005,.018));return m.fertig(Base_Color=c,Roughness=m.r(m.ma('ADD',m.ma('MULTIPLY',l,.65),m.ma('MULTIPLY',n,.35)),.25,.70,.27,.52),Specular_IOR_Level=.62,Normal=m.bump(n2,.55,.00045,m.bump(n,.30,.00030,m.bump(l,.30,.0012,m.bump(fa,.22,.004)))))
    def haut_(s):
        h=M('mhaut');im=bpy.data.images.load('../dreh/quellen/mhd/skins/young_caucasian_female/textures/young_lightskinned_female_diffuse.png');q=h.n('ShaderNodeTexImage',{'Vector':h.n('ShaderNodeUVMap').outputs[0]});q.image=im;p=pos_(h);k=h.rausch(p,90,5,.6);fl=h.rausch(p,55,6,.7);c=h.mix(1.,q.outputs[0],(.98,.80,.66),'MULTIPLY');c=h.mix(h.r(fl,.35,.70,0,.22),c,(.50,.20,.13));sp_=h.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':150.}).outputs[0];c=h.mix(h.ma('MULTIPLY',h.r(sp_,.05,.16,.55,0),h.r(h.rausch(p,20,3),.52,.62)),c,(.26,.12,.07));li=h.at('lippe');sch=h.at('schatten_');wa=h.at('wange');c=h.mix(h.ma('MULTIPLY',wa,.22),c,(.62,.20,.15));c=h.mix(h.ma('MULTIPLY',sch,.62),c,(.13,.060,.045));c=h.mix(h.ma('MULTIPLY',li,.80),c,(.40,.050,.055));s.M['haut']=h.fertig(Base_Color=c,Roughness=h.ma('ADD',h.r(li,0,1,.0,-.18),h.r(h.ma('ADD',h.ma('MULTIPLY',fl,.6),h.ma('MULTIPLY',h.rausch(p,900,2),.4)),.35,.65,.38,.60)),Specular_IOR_Level=.42,Subsurface_Weight=.045,Subsurface_Radius=(.006,.0022,.0011),Normal=h.bump(h.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':1500.}).outputs[0],.34,.00022,h.bump(h.rausch(p,700,3,.6),.30,.00025,h.bump(k,.22,.0009))))
        V=getattr(s,'_V',K[s.PI]) if hasattr(s,'_V') else K[s.PI];au=np.mean([K[B.gruppe(g)].mean(0) for g in('helper-l-eye','helper-r-eye')],0);ax=abs(K[B.gruppe('helper-l-eye')].mean(0)[0]);x,y,z=V.T;te=K[B.gruppe('helper-upper-teeth')];tu=K[B.gruppe('helper-lower-teeth')];my=(te[:,1].min()+tu[:,1].max())/2;s.mund=my;vo=z>au[2]-.012;u=np.abs(x)/.0265;ob=.0078*np.sqrt(np.clip(1-u**2,0,1))*(1-.18*np.exp(-(x/.0035)**2));un=.0098*np.sqrt(np.clip(1-u**2,0,1));d=np.where(y>my,ob-(y-my),un-(my-y));lip=glatt(-.0006,.0018,d)*vo;dx,dy=(np.abs(x)-ax)/.0195,(y-au[1]-.0040)/.0105;sch=np.exp(-(dx**2+dy**2)**1.6)*(y>au[1]-.004)*vo+.6*np.exp(-(((np.abs(x)-ax)/.0165)**2+((y-au[1])/.0075)**2)**3)*vo;wan=np.exp(-(((np.abs(x)-.052)/.017)**2+((y-au[1]+.038)/.014)**2))*(z>au[2]-.05);s.hautattr=dict(lippe=lip,schatten_=np.clip(sch,0,1)+(s.kopfhaut(V) if hasattr(s,'kopfhaut') else 0),wange=wan)
    def haare(s):
        """Mittelscheitel, lange Wellen. Die Strähnen werden in haarlauf() je Bild gelegt, damit der Wind hineingreift"""
        s.S=[];r=np.random.default_rng(3);b=B.gruppe('body');k=A[:,KI['Head']]>.55;F=tri([f for f,g in zip(B.F,B.FG) if g=='body' and all(k[i] for i in f)]);au=np.mean(s.augen,0);s.au=au;ax_=abs(s.augen[0][0]);idx=np.unique(F)
        def zone(p):x=np.abs(p[:,0]);h=p[:,1]-au[1];v=p[:,2]-au[2];an=.064-.70*np.clip(x-.030,0,1)-.5*np.clip(-v-.005,0,.05);return ((h>an)&(v>-.055))|((v<=-.055)&(h>-.020-.9*np.clip(-v-.070,0,.08)))
        a,b_,c=K[F[:,0]],K[F[:,1]],K[F[:,2]];ar=np.linalg.norm(np.cross(b_-a,c-a),axis=1);n=s.dicht if hasattr(s,'dicht') else 78000;f=r.choice(len(F),n,p=ar/ar.sum());u=np.sqrt(r.random(n));v=r.random(n);X=a[f]*(1-u)[:,None]+b_[f]*(u*(1-v))[:,None]+c[f]*(u*v)[:,None];s.wurz=X[zone(X)];s.kopfhaut=lambda V:2.2*(zone(V)&(V[:,1]>au[1]+.02)&(np.abs(V[:,0])<.12))
        allf=tri([f for f,g in zip(B.F,B.FG) if g=='body']);s.hN=nrm(K,allf);s.hI=np.unique(allf);s.hB=cKDTree(K[s.hI]);kF=allf
        # Brauen wie bei der Schwester
        bx=r.uniform(-.021,.027,1500);sg=r.choice([-1.,1.],1500);sig=.0012;by=.0168+.0062*np.clip((bx+.021)/.032,0,1)-.0056*np.clip((bx-.011)/.016,0,1)**1.6+r.normal(0,sig,1500)*(1.3-(bx+.021)/.048);px=sg*ax_+sg*bx;vorn=K[idx][K[idx][:,2]>au[2]-.02];bk=cKDTree(vorn[:,:2]);Q=np.stack([px,au[1]+by],1);dd,ii=bk.query(Q,k=3);w=1/(dd+.0006);w/=w.sum(1,keepdims=True);pz=(vorn[ii][:,:,2]*w).sum(1)+.0006;P0=np.stack([Q[:,0],Q[:,1],pz],1);rt=np.stack([sg*.9,.45-.9*np.clip((bx+.004)/.03,0,1),-.25*np.ones(1500)],1);rt/=np.linalg.norm(rt,axis=1,keepdims=True);l=r.uniform(.004,.0075,1500);P1=P0+rt*l[:,None]+[0,0,.0004];wd=np.array([0,.00024,0]);V=np.stack([P0-wd,P0+wd,P1+wd*.3,P1-wd*.3],1).reshape(-1,3);s.S.append(('brauen',V,np.arange(6000).reshape(-1,4),'haar','Head',np.full(6000,.15)))
    def haarlauf(s):
        r=np.random.default_rng(9);X=s.wurz;n=len(X);au=s.au;W_=np.array(s.wind,float);S_=30;p=X.copy();C=[X];sx=np.sign(X[:,0]+1e-5+r.normal(0,.002,n));hoe=r.uniform(.002,.013,n)*(1+.6*fbm(X*[40,20,20],2))*np.where(r.random(n)<.012,2.6,1.);L=.0185*r.uniform(.78,1.08,n);d=np.stack([sx*.55,.25+0*sx,-.35+0*sx],1);ph=fbm(X*[14,3,14]+3,3)*6;Z=s.zeit
        for i in range(1,S_):
            t=i/S_;frei=np.clip((au[1]-.015-p[:,1])/.06,0,1);ziel=np.stack([sx*np.where(np.abs(p[:,0])<.075,.9,.12),-.55-.5*frei,np.where(p[:,2]>au[2]-.105,-.55,.0)],1);ziel=ziel*(1-frei)[:,None]+np.array([0,-1.,0])*frei[:,None]
            boe=.65+.55*fbm(p*[5,3,5]+[Z*1.7,Z*.4,0],3)[:,None]*1.6;ziel=ziel+W_*boe*(t**1.1*1.7)*(.25+.75*frei)[:,None];wl=np.sin(i*.62+ph)[:,None]*.16*frei[:,None];ziel=ziel+np.stack([wl[:,0]*np.cos(ph),0*ph,wl[:,0]*np.sin(ph)],1);d=d*.55+ziel*.45;d/=np.linalg.norm(d,axis=1,keepdims=True)+1e-9;p=p+d*L[:,None]
            dd,ii=s.hB.query(p,k=4);w=1/(dd+.002);w/=w.sum(1,keepdims=True);q=s.hI[ii];nn=(s.hN[q]*w[...,None]).sum(1);nn/=np.linalg.norm(nn,axis=1,keepdims=True)+1e-9;ab=((p-(K[q]*w[...,None]).sum(1))*nn).sum(1);z=hoe*min(1,i/3)*(1+.6*frei)+.010*frei;p=p+nn*np.where(dd[:,0]<.06,np.clip(z-ab,0,.02),0)[:,None];C.append(p.copy())
        C=np.stack(C,1);T=np.gradient(C,axis=1);T/=np.linalg.norm(T,axis=2,keepdims=True)+1e-9;q=np.cross(T,r.normal(size=(n,1,3)));q/=np.linalg.norm(q,axis=2,keepdims=True)+1e-9;t=np.linspace(0,1,S_);w=(.00030*(1-t**3*.75))[None,:,None];V=np.stack([C-q*w,C+q*w],2).reshape(-1,3);o=(np.arange(n)*S_*2)[:,None]+np.arange(S_-1)[None]*2;return V,np.stack([o,o+1,o+3,o+2],2).reshape(-1,4),np.repeat(np.clip(r.normal(.40,.22,n)+.10*np.sin(ph),0,1),S_*2)
    def stiefel(s):
        """Stiefel: Hüllen um Fuss und Wade, zu einem Körper verschmolzen, dazu Sohle und Absatz"""
        import bmesh;b=np.zeros(len(K),bool);b[B.gruppe('body')]=1;s.schuhmaske=np.zeros(len(K),bool)
        for se in('Left','Right'):
            w=A[:,[KI[se+'Foot'],KI[se+'ToeBase'],KI[se+'Leg']]].sum(1);kn=j(se+'Leg')[1];fu=j(se+'Foot')[1];oben=fu+(kn-fu)*.74;m=(w>.5)&b;P=K[m];un=P[:,1].min();bm=bmesh.new()
            def hull(Q,ab,c=None):
                Q=np.asarray(Q);c=Q.mean(0) if c is None else c;d=Q-c;d[:,1]*=.3;Q=Q+d/(np.linalg.norm(d,axis=1,keepdims=True)+1e-9)*ab;v=[bm.verts.new(q) for q in Q];bm.verts.ensure_lookup_table();r_=bmesh.ops.convex_hull(bm,input=v);bmesh.ops.delete(bm,geom=[g for g in r_['geom_interior'] if isinstance(g,bmesh.types.BMVert)],context='VERTS')
            hull(P[P[:,1]<fu+.012],.0065)
            for y in np.arange(fu-.03,oben-.02,.012):q=P[(P[:,1]>y)&(P[:,1]<y+.050)];hull(q,.0125)
            me=bpy.data.meshes.new('st');bm.to_mesh(me);bm.free();o=bpy.data.objects.new('st',me);W.S.collection.objects.link(o);q=o.modifiers.new('r','REMESH');q.mode='VOXEL';q.voxel_size=.0042;q=o.modifiers.new('s','SMOOTH');q.factor=.5;q.iterations=26;bpy.context.view_layer.update();e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me2=bpy.data.meshes.new_from_object(e);V=np.empty(len(me2.vertices)*3,'f4');me2.vertices.foreach_get('co',V);V=V.reshape(-1,3).astype(float);F=np.array([p.vertices[:] for p in me2.polygons if len(p.vertices)==4]);bpy.data.objects.remove(o);k=V[:,1]>oben-.006;F=F[~k[F].all(1)];_,ii=cKDTree(P).query(V);G=A[m][ii];s.T.append(('stiefel'+se,V,F,G,'leder'));s.schuhmaske|=m&(K[:,1]<oben-.035)
            rn=V[(V[:,1]>oben-.012)&(V[:,1]<oben-.002)];c=rn.mean(0);a=np.arctan2(rn[:,2]-c[2],rn[:,0]-c[0]);t=np.linspace(-np.pi,np.pi,60);R=np.array([np.hypot(rn[:,0]-c[0],rn[:,2]-c[2])[np.abs((a-x+np.pi)%(2*np.pi)-np.pi)<.2].max() for x in t]);Q=np.stack([c[0]+R*np.cos(t),0*t+oben-.004,c[2]+R*np.sin(t)],1);a_,b_=roehre(Q,np.full(60,.0040),8);_,ii=cKDTree(P).query(a_);s.T.append(('strand'+se,a_,b_,A[m][ii],'rotst'))
            q=V[V[:,1]<un+.03];from scipy.spatial import ConvexHull;h=q[ConvexHull(q[:,[0,2]]).vertices][:,[0,2]];n=len(h);c=h.mean(0);R=[(1.01,un+.004),(1.015,un-.012),(.98,un-.016),(.02,un-.016)];SV=np.concatenate([np.stack([(c+(h-c)*k_)[:,0],np.full(n,y),(c+(h-c)*k_)[:,1]],1) for k_,y in R]);import bonsi3d as B3;s.S.append(('sohle',SV,B3.gitter2(4,n),'sohle',se+'Foot',None));hz=h[:,1].min();hv=np.array([[x,y,z] for x in(c[0]-.030,c[0]+.030) for y in(un-.036,un-.012) for z in(hz+.004,hz+.066)]);s.S.append(('absatz',hv,np.array([(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)]),'sohle',se+'Foot',None))
    def huelle(s,feld,name,mat,dick,glatt_=2,saum=.0030,fest=None):
        b=np.zeros(len(K),bool);b[B.gruppe('body')]=1;F=tri([f for f,g in zip(B.F,B.FG) if g=='body']);f=feld(K,A);V,F,G=schnitt(K,F,A,f);V=glaetten(V,F,glatt_,.4)
        if fest is not None:V=glaetten(V,F,60,.5,fest(V))
        L=raender(F)
        for l in L:
            zu_=np.linalg.norm(V[l[0]]-V[l[-1]])<.02
            for _ in range(14):
                q_=V[l]*.5+.25*(V[np.roll(l,1)]+V[np.roll(l,-1)])
                if not zu_:q_[[0,-1]]=V[l[[0,-1]]]
                V[l]=q_
        V=V+nrm(V,F)*dick
        if fest is not None:
            hN=nrm(K,tri([f for f,g in zip(B.F,B.FG) if g=='body']));ki=np.unique(tri([f for f,g in zip(B.F,B.FG) if g=='body']));kt=cKDTree(K[ki])
            for _ in range(2):dd,ii=kt.query(V,k=6);w=1/(dd+.004);w/=w.sum(1,keepdims=True);p=(K[ki][ii]*w[...,None]).sum(1);n_=(hN[ki][ii]*w[...,None]).sum(1);n_/=np.linalg.norm(n_,axis=1,keepdims=True)+1e-9;V=V+n_*np.clip(.0038-((V-p)*n_).sum(1),0,.03)[:,None]
            V=glaetten(V,F,5,.5,fest(V))
        rd=np.unique(np.concatenate(L)) if L else np.array([0]);dk,_=cKDTree(V).query(K);dr,_=cKDTree(V[rd]).query(K);s.weg|=(dk<.030)&(dr>.013)
        s.T.append((name,V,F,G,mat))
        for i,l in enumerate(L):
            if len(l)<14 or name=='handsch' and min(np.linalg.norm(V[l].mean(0)-j(q)) for q in('LeftForeArm','RightForeArm'))>.13:continue
            l=np.r_[l,l[:2]] if np.linalg.norm(V[l[0]]-V[l[-1]])<.02 else l;a_,b_=roehre(V[l],np.full(len(l),saum),6);s.T.append((name+'r%d'%i,a_,b_,np.repeat(G[l],6,0),'rotst'))
        return V,F,G
    def naht(s,V,G,P,r_=.0011,mat='weissst'):
        d,i=cKDTree(V).query(P,k=5);w=1/(d+.003);w/=w.sum(1,keepdims=True);q=(V[i]*w[...,None]).sum(1);n_=len(q)
        for _ in range(3):q[1:-1]=q[1:-1]*.5+.25*(q[2:]+q[:-2])
        a_,b_=roehre(q,np.full(n_,r_),6);s.T.append(('naht',a_,b_,np.repeat(G[i[:,0]],6,0),mat))
    def leder_(s):
        """Handschuhe bis unter den Ellbogen, Gurt mit goldener Schnalle; Art b: ganzer Anzug"""
        s.weg=np.zeros(len(K),bool);ar=lambda G:G[:,[i for i,k in enumerate(KN) if k.startswith('finger')]+[KI[k] for k in('LeftHand','RightHand','LeftForeArm','RightForeArm')]].sum(1);ell=lambda V:np.minimum(np.linalg.norm(V-j('LeftForeArm'),axis=1),np.linalg.norm(V-j('RightForeArm'),axis=1));hand=lambda ab:lambda V,G:np.minimum((ar(G)-.55)*.2,ell(V)-ab);s.huelle(hand(.095),'handsch','weissst',.0022,1,.0016);yN=j('Neck')[1];yS=j('LeftUpLeg')[1];zM=j('Spine1')[2];brust=lambda V:glatt(yN-.30,yN-.24,V[:,1])*(1-glatt(yN-.12,yN-.07,V[:,1]))*glatt(zM+.02,zM+.05,V[:,2])*(1-glatt(.13,.16,np.abs(V[:,0])));weg=s.schuhmaske|s.weg
        if s.art=='a':
            s.T=[t for t in s.T if not t[0].startswith(('oben','hose'))];zc=j('LeftUpLeg')[2];oa=lambda G:G[:,[KI['LeftArm'],KI['RightArm']]].sum(1)+ar(G)
            def f_o(V,G):x=np.abs(V[:,0]);y=V[:,1];vo=glatt(-.01,.05,V[:,2]-zM);ob_=yN-.112-.050*np.exp(-(x/.040)**2)*vo+.055*np.exp(-((x-.080)/.030)**2)*vo-.42*np.clip(x-.108,0,1);band=np.minimum(ob_-y,y-(yN-.292));tr=np.minimum(np.minimum(np.minimum(x-.066,.092-x),y-(yN-.20)),yN+.05-y);return np.minimum(np.maximum(band,tr),(.42-oa(G))*.12)
            def f_h(V,G):x=np.abs(V[:,0]);y=V[:,1];vo=glatt(-.05,.05,V[:,2]-zc);schnitt_=vo*(yS-.082+.86*np.clip(x-.042,0,.12))+(1-vo)*(yS-.100+.62*np.clip(x-.055,0,.12));return np.minimum(np.minimum(yS+.100-.012*vo*np.exp(-(x/.07)**2)-y,y-schnitt_),np.minimum((.4-oa(G))*.2,.24-x))
            schritt=lambda V:glatt(.10,.05,np.abs(V[:,0]))*(1-glatt(yS-.01,yS+.03,V[:,1]))
            Vo,Fo,Go=s.huelle(f_o,'oben','weissst',.0040,3,.0017,brust);Vh,Fh,Gh=s.huelle(f_h,'hose','weissst',.0040,3,.0017,schritt)
            # Goldene Bänder: Saum oben, Bund unten, eng anliegend
            for V,F,G,oben_ in((Vo,Fo,Go,False),(Vh,Fh,Gh,True)):
                L=[l for l in raender(F) if len(l)>24];yy=[V[q][:,1].mean() for q in L];zy_=max(yy) if oben_ else min(yy);P=V[np.unique(np.concatenate([q for q,y_ in zip(L,yy) if abs(y_-zy_)<.02]))];c=np.array([0,0,P[:,2].mean()]);a=np.arctan2(P[:,2]-c[2],P[:,0]);o_=np.argsort(a);P=P[o_];n_=len(P);Q=np.stack([np.interp(np.linspace(-np.pi,np.pi,121),np.r_[a[o_][-3:]-2*np.pi,a[o_],a[o_][:3]+2*np.pi],np.r_[P[-3:,k_],P[:,k_],P[:3,k_]]) for k_ in range(3)],1);ho=.013;zy=np.linspace(0,1,5);KV=cKDTree(V);B_=[]
                for t in zy:R_=Q+[0,(-1 if oben_ else 1)*t*ho,0];d,ii=KV.query(R_,k=5);w=1/(d+.002);w/=w.sum(1,keepdims=True);nn=nrm(V,F)[ii];nn=(nn*w[...,None]).sum(1);nn/=np.linalg.norm(nn,axis=1,keepdims=True);R_=(V[ii]*w[...,None]).sum(1)*[1,0,1]+R_*[0,1,0]+nn*(.0016+.0012*np.sin(np.pi*t));B_.append(R_)
                B_=np.stack(B_)
                for _ in range(3):B_=.5*B_+.25*(np.roll(B_,1,1)+np.roll(B_,-1,1))
                BV=B_.reshape(-1,3);_,ii=KV.query(BV);s.T.append(('band',BV,gitter(5,121),G[ii],'rotst'))
            v=Vo[Vo[:,2]>zM];bk=cKDTree(v[:,:2])
            for sg in(-1,1):
                y=np.linspace(yN-.128,yN-.276,40);x=sg*(.074-.012*np.sin(np.clip((yN-.128-y)/.148,0,1)*np.pi));d,i=bk.query(np.stack([x,y],1),k=4);s.naht(Vo,Go,np.c_[x,y,v[i][:,:,2].mean(1)+.002],.0008)
            weg|=s.weg
        if s.art=='b':
            s.T=[t for t in s.T if not t[0].startswith(('oben','hose'))];fu=j('LeftFoot')[1];kn=j('LeftLeg')[1]
            def f(V,G):
                x=np.abs(V[:,0]);aus=np.maximum(np.maximum(yN-.120+x*1.35-V[:,1],(zM+.0-V[:,2])*.6),0*x-.0+(yN+.012-V[:,1])*0+(-1));hals=yN+.022-.10*np.clip(x-.05,0,1)*0-V[:,1];return np.minimum(np.minimum(hals,aus),np.minimum(V[:,1]-(fu+(kn-fu)*.45),np.maximum(.085-0*x,0)+0*x+np.where(ar(G)>.5,.112-ell(V),1.)))
            V,F,G=s.huelle(f,'oben','weissst',.0060,3,.0030,brust);v=V[V[:,2]>zM];bk=cKDTree(v[:,:2]);y=np.linspace(yN-.118,yS+.095,60);Q=np.stack([0*y,y],1);d,i=bk.query(Q,k=6);w=1/(d+.004);w/=w.sum(1,keepdims=True);P=np.c_[Q,(v[i][:,:,2]*w).sum(1)+.0012];_,ii=cKDTree(V).query(P);a_,b_=roehre(P,np.full(60,.0026),6);s.T.append(('zip',a_,b_,np.repeat(G[ii],6,0),'rotst'))
            for sg in(-1,1):
                y=np.linspace(yN-.085,yS-.02,50);x=sg*(.088-.028*np.sin(np.clip((yN-.085-y)/.30,0,1)*np.pi));d,i=bk.query(np.stack([x,y],1),k=4);s.naht(V,G,np.c_[x,y,v[i][:,:,2].mean(1)+.004])
                for t0 in(.10,.26):y=np.linspace(kn+.10-t0*.1,kn+.10-t0*.1,2)
                L_=j('LeftLeg' if sg>0 else 'RightLeg');a=np.linspace(0,2*np.pi,40)
                for dy in(.075,-.055):s.naht(V,G,np.stack([L_[0]+.09*np.cos(a),0*a+L_[1]+dy,L_[2]+.09*np.sin(a)],1),.0014)
            weg|=s.weg
        s.haut_();n=weg[s.PI];V,F,G,U=s.haut;t=next(i for i,q in enumerate(s.T) if q[0]=='haut');s.T[t]=('haut',V,F[~n[F].all(1)],G,'haut',U)
        # Gurt, sitzt schräg auf der Hüfte
        a=np.linspace(0,2*np.pi,73);b=np.zeros(len(K),bool);b[B.gruppe('body')]=1;q=K[b&(np.abs(K[:,1]-(yS+.085))<.03)&(np.abs(K[:,0])<.22)];gq=A[b&(np.abs(K[:,1]-(yS+.085))<.03)&(np.abs(K[:,0])<.22)];c=np.array([0,q[:,2].mean()]);w=np.arctan2(q[:,2]-c[1],q[:,0]);R=np.hypot(q[:,0],q[:,2]-c[1]);r_=np.array([R[np.abs((w-t+np.pi)%(2*np.pi)-np.pi)<.16].max() for t in a]);r_=np.convolve(np.r_[r_[-6:-1],r_,r_[1:6]],np.ones(5)/5,'same')[5:-5]+.013;P=np.stack([r_*np.cos(a),yS+.085-.012*np.sin(a)+.010*np.cos(a),c[1]+r_*np.sin(a)],1);V=np.concatenate([P+[0,-.017,0],P*[1.012,1,1]+[0,0,.0],P+[0,.017,0]]);V=np.stack([P+[0,-.017,0],P+np.stack([np.cos(a),0*a,np.sin(a)],1)*.002,P+[0,.017,0]],1).reshape(-1,3);_,ii=cKDTree(q).query(V);s.T.append(('gurt',V,gitter(73,3),gq[ii],'leder'));z=P[18];sn=np.array([[-.030,-.021],[.030,-.021],[.030,.021],[-.030,.021]]);pp=np.array([np.r_[z[:2]+q_,z[2]+.004] for q_ in np.vstack([sn,sn[:1],sn[1:2]])]);a_,b_=roehre(pp,np.full(6,.0042),6);_,ii=cKDTree(q).query(a_);s.T.append(('schnalle',a_,b_,gq[ii],'rotst'))
        if s.art=='a':s.T=[t for t in s.T if t[0] not in('gurt','schnalle')]
    def zeichen(s):
        """DEA in Gold und goldene Marke, auf den Stoff gelegt"""
        f=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'LiberationSans-Bold.ttf' in p or 'DejaVuSans-Bold.ttf' in p][0];b=Image.new('L',(512,220),0);ImageDraw.Draw(b).text((256,110),'DEA',font=ImageFont.truetype(f,190),fill=255,anchor='mm');b.save('dea.png');V=s.VO if hasattr(s,'VO') else next(t for t in s.T if t[0]=='oben')[1];v=V[V[:,2]>j('Spine1')[2]];bk=cKDTree(v[:,:2]);ny=j('Neck')[1]
        def lege(x0,x1,y0,y1,n,m_,ab):x,y=np.meshgrid(np.linspace(x0,x1,n),np.linspace(y0,y1,m_));Q=np.stack([x.ravel(),y.ravel()],1);d,i=bk.query(Q,k=6);w=1/(d+.004);w/=w.sum(1,keepdims=True);z=(v[i][:,:,2]*w).sum(1);return np.c_[Q,z+ab]
        P=lege(.020,.096,ny-.222,ny-.186,26,12,.0044);U=np.stack(np.meshgrid(np.linspace(0,1,26),np.linspace(0,1,12)),2).reshape(-1,2);m=M('deag');im=bpy.data.images.load('dea.png');t=m.n('ShaderNodeTexImage',{'Vector':m.n('ShaderNodeUVMap').outputs[0]});t.image=im;m.fertig(Base_Color=(.86,.62,.20),Roughness=.35,Metallic=.5,Alpha=m.r(t.outputs[0],.4,.6));s.M['dea']=m.m;s.schrift=(P,gitter(12,26),U)
        a=np.linspace(0,2*np.pi,40)[:-1];yS=j('LeftUpLeg')[1];q_=s.Vh if hasattr(s,'Vh') else V;v=q_[(q_[:,2]>j('LeftUpLeg')[2])&(np.abs(q_[:,1]-yS-.08)<.08)&(np.abs(q_[:,0])<.2)];bk=cKDTree(v[:,:2]);c=lege(-.092,-.0919,yS+.066,yS+.0661,2,2,.004)[0];V=np.vstack([c+[0,0,.002],np.stack([c[0]+.0135*np.cos(a),c[1]+.0165*np.sin(a)-.002*np.abs(np.cos(a)),np.full(39,c[2]+.001)],1),np.stack([c[0]+.0165*np.cos(a),c[1]+.0195*np.sin(a)-.002*np.abs(np.cos(a)),np.full(39,c[2]-.003)],1)]);d_,i_=bk.query(V[:,:2],k=6);w_=1/(d_+.004);w_/=w_.sum(1,keepdims=True);V[:,2]=(v[i_][:,:,2]*w_).sum(1)+np.r_[.0095,np.full(39,.0085),np.full(39,.0045)];F=[(0,1+k,1+(k+1)%39,1+(k+1)%39) for k in range(39)]+[(1+k,40+k,40+(k+1)%39,1+(k+1)%39) for k in range(39)];s.S.append(('marke',V,np.array([(f_[0],f_[1],f_[2]) for f_ in F[:39]]),'rotst','Hips',None));s.S.append(('marke2',V,np.array(F[39:]),'rotst','Hips',None))
    def sonnenbrille(s):
        au=s.au;ax=abs(s.augen[0][0]);z0=au[2]+.024;wo=lambda x:z0-1.7*x*x;a=np.linspace(0,2*np.pi,49);S=[]
        for sg in(-1,1):
            x=np.cos(a);y=np.sin(a);X=sg*(ax+.002)+x*.0290;Y=au[1]-.003+np.where(y>0,y*.0165,y*.0215)+sg*x*.0030;P=np.stack([X,Y,wo(X)],1);v,f=roehre(P,np.full(49,.0016),6);S.append(('sb',v,f,'rotst'));S.append(('sg',np.vstack([P[:-1].mean(0)+[0,0,.004],P[:-1]]),np.array([(0,1+i,1+(i+1)%48) for i in range(48)]),'glas'));P=np.array([[sg*(ax+.030),au[1]+.004,wo(ax+.030)],[sg*(ax+.046),au[1]+.004,z0-.045],[sg*(ax+.045),au[1]-.004,z0-.115]]);v,f=roehre(np.array([P[0],(P[0]+P[1])/2+[sg*.004,0,.006],P[1],P[2]]),np.full(4,.0015),6);S.append(('sbg',v,f,'rotst'))
        x=np.linspace(-.006,.006,5);v,f=roehre(np.stack([x,0*x+au[1]+.006,wo(x)],1),np.full(5,.0015),6);S.append(('st',v,f,'rotst'));return S
    def pose(s,t,heb=0.,nick=0.):
        z,d=s.halt;G={};q=np.zeros((23,4))
        for i,n in enumerate(KOE):
            e=EL[n];p=G[e] if e else RO.identity()
            if n in z:g=MO.zwischen(j(MO.KIND[n])-j(n),np.array(z[n],float));g=g*RO.from_rotvec(d[n]) if n in d else g
            else:g=p*RO.from_rotvec(d.get(n,(0,0,0)))
            G[n]=g;q[i]=(p.inv()*g).as_quat()
        return q,G
    def stell(s,z,d,ort,blick,zeit=0.,wind=(0,0,0),zu=0.,ziel=(0,-3,1.5),brille=1.,hoch=0.):
        """brille: 1 auf der Nase, 0 weg"""
        s.halt=(z,d);s.zeit=zeit;s.wind=wind;super().stell(0.,ort,blick,zu=zu,ziel=ziel);h=next(o for o in s.o if o.name.split('.')[0]=='haut')
        for n,a in s.hautattr.items():q=h.data.attributes.new(n,'FLOAT','POINT');q.data.foreach_set('value',a.astype('f4'))
        for o in list(s.o):
            if o.name.split('.')[0] in('becher','deckel'):s.o.remove(o);bpy.data.objects.remove(o)
        MO.J=J;q,_=s.pose(0);g,x=MO.vorw(q[None],(j('Hips')*[0,1,0])[None]);x=x[0];kn=lambda n:(lambda r:(lambda P:s.we((P-J[KI[n]])@r.T+x[KI[n]])))(g[KI[n]].as_matrix()[0]);V,F,T=s.haarlauf();s.o.append(netz('haar',kn('Head')(V),F,s.M['haar'],True,attr={'ruh':V,'ton':T}));P,F,U=s.schrift;s.o.append(netz('dea',kn('Spine1')(P),F,s.M['dea'],True,uv=U,attr={'ruh':P}))
        if brille>0:
            for n,V,F,mt in s.sonnenbrille():s.o.append(netz(n,kn('Head')(V),F,s.M[mt],n!='sg',attr={'ruh':V}))
        if hoch:
            for o in s.o:o.location.z+=hoch
        s.kn=kn;return s.o
STAND=({'LeftArm':(.62,-.80,-.22),'LeftForeArm':(-.80,-.42,.30),'RightArm':(-.24,-.97,-.02),'RightForeArm':(-.10,-.97,.20),'LeftUpLeg':(.10,-1,.10),'RightUpLeg':(-.10,-1,-.03),'LeftLeg':(.07,-1,-.02),'RightLeg':(-.03,-1,-.06)},{'Hips':(0,0,.05),'Spine':(.0,.05,-.05),'Spine1':(-.03,.04,-.03),'Head':(.03,-.10,-.04)})
HOCKE=({'LeftUpLeg':(.42,-.10,.90),'RightUpLeg':(-.50,-.38,.80),'LeftLeg':(.02,-.95,-.42),'RightLeg':(-.06,-.90,-.52),'LeftArm':(.30,-.62,.72),'LeftForeArm':(-.16,-.72,.62),'RightArm':(-.32,-.90,.30),'RightForeArm':(.05,-.98,.22)},{'Hips':(.42,0,0),'Spine':(.20,0,0),'Spine1':(.18,.06,0),'Neck':(-.20,0,0),'Head':(-.42,.10,0)})
def bruecke(sonne_=(9,262)):
    import land;land.berge(47.0528,8.3185,200,3500,z0=446.,breit=1.2,dunst=(.60,.56,.58),stark=1.5);from spital import quader,glattmat
    be=glattmat('beton',(.34,.32,.29),.8,staub=.6);quader('br',(-30,-1.6,-.6),(30,1.6,0),be,.02);quader('bk',(-30,1.35,0),(30,1.65,.22),be,.02);ei=glattmat('gel',(.10,.105,.11),.4,.6)
    for x in np.arange(-24,24.1,1.5):quader('gp',(x-.03,1.47,.2),(x+.03,1.53,1.12),ei,.005)
    for z,r_ in((1.12,.030),(.86,.012),(.62,.012),(.38,.012)):V,F=roehre(np.array([(-24,1.5,z),(0,1.5,z),(24,1.5,z)]),np.full(3,r_),10);netz('gs',V,F,ei,True,attr={'ruh':V})
    V=np.array([(-900,-900,-7.),(900,-900,-7.),(900,2600,-7.),(-900,2600,-7.)]);w_=M('fl');p=pos_(w_);g=w_.rausch(p,.02,6);netz('feld',V,[(0,1,2,3)],w_.fertig(Base_Color=w_.mix(w_.r(g,.35,.65),(.06,.085,.022),(.13,.14,.05)),Roughness=1.),False,attr={'ruh':V});V=np.array([(-9,-900,-6.98),(9,-900,-6.98),(9,2600,-6.98),(-9,2600,-6.98)]);netz('str',V,[(0,1,2,3)],glattmat('str',(.075,.073,.070),.95),False,attr={'ruh':V});sonne(*sonne_,7.5,1.25,.8)
if __name__=='__main__':
    w,h,spp=[int(a) for a in sys.argv[2].split(',')];art=sys.argv[1]
    W.neu(w,h,spp);c=W.S.cycles;c.denoising_prefilter='ACCURATE';s=Michelle(art);z,d=STAND;s.stell(z,d,(0,0),.20,zeit=.4,wind=(.42,.06,-.22),brille=0,ziel=(.6,-3,1.45));bruecke();q=bpy.data.lights.new('l','AREA');q.size=2.4;q.energy=38;q.color=(.75,.85,1.);o=bpy.data.objects.new('l',q);W.S.collection.objects.link(o);o.location=(-1.2,-3.4,2.2);o.rotation_euler=(Vector((0,0,1.2))-o.location).to_track_quat('-Z','Y').to_euler()
    for t in sys.argv[3]:
        if t=='g':kamera((.35,-3.55,1.22),(.0,0,.93),58,0,2.0,3.5);bild('mi_g.png')
        if t=='k':W.S.render.resolution_y=w;kamera((.20,-1.30,1.54),(.03,0,1.46),75,0,2.8,1.24);bild('mi_k.png')
