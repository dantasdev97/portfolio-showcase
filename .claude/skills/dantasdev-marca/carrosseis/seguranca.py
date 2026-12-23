# Gera seguranca.html. Depois: node exportar.cjs seguranca.html <pasta-de-saída>
# Argumento opcional: a nota do slide 5 (A ou A+)
from pathlib import Path
AQUI=Path(__file__).resolve().parent
import sys,math
NOTA=sys.argv[1] if len(sys.argv)>1 else 'A+'
K,L,G='#0b0f0d','#e6ece9','#00e660';W=6480
F=[G,L,K,L,K,L]
def cr(p):
    d=f'M{p[0][0]} {p[0][1]}'
    for i in range(len(p)-1):
        a,b,c,e=p[max(0,i-1)],p[i],p[i+1],p[min(len(p)-1,i+2)]
        d+=f'C{b[0]+(c[0]-a[0])/6:.0f} {b[1]+(c[1]-a[1])/6:.0f} {c[0]-(e[0]-b[0])/6:.0f} {c[1]-(e[1]-b[1])/6:.0f} {c[0]} {c[1]}'
    return d
T=cr([(-120,1262)]+[(x,1172 if (x//540)%2 else 1262) for x in range(540,5941,540)]+[(6350,1235)])
# campos de cor: cada um escorre por baixo do anterior
bg=f'<rect width="{W}" height="1350" fill="{F[0]}"/>'
for i in range(1,6):
    s=i*1080
    bg+=f'<path d="M{s-18} -5C{s-30} 260 {s-62} 430 {s-46} 660C{s-34} 850 {s-60} 960 {s-190} 1080C{s-330} 1200 {s-520} 1230 {s-700} 1355L{W} 1355L{W} -5Z" fill="{F[i]}"/>'
faixa=''.join(f'<path d="{cr([(x,y0+a*math.sin(x/430+f)) for x in range(-200,W+300,220)])}" fill="none" stroke="#7f8c85" stroke-opacity=".09" stroke-width="{w}"/>' for y0,a,f,w in ((560,150,0,170),(820,120,1.3,120)))
t=lambda x,y,s,txt,c='',i='':f'<div class="t {c}" style="left:{x}px;top:{y}px;font-size:{s}px;{i}">{txt}</div>'
d=lambda x,y,w,h,i='',c='',st='':f'<div class="{c}" style="left:{x}px;top:{y}px;width:{w}px;height:{h}px;{st}">{i}</div>'
MAT='-0.274459312,-0.023404919,0,-0.000141054,-0.400087585,0.461916767,0,-0.000049763,0,0,1,0,4853.5,443,0,1'
AV='<svg width="78" height="78" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4 2.800 20h18.400ZM12 10v4.500M12 17.300v.1"/></svg>'
UP='<svg width="74" height="74" viewBox="0 0 24 24" fill="none" stroke="#0b0f0d" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-6 6 6-6 6 6"/></svg>'
site='<i style="width:210px;height:44px"></i><i style="width:100px;height:44px;left:830px;background:#00e660"></i><i style="top:210px;width:640px;height:78px;background:#f4f6f4"></i><i style="top:318px;width:470px;height:78px;background:#f4f6f4"></i><i style="top:470px;width:300px;height:84px;background:#00e660"></i><i style="top:210px;left:760px;width:170px;height:344px;border-radius:30px"></i>'
H=[f'<svg style="left:0;top:0" width="{W}" height="1350">{bg}{faixa}</svg>',
 # 1
 t(56,70,148,'Quem protege<br>o seu site?','k'),
 f'<div style="left:0;top:0;transform-origin:0 0;transform:translate(60px,372px) scale(1.02) translate(-4390px,-436px)"><img src="pecas/portatil.webp" style="position:absolute;left:4390px;top:436px;width:950px"><div class="ec" style="transform:matrix3d({MAT})">{site}</div></div>',
 d(56,868,900,142,f'<b>{AV}Não seguro</b><em></em><span>oseusite.pt</span>','barra'),
 # 2
 t(1136,70,114,'A mensagem vai<br>aberta sem HTTPS.','k'),
 t(1138,376,100,'Olá, sou a Rita.','c'),t(1140,494,50,'Sem proteção, lê-se pelo caminho.','k n'),
 d(1136,610,330,176,'','tg'),t(1504,640,112,'HTTPS','k'),
 t(1136,846,100,'<s>x7#Qv9$kL2</s>','k m2'),t(1140,984,50,'Só quem a recebe consegue ler.','k n'),
 # 3
 t(2216,70,128,'A palavra-passe<br>não chega.','w'),t(2218,404,112,'rita1985','cz r'),
 *[d(2220+i*152+(22 if i>2 else 0),590,130,196,q,'otp'+(' at' if i==5 else '')) for i,q in enumerate(('4','8','2','9','1','<i></i>'))],
 t(2220,858,56,'Se descobrirem a palavra-passe,<br>ainda falta o código do telemóvel.','w n','line-height:1.16'),
 # 4
 t(3296,70,128,'O seu site tem<br>Ctrl + Z?','k'),t(3278,384,300,'Ontem','k','letter-spacing:-.07em;font-weight:600'),
 f'<svg style="left:3296px;top:706px" width="920" height="190" viewBox="0 0 920 190">'+''.join(f'<rect x="{14+i*22.2:.1f}" y="{62 if i%5 else 46}" width="7" height="{66 if i%5 else 98}" rx="3.5" fill="{G if i>=20 else K}" fill-opacity="{1 if i>=20 or i%5==0 else .3}"/>' for i in range(41))+f'<path d="M880 95H480" stroke="{G}" stroke-width="22" stroke-linecap="round"/><circle cx="462" cy="95" r="66" fill="{K}" stroke="#fff" stroke-width="12"/><path d="M478 67l-28 28 28 28" fill="none" stroke="{G}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 t(4090,872,46,'Hoje','k n'),
 t(3300,944,54,'Se algo falhar, a cópia de<br>segurança traz o site de volta.','k n','line-height:1.14'),
]
# 5 medidor
cx,cy,r=540,812,352;n=41;v=1 if NOTA=='A+' else .9;m=''
for i in range(n):
    f=i/(n-1);a=math.pi*(1-f);q=f<=v
    m+=f'<line x1="{cx+(r-66)*math.cos(a):.1f}" y1="{cy-(r-66)*math.sin(a):.1f}" x2="{cx+r*math.cos(a):.1f}" y2="{cy-r*math.sin(a):.1f}" stroke="{G if q else "#33403a"}" stroke-width="15" stroke-linecap="round" stroke-opacity="{.25+.75*f if q else 1:.2f}"/>'
H+=[t(4376,70,128,f'De D para {NOTA},<br>num site que fiz.','w'),f'<svg style="left:4320px;top:0" width="1080" height="1350">{m}</svg>',
 t(4320,550,330,NOTA,'g','width:1080px;text-align:center;font-weight:600;letter-spacing:-.06em;line-height:.86;text-indent:-.04em'),
 t(4512,836,60,'D','cz','font-weight:600'),
 t(5040,836,60,'A+','cz','font-weight:600'),t(4380,924,46,'Nota do SecurityHeaders, antes e depois.','w n'),t(4380,984,46,'RGPD: estatísticas só com consentimento.','w n'),
 # 6
 t(5456,70,136,'Faça o teste<br>agora mesmo.','k'),
 *[t(5460,420+i*108,68,f'<b>{i+1}</b>{x}','k l') for i,x in enumerate(('Abra o seu site','Olhe para o endereço','Aparece “Não seguro”?'))],
 d(5456,800,968,176,f'<span>Envie-me o link</span><u>{UP}</u>','envia'),
 f'''<svg id="tu" style="left:0;top:0" width="{W}" height="1350"><path d="{T}" fill="none" stroke="#fff" stroke-width="142" stroke-linecap="round"/><path id="tp" d="{T}" fill="none" stroke="{K}" stroke-width="118" stroke-linecap="round"/></svg>''']
CSS=f'''@font-face{{font-family:GM;src:url(pecas/geist-mono-500.woff2)}}@font-face{{font-family:FD;src:url(pecas/funnel-display.woff2);font-weight:300 800}}*{{margin:0;box-sizing:border-box}}body{{width:{W}px;height:1350px;position:relative;overflow:hidden}}body>*{{position:absolute}}
.t{{font-family:FD;font-weight:500;line-height:1.02;letter-spacing:-.045em;white-space:nowrap}}.k{{color:{K}}}.w{{color:#fff}}.g{{color:{G}}}.c{{color:#59665f}}.cz{{color:#9aa7a0}}.t.n{{font-weight:400;letter-spacing:-.028em}}.l{{letter-spacing:-.03em;font-weight:400}}.l b{{font-weight:700;margin-right:30px}}.t.m2{{font-family:GM;letter-spacing:-.03em}}
s{{text-decoration:none;background:{K};color:{G};padding:.02em .24em .08em;border-radius:.36em}}
.ec{{position:absolute;left:0;top:0;width:1000px;height:700px;transform-origin:0 0;background:{K};border-radius:26px 24px 6px 6px}}.ec i{{position:absolute;left:70px;top:66px;background:#2f3a35;border-radius:99px}}
.barra{{background:#fff;border-radius:99px;display:flex;align-items:center;padding:0 48px 0 40px;gap:30px;font:500 58px/1 FD;letter-spacing:-.03em;white-space:nowrap;box-shadow:0 26px 60px #0005}}.barra b{{display:flex;align-items:center;gap:18px;font-weight:600;color:#c62b1f}}.barra em{{width:4px;height:70px;background:#cfd8d3}}.barra span{{color:#59665f}}
.tg{{border-radius:99px;background:{G};box-shadow:inset 0 6px 18px #0002}}.tg::after{{content:"";position:absolute;right:15px;top:15px;width:146px;height:146px;border-radius:50%;background:{K}}}
.otp{{font:500 150px/180px FD;letter-spacing:-.04em;text-align:center;color:#fff;border-bottom:12px solid #46544d}}.otp.at{{border-color:{G}}}.otp i{{display:inline-block;width:9px;height:124px;border-radius:5px;background:{G};position:absolute;left:60px;top:34px}}
.envia{{background:{K};border-radius:99px;display:flex;align-items:center;justify-content:space-between;padding:0 18px 0 58px;font:500 86px/1 FD;letter-spacing:-.04em;color:#fff}}.envia u{{width:140px;height:140px;border-radius:50%;background:{G};display:grid;place-items:center}}'''
open(AQUI/'seguranca.html','w').write(f'<meta charset=utf8><style>{CSS}</style><body>{"".join(H)}</body>')
