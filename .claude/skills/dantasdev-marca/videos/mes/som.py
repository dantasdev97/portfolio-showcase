# Música, efeitos e voz provisória. Tudo gerado aqui: nada tem direitos de terceiros.
import os
import numpy as np,wave,json
S=os.path.dirname(os.path.abspath(__file__))+'/';R=44100;N=int(36*R);rng=np.random.default_rng(3);F=R/30
def T(d):return np.arange(int(d*R))/R
def filt(x,c,tipo='l'):
    X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/R);g=1/(1+(f/c)**4)
    return np.fft.irfft(X*(g if tipo=='l' else 1-g),len(x))
def ruido(d):return rng.normal(0,1,int(d*R))
M=np.zeros((N,2));FX=np.zeros((N,2));VZ=np.zeros(N)
def poe(B,q,x,g=1,p=0):
    i=int(q*F);x=x*g
    for c,k in((0,1-max(0,p)),(1,1+min(0,p))):
        j=np.arange(len(x))+i;np.add.at(B[:,c],j%N,x*k)
def env(d,a,r):t=T(d);return np.minimum(1,t/a)*np.exp(-t/r)
# efeitos
def sopro(d=.42,a=300,b=5200,inv=False):
    x=ruido(d);n=len(x);t=np.linspace(0,1,n);o=np.zeros(n);k=14
    for i in range(k):
        c=a*(b/a)**((k-1-i if inv else i)/(k-1));w=np.exp(-((t-i/(k-1))*k*.8)**2);o+=(filt(x,c*1.5)-filt(x,c*.6))*w
    return o/np.abs(o).max()*np.sin(np.pi*t)**1.4
def pop(f=620,d=.13):t=T(d);return np.sin(2*np.pi*np.cumsum(f*(1+1.1*np.exp(-t*55)))/R)*env(d,.002,.032)
def toque():t=T(.07);return filt(ruido(.07),3800)*env(.07,.0008,.007)*.9+np.sin(2*np.pi*210*t)*env(.07,.001,.018)*.8
def sino(f,d=1.1):t=T(d);return sum(np.sin(2*np.pi*f*h*t)*a*np.exp(-t*(3+2.6*h)) for h,a in((1,1),(2,.42),(3.01,.2),(4.2,.09)))*np.minimum(1,t/.003)
def bumbo(d=.34,g=1):t=T(d);return np.sin(2*np.pi*np.cumsum(47+115*np.exp(-t*34))/R)*np.exp(-t*8.5)*np.minimum(1,t/.001)*g
def estore():
    d=.76;t=T(d);x=filt(ruido(d),3400)-filt(ruido(d),350);v=np.cumsum(14+46*(t/d)**1.6)/R;return x*(.18+.82*(np.abs(np.sin(np.pi*v))**7))*(t/d)**1.1
def pancada():
    d=.95;t=T(d);m=sum(np.sin(2*np.pi*f*t+f)*np.exp(-t*k)*a for f,k,a in((68,9,1),(143,11,.55),(317,13,.3),(596,17,.22),(911,22,.16)));return m*.8+filt(ruido(d),2600)*np.exp(-t*20)*1.1
def vibra():t=T(.2);return np.sign(np.sin(2*np.pi*158*t))*.25*np.sin(np.pi*t/.2)**.5
E=[(60,sopro(.45),.28,0),(75,pop(520),.3,-.2),(82,pop(590),.3,0),(89,pop(660),.3,.2),(105,sopro(.5,200,3800),.34,0),(150-22.8,estore(),.5,0),(150,pancada(),.95,0),(166,sopro(.45),.3,0),(252,sopro(.4,250,3000,True),.3,0),(314,pancada(),.28,0),(314,sino(523.25,1.6),.13,0),(314,sino(783.99,1.6),.09,.2),(340,sopro(.5),.34,0),(383,pop(360,.2),.55,0),(383,sino(880,.9),.1,0),(389,sopro(.25),.14,0),(411,sopro(.42),.3,.2),(486,sopro(.42),.3,-.2),(467,sino(659.25,1),.17,0),(471,sino(987.77,1.1),.17,0),(540,sino(783.99,1),.19,0),(544,sino(1174.66,1.2),.17,0),(557,sopro(.5,260,4200,True),.36,0),(592,toque(),.7,0),(592,sopro(.3),.2,.3),(624,pop(700),.3,.2),(628,pop(840),.3,.3),(709,sopro(.36,300,3500,True),.28,0),(745,sopro(.42,200,6500),.42,0),(756,pancada(),.24,0),(772,sino(392,1.1),.08,0),(806,sopro(.5),.32,0),(840,sopro(.32),.22,.2),(866,sopro(.32),.22,-.2),(889,sopro(.45),.3,0),(995,pop(420,.2),.55,0),(995,sino(659.25,1.4),.15,0),(999,sino(987.77,1.5),.13,0),(1019,pop(560,.12),.22,0),(1059,sopro(.45),.3,0)]
for a in(179,192,205):E+=[(a,vibra(),.42,0),(a,pop(740),.4,0)]
for a in(434,446,458):E+=[(a,toque(),.95,0)]
for i,a in enumerate((505,517,529)):E+=[(a,pop(560+i*90),.42,-.2+.2*i)]
for a in(645,660,675,690):E+=[(a,toque(),.6,0),(a,pop(300,.1),.25,0)]
for i in range(24):E+=[(721+22*(1-(1-(i+.5)/24)**(1/3.4)),toque(),.16+.008*i,0)]
for i in range(len('perto de mim · Leiria')):
    if i%2==0:E+=[(352+i*24/21,toque(),.17,.1)]
