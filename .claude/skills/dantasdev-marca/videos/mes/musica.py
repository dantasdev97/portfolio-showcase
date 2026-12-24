# Banda sonora do reel, só com música e efeitos: 120 batidas por minuto, 18 compassos, em anel.
# Tudo sintetizado aqui, sem amostras de terceiros.
import os
import numpy as np,wave
S=os.path.dirname(os.path.abspath(__file__))+'/';R=44100;N=36*R;F=R/30;BT=R//2;rng=np.random.default_rng(11)
T=lambda d:np.arange(int(d*R))/R
hz=lambda m:440*2**((m-69)/12)
def fil(x,lo=None,hi=None,o=4):
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/R)
    g=np.ones_like(f)
    if hi:g=g/np.sqrt(1+(f/hi)**(2*o))
    if lo:g=g*(f/lo)**o/np.sqrt(1+(f/lo)**(2*o))
    return np.fft.irfft(X*(g if x.ndim==1 else g[:,None]),len(x),axis=0)
ruido=lambda d:rng.normal(0,1,int(d*R))
def bus():return np.zeros((N,2))
def poe(B,s,x,g=1,p=0):          # s em amostras; a cauda dá a volta, para o fim ligar ao início
    if x.ndim==1:x=np.stack([x*np.sqrt((1-p)/2)*1.414,x*np.sqrt((1+p)/2)*1.414],1)
    j=(np.arange(len(x))+int(round(s)))%N;np.add.at(B,j,x*g)
b=lambda k:k*BT
f_=lambda q:q*F
# ---------- instrumentos
def bumbo():
    t=T(.42);x=np.sin(2*np.pi*np.cumsum(46+150*np.exp(-t*42)+40*np.exp(-t*300))/R)*np.exp(-t*7.5);x[:200]+=fil(ruido(.01),lo=1500)[:200]*.35*np.exp(-np.arange(200)/50);return np.tanh(x*1.7)*.9*np.minimum(1,(t[::-1])/.03)
def palma():
    t=T(.32);n=np.stack([fil(ruido(.32),lo=900,hi=7500) for _ in(0,1)],1);e=sum(np.where(t>=a,np.exp(-(t-a)*170),0) for a in(0,.011,.022))*.6+np.where(t>=.03,np.exp(-(t-.03)*17),0);return n*e[:,None]*.5
def prato(d=.05,k=75):t=T(d);return fil(ruido(d),lo=7800)*np.exp(-t*k)*np.minimum(1,t/.0008)
def serra(f,d,lim,amort=0):
    t=T(d);o=np.zeros(len(t));h=1
    while f*h<lim:o+=np.sin(2*np.pi*f*h*t+h*.7)/h*(np.exp(-t*amort*h) if amort else 1);h+=1
    return o
def beliscar(m,d=.42,br=5200,am=2.3):t=T(d);x=serra(hz(m),d,br,am)+.5*serra(hz(m)*1.004,d,br,am);return x*np.exp(-t*7)*np.minimum(1,t/.002)*np.minimum(1,t[::-1]/.03)*.55
def baixo(m,d=.22,br=900):t=T(d);f=hz(m);x=np.sin(2*np.pi*f*t)*1.0+.55*fil(serra(f,d,4000),hi=br,o=2);return np.tanh(x*1.1)*np.minimum(1,t/.004)*np.minimum(1,t[::-1]/.025)*np.exp(-t*1.6)
def cama(ms,d,br=3200):
    t=T(d);o=np.zeros((len(t),2))
    for m in ms:
        for e,p in((-.0062,-.9),(-.0028,.55),(0,0),(.0031,-.55),(.0066,.9)):
            x=serra(hz(m)*(1+e),d,br);x=np.roll(x,int(rng.integers(0,400)));o[:,0]+=x*(1-p)/2;o[:,1]+=x*(1+p)/2
    return o/len(ms)*(np.minimum(1,t/.03)*np.minimum(1,t[::-1]/.06))[:,None]
