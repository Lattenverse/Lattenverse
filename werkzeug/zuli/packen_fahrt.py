# Packt die gerechneten Bilder der Fahrt für den Browser. Wiederholbar: gleiche Namen, kleine oder grosse Fassung.
#   python3 packen_fahrt.py            alles
#   python3 packen_fahrt.py fz,ck      nur Teile (welt, fz, ck, park)
# Eingang: fz/, ck/ und pk/. Ausgang: web/aus/, von dort holt es bau_fahrt.sh
# Farben: linear, abgelegt als sqrt(c/4), der Schattierer rechnet c*c*4 zurück. Deckkraft nicht vormultipliziert.
# Achsen: Blender rechts +x, vorwärts +y, oben +z  ->  Spiel rechts +x, vorwärts -z, oben +y
import sys,os,io,json,re,struct,gzip,glob
HIER=os.path.dirname(os.path.abspath(__file__));BR=os.environ.get('BRUCH',os.path.join(HIER,'..','bruch'));sys.path.insert(0,BR)
import numpy as np,cv2
from PIL import Image
from ton import lies,agx
AUS=os.path.join(HIER,'web','aus');os.makedirs(AUS,exist_ok=True)
def ein(*p):return os.path.join(HIER,*p)
def da(*p):return os.path.exists(ein(*p))
DEK=4.
def kod(c):return (np.clip(np.sqrt(np.clip(c,0,DEK)/DEK),0,1)*255+.5).astype('u1')
def entmal(im,a):
    """Vormultipliziert -> frei, durchsichtige Stellen mit der Nachbarfarbe füllen (sonst dunkle Ränder)"""
    c=im/np.maximum(a,1e-3)[...,None];m=(a>.35).astype('f4');c=c*m[...,None];q=c.copy();g=m.copy();f=c.copy();w=m.copy()
    for k in(3,9,27,81):
        b=cv2.blur(q,(k,k));h=cv2.blur(g,(k,k));n=(w<.5)&(h>1e-4);f[n]=(b/np.maximum(h,1e-6)[...,None])[n];w[n]=1
    f[w<.5]=c[m>.5].mean(0) if (m>.5).any() else 0;return f
def webp(b,g,alpha_g=90,name=None):
    s=io.BytesIO();b.save(s,'WEBP',quality=g,method=6,alpha_quality=alpha_g)
    if name:
        open(os.path.join(AUS,name),'wb').write(s.getvalue());print('%-20s %5d x %-5d %7.0f kB'%(name,*b.size,len(s.getvalue())/1e3))
    return s.getvalue()
def rgba(im,a,gross=None):
    im,a=im.astype('f4'),np.clip(a,0,1).astype('f4')
    if gross and im.shape[0]>gross:k=(int(round(im.shape[1]*gross/im.shape[0])),gross);im=cv2.resize(im,k,interpolation=cv2.INTER_AREA);a=cv2.resize(a,k,interpolation=cv2.INTER_AREA)
    return Image.fromarray(np.dstack([kod(entmal(im,a)),(a*255+.5).astype('u1')]),'RGBA')
def klein(im,b):
    return im if im.shape[1]<=b else cv2.resize(im,(b,int(round(im.shape[0]*b/im.shape[1]))),interpolation=cv2.INTER_AREA)
