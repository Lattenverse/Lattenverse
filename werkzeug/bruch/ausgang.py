# Der Weg hinaus: Eingangshalle, Schiebetüren, Sonne. Draussen wartet der Kräutermann mit Armschlinge und Bonsai
import sys;from spital import *
import welt as W
FPS=24;TB=108;AUF=(4,44)  # Bilder, in denen die Tür aufgeht
def kam(f):
    """Erst ein Schritt, dann hinaus"""
    t=f/FPS;y=1.0+.35*t+1.45*np.maximum(0,t-.9)**1.25*.86;c=2*np.pi*t*1.7;g=min(1,max(0,t-.5)/.8);return np.array([.05+.016*np.sin(c/2)*g,y,1.64+.016*np.cos(c)*g]),np.array([.10+.05*np.sin(t*1.3),20.,1.55+.25*np.sin(t*.9+1)*.6]),.4*np.sin(c/2)*g
KEY=[0,36,46,54,62,69,76,83,90,97,104,110]
def grund(f):p,z,_=kam(f);return np.array([.05,p[1],1.64]),np.array([.10,20.,1.6])
TX=.98 # halbe Öffnung
def halle(tueren=None):
    wand=M('wand2');p=pos_(wand);wm=wand.fertig(Base_Color=wand.mix(wand.rausch(p,1.3,5),(.76,.75,.71),(.82,.81,.77)),Roughness=.6,Normal=wand.bump(wand.rausch(p,240,4,.6),.3,.001));al=glattmat('alu',(.60,.61,.62),.30,1.);grau=glattmat('grau',(.10,.11,.12),.45);weiss=glattmat('weissl',(.80,.80,.78),.35)
    te=M('terrazzo');p=pos_(te);vo=te.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':46.});v2=te.n('ShaderNodeTexVoronoi',{'Vector':p,'Scale':120.});c=te.mix(te.rausch(p,2.2,5),(.42,.40,.36),(.50,.47,.42));c=te.mix(te.r(vo.outputs[0],.20,.24,1,0),c,te.mix(te.r(te.n('ShaderNodeSeparateXYZ',{0:vo.outputs[1]}).outputs[0],.45,.55),(.68,.65,.58),(.13,.12,.11)));c=te.mix(te.r(v2.outputs[0],.16,.22,.8,0),c,(.24,.21,.18));q=te.n('ShaderNodeSeparateXYZ',{0:p});fu=te.ma('MINIMUM',te.ma('PINGPONG',q.outputs[0],.6),te.ma('PINGPONG',q.outputs[1],.6));c=te.mix(te.r(fu,.0015,.003,1,0),c,(.10,.095,.09));bo=te.fertig(Base_Color=c,Roughness=te.r(te.rausch(p,5,6,.7),.3,.7,.10,.24),Specular_IOR_Level=.5)
    ho=M('eiche');p=pos_(ho);hm=ho.fertig(Base_Color=ho.mix(ho.rausch(p,14,6,.6,.7,(1,1,.10)),(.30,.17,.085),(.50,.32,.17)),Roughness=.38)
    X,H,YT=2.7,2.95,6.0
    fl=lambda n,V,m:netz(n,np.array(V,float),[(0,1,2,3)],m,False,attr={'ruh':np.array(V,float)})
    fl('bo',[(-X,-2,0),(X,-2,0),(X,YT+.1,0),(-X,YT+.1,0)],bo);fl('de',[(-X,-2,H),(X,-2,H),(X,YT,H),(-X,YT,H)],weiss);fl('hi',[(-X,-2,0),(X,-2,0),(X,-2,H),(-X,-2,H)],wm)
    quader('wl',(-X-.2,-2,0),(-X,YT,H),wm,0);quader('wr',(X,-2,0),(X+.2,YT,H),wm,0)
    for s in(-1,1):
        for i in range(8):a=-1.6+i*.95;quader('pan',(s*X-.02 if s>0 else s*X,a+.006,.12),(s*X if s>0 else s*X+.02,a+.944,2.15),hm,.003)
        quader('hand',(s*X-.09 if s>0 else s*X+.05,-1.8,.90),(s*X-.05 if s>0 else s*X+.09,YT-.6,.94),al,.015);quader('sock',(s*X-.03 if s>0 else s*X,-2,0),(s*X if s>0 else s*X+.03,YT,.10),grau,.003)
    for y in(.4,2.4,4.4):
        for x in(-1.35,1.35):zylinder('spot',(x,y,H-.012),.085,.012,leucht('sp',(1,.95,.86),7.),40);zylinder('spr',(x,y,H-.016),.105,.016,weiss,40)
    # Matte vor der Tür
    ma=M('matte');p=pos_(ma);r_=ma.r(ma.ma('PINGPONG',ma.n('ShaderNodeSeparateXYZ',{0:p}).outputs[1],.011),.003,.006);mm=ma.fertig(Base_Color=ma.mix(r_,(.012,.012,.013),ma.mix(ma.rausch(p,300,2),(.05,.05,.052),(.10,.10,.10))),Roughness=.95,Normal=ma.bump(r_,.8,.004));fl('matte',[(-1.5,4.5,.004),(1.5,4.5,.004),(1.5,YT-.12,.004),(-1.5,YT-.12,.004)],mm)
    # Glasfront: Rahmen, feste Felder, Schiebeflügel
    gl=M('scheibe');g1=gl.n('ShaderNodeBsdfTransparent',{'Color':(.93,.96,.95,1)});g2=gl.n('ShaderNodeBsdfGlossy',{'Roughness':.0,'Color':(1,1,1,1)});fr=gl.n('ShaderNodeFresnel',{'IOR':1.45});mx=gl.n('ShaderNodeMixShader',{0:fr.outputs[0]});gl.t.links.new(g1.outputs[0],mx.inputs[1]);gl.t.links.new(g2.outputs[0],mx.inputs[2]);gl.t.links.new(mx.outputs[0],gl.out.inputs[0]);gm=gl.m
    ZT=2.30
    quader('st',(-X,YT-.09,ZT),(X,YT+.09,ZT+.17),al,.006);quader('str',(-1.06,YT-.12,ZT+.02),(1.06,YT-.08,ZT+.15),grau,.01)
    for x in(-X,-2*TX-.02,-TX-.03,TX-.03,2*TX-.04,X-.06):quader('pf',(x,YT-.05,0),(x+.06,YT+.05,H),al,.005)
    for a,b in((-X,-TX),(TX,X)):fl('gf',[(a,YT,.04),(b,YT,.04),(b,YT,ZT),(a,YT,ZT)],gm);quader('gu',(a,YT-.04,0),(b,YT+.04,.07),al,.004)
    fl('go',[(-X,YT,ZT+.17),(X,YT,ZT+.17),(X,YT,H-.05),(-X,YT,H-.05)],gm);quader('gor',(-X,YT-.04,H-.06),(X,YT+.04,H),al,.004)
    # Schild
    quader('sch',(-.62,YT-1.5,2.52),(.62,YT-1.47,2.80),leucht('sg',(.015,.28,.09),1.3),.004);we=leucht('sw',(1,1,1),2.2)
    cu=bpy.data.curves.new('t','FONT');cu.body='AUSGANG';cu.size=.17;cu.align_x='CENTER';cu.align_y='CENTER';cu.space_character=1.05
    import glob;f=[p for p in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in p and ('Sans' in p or 'Inter' in p)];cu.font=bpy.data.fonts.load(f[0]) if f else cu.font;to=bpy.data.objects.new('t',cu);W.S.collection.objects.link(to);to.location=(.06,YT-1.503,2.66);to.rotation_euler=(math.radians(90),0,0);cu.materials.append(we)
    for x in(-.55,.55):zylinder('sst',(x,YT-1.485,2.80),.006,.16,al,10)
    # Pflanze in der Halle rechts, Sitzbank links
    quader('ba',(-2.45,2.2,.40),(-1.95,4.0,.46),hm,.012);[quader('bb',(-2.40,y,0),(-2.0,y+.05,.40),al,.004) for y in(2.35,3.8)]
    zylinder('topf',(2.22,4.75,0),.23,.46,grau,48,glatt=False);r=np.random.default_rng(7);V=[];F=[];T_=[];o=0
    for i in range(46):
        a=r.uniform(0,6.28);l=r.uniform(.6,1.25);t=np.linspace(0,1,14);d=np.array([np.cos(a),np.sin(a),0]);w=r.uniform(.25,.75);P=np.array([2.22,4.75,.44])+d*.05+np.outer(t**1.5*l*w*.62,d)+np.outer(l*(t-.55*w*t**2.4),[0,0,1.]);b=np.sin(np.pi*np.clip(t*.93+.05,0,1))**.7*.034;q=np.array([-d[1],d[0],0]);V.append(np.stack([P-q*b[:,None],P+[0,0,-.006],P+q*b[:,None]],1).reshape(-1,3))
        for k in range(13):
            for m_ in(0,1):F.append((o+k*3+m_,o+k*3+m_+1,o+k*3+m_+4,o+k*3+m_+3))
        T_+=[r.random()*.7]*42;o+=42
    V=np.concatenate(V);V[:,0]=np.minimum(V[:,0],2.66);netz('pfl',V,F,grasmat('palme',.05),True,attr={'ton':np.array(T_)})
    # Draussen: Platz, Beet, Hecke, Bäume, Hang
    pf=M('platten');p=pos_(pf);q=pf.n('ShaderNodeSeparateXYZ',{0:p});br=pf.n('ShaderNodeTexBrick',{'Vector':p,'Scale':1.,'Mortar Size':.006,'Brick Width':.8,'Row Height':.4,'Bias':0.},offset=.5);pc=pf.mix(pf.rausch(p,3,6),(.30,.285,.26),(.42,.40,.37));pc=pf.mix(pf.r(pf.rausch(p,60,5,.7),.35,.7,.35,0),pc,(.14,.13,.12));pm=pf.fertig(Base_Color=pf.mix(br.outputs[1],pc,(.09,.085,.075)),Roughness=.85,Normal=pf.bump(pf.ma('SUBTRACT',pf.rausch(p,90,5,.7),br.outputs[1]),.4,.004));fl('platz',[(-30,YT+.1,-.01),(30,YT+.1,-.01),(30,17,-.01),(-30,17,-.01)],pm)
    ra=M('rasen');p=pos_(ra);rm=ra.fertig(Base_Color=ra.mix(ra.rausch(p,1.4,6,.65),(.045,.085,.018),(.10,.145,.035)),Roughness=.9);gx,gy=np.meshgrid(np.linspace(-60,60,160),17+np.linspace(0,1,120)**1.6*90);P=np.stack([gx.ravel(),gy.ravel(),0*gx.ravel()],1);z=(fbm(P*.05,4)*1.3+.3)*glatt(18,50,P[:,1])+(P[:,1]-17)**1.25*.010;P[:,2]=z;netz('rasen',P,gitter(120,160),rm,True,attr={'ruh':P})
    gm2=grasmat('gr2',.12);G=[grasobj(80+i,gm2,n=90,h=.10,breit=.0035,aus=.16) for i in range(4)];n=9000;x=r.uniform(-11,11,n);y=17+r.random(n)**1.5*12;zz=(fbm(np.stack([x,y,x*0],1)*.05,4)*1.3+.3)*glatt(18,50,y)+(y-17)**1.25*.010;streu('gras2',G,np.stack([x,y,zz],1),np.stack([0*x,0*x,r.uniform(0,6.28,n)],1),r.uniform(.6,1.4,n),r.integers(0,4,n))
    mr,mn=rindenmat(),nadelmat();T=[fichtenobj(i+1,[19,23,15][i],mr,mn,.7) for i in range(3)];n=70;x=r.uniform(-48,48,n);y=r.uniform(33,85,n);k=(np.abs(x-6)>9+y*.06);x,y=x[k],y[k];n=len(x);zz=(fbm(np.stack([x,y,x*0],1)*.05,4)*1.3+.3)*glatt(18,50,y)+(y-17)**1.25*.010;streu('wald',T,np.stack([x,y,zz-.2],1),np.stack([r.normal(0,.03,n),r.normal(0,.03,n),r.uniform(0,6.28,n)],1),r.uniform(.5,1.0,n),r.integers(0,3,n))
    # Pilatus aus dem Höhenmodell, Blick vom Spitalhügel, mit Luftdunst
    D=np.load('../silvester/dem.npz');A_=D['A'];la0,lo0=47.0585,8.2970;gi,gj=np.meshgrid(np.arange(0,A_.shape[0],2),np.arange(0,A_.shape[1],2),indexing='ij');No=(D['lat0']+gi/3600-la0)*111200;Os=(D['lon0']+gj/3600-lo0)*111320*math.cos(math.radians(47));hz=np.nan_to_num(A_[::2,::2],nan=434.)
    be=math.radians(207);y=No*math.cos(be)+Os*math.sin(be);x=-(No*math.sin(be)-Os*math.cos(be));e=np.hypot(x,y);z=hz-505-e**2/2/7.4e6;V=np.stack([x,y,z],2).reshape(-1,3)
    F=gitter(*hz.shape);k=((V[F][:,:,1]>1300)&(np.abs(V[F][:,:,0])<V[F][:,:,1]*.95)).all(1);n_=np.gradient(hz);st=np.hypot(*n_)/60;bm=M('berg');p=pos_(bm);h_=bm.at('hoch');s_=bm.at('steil');d_=bm.at('weit');c=bm.mix(bm.rausch(p,.0040,6,.65),(.020,.042,.018),(.060,.095,.030));c=bm.mix(bm.r(s_,.75,1.15),c,(.26,.25,.23));c=bm.mix(bm.r(bm.ma('ADD',h_,bm.ma('MULTIPLY',bm.rausch(p,.003,5),500.)),1700.,2100.),c,(.30,.29,.25));c=bm.mix(bm.r(d_,1500.,15000.,.45,.80,False),c,(.0,.0,.0));bm.fertig(Base_Color=c,Roughness=1.,Specular_IOR_Level=0.,Emission_Color=(.34,.48,.66,1),Emission_Strength=bm.r(d_,1500.,15000.,.10,.78,False))
    netz('berg',V,F[k],bm.m,True,attr={'ruh':V,'hoch':hz.ravel(),'steil':st.ravel(),'weit':e.ravel()})
    return al,gm,YT,ZT
