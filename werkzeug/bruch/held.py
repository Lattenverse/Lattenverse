# Nahaufnahme des Bonsais auf seinem Felsen, geringe Schärfentiefe
import sys;sys.path.insert(0,'.')
from ort import *
import bonsai as BO
W.neu(864,1536,18);O=bau(baeume=False,kies=False,gras=False,halde=False);so,sw=BO.sockel(O['fels']);e,bm=BO.objekt();E=Matrix.Translation(BO.FUSS)@Euler((0,0,.2)).to_matrix().to_4x4()@Matrix.Scale(BO.SK,4);e.matrix_world=E;wm=BO.wurzelmat();[BO.wurzel(i,E,None,wm,'w%d'%i) for i in range(5)]
r=np.random.default_rng(9);gm=grasmat();mo=grasmat('moos');G=[grasobj(50+i,mo,n=60,h=.022,breit=.0016,aus=.030) for i in range(3)]+[grasobj(60+i,gm,n=26,h=.10,breit=.0024,aus=.02) for i in range(3)]
top=sw[(sw[:,2]>BO.FUSS[2]-.03)&(np.linalg.norm(sw[:,:2]-BO.FUSS[:2],axis=1)<.75)];d=np.linalg.norm(top[:,:2]-BO.FUSS[:2],axis=1);k=r.random(len(top))<np.exp(-(d/.24)**2)*.5*(fbm(top*9,3)>-.12)*(d>.06);P=top[k];n=min(1300,len(P));P=P[r.choice(len(P),n,replace=False)];ix=np.where(r.random(n)<.05,3,0)+r.integers(0,3,n);streu('moos',G,P,np.stack([r.uniform(-.3,.3,n),r.uniform(-.3,.3,n),r.uniform(0,6.3,n)],1),r.uniform(.6,1.3,n),ix)
sonne(30,238);backe([O['wand'],so]+O['steine'][:8]);backe([O['boden']],'boden');c=W.S.cycles;c.max_bounces=4
f=BO.FUSS+[0,0,.27];kamera(f+[-.32,-1.75,.10],f+[.03,0,.0],44,blende=1.8,fokus=1.74);bild('held.exr',True)
