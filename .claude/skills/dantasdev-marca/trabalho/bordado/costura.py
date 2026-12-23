"""Costura: tecido, bordado, pesponto, botões e agulha desenhados em numpy. Tudo em px do post (1080x1350), a 2x."""
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as N
E = 2
def rgb(h): h=h.lstrip('#'); return np.array([int(h[i:i+2],16) for i in (0,2,4)],np.float32)/255
def ruido(f, s, seed):
    a=N.gaussian_filter(np.random.default_rng(seed).standard_normal(f).astype(np.float32),s,mode='wrap'); return a/a.std()
class Pano:
    def __init__(p, cor, x0=0, seed=1, w=1080, h=1350):
        p.w,p.h,p.x0=w*E,h*E,x0; f=(p.h,p.w); y,x=np.mgrid[:p.h,:p.w].astype(np.float32)
        # musselina: rugas verticais irregulares + quadrícula do ponto + trama
        r=ruido(f,(30,9),seed)*.9+ruido(f,(12,14),seed+1)*.7+ruido(f,(70,70),seed+2)*2.2
        gy,gx=np.gradient(N.gaussian_filter(r,2)); luz=np.clip(-(gx*.8+gy*1.1)*.42,-.075,.06)
        trama=(np.sin(x*2*np.pi/5)*np.sin(y*2*np.pi/5))*.045+ruido(f,(.6,3),seed+3)*.008+ruido(f,(3,.6),seed+4)*.008
        q=22*E; dx,dy=ruido(f,30,seed+5)*3,ruido(f,30,seed+6)*3
        ponto=np.exp(-((np.minimum((x+dx)%q,q-(x+dx)%q)**2+np.minimum((y+dy)%q,q-(y+dy)%q)**2)/16))*.13
        p.a=np.clip(rgb(cor)[None,None]*(1+luz+trama-ponto)[...,None],0,1)
    def sombra(p, m, dx, dy, s, o):
        k=N.shift(N.gaussian_filter(m,s*E/2),(dy*E,dx*E),order=0); p.a*=(1-o*k)[...,None]
    def _cola(p, X, Y, c, m):
        h,w=m.shape; x0,y0=max(X,0),max(Y,0); x1,y1=min(X+w,p.w),min(Y+h,p.h)
        if x1<=x0 or y1<=y0: return
        s=np.s_[y0-Y:y1-Y,x0-X:x1-X]; k=m[s][...,None]; t=p.a[y0:y1,x0:x1]; t[:]=t*(1-k)+np.clip(c[s],0,1)*k
    def _somb(p, X, Y, m, dx, dy, s, o):
        b=int(s*E*2); k=N.gaussian_filter(np.pad(m,b),s*E/2)*o; p._cola(int(X-b+dx*E),int(Y-b+dy*E),np.zeros(k.shape+(3,),np.float32),k)
    def bordado(p, m, x, y, cor, seed=3, ang=None):
        """m: máscara 0..1 a 2x. Fios atravessam o traço, como no ponto cheio."""
        X,Y=int(x*E),int(y*E); m=np.pad(m,12); X-=12; Y-=12
        j=ruido(m.shape,1.2,seed)*1.3; yy,xx=np.mgrid[:m.shape[0],:m.shape[1]].astype(np.float32)
        m=N.map_coordinates(m,[yy+j,xx+ruido(m.shape,1.2,seed+1)*1.3],order=1); d=N.distance_transform_edt(m>.5).astype(np.float32)
        gy,gx=np.gradient(N.gaussian_filter(d,2)); cc,ss=N.gaussian_filter(gx*gx-gy*gy,9),N.gaussian_filter(2*gx*gy,9); t=.5*np.arctan2(ss,cc)+.22
        t=t if ang is None else np.full_like(t,ang); vx,vy=np.cos(t),np.sin(t); n=np.random.default_rng(seed).standard_normal(m.shape).astype(np.float32); n=N.gaussian_filter(n,.75); L=np.zeros_like(n)
        for sg in (1,-1):
            px,py,ox,oy=xx.copy(),yy.copy(),vx*sg,vy*sg
            for _ in range(15):
                L+=N.map_coordinates(n,[py,px],order=1,mode='nearest'); ax=N.map_coordinates(vx,[py,px],order=0,mode='nearest'); ay=N.map_coordinates(vy,[py,px],order=0,mode='nearest')
                f=np.where(ax*ox+ay*oy<0,-1,1); ox,oy=ax*f,ay*f; px+=ox*1.6; py+=oy*1.6
        L/=L[m>.5].std(); R=11*E/2; h=np.sqrt(np.clip(1-(1-np.clip(d/R,0,1))**2,0,1)); hy,hx=np.gradient(N.gaussian_filter(h*R,1.5))
        luz=.90+np.clip(-(hx*.55+hy*.85),-.7,.7)*.42+L*.085; c=rgb(cor)[None,None]*luz[...,None]+np.clip(L-1.1,0,2)[...,None]*.05
        k=N.gaussian_filter((m>.5).astype(np.float32),.7); p._somb(X,Y,k,2,4,6,.42); p._somb(X,Y,k,0,1,2,.35); p._cola(X,Y,c,k)
    def letras(p, t, fonte, tam, x, y, cor, esp=0, seed=3):
        """Devolve o centro de cada letra. y é a linha de base."""
        f=ImageFont.truetype(fonte,int(tam*E)); W=int(f.getlength(t)+esp*E*len(t)+tam*E); a=Image.new('L',(W,int(tam*E*1.7)),0); d=ImageDraw.Draw(a); o=int(tam*E*.2); cx=o; r=[]
        for i,ch in enumerate(t):
            w=f.getlength(t[:i+1])-f.getlength(t[:i]); d.text((cx,int(tam*E*1.2)),ch,font=f,fill=255,anchor='ls'); r.append(x+(cx-o+w/2)/E); cx+=w+esp*E
        p.bordado(np.asarray(a,np.float32)/255,x-o/E,y-tam*1.2,cor,seed); return r,x+(cx-o)/E
    def circulo(p, x, y, r, cor, seed=5):
        R=int(r*E)+8; yy,xx=np.mgrid[-R:R+1,-R:R+1]; p.bordado(np.clip(r*E-np.hypot(xx,yy)+.5,0,1).astype(np.float32),x-R/E,y-R/E,cor,seed,ang=-.5)
    def pesponto(p, pts, cor, ponto=40, folga=20, esp=11, fase=0):
        q=curva(pts); s=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))]; g=lambda t:np.array([np.interp(t,s,q[:,0]),np.interp(t,s,q[:,1])])
        t=-fase
        while t+ponto<s[-1]:
            if t>=0:
                a,b=g(t),g(t+ponto)
                if max(a[0],b[0])>p.x0-60 and min(a[0],b[0])<p.x0+p.w/E+60: p._ponto(a,b,rgb(cor),esp)
            t+=ponto+folga
    def _ponto(p, a, b, c, esp):
        m=(a+b)/2-[p.x0,0]; v=b-a; L=np.hypot(*v)/2*E; r=esp/2*E; R=int(L+r+10); X,Y=int(m[0]*E)-R,int(m[1]*E)-R; yy,xx=np.mgrid[-R:R+1,-R:R+1].astype(np.float32); e=v/np.hypot(*v)
        u=xx*e[0]+yy*e[1]; w=-xx*e[1]+yy*e[0]; raio=r*(1-.22*(np.abs(u)/(L+r))**4); d=np.hypot(np.maximum(np.abs(u)-L+r*.4,0),w); k=np.clip(raio-d+.5,0,1)
        z=np.sqrt(np.clip(1-(w/raio)**2,0,1)); tor=np.sin(u*2*np.pi/(r*1.25)+w/r*2.2); lz=(-w*np.sign(e[0] if abs(e[0])>.01 else 1)/r)*.22
        luz=.62+z*.36+lz+tor*.10; p._somb(X,Y,k,2,5,6,.45)
        for f in (-1,1): # furo no tecido
            fu=np.exp(-(((u-f*(L+r*.35))/(r*.75))**2+(w/(r*.9))**2)*1.4)*.38; p._cola(X,Y,np.zeros(k.shape+(3,),np.float32),fu)
        p._cola(X,Y,c[None,None]*luz[...,None],k)
    def botao(p, x, y, r, cor, fio, rot=.3):
        R=int(r*E)+6; yy,xx=np.mgrid[-R:R+1,-R:R+1].astype(np.float32); d=np.hypot(xx,yy)/(r*E); k=np.clip((1-d)*r*E+.5,0,1); h=np.where(d>.74,np.sin(np.clip((1-d)/.26,0,1)*np.pi)*.55+.25,.25+.12*(1-d)); h=N.gaussian_filter(h*r*E*.35,2); hy,hx=np.gradient(h)
        luz=.97-np.clip(hx*.6+hy*.85,-.9,.9)*.3; c=rgb(cor)[None,None]*luz[...,None]; c+=np.clip(luz-1.13,0,1)[...,None]*1.2; X,Y=int(x*E)-R,int(y*E)-R; p._somb(X,Y,k,3,9,14,.5); p._cola(X,Y,c,k)
        f=[np.array([x+p.x0+r*.27*np.cos(rot+i*np.pi/2),y+r*.27*np.sin(rot+i*np.pi/2)]) for i in range(4)]
        p._ponto(f[0],f[2],rgb(fio),r*.15); p._ponto(f[1],f[3],rgb(fio),r*.15)
    def agulha(p, x, y, L, ang, esp=15):
        R=int(L*E/2)+20; yy,xx=np.mgrid[-R:R+1,-R:R+1].astype(np.float32); c,s=np.cos(ang),np.sin(ang); u=(xx*c+yy*s)/(L*E/2); w=-xx*s+yy*c
        r=esp/2*E*np.clip(np.where(u>.1,1-(np.clip(u-.1,0,1)/.9)**1.7,1),0.02,1)*np.where(u<-.86,np.sqrt(np.clip(1-((-.86-u)/.14)**2,0,1)),1); k=np.clip(r-np.abs(w)+.5,0,1)*(np.abs(u)<1)
        olho=(((u+.80)/.085)**2+(w/(esp*.17*E))**2)<1; k=np.where(olho,0,k); q=w/np.maximum(r,1); luz=.62+.38*np.exp(-((q+.35)/.28)**2)*1.3-.25*np.clip(q,0,1); C=np.array([.88,.9,.92],np.float32)[None,None]*luz[...,None]
        X,Y=int((x-p.x0)*E)-R,int(y*E)-R; p._somb(X,Y,k.astype(np.float32),5,12,10,.45); p._cola(X,Y,C.astype(np.float32),k.astype(np.float32))
    def foto(p, ficheiro, x, y, largura, rot=0, corte=None, luz=1.0, sombra=(6,22,38,.42)):
        """Peça recortada. x,y = centro."""
        a=Image.open(ficheiro).convert('RGBA')
        if corte: a=a.crop(corte)
        a=a.resize((int(largura*E),round(a.height*largura*E/a.width)),3)
        if rot: a=a.rotate(rot,3,expand=True)
        n=np.asarray(a,np.float32)/255; k=n[...,3]; X,Y=int(x*E-a.width/2),int(y*E-a.height/2); p._somb(X,Y,k,*sombra); p._somb(X,Y,k,2,5,8,.35); p._cola(X,Y,n[...,:3]*luz,k)
    def gravar(p, f): Image.fromarray((np.clip(p.a,0,1)*255).astype('uint8')).save(f)
def curva(pts,n=40):
    P=np.array([pts[0]]+list(pts)+[pts[-1]],float); r=[]
    for i in range(1,len(P)-2):
        t=np.linspace(0,1,n,endpoint=False)[:,None]; a,b,c,d=P[i-1:i+3]; r.append(.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t**2+(-a+3*b-3*c+d)*t**3))
    return np.vstack(r+[P[-1:]])
