# Bilder zum Anschleichen: Weg zum Auto, Besitzer und Gaggimann als Ausschnitte, Anlassen mit Verfolger
import sys;from park import *
import mensch3d as ME,cockpit as CO
sys.path[:0]=['../bruch']
KEY=[0,5,10,15,20,25,30,34,38,42,45,47];NB=48
HERR=(-3.15,17.05);GAGGI=(-1.55,13.95)
def grund(f):return kam(f/(NB-1))
STEH=ME.STEH
TEL={**STEH,'RightArm':(-.42,-.72,.42),'RightForeArm':(.42,.86,.22)}
def herr_pose(k):
    """0–7 telefoniert zum See, 8–15 dreht sich um, 16–19 schaut, 20–23 ruft und zeigt"""
    w=math.sin(k*math.pi/4)*.03
    if k<8:return TEL,{'Hips':(0,0,w),'Spine':(.02,0,-w),'Head':(.05,.10*math.sin(k*.8),-.10)},math.pi,{},None
    if k<16:u=(k-7)/8;u=u*u*(3-2*u);z={**STEH,'RightArm':tuple(np.array(TEL['RightArm'])*(1-u)+np.array(STEH['RightArm'])*u),'RightForeArm':tuple(np.array(TEL['RightForeArm'])*(1-u)+np.array(STEH['RightForeArm'])*u+[0,0,.3*u*(1-u)*4])};return z,{'Spine':(0,.25*math.sin(u*math.pi),0),'Head':(0,.45*math.sin(min(1,u*1.25)*math.pi),0)},math.pi-(math.pi-.10)*u,{'eyebrows-left-down':.5*u,'eyebrows-right-down':.5*u},(-2.2,4,1.2) if u>.5 else None
    if k<20:a=(-.35,.0,.30,.05)[k-16];return {**STEH,'LeftArm':(.40,-.85,-.18),'LeftForeArm':(-.55,-.72,.30)},{'Head':(.04,a,0),'Spine':(.02,a*.2,0)},.10,{'eyebrows-left-down':.8,'eyebrows-right-down':.8},(-2.2+a*6,4,1.1)
    j=k-20;return {**STEH,'RightArm':(-.18,.02+.10*(j%2),1.),'RightForeArm':(-.05,.10+.12*(j%2),1.)},{'Spine':(.10,-.10,0),'Head':(-.04,.05,0)},.10,{'mouth-open':(.4,.9,.6,1.)[j],'eyebrows-left-down':1.,'eyebrows-right-down':1.},(-2.0,4,1.1)
def gaggi_pose(k):
    """0–7 steht da und schaut, 8–19 redet, 20–23 zuckt mit den Schultern"""
    w=math.sin(k*math.pi/4)*.035
    if k<8:return {**STEH,'LeftForeArm':(-.35,-.55,.75),'RightForeArm':(.35,-.60,.72)},{'Hips':(0,0,w),'Spine':(.02,0,-w),'Head':(-.10+.05*math.sin(k*.8),.30*math.sin(k*.8),.04)},.12,{'mouth-open':.12*(k%3==0)},(-2.2+3*math.sin(k*.8),4,1.5)
    if k<20:j=k-8;h=math.sin(j*.9);return {**STEH,'RightArm':(-.38,-.86,.30),'RightForeArm':(-.15,.30+.25*h,.92),'LeftForeArm':(-.30,-.60,.72)},{'Spine':(.03,.05*h,0),'Head':(-.06,.10*h,.07*math.sin(j*1.7))},.12,{'mouth-open':(.15,.7,.4,.85,.25,.6,.1,.75,.5,.3,.8,.2)[j],'eyebrows-left-up':.5+.4*h,'eyebrows-right-up':.5+.3*h},(-2.1,3,1.4)
    u=(.4,1.,1.,.5)[k-20];return {**STEH,'LeftArm':(.42,-.80,.25),'RightArm':(-.42,-.80,.25),'LeftForeArm':(.55,.05+.35*u,.75),'RightForeArm':(-.55,.05+.35*u,.75)},{'Head':(-.05,0,.16*u),'Spine':(0,0,.02)},.12,{'mouth-corner-puller':.5,'eyebrows-left-up':.9,'eyebrows-right-up':.9},(-2.1,3,1.4)
