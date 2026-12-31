import sys;from fall import *
# Tiefe der unbewegten Umgebung (ohne Brocken)
W.neu(576,1024,1);W.S.view_layers[0].use_pass_z=True;O=bau(wandobj=False,baeume=True,kies=True,halde=True,gras=True);mf=O['fels'];NA=np.load('narbe.npz');nx,nz=int(NA['nx']),int(NA['nz']);netz('narbe',NA['V'],gitter(nz,nx),mf,False,attr={'ruh':NA['V'],'spalt':NA['sp'],'nr':NA['nr'],'frisch':NA['fr']});BO.sockel(mf)
sonne(30,238);kamera(KAM,ZIEL,MM);tiefenbild('ruhtiefe.exr')
