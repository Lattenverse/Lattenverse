# Lattenschwester am Bettende, im selben Zimmer und Licht wie das Panorama
import sys,os;from spital import *
import welt as W,schwester as SW,schwester_zeit as SF
A=sys.argv;os.makedirs('schw',exist_ok=True);W.neu(SF.BW,SF.BH,int(A[2]));zimmer();licht();c=W.S.cycles;c.max_bounces=5;c.diffuse_bounces=3;c.glossy_bounces=2;c.transmission_bounces=5;c.sample_clamp_indirect=2.5
s=SW.Schwester();a,n=math.radians(SF.PS),math.radians(SF.PN);kamera((0,0,1.14),Vector((0,0,1.14))+Vector((math.sin(a),math.cos(a)*math.cos(n),math.cos(a)*math.sin(n))),SF.PMM);R_=W.S.render;R_.use_border=True;R_.use_crop_to_border=False;R_.border_min_x,R_.border_max_x,R_.border_min_y,R_.border_max_y=SF.RAND
g=lambda a,b,x:float(glatt(a,b,np.array([float(x)]))[0])
for f in eval(A[1]):
    p='schw/%03d.exr'%f
    if os.path.exists(p):continue
    t=(f-SF.F0)/24;s.stell(t+.4,SF.ORT,.27,heb=.15+.85*g(152,172,f),nick=g(170,178,f)*(1-g(184,194,f)),zu=max(0.,1-min(abs(f-q) for q in(120,164,206))/3.2),ziel=(.03*math.sin(f*.09),0,1.14+.02*math.sin(f*.13)));bild(p,True)