def fluegel(al,gm,YT,ZT,u):
    """Schiebeflügel, u = 0 zu, 1 offen"""
    o=[]
    for s in(-1,1):
        x0=(s*TX*u) if s>0 else (s*TX*u-TX);x1=x0+TX;y=YT-.07
        V=np.array([(x0,y,.05),(x1,y,.05),(x1,y,ZT-.02),(x0,y,ZT-.02)],float);o.append(netz('sg',V,[(0,1,2,3)],gm,False,attr={'ruh':V}))
        for a,b in(((x0,y-.02,.02),(x0+.045,y+.02,ZT-.02)),((x1-.045,y-.02,.02),(x1,y+.02,ZT-.02)),((x0,y-.02,.02),(x1,y+.02,.11)),((x0,y-.02,ZT-.07),(x1,y+.02,ZT-.02))):o.append(quader('sr',a,b,al,0))
        for i in range(9):  # Streifen auf dem Glas
            a=x0+.08+i*.095;o.append(quader('sm',(a,y-.003,1.42),(a+.05,y-.002,1.47),bpy.data.materials['weissl'],0))
    return o
def licht2():
    sonne(39,327,11.,1.25,.55);W.S.objects['sonne'].name='s'
MANN=(.55,10.2)
if __name__=='__main__':
    A=sys.argv;os.makedirs('aus',exist_ok=True);w,h,spp=int(A[2]),int(A[3]),int(A[4]);W.neu(w,h,spp);c=W.S.cycles
    def gut():c.max_bounces=6;c.diffuse_bounces=3;c.glossy_bounces=3;c.transmission_bounces=4;c.transparent_max_bounces=10;c.sample_clamp_indirect=2.5
    if A[1] in('ort','test'):
        q=halle();licht2();gut();por=bpy.data.lights.new('fen','AREA');por.shape='RECTANGLE';por.size=5.2;por.size_y=2.8;por.energy=150;por.color=(.86,.93,1.);o=bpy.data.objects.new('fen',por);W.S.collection.objects.link(o);o.location=(0,6.25,1.5);o.rotation_euler=(math.radians(-90),0,0);o.visible_camera=False;o.visible_glossy=False
        if A[1]=='test':
            fluegel(*q,.35)
            for f in eval(A[5]):a,b=grund(f);kamera(a,b,24);bild('aus/test%03d.exr'%f,True)
        else:
            a,b=grund(0)
            fl_=fluegel(*q,1.)
            for f in KEY:
                p='aus/k%03d.exr'%f
                if os.path.exists(p):continue
                a,b=grund(f);kamera(a,b,22);bild(p,True);gl_=[o for o in W.S.objects if o.name.split('.')[0] in('gf','go','sg')];[setattr(o,'hide_render',True) for o in gl_];tiefenbild(p.replace('/k','/t'));[setattr(o,'hide_render',False) for o in gl_]
            # Türbewegung: nur der Ausschnitt der Türe, Kamera steht
            a,b=grund(0);kamera(a,b,22);R_=W.S.render;R_.use_border=True;R_.use_crop_to_border=False;R_.border_min_x,R_.border_max_x,R_.border_min_y,R_.border_max_y=.16,.84,.26,.66
            for i in range(0,21):
                p='aus/d%03d.exr'%i
                if os.path.exists(p):continue
                for o in fl_:bpy.data.objects.remove(o)
                u=i/20;fl_=fluegel(*q,u*u*(3-2*u));bild(p,True)
