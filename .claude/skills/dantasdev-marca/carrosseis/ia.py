# Gera ia.html. Depois: node exportar.cjs ia.html <pasta-de-saída>
from pathlib import Path
AQUI=Path(__file__).resolve().parent
import math,random
K,L,G='#0b0f0d','#e6ece9','#00e660'
random.seed(7);CY=1205;P=30;bars=[]
# cor da onda e cor que inunda, por slide
fg=[G,K,K,'#00c853',G];inunda=[L,G,L,K,None]
for i in range(180):
    x=i*P;s=x//1080;d=(s+1)*1080-x-P/2;u=x%1080
    v=abs(math.sin(x/170)*math.sin(x/57+1))**.7
    amp=10+(58 if s!=2 else 44)*v*random.uniform(.65,1.1)
    if s==4:
        if u>850:continue
        amp*=.75
    w=13
    if inunda[s]:
        t=max(0,1-d/230)
        if t>0:
            amp=amp+1650*t**3.4;w=13+(P-13)*t**2.2
            if d<P: bars.append((x+2,1600,P+4,inunda[s]));continue
            bars.append((x+(P-w)/2,amp,w,inunda[s] if t>.12 else fg[s]));continue
    bars.append((x+(P-w)/2,amp,w,fg[s]))
R=''.join(f'<rect x="{x:.1f}" y="{CY-a:.0f}" width="{w:.1f}" height="{2*a:.0f}" rx="{min(w/2,6.5):.1f}" fill="{c}"/>' for x,a,w,c in bars)
t=lambda x,y,s,txt,c='',i='':f'<div class="t {c}" style="left:{x}px;top:{y}px;font-size:{s}px;{i}">{txt}</div>'
risco=lambda x,y,w:f'<svg style="left:{x}px;top:{y}px" width="{w}" height="40" viewBox="0 0 {w} 40"><path d="M8 26C{w*.3:.0f} 8 {w*.6:.0f} 34 {w-8} 12" fill="none" stroke="{G}" stroke-width="15" stroke-linecap="round"/></svg>'
bg=''.join(f'<div style="left:{i*1080}px;top:0;width:1080px;height:1350px;background:{c}"></div>' for i,c in enumerate((K,L,G,L,K)))
H=[bg,'<img src="pecas/voz.jpg" style="left:0;top:0;width:1080px"><div style="left:0;top:430px;width:1080px;height:371px;background:linear-gradient(#0b0f0d00,#0b0f0dcc 62%,#0b0f0d)"></div>',
 f'<svg style="left:0;top:0" width="5400" height="1350">{R}</svg>',
 t(60,72,60,'“Que empresa<br>me recomenda?”','k'),t(56,812,124,'A IA conhece<br>o seu negócio?','w'),
 t(1136,70,114,'A IA lê o código,<br>não o design.','k'),'<div style="left:1080px;top:296px;width:1000px;height:620px;overflow:hidden"><img src="pecas/mao-robotica.webp" style="position:absolute;left:-262px;top:0;width:872px"></div>',
 t(1136,890,78,'&lt;h1&gt;<u>O que faz</u>&lt;/h1&gt;','k m'),t(1138,1012,54,'Escreva em texto, não em imagens.','c','letter-spacing:-.03em'),
 t(2216,70,108,'Ainda vai a tempo.','k'),
 *[t(2220,y,s,f'{a} <span>{n}</span>','k') for y,s,a,n in ((262,50,'1998','Google'),(336,76,'2010','Instagram'),(440,116,'2022','ChatGPT'))],
 t(2196,592,470,'Hoje','k hj'),
 t(3296,70,124,'Três erros que<br>escondem o site.','k'),
 t(3298,410,98,'Texto em imagens','c r'),t(3298,530,98,'Frases vagas','c r'),t(3298,650,98,'Páginas lentas','c r'),
 t(3292,846,148,'Seja claro.','k','letter-spacing:-.055em'),
 t(4376,70,128,'Faça o teste<br>agora mesmo.','w'),
 *[t(4380,450+i*116,68,f'<b>{i+1}</b>{x}','w l') for i,x in enumerate(('Abra o ChatGPT','Pergunte pela sua empresa','Veja se a resposta está certa'))],
 t(4376,944,98,'Conte-me o resultado','g'),
 f'<svg style="left:5206px;top:{CY-67}px" width="134" height="134" viewBox="0 0 134 134"><circle cx="67" cy="67" r="67" fill="{G}"/><path d="M67 98V38M41 63l26-26 26 26" fill="none" stroke="{K}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>']
CSS=f'''@font-face{{font-family:GM;src:url(pecas/geist-mono-500.woff2)}}.t.m{{font-family:GM;letter-spacing:-.03em}}.m u{{padding:.04em 0 .08em!important;margin:0!important}}.l b{{font-weight:600;color:#00e660;margin-right:30px}}@font-face{{font-family:FD;src:url(pecas/funnel-display.woff2);font-weight:300 800}}*{{margin:0;box-sizing:border-box}}body{{width:5400px;height:1350px;position:relative;overflow:hidden}}body>*{{position:absolute}}
.t{{font-family:FD;font-weight:500;line-height:1.02;letter-spacing:-.045em;white-space:nowrap}}.k{{color:{K}}}.w{{color:#fff}}.g{{color:{G}}}.c{{color:#59665f}}.l{{letter-spacing:-.03em;font-weight:400}}
u{{text-decoration:none;background:{G};padding:0 .1em .03em;margin-left:-.02em}}.hj{{font-weight:600;letter-spacing:-.07em;line-height:1}}.t small{{font-size:40px;letter-spacing:-.02em}}.t span{{font-weight:400}}'''
open(AQUI/'ia.html','w').write(f'<meta charset=utf8><style>{CSS}</style><body>{"".join(H)}</body>')
