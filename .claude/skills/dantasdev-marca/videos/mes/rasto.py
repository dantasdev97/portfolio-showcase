# Junta as posições de cada fotograma num rasto contínuo. Entre duas posições vizinhas calcula o movimento de cada
# ponto e desenha as que faltam, para não se verem cópias em degraus. Trabalha a 60 por segundo.
#   python3 -I rasto.py <f> <fm> <tab-n.json> <saída> <parte> <partes> [só estes fotogramas de 60/s…]
# <f>: posições de f a f+.5   <fm>: de f+.5 a f+1   n: quantas posições tem cada metade
import sys,json,os,glob,math
import numpy as np,cv2
P,PM,nf,O,a,b=*sys.argv[1:5],int(sys.argv[5]),int(sys.argv[6])
SO=[int(x) for x in sys.argv[7:]];cv2.setNumThreads(1);n=json.load(open(nf));N=len(n);CUT={562,585,615};PASSO=2.2;os.makedirs(O,exist_ok=True)
KY=[json.load(open(nf.replace('-n','-k'))),json.load(open(nf.replace('tab-n','tabm-k')))]
FI=[{int(p.split('-')[-1][:-5]):p for p in glob.glob(d+'/*.jpeg')} for d in(P,PM)];ini=[0]
for c in n:ini.append(ini[-1]+c)
LIN=((np.arange(256)/255.)**2.2).astype('f4');X,Y=np.meshgrid(np.arange(1080,dtype='f4'),np.arange(1920,dtype='f4'))
dis=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
Q=[cv2.IMWRITE_JPEG_QUALITY,95,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444]
ler=lambda h,k:cv2.imread(FI[h][k]);lin=lambda i:cv2.LUT(i,LIN)
def cinza(i):return cv2.resize(cv2.cvtColor(i,cv2.COLOR_BGR2GRAY),(540,960),interpolation=cv2.INTER_AREA)
def meio(A,B):
    """zona que mexe, soma (em luz linear) das posições entre A e B nessa zona, e quantas são"""
    ga,gb=cinza(A),cinza(B);m=cv2.absdiff(ga,gb)>5
    if m.sum()<20:return None,None,0
    yy,xx=np.where(m.any(1))[0],np.where(m.any(0))[0];y0,y1,x0,x1=max(0,yy[0]-24),min(960,yy[-1]+25),max(0,xx[0]-24),min(540,xx[-1]+25)
    if y1-y0<64:y0=max(0,min(y0,896));y1=y0+64
    if x1-x0<64:x0=max(0,min(x0,476));x1=x0+64
    F=dis.calc(np.ascontiguousarray(ga[y0:y1,x0:x1]),np.ascontiguousarray(gb[y0:y1,x0:x1]),None);v=np.hypot(F[...,0],F[...,1])*2;k=min(14,math.ceil(float(np.percentile(v[m[y0:y1,x0:x1]],97))/PASSO)-1)
    if k<1:return None,None,0
    z=np.s_[y0*2:y1*2,x0*2:x1*2];F=cv2.resize(F,((x1-x0)*2,(y1-y0)*2))*2;fx,fy=F[...,0],F[...,1];a,b=A[z],B[z];h,w=a.shape[:2];x,y=X[:h,:w],Y[:h,:w];s=np.zeros((h,w,3),'f4')
    for j in range(1,k+1):
        t=j/(k+1);p=cv2.remap(a,x-t*fx,y-t*fy,1,borderMode=cv2.BORDER_REPLICATE);q=cv2.remap(b,x+(1-t)*fx,y+(1-t)*fy,1,borderMode=cv2.BORDER_REPLICATE)
        cv2.accumulate(lin(cv2.addWeighted(p,1-t,q,t,0)),s)
    return z,s,k
def faz(g):
    f,h=g//2,g%2;c=n[f];o=f'{O}/{g:05d}.jpeg'
    if c==1:cv2.imwrite(o,ler(h,ini[f]),Q);return
    J=range(ini[f],ini[f]+c);y=KY[h]
    if y[J[0]]:J=[i for i in J if i==J[0] or y[i]!=y[i-1]]  # nas cenas 3D, posições com a mesma imagem davam contorno duplo
    I=[ler(h,i) for i in J];seg=None
    if not(h and (f+1 in CUT or f==N-1)):seg=ler(1,ini[f]) if h==0 else ler(0,ini[f+1])
    S,w=0,0;L=I+([seg] if seg is not None else [])
    for k in range(len(L)-1):
        z,s,m=meio(L[k],L[k+1]);e=(lin(L[k])+lin(L[k+1]))*.5
        if m:e[z]=(e[z]+s)*(1/(m+1))
        S=S+e;w+=1
    cv2.imwrite(o,(np.clip(S/w,0,1)**(1/2.2)*255+.5).astype('u1'),Q)
for g in SO or range(a,2*N,b):faz(g)
