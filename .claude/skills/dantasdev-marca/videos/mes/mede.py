# Decide quantas posições intermédias cada fotograma precisa para o desfoque de movimento
import sys,glob,json,os
import numpy as np;from PIL import Image
LIM=lambda m:1 if m<12 else 3 if m<40 else 5 if m<80 else 7
P,O=sys.argv[1],sys.argv[2];L=sorted(glob.glob(P+'/*.jpeg'),key=lambda p:int(p.split('-')[-1][:-5]));N=len(L)
A=[np.asarray(Image.open(p).convert('L').resize((108,192),1),'f4') for p in L];CUT={562,585,615}
def d(a,b):x=np.abs(a-b)[:192,:108].reshape(16,12,9,12).mean((1,3));return float(x.max())
D=[d(A[i],A[(i+1)%N]) for i in range(N)];n=[]
for i in range(N):
    a=D[i] if (i+1) not in CUT else 0;b=D[i-1] if i not in CUT else 0;m=max(a,b) if min(a,b)>0 else max(a,b)
    n.append(LIM(m))
T=[(i+.5*k/c) for i,c in enumerate(n) for k in range(c)]
json.dump(T,open(O,'w'));json.dump(n,open(O.replace('.json','-n.json'),'w'));print(N,'fotogramas,',len(T),'imagens',{c:n.count(c) for c in(1,3,5,7)})
print('percentis',[round(float(np.percentile(D,p)),1) for p in(10,25,40,50,60,75,90)])