def welt():
    im=lies(ein('fz','strasse.exr'))[0];webp(Image.fromarray(kod(klein(im,1024))),88,name='strasse.webp')
    im=lies(ein('fz','wiese.exr'))[0];webp(Image.fromarray(kod(klein(im,1024))),84,name='wiese.webp')
    if da('fz','rundum.exr'):
        # nur der Streifen, den man sieht: 55 Grad über bis 25 Grad unter dem Horizont. Lage steht in fz.bin (rund)
        im=klein(lies(ein('fz','rundum.exr'))[0],4096);h=im.shape[0];webp(Image.fromarray(kod(im[int(h*RUND[0]):int(h*RUND[1])])),90,name='rundum.webp')
    # Bäume: 3 x 2, je Bild 9.333 m breit und 14 m hoch, Fuss unten in der Mitte
    B=[lies(ein('fz','baum%d.exr'%i)) for i in range(6)];h=min(768,B[0][0].shape[0]);b=[rgba(q[0],q[1],h) for q in B];w=b[0].size[0];at=Image.new('RGBA',(w*3,h*2))
    for i,q in enumerate(b):at.paste(q,((i%3)*w,(i//3)*h))
    webp(at,82,80,'baeume.webp')
RUND=(.194,.64)   # Anteil von oben: 90-55=35 Grad -> .194, 90+25=115 Grad -> .64
def nr(txt,muster,ersatz):
    m=re.search(muster,txt);return tuple(float(x) for x in re.findall(r'-?\d*\.?\d+',m.group(1))) if m else ersatz
def blicklage():
    """Lage von Lenkrad und Spiegelglas im quadratischen Cockpitbild, aus denselben Zahlen gerechnet, mit denen gezeichnet wurde (cockpit.py)"""
    t=open(ein('cockpit.py')).read() if da('cockpit.py') else '';au=nr(t,r'AUGE_=\(([^)]*)\)',(0.,.36,1.165));ni=np.radians(nr(t,r'NICK=(-?[\d.]+)',(-7.,))[0]);ra=nr(t,r'RADMITTE=np\.array\(\[([^\]]*)\]',(0.,.945,.812));sp=nr(t,r'M_=np\.array\(\[([^\]]*)\]',(0,.715,1.335));ta=np.tan(np.radians(37.5))
    def p(q):d=np.array(q)-np.array(au);z=d[1]*np.cos(ni)+d[2]*np.sin(ni);y=-d[1]*np.sin(ni)+d[2]*np.cos(ni);return .5+d[0]/z/ta/2,.5-y/z/ta/2,z
    x,y,z=p(ra);mx,_,mz=p((sp[0],sp[1]-.0052,sp[2]));o=p((0,sp[1]-.0052-.029*.258,sp[2]+.029))[1];u=p((0,sp[1]-.0052+.029*.258,sp[2]-.029))[1];return dict(rad=[float(x),float(1-y),.98],r=float(.180/z/ta/2),spiegel=[float(mx),float(1-(o+u)/2),float(.101/mz/ta/2),float((u-o)/2)])
def ck():
    for n in('innen_tag','innen_nacht','rad_tag','rad_nacht'):
        if da('ck',n+'.exr'):im,a,_=lies(ein('ck',n+'.exr'));webp(rgba(im,a,1280),86,88,n+'.webp')
def fz():
    """Alle Fahrzeuge aus fz/<name>.npz in eine Datei: Kopflänge (u32), JSON, Rohdaten; gzip"""
    kopf={'fz':{},'rund':RUND,**blicklage()};roh=bytearray()
    def leg(b):
        while len(roh)%4:roh.append(0)
        o=len(roh);roh.extend(b);return [o,len(b)]
    for p in sorted(glob.glob(ein('fz','*.npz'))):
        n=os.path.basename(p)[:-4];t=ein('fz',n+'.npy');s=ein('fz','s_%s.png'%n)
        if not(os.path.exists(t) and os.path.exists(s)):print('unvollständig',n);continue
        try:Z=np.load(p);v,i,l=Z['v'],Z['i'],float(Z['l']);T=np.load(t).astype('f4')
        except Exception as e:print('noch im Schreiben',n,e);continue
        P=np.stack([v[:,0],v[:,2],-v[:,1]],1);N=np.stack([v[:,3],v[:,5],-v[:,4]],1);lo,hi=P.min(0),P.max(0);sk=float((hi-lo).max())/65535
        px=min(1024,T.shape[0]);T=klein(T,px);st=Image.open(s).convert('RGBA');a=np.array(st)[...,3];b=256;h=int(round(b*(l+6)/12));a=cv2.resize(a,(b,h),interpolation=cv2.INTER_AREA);sb=Image.fromarray(np.dstack([a,a,a]))
        kopf['fz'][n]=dict(l=l,b=float(hi[0]-lo[0]),h=float(hi[1]),n=len(P),lo=[float(x) for x in lo],sk=sk,p=leg(np.round((P-lo)/sk).astype('<u2').tobytes()),no=leg(np.clip(np.round(N*127),-127,127).astype('i1').tobytes()),uv=leg(np.clip(np.round(v[:,6:8]*65535),0,65535).astype('<u2').tobytes()),ra=leg(np.clip(np.round(v[:,8]*255),0,255).astype('u1').tobytes()),i=leg(i.astype('<u4' if len(P)>65535 else '<u2').tobytes()),t=leg(webp(Image.fromarray(kod(np.nan_to_num(T))),86)),s=leg(webp(sb,80)))
        print('  %-9s %6d Punkte %6d Dreiecke  %.1f m'%(n,len(P),len(i.ravel())//3,l))
    j=json.dumps(kopf,separators=(',',':')).encode();j+=b' '*(-len(j)%4);d=gzip.compress(struct.pack('<I',len(j))+j+bytes(roh),9,mtime=0);open(os.path.join(AUS,'fz.bin.gz'),'wb').write(d);print('fz.bin.gz            %7.0f kB'%(len(d)/1e3),', '.join(kopf['fz']),{k:kopf[k] for k in('rad','r','spiegel')})
EV=0.            # Belichtung für die Parkplatzbilder in Blenden
def anzeige(im,a=None):
    """Linear -> Bildschirm mit derselben Filmkurve wie die Filme"""
    if a is not None:im=entmal(im,a)
    b=(agx(im,EV)*255+.5).astype('u1');return Image.fromarray(b) if a is None else Image.fromarray(np.dstack([b,(np.clip(a,0,1)*255+.5).astype('u1')]),'RGBA')
def park():
    """Parkplatz aus pk/: weg_00..47 (png oder exr) oder fertiges weg.bin, herr_00..23.exr, gaggi_00..23.exr, start_g.exr, start_00..39.exr; bild.jpg, hinten.webp, michelle.mp4 werden übernommen"""
    import shutil
    m=re.search(r'MMK,MM=([\d.]+)',open(ein('park.py')).read()) if da('park.py') else None
    if m:open(ein('web','src','kamera.js'),'w').write('// Von packen_fahrt.py geschrieben: Brennweite der Kamera auf dem Parkplatz (36 mm Bildhöhe)\nexport const MM=%g;\n'%float(m.group(1)))
    L=sorted(glob.glob(ein('pk','weg_*.png'))) or sorted(glob.glob(ein('pk','weg_*.exr')))
    if len(L)==48:
        B=[webp((anzeige(lies(p)[0]) if p.endswith('exr') else Image.open(p).convert('RGB')).resize((720,1280),Image.LANCZOS),82) for p in L];open(os.path.join(AUS,'weg.bin'),'wb').write(struct.pack('<I',len(B))+b''.join(struct.pack('<I',len(b)) for b in B)+b''.join(B));print('weg.bin',len(B),'Bilder',sum(map(len,B))//1000,'kB')
    elif L:print('weg unvollständig:',len(L),'von 48')
    for n in('herr','gaggi'):
        P=[ein('pk','%s_%02d.exr'%(n,i)) for i in range(24)]
        if all(os.path.exists(p) for p in P):
            W=Image.new('RGBA',(240*8,480*3))
            for i,p in enumerate(P):im,a,_=lies(p);W.paste(anzeige(im,a).resize((240,480),Image.LANCZOS),((i%8)*240,(i//8)*480))
            webp(W,86,88,n+'.webp')
        else:print(n,'unvollständig')
    if da('pk','start_g.exr'):webp(anzeige(lies(ein('pk','start_g.exr'))[0]).resize((1024,1024),Image.LANCZOS),84,name='blick.webp')
    P=[ein('pk','start_%02d.exr'%i) for i in range(40)]
    if all(os.path.exists(p) for p in P):
        K,B=[],[]
        for p in P:
            im,a,_=lies(p);y,x=np.nonzero(a>.02)
            if len(y)<20:K.append((0,0,0,0,0));B.append(b'');continue
            f=1024/a.shape[0];x0,x1,y0,y1=max(0,x.min()-2),min(a.shape[1],x.max()+3),max(0,y.min()-2),min(a.shape[0],y.max()+3);b=webp(anzeige(im[y0:y1,x0:x1],a[y0:y1,x0:x1]),84,86);K.append((len(b),*[int(round(q*f)) for q in(x0,y0,x1-x0,y1-y0)]));B.append(b)
        open(os.path.join(AUS,'lauf.bin'),'wb').write(struct.pack('<I',len(B))+b''.join(struct.pack('<IHHHH',*k) for k in K)+b''.join(B));print('lauf.bin',len(B),'Bilder',sum(map(len,B))//1000,'kB')
    else:print('Lauf unvollständig')
    for f in('weg.bin','bild.jpg','hinten.webp','michelle.mp4'):
        if da('pk',f):shutil.copy(ein('pk',f),AUS);print(f,'übernommen')
if __name__=='__main__':
    for t in (sys.argv[1].split(',') if len(sys.argv)>1 else ['welt','fz','ck','park']):globals()[t]()
