# Der Weg zum Bonsai: Stützbilder des Steinbruchs entlang der Kamerafahrt und der Kräutermann als Schleife mit Schatten
import sys;from welt import *
import welt as W,ort_boden as OB
FPS=24;TA=156;V0=1.22;HOEHE=1.66;ABST=3.25;MM_K=23;MM=26  # Stützbilder etwas weiter
def kam(f):
    """Kamera im Bild f: Ort, Blickpunkt, Rollwinkel (Grad) mit Gangbewegung"""
    t=f/FPS;y=-3.2+V0*t;x=.05+.16*t/6.5;c=2*np.pi*t*1.78;z=float(OB.bodenhoehe(np.array([x]),np.array([y+.3]))[0])*.5+HOEHE;p=np.array([x+.018*np.sin(c/2),y,z+.017*np.cos(c)]);zi=np.array([.55,17.,2.35-.05*t])+np.array([.16*np.sin(c/2+.6)+.10*np.sin(t*1.1),0,.15*np.cos(c+.5)+.12*np.sin(t*.8+1)]);return p,zi,.35*np.sin(c/2+.3)
KEY=list(range(0,TA+12,12))
def grund(f):t=f/FPS;y=-3.2+V0*t;x=.05+.16*t/6.5;return np.array([x,y,float(OB.bodenhoehe(np.array([x]),np.array([y+.3]))[0])*.5+HOEHE]),np.array([.55,17.,2.2])
if __name__=='__main__':
    A=sys.argv
    if A[1]=='orte':
        from ort import *;import bonsai as BO,os
        os.makedirs('weg',exist_ok=True);W.neu(720,1280,int(A[2]));O=bau();so,_=BO.sockel(O['fels']);sonne(30,238);backe([O['wand'],so]+O['steine'][:8]);backe([O['boden']],'boden')
        for o in bpy.data.objects:
            if o.name.startswith('halde_'):backe([o])
        e,bm=BO.objekt();E=Matrix.Translation(BO.FUSS)@Euler((0,0,.2)).to_matrix().to_4x4()@Matrix.Scale(BO.SK,4);e.matrix_world=E;wm=BO.wurzelmat();[BO.wurzel(i,E,None,wm,'w%d'%i) for i in range(5)];schnell(int(A[2]))
        for f in KEY:
            p='weg/k%03d.exr'%f
            if os.path.exists(p):continue
            a,b=grund(f);kamera(a,b,MM_K);bild(p,True);tiefenbild(p.replace('/k','/t'))
    else:
        import mann as MA,os
        from scipy.spatial.transform import Slerp,Rotation as RO
        os.makedirs('weg',exist_ok=True);q,H=MA.gang('104_19');L=[]
        # Schleife: Bild a und a+n mit möglichst gleicher Haltung und Bewegung
        best=(9,0,0)
        for n in range(24,34):
            for a in range(56,len(q)-n-40):
                d=sum(2*np.arccos(np.clip(np.abs((q[a+k]*q[a+n+k]).sum(1)),0,1)).mean() for k in(-3,0,3))/3
                if d<best[0]:best=(d,a,n)
        d,a,n=best;print('Schleife',best,H[a],H[a+n]);v=(H[a+n]-H[a])[[0,2]]/n*24;tempo=np.linalg.norm(v);print('Tempo',tempo);np.save('weg/schleife.npy',[a,n,tempo]);wi=math.atan2(v[0],v[1])
        W.neu(576,1024,int(A[2]));m=MA.Mann();p0,zi=grund(0);sonne(30,238);b=netz('b',[(-30,-30,0),(30,-30,0),(30,40,0),(-30,40,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.40,.36,.28)));b.is_shadow_catcher=True;schnell(int(A[2]));c=W.S.cycles;c.max_bounces=3
        kamera((0,0,HOEHE),(zi[0]-p0[0],zi[1]-p0[1],zi[2]-p0[2]+HOEHE),MM)
        for k in eval(A[3]) if len(A)>3 else range(n):
            p='weg/m%03d.exr'%k
            if os.path.exists(p):continue
            i=a+k;w=max(0,(k-(n-8))/8.);Q=q[i].copy()
            if w>0:
                for j in range(len(Q)):r0,r1=Q[j],q[i-n][j];r1=r1 if r0@r1>0 else -r1;x=r0*(1-w)+r1*w;Q[j]=x/np.linalg.norm(x)
            h=H[i][1]*(1-w)+H[i-n][1]*w;s=H[a]+(H[a+n]-H[a])*k/n;ab=(H[i]-s)*(1-w)+(H[i-n]-H[a]+0*s-(H[a+n]-H[a])*(k-n)/n)*w
            m.stell(Q,np.array([0,h,0]),(.28,ABST,0),math.pi-0*wi);  # Richtung unten ausgleichen
            R_=Matrix.Rotation(-wi,4,"Z")
            for o in m.o:o.matrix_world=Matrix.Translation((.28,ABST,0))@R_@Matrix.Translation((-.28,-ABST,0))@Matrix.Translation((-ab[0],ab[2],0))
            bild(p,True,True)