def sino(m,d=1.5,br=1):t=T(d);f=hz(m);return sum(np.sin(2*np.pi*f*h*t)*a*np.exp(-t*k) for h,a,k in((1,1,3.4),(2,.38*br,5),(3.01,.2*br,8),(5.4,.07*br,14)))*np.minimum(1,t/.002)*np.minimum(1,t[::-1]/.05)
# ---------- harmonia: um acorde por compasso
AC={'Am':(45,57,60,64,69),'F':(41,57,60,65,69),'C':(48,55,60,64,67),'G':(43,55,59,62,67),'Fj':(41,57,60,64,69),'Gs':(43,55,60,62,67)}
CO=['Am','F','Am','F','Gs','Am','F','C','G','F','G','Gs','C','G','Am','F','Fj','Gs']
K,DR,BX,PD,PL,LD,FX,ESC=(bus() for _ in range(8))
bk,pl,ch=bumbo(),palma(),prato()
def bate(k,g=1):poe(K,b(k),bk,g);BAT.append(k)
BAT=[]
# 1 · tensão (compassos 0–2): passos abafados e um relógio
arp=(1,3,2,4,3,2,4,3)
for k in range(0,10):
    a=AC[CO[k//4]]
    for j in(0,.5):poe(PL,b(k+j),beliscar(a[arp[int((k+j)*2)%8]]+12,.34,2600,3.2),.17 if j else .24,.35*(-1)**int((k+j)*2))
    if k%2==0:bate(k,.55)
    if k%4 in(0,2.5,3):poe(BX,b(k),baixo(a[0],.4,420),.34)
    poe(DR,b(k+.5),prato(.03,120),.09,.3)
for c in(0,1,2):poe(PD,b(c*4),cama(AC[CO[c]][1:4],2 if c<2 else 1.0,1100),.1)
# 2 · a porta fechou (batidas 10–17,5): tudo do outro lado da parede
for c,d in((2.5,1.0),(3,2.0)):poe(ESC,b(c*4),cama([m-12 for m in AC[CO[int(c)]][1:4]],d,420),.3)
for k in(12,14,16):poe(ESC,b(k),fil(bk,hi=150),.34)
poe(ESC,b(16),cama([m-12 for m in AC['Gs'][1:4]],1.5,420),.3)
# subida até à viragem, com meio tempo de silêncio antes
d=2.0;n=len(T(d));u=np.linspace(0,1,n);sb=sum(fil(ruido(d),lo=300*2**i,hi=600*2**i)*np.clip(1-np.abs(u*5-i-.4),0,1) for i in range(6));poe(FX,b(15.3),sb*u**1.6,.16)
for i,k in enumerate(np.arange(17.5,19.25,.25)):poe(PL,b(k),beliscar(67+[0,0,2,2,4,5,7][i],.2,1500+500*i,3),.12+.022*i,(-1)**i*.3)
# 3 e 5 · cheio
def cheio(de,ate,brilho,lead=None):
    for k in range(de,ate):
        a=AC[CO[k//4]];ult=k==ate-1
        bate(k,.95)
        if k%2:poe(DR,b(k),pl,.42)
        for j,g in((0,.10),(.25,.055),(.5,.2),(.75,.075)):poe(DR,b(k+j),ch if j!=.5 else prato(.13,30),g*brilho,.25 if j in(.25,.75) else -.12)
        for j,g,o in((0,.5,0),(.5,.62,0),(.75,.42,12 if k%2 else 0)):poe(BX,b(k+j),baixo(a[0]+o,.2),g)
        for j in range(4):poe(PL,b(k+j/4),beliscar(a[(1,3,2,4,2,3,1,4,3,2,4,1,2,4,3,2)[(k%4)*4+j]]+12,.3,3200+1500*brilho,2.4),(.2,.12,.17,.12)[j]*brilho,(-.5,.45,-.2,.6)[j])
    for c in range(de//4,ate//4):poe(PD,b(c*4),cama(AC[CO[c]][1:],2,2600+900*brilho),.33*brilho)
cheio(20,36,.88);cheio(48,64,1.0)
# melodia curta e cantável no segundo cheio
for k,m,g in((48,76,1),(48.75,79,.8),(49.5,76,.9),(50.5,74,.7),(51,72,.9),(52,74,1),(52.75,79,.8),(53.5,74,.9),(54.5,71,.7),(55,74,.9),(56,76,1),(56.75,81,.9),(57.5,79,.9),(58.5,76,.7),(59,72,.9),(60,77,1),(60.75,76,.8),(61.5,72,.9),(62.5,69,.7),(63,72,.8)):poe(LD,b(k),sino(m,1.1,1.2),.2*g,-.1)
for k,m,g in((28,76,.8),(29.5,74,.7),(31,72,.7),(32,74,.8),(33.5,71,.7),(35,67,.7)):poe(LD,b(k),sino(m,1.1,.8),.13*g,.15)
# 4 · «De dia. De noite. Ao fim de semana.»: três golpes, depois os quatro verbos em corrida
for k,c,g in((36,'F',1),(37.5,'F',.9),(39,'G',1)):
    a=AC[c];poe(K,b(k),bk,.95*g);poe(BX,b(k),baixo(a[0],.55),.7*g);poe(PD,b(k),cama([m+12 for m in a[1:]],.62,4200)*np.exp(-T(.62)*5)[:,None],.75*g);poe(DR,b(k),pl,.34)
for i,k in enumerate((41,41.5,42,42.5)):
    a=AC['G'];poe(K,b(k),bk,.6);poe(DR,b(k),pl,.24+.05*i);poe(PL,b(k),beliscar((67,71,74,79)[i],.5,5200,1.6),.42);poe(PL,b(k),beliscar((55,59,62,67)[i],.5,3200,1.6),.3);poe(BX,b(k),baixo(43,.2),.5)
poe(PD,b(43),cama(AC['G'][1:4],.95,1300),.13)
# o relógio: tiquetaque que aperta, subida e silêncio
for i in range(28):
    k=44+3.4*(1-(1-i/28)**1.55);poe(DR,b(k),fil(ruido(.02),lo=2500,hi=6500)*np.exp(-T(.02)*260),.2+.008*i,.3*(-1)**i)
for i in range(14):poe(PL,b(44+i/4),beliscar(67+(0,5,7,12)[i%4],.22,1400+300*i,3),.08+.011*i,(-1)**i*.4)
d=1.72;n=len(T(d));u=np.linspace(0,1,n);sb=sum(fil(ruido(d),lo=300*2**i,hi=600*2**i)*np.clip(1-np.abs(u*5-i-.3),0,1) for i in range(6));poe(FX,b(44),sb*u**1.8,.2)
poe(PD,b(44),cama(AC['Gs'][1:],1.7,2200)*np.linspace(.2,1,len(T(1.7)))[:,None]**1.5,.26)
# 6 · fecho: resolve e volta ao princípio
for k in range(64,72):
    a=AC[CO[k//4]]
    if k<68 or k%2==0:bate(k,.8 if k==64 else .6)
    if k<68 and k%2:poe(DR,b(k),pl,.24)
    for j in(0,.5):poe(PL,b(k+j),beliscar(a[arp[int((k+j)*2)%8]]+12,.36,3600-250*(k-64),2.8),.2 if j else .25,.35*(-1)**int((k+j)*2))
    poe(DR,b(k+.5),prato(.03,120),.1,.3);poe(BX,b(k),baixo(a[0],.42,600),.45 if k%2==0 else .3)
for c in(16,17):poe(PD,b(c*4),cama(AC[CO[c]][1:],2,2300-700*(c-16)),.24-.08*(c-16))
for k,m in((64,76),(64.5,79),(65,84),(66.5,81),(68,79)):poe(LD,b(k),sino(m,1.6,1),.17)
# ---------- efeitos, no fotograma exato
def sopro(d=.42,a=300,z=5200,inv=False):
    x=ruido(d);n=len(x);t=np.linspace(0,1,n);o=np.zeros(n);k=12
    for i in range(k):
        c=a*(z/a)**((k-1-i if inv else i)/(k-1));o+=fil(x,lo=c*.7,hi=c*1.4,o=2)*np.exp(-((t-i/(k-1))*k*.8)**2)
    return o/np.abs(o).max()*np.sin(np.pi*t)**1.4
def pop(f=620,d=.13):t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.1*np.exp(-t*55)))/R)*np.exp(-t/.032)*np.minimum(1,t/.002)
def toque():t=T(.08);return fil(ruido(.08),hi=4200)*np.exp(-t/.006)*np.minimum(1,t/.0006)+np.sin(2*np.pi*205*t)*np.exp(-t/.018)*.9
def estore(d):t=T(d);x=fil(ruido(d),lo=380,hi=3600);v=np.cumsum(14+48*(t/d)**1.7)/R;return x*(.14+.86*np.abs(np.sin(np.pi*v))**7)*(t/d)**1.1
def pancada(m=1):
    d=1.1;t=T(d);x=sum(np.sin(2*np.pi*f*t+f)*np.exp(-t*k)*a for f,k,a in((61,7,1.1),(68,9,.7),(143,11,.5),(317,13,.26*m),(596,17,.2*m),(911,22,.15*m)));return x*.8+fil(ruido(d),hi=2600)*np.exp(-t*20)*m
def vibra():t=T(.2);return fil(np.sign(np.sin(2*np.pi*158*t)),hi=1500)*.3*np.sin(np.pi*t/.2)**.5
def impacto():t=T(2.2);return np.sin(2*np.pi*np.cumsum(38+60*np.exp(-t*9))/R)*np.exp(-t*2.6)*.9+fil(ruido(2.2),lo=2500)*np.exp(-t*3.6)*.16
def range_():t=T(.5);return np.sin(2*np.pi*np.cumsum(740+90*np.sin(2*np.pi*2.1*t))/R)*fil(ruido(.5),hi=60)*np.sin(np.pi*t/.5)*1.5
EF=[(56,sopro(.45),.3,0),(75,pop(520),.28,-.3),(82,pop(590),.28,0),(89,pop(660),.28,.3),(103,sopro(.5,200,3800),.34,0),(127.5,estore(.75),.62,0),(150,pancada(),.95,0),(166,sopro(.4),.26,0),(225,pop(390,.2),.5,0),(251,sopro(.4,250,3000,True),.3,0),(300,impacto(),.8,0),(325,sopro(.45),.28,0),(360,pop(330,.22),.7,0),(360,sino(81,1.1),.12,0),(366,sopro(.25),.14,0),(396,sopro(.4),.26,.3),(457.5,sino(76,1.1),.17,0),(461,sino(83,1.2),.17,.1),(473,sopro(.4),.26,-.3),(510,sino(79,1),.18,0),(513.7,sino(86,1.2),.17,.1),(530,sopro(.4,260,4200),.34,0),(562,toque(),.6,0),(592.5,pop(700),.3,.3),(597,pop(840),.3,.4),(656,sopro(.32,300,3500,True),.26,0),(692,toque(),.6,0),(709,sopro(.38,250,7000),.36,0),(720,impacto(),.85,0),(733,range_(),.16,0),(770,sopro(.45),.32,0),(804,sopro(.3),.22,.4),(834,sopro(.3),.22,-.4),(864,sopro(.42),.28,0),(960,pop(400,.22),.6,0),(960,impacto(),.35,0),(978,pop(560,.12),.2,0),(1057,sopro(.45),.28,0)]
for a in(180,195,210):EF+=[(a,vibra(),.45,0),(a,pop(740),.42,.1)]
for a in(420,435,450):EF+=[(a,toque(),1.0,0)]
for i,a in enumerate((487.5,495,502.5)):EF+=[(a,pop(560+i*90),.42,-.3+.3*i)]
for i in range(0,21,2):EF+=[(334+i*19/21,toque(),.16,.15)]
for q,x,g,p in EF:poe(FX,f_(q),x,g,p)
# ---------- espaço e mistura
t=T(2.0);ir=np.stack([fil(ruido(2.0),lo=250,hi=6500)*np.exp(-t*4.2)*np.minimum(1,t/.012) for _ in(0,1)],1);IR=np.zeros((N,2));IR[:len(ir)]=ir/np.sqrt((ir**2).sum(0));cv=lambda x,h:np.fft.irfft(np.fft.rfft(x,axis=0)*np.fft.rfft(h,axis=0),N,axis=0)
rev=cv(fil(PL*.5+PD*.25+LD*.9+DR*.16+FX*.22,lo=180),IR)
def eco(x,s,g,k=3):
    o=np.zeros_like(x);y=x
    for i in range(k):y=np.roll(fil(y,lo=350,hi=4200,o=2),int(s*R),0)[:,::-1]*g;o+=y
    return o
rev+=eco(LD,.375,.42)+eco(PL,.375,.2,2)
sc=np.ones(N);
for k in BAT:
    i=int(b(k));n=int(.34*R);u=np.arange(n)/n;j=(i+np.arange(n))%N;prof=.72 if (20<=k<36 or 48<=k<64) else .3;sc[j]=np.minimum(sc[j],1-prof*(1-u)**1.7)
sc=fil(sc,hi=60,o=1)[:,None]
def ar(x,c,g):  # prateleira de agudos
    X=np.fft.rfft(x,axis=0);f=np.fft.rfftfreq(len(x),1/R);return np.fft.irfft(X*(1+(g-1)*(f/c)**2/(1+(f/c)**2))[:,None],len(x),axis=0)
m=K*.6+ar(DR,5000,2.2)*1.25+BX*.44*sc**.8+ar(PD,1800,2.6)*.62*sc+ar(PL,2200,2.8)*1.05*(.35+.65*sc)+ar(LD,2500,1.8)*1.25+ESC*.62+rev*.55*sc**.6
m[int(f_(660)):int(f_(712))]*=np.linspace(1.3,2.6,int(f_(712))-int(f_(660)))[:,None]
# silêncios: antes da viragem, e antes da placa
g=np.ones(N)
def cala(a,z,ps=.03):
    i,j=int(f_(a)),int(f_(z));r=int(ps*R);g[i:j]*=np.concatenate([np.linspace(1,0,r)**2,np.zeros(j-i-r)])
cala(290,299.7,.12);cala(712,719.7,.08)
mus=m*g[:,None];A=mus+FX*.72
A=fil(A,lo=28,o=2);A=np.tanh(A*1.05/np.percentile(np.abs(A),99.9)*.95);A=A/np.abs(A).max()*.92
wave_=lambda n,x:(lambda f:(f.setnchannels(2),f.setsampwidth(2),f.setframerate(R),f.writeframes((x*32767).astype('<i2').tobytes()),f.close()))(wave.open(S+'public/'+n,'wb'))
wave_('musica.wav',A)
E=fil(FX*.72,lo=28,o=2);wave_('efeitos.wav',np.tanh(E*1.05)/1.05*min(1,.8/np.abs(E).max()))  # para quem juntar música no Instagram
db=lambda x:round(20*np.log10(np.sqrt((x**2).mean())+1e-9),1)
for n,a,z in(('tensão',0,150),('porta fechada',150,262),('subida',262,290),('cheio 1',300,540),('golpes',540,615),('verbos',615,660),('relógio',660,712),('cheio 2',720,960),('fecho',960,1080)):
    x=A[int(f_(a)):int(f_(z))].mean(1);X=np.abs(np.fft.rfft(x))**2;f=np.fft.rfftfreq(len(x),1/R);e=[round(10*np.log10(X[(f>=l)&(f<h)].sum()/X.sum()+1e-9),1) for l,h in((25,120),(120,500),(500,2000),(2000,6000),(6000,16000))];print(f'{n:14}',db(x),'grave…agudo',*map(float,e))
print('emenda',round(float(np.abs(A[-1]-A[0]).max()),3),'pico',round(float(np.abs(A).max()),2))
