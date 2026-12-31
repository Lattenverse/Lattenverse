# Das Auto: «Car Concept» (DGG/Khronos, CC BY 4.0, nach einem CC0-Modell von Unity Fan), ohne Logos
import sys,os;sys.path[:0]=['../bruch']
from welt import *
import welt as W
from mathutils import Matrix,Vector
def laden(lack=(.42,.012,.018),pfad='./q/car.glb'):
    vor=set(bpy.data.objects);bpy.ops.preferences.addon_enable(module='io_scene_gltf2');bpy.ops.import_scene.gltf(filepath=pfad);neu=[o for o in bpy.data.objects if o not in vor];return neu
if __name__=='__main__':
    W.neu(640,400,16);o=laden();print(len(o));import collections
    lo=np.full(3,1e9);hi=-lo
    for q in o:
        if q.type=='MESH':
            for c in q.bound_box:p=q.matrix_world@Vector(c);lo=np.minimum(lo,p);hi=np.maximum(hi,p)
    print('Masse',lo.round(2),hi.round(2));sonne(35,215);netz('b',[(-30,-30,0),(30,-30,0),(30,30,0),(-30,30,0)],[(0,1,2,3)],M('g').fertig(Base_Color=(.12,.12,.12),Roughness=.7))
    kamera((3.6,-5.2,1.7),(0,0,.55),50);bild('a1.png');kamera((-2.5,5.8,1.5),(0,0,.6),50);bild('a2.png')