for q,x,g,p in E:poe(FX,q,x,g,p)
# música a 120 BPM: contida até à viragem, cheia depois
nota=lambda m:440*2**((m-69)/12);AC=[(45,57,60,64),(41,57,60,65),(48,55,60,64),(43,55,59,62)]
def baixo(m,d):t=T(d);f=nota(m-12);return filt(sum(np.sin(2*np.pi*f*h*t)/h for h in(1,2,3,4)),420)*np.minimum(1,t/.006)*np.exp(-t*3.4)
def tecla(m,d=.5):t=T(d);f=nota(m);return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*2*f*t)*np.exp(-t*9)+.12*np.sin(2*np.pi*3*f*t)*np.exp(-t*14))*np.exp(-t*6.5)*np.minimum(1,t/.004)
def cama(ms,d):t=T(d);return filt(sum(np.sin(2*np.pi*nota(m)*(1+e)*t+m) for m in ms for e in(-.0018,.0017)),1500)*np.sin(np.pi*np.minimum(1,t/d))**.5
def prato(d=.05):x=ruido(d);return(x-filt(x,7200))*env(d,.001,.013)
def palma():x=ruido(.2);x=filt(x,5200)-filt(x,950);t=T(.2);return x*(np.exp(-t*24)+.6*np.exp(-np.abs(t-.012)*400))
for b in range(72):
    a=AC[(b//4)%4];c=b*15;cheio=21<=b<38 or 42<=b<48 or 50<=b<68
    if b%4==0:poe(M,c,cama([m for m in a[1:]],2.1),.035 if b<21 else .045)
    if b<17:
        poe(M,c,toque(),.2,.15);poe(M,c+7.5,toque(),.1,-.15)
        if b%2==0:poe(M,c,bumbo(),.34)
        if b%4 in(0,3):poe(M,c,baixo(a[0],.45),.12)
    elif b<21:
        if b%2==0:poe(M,c,bumbo(),.22)
    elif cheio:
        poe(M,c,bumbo(),.62);poe(M,c+7.5,prato(),.16,.2);poe(M,c+3.75,prato(),.05,-.3);poe(M,c+11.25,prato(),.06,-.3)
        if b%2==1:poe(M,c,palma(),.2)
        for k,(o,g) in enumerate(((0,.19),(7.5,.13),(11.25,.1))):poe(M,c+o,baixo(a[0]+(12 if k==2 else 0),.32),g)
        for k in range(2):poe(M,c+k*7.5+(3.75 if b%2 else 0),tecla(a[1+(b*2+k)%3]+12),.055,(-.35,.35)[k])
    else:poe(M,c,bumbo(),.5);poe(M,c,baixo(a[0],.4),.14)
sob=ruido(1.7);t=np.linspace(0,1,len(sob));poe(M,314-51,(sob-filt(sob,1800))*t**2.6,.09)
# voz
V=json.load(open(S+'voz/tempos.json'));Q=[2,78,125,173,212,259,315,349,423,499,570,592,615,645,660,675,690,722,765,813,852,902,945,997]
import subprocess
fim=[]
for i,(q,(x,d)) in enumerate(zip(Q,V)):
    w=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',S+f'voz/{i:02d}.wav','-af','highpass=f=85,equalizer=f=3200:t=q:w=1:g=3,equalizer=f=240:t=q:w=1:g=-2,acompressor=threshold=-20dB:ratio=3:attack=4:release=90:makeup=2','-ar',str(R),'-ac','1','-f','s16le','-'],capture_output=True).stdout,'<i2')/32768
    a=int(q*F);w=w*(.62/np.abs(w).max());VZ[a:a+len(w)]+=w[:N-a];fim.append((i,q,round(q+len(w)/F),x))
for a,b in zip(fim,fim[1:]):
    if a[2]>b[1]:print('voz encavalitada',a,b)
e=np.convolve(np.abs(VZ),np.ones(3000)/3000,'same');duck=1-.7*np.minimum(1,e/.06);duck=np.convolve(duck,np.ones(5000)/5000,'same')
A=M*.92*duck[:,None]+FX*.56*(1-.45*(1-duck))[:,None]+VZ[:,None]*1.3;A=np.tanh(A*1.25)/1.25;A*=.89/np.abs(A).max()
with wave.open(S+'public/som.wav','wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(R);f.writeframes((A*32767).astype('<i2').tobytes())
print('ok',len(A)/R,'rms voz',round(float(np.sqrt((VZ[VZ!=0]**2).mean())),3),'rms musica',round(float(np.sqrt(((M*1.15*duck[:,None])**2).mean())),3))
