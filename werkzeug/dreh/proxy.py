# MakeHuman-Kernteile (Haar, Schuhe, Brauen, Zähne; CC0) auf das Basisnetz setzen
import json,numpy as np,sys
P='./quellen/mhd/proxies/'
def lade(pfad):
    d=json.load(open(P+pfad));m=d['metadata'];n=len(d['ref_vIdxs']);return d,n
def faces(d):
    f=d['faces'];i=0;F=[];UF=[];nuv=len(d['uvs'])
    while i<len(f):
        t=f[i];i+=1;q=4 if t&1 else 3;F.append(f[i:i+q]);i+=q
        if t&2:i+=1
        for k in range(nuv):
            if t&4:i+=1
        if t&8:UF.append(f[i:i+q]);i+=q
        if t&16:i+=1
        if t&32:i+=q
        if t&64:i+=1
        if t&128:i+=q
    return F,UF
def setze(d,V,V0):
    r=np.array(d['ref_vIdxs']).reshape(-1,3);w=np.array(d['weights']).reshape(-1,3);o=np.array(d['offsets']).reshape(-1,3);S=(V[r]*w[:,:,None]).sum(1)
    return S,o,r,w
if __name__=='__main__':
    import basis as B
    for p in('hair/short02/short02.json','clothes/shoes02/shoes02.json','hair/afro01/afro01.json'):
        try:
            d,n=lade(p);F,U=faces(d);S,o,r,w=setze(d,B.V0,B.V0);v=np.array(d['vertices']).reshape(-1,3);print(p,n,len(F),len(U),'v',v.min(0).round(2),v.max(0).round(2),'S',S.min(0).round(2),S.max(0).round(2),'fehler',np.abs(S+o*.1-v).mean(),np.abs(S+o*.1-v*.1).mean(),w[0]);md=d['metadata'];print({k:(str(md[k])[:60]) for k in md})
        except Exception as e:print(p,repr(e))