def stelle(s,pose,ort,z0=.13):
    z,d,bl,mi,zi=pose;s.stell(s.richte(z,d),(ort[0],ort[1],z0),bl,miene=mi,ziel=zi)
def nur_schatten(o,ja=True):
    for q in o:q.visible_camera=not ja
def blatt(name,s,pose,ort,n,s_=.5,mm=80,w=240,h=480):
    """Figur frei auf durchsichtigem Grund, Blick wie von der Mitte des Wegs. Fusspunkt bei 94 % der Höhe"""
    os.makedirs('pk',exist_ok=True);R_=W.S.render;R_.resolution_x,R_.resolution_y=w,h;p,_=kam(s_);f=Vector((ort[0],ort[1],.13));d=(f-Vector(p)).length;hoch=2.05
    ziel=Vector((ort[0],ort[1],.13+hoch*.44));mm=18/(hoch/2/(ziel-Vector(p)).length);kamera(p,ziel,mm)
    for k in range(n):
        if os.path.exists('pk/%s_%02d.exr'%(name,k)):continue
        stelle(s,pose(k),ort);bild('pk/%s_%02d.exr'%(name,k),True,True)
def lauf():
    """Aus dem Auto gesehen: der Besitzer rennt um die Motorhaube zur Tür. 40 Bilder, 20 je Sekunde"""
    import mann as MA;q,H=MA.gang('104_37');v=np.linalg.norm(np.diff(H[:,[0,2]],axis=0),axis=1);a=int(np.argmax(np.convolve(v,np.ones(30),'valid')));n=min(len(q)-a,46);return q[a:a+n],H[a:a+n]
if __name__=='__main__':
    A=sys.argv;spp=int(A[2])
    if A[1]=='weg':
        os.makedirs('pk',exist_ok=True);W.neu(720,1280,spp);bau();licht();c=W.S.cycles;c.max_bounces=5;c.transparent_max_bounces=12;h=ME.besitzer();stelle(h,herr_pose(0),HERR);nur_schatten(h.o);g=ME.gaggimann();stelle(g,gaggi_pose(0),GAGGI);nur_schatten(g.o)
        for f in KEY:
            p='pk/k%03d.exr'%f
            if os.path.exists(p):continue
            a,b=grund(f);kamera(a,b,MMK);bild(p,True);tiefenbild(p.replace('/k','/t'))
    if A[1] in('herr','gaggi'):
        W.neu(240,480,spp);bau();licht();c=W.S.cycles;c.max_bounces=5
        for o in W.S.objects:
            if o.type=='MESH':o.visible_camera=False
        s=ME.besitzer() if A[1]=='herr' else ME.gaggimann();blatt(A[1],s,herr_pose if A[1]=='herr' else gaggi_pose,HERR if A[1]=='herr' else GAGGI,24)
    if A[1]=='start':
        os.makedirs('pk',exist_ok=True);W.neu(1024,1024,spp);bau(False);licht();c=W.S.cycles;c.max_bounces=5;au=np.array(CO.AUGE_)+[AUTO[0],AUTO[1],0];n=math.radians(CO.NICK);kamera(au,au+[0,math.cos(n),math.sin(n)],CO.MMQ);p='pk/start_g.exr'
        if not os.path.exists(p):bild(p,True)
        q,H=lauf();h=ME.besitzer();R_=W.S.render;P0=np.array(HERR);P1=np.array([-1.05,11.0]);P=lambda t:(1-t)**2*P0+2*t*(1-t)*np.array([-3.0,13.6])+t*t*P1
        for o in W.S.objects:
            if o.type=='MESH':o.visible_camera=False
        print('Lauf',len(q))
        for k in range(40):
            f='pk/start_%02d.exr'%k
            if os.path.exists(f):continue
            t=k/39;x,y=P(t);d=P(min(1,t+.02))-P(max(0,t-.02));bl=math.atan2(d[0],-d[1]);i=min(len(q)-1,int(k*24/20)%len(q));h.stell(q[i],(x,y,.0 if y<14 else .13),bl,H=H[i]*[0,1,0],miene={'mouth-open':.8*(k%6<4),'eyebrows-left-down':1.,'eyebrows-right-down':1.},ziel=tuple(au),unten=False);bild(f,True,True)
