import os;ORT=os.path.dirname(os.path.abspath(__file__))+'/'
import numpy as np,time
t=time.time()
import pyreadr
r=pyreadr.read_r(ORT+'sdc/inst/extdata/srtm3_che_1arc.rda')
for k,v in r.items():
    print(k,v.shape,list(v.columns),v.dtypes.tolist());d=v
print(d.head(3),time.time()-t)
c=d.columns
la=d[c[1]].values;lo=d[c[0]].values;h=d[c[2]].values
m=(la>46.86)&(la<47.14)&(lo>8.02)&(lo<8.62);la=la[m];lo=lo[m];h=h[m]
x=np.round((lo-lo.min())*3600).astype(int);y=np.round((la-la.min())*3600).astype(int)
A=np.full((y.max()+1,x.max()+1),np.nan,np.float32);A[y,x]=h
print(A.shape,np.isnan(A).mean(),np.nanmin(A),np.nanmax(A));np.savez(ORT+'dem.npz',A=A,lat0=la.min(),lon0=lo.min())
for n,(a,b) in {'Pilatus Tomlishorn':(46.9694,8.2424),'Esel':(46.9786,8.2553),'Luzern':(47.0520,8.3060),'Stanserhorn':(46.9297,8.3403),'Buergenstock':(47.0003,8.3930)}.items():
    i=int(round((a-la.min())*3600));j=int(round((b-lo.min())*3600));print(n,np.nanmax(A[i-6:i+7,j-6:j+7]))
