import sys;from arten import *
import dreh3d as D
os.makedirs('kl',exist_ok=True)
for i in range(25):
    p='kl/%02d.exr'%i
    if os.path.exists(p):continue
    e=D.szene(i,360,450,10)
    for o in list(e.children):
        if o.name.startswith(('teller','bohne')):o.visible_camera=False
    e.rotation_euler=(0,0,.35 if i!=17 else 0);bild(p,True,True)
