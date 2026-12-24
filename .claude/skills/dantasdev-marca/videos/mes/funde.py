# Junta as posições de cada fotograma em luz linear: python3 -I funde.py <imagens> <tabela-n.json> <saída> <parte> <partes>
import sys,json,os,glob
import numpy as np;from PIL import Image
P,nf,O,a,b=sys.argv[1],sys.argv[2],sys.argv[3],int(sys.argv[4]),int(sys.argv[5]);n=json.load(open(nf));os.makedirs(O,exist_ok=True)
G=(np.arange(256)/255.)**2.2;G=G.astype('f4');F={int(p.split('-')[-1][:-5]):p for d in P.split(',') for p in glob.glob(d+'/*.jpeg')};i=0
import shutil
for f,c in enumerate(n):
    if f%b==a:
        o=f'{O}/{f:04d}.jpeg'
        if c==1:shutil.copy(F[i],o)
        else:
            s=sum(G[np.asarray(Image.open(F[i+k]).convert('RGB'))] for k in range(c))/c;Image.fromarray((s**(1/2.2)*255+.5).astype('u1')).save(o,quality=95,subsampling=0)
    i+=c
