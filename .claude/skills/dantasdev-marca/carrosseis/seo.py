# Gera seo.html. Depois: node exportar.cjs seo.html <pasta-de-saída>
from pathlib import Path
AQUI=Path(__file__).resolve().parent
K,L,G='#0b0f0d','#e6ece9','#00e660'
m=open(AQUI/'pecas/mapa.svg.txt').read();m=m[m.index('<rect'):m.index('<defs>')]
def mapa(i,c):
    s=m
    for k,v in c.items(): s=s.replace(k,v)
    return f'<svg style="left:{i*1080}px;top:0" width="1080" height="1350" viewBox="{i*1080} 0 1080 1350">{s}</svg>'
claro={}
preto={'#e9eeeb':'#1b221f','#d5ded9':'#0e1311','#d9e1dd':'#0b0f0d','#d0dad5':'#101613','#b9e6c9':'#0b2316'}
verde={'#e9eeeb':'#2bf07f','#d5ded9':'#00e660','#d9e1dd':'#00e660','#d0dad5':'#00dd5c','#b9e6c9':'#00d357'}
fundos=[mapa(i,c) for i,c in enumerate((claro,preto,claro,verde,preto))]
def rota(ps,r=70):
    d=f'M{ps[0][0]} {ps[0][1]}'
    for p,q,n in zip(ps,ps[1:],ps[2:]):
        def pt(a,b):
            l=((a[0]-b[0])**2+(a[1]-b[1])**2)**.5;k=min(r,l/2)/l;return f'{b[0]+(a[0]-b[0])*k:.0f} {b[1]+(a[1]-b[1])*k:.0f}'
        d+=f'L{pt(p,q)}Q{q[0]} {q[1]} {pt(n,q)}'
    return d+f'L{ps[-1][0]} {ps[-1][1]}'
D=rota([(813,637),(1000,637),(1000,1215),(1500,1215),(1580,1165),(1980,1165),(2060,1215),(2700,1215),(3190,1215),(3190,470),(3338,470),(3338,1215),(4100,1215),(4180,1175),(4700,1175),(4770,1215),(5230,1215)])
def camada(x,w,cor,casca):
    return f'<svg style="left:{x}px;top:0" width="{w}" height="1350" viewBox="{x} 0 {w} 1350"><path d="{D}" fill="none" stroke="{casca}" stroke-width="66" stroke-linejoin="round" stroke-linecap="round"/><path d="{D}" fill="none" stroke="{cor}" stroke-width="32" stroke-linejoin="round" stroke-linecap="round"/></svg>'
R=[camada(0,1080,G,'#fff'),camada(1080,1080,G,K),camada(2160,1080,G,'#fff'),camada(3240,1080,K,'#fff'),camada(4320,1080,G,K)]
t=lambda x,y,s,txt,c='',i='':f'<div class="t {c}" style="left:{x}px;top:{y}px;font-size:{s}px;{i}">{txt}</div>'
lupa=lambda x,y,s,c:f'<svg style="left:{x}px;top:{y}px" width="{s}" height="{s}" viewBox="0 0 24 24" fill="none" stroke="{c}" stroke-width="2.6" stroke-linecap="round"><circle cx="10.500" cy="10.500" r="7"/><path d="m21 21-5.500-5.500"/></svg>'
def pino(x,y,s,c,d): # ponta em x,y
    return f'<svg style="left:{x-s/2}px;top:{y-s}px" width="{s}" height="{s}" viewBox="0 0 24 24"><path d="M12 24s8.500-8 8.500-14.500a8.500 8.500 0 1 0-17 0C3.500 16 12 24 12 24Z" fill="{c}"/><circle cx="12" cy="9.500" r="3.300" fill="{d}"/></svg>'
H=fundos+['<img src="pecas/telemovel-mapa.jpg" style="left:0;top:0;width:1080px;-webkit-mask:linear-gradient(transparent 270px,#000 520px)">',
 '<div style="left:0;top:950px;width:1080px;height:400px;background:linear-gradient(#0b0f0d00,#0b0f0dd0 60%)"></div>',
 '<div style="left:2160px;top:0;width:1080px;height:1350px;background:#e6ece9a0"></div>']+R+[
 t(56,70,136,'O Google sabe<br>que existe?','k'),pino(813,648,190,G,K),
 lupa(60,1165,72,G),t(156,1160,76,'o que faz + cidade','w'),
 t(1136,70,108,'Procuram o que faz,<br>não o seu nome.','w'),
 t(1138,410,88,'A Minha Empresa, Lda.','cz r'),
 *[x for i,q in enumerate(('eletricista perto de mim','contabilista em Leiria','fotógrafo de casamento')) for x in (lupa(1138,634+i*140,68,G),t(1232,620+i*140,82,q,'w'))],
 t(2216,70,122,'“Início” não diz<br>nada ao Google.','k'),
 t(2220,400,56,'&lt;title&gt;','c m'),t(2208,470,210,'Início','c r'),
 t(2220,770,100,'<u>Eletricista em Leiria</u>','k'),t(2220,916,56,'&lt;/title&gt;','c m'),
 t(2220,1026,50,'O Google costuma mostrar este título.','k','letter-spacing:-.03em'),
 t(3296,70,116,'Três paragens até<br>ser encontrado.','k'),
 *[x for i,(a,b) in enumerate((('Um título por página','Diz o que faz e onde'),('Abrir depressa','Sobretudo no telemóvel'),('Contacto à vista','Um toque e falam consigo'))) for x in (f'<div class="st" style="left:{3338-50}px;top:{470+i*225-50}px">{i+1}</div>',t(3430,412+i*225,80,a,'k'),t(3432,500+i*225,48,b,'k','font-weight:400;letter-spacing:-.025em'))],
 t(4376,70,136,'Procure-se<br>no Google.','w'),
 *[t(4380,450+i*116,66,f'<b>{i+1}</b>{x}','w l') for i,x in enumerate(('Abra uma janela privada','Escreva o que faz e a cidade','Veja se aparece'))],
 t(4376,940,104,'Envie-me o seu site','g'),
 pino(5250,1262,190,G,K)]
CSS=f'''@font-face{{font-family:GM;src:url(pecas/geist-mono-500.woff2)}}@font-face{{font-family:FD;src:url(pecas/funnel-display.woff2);font-weight:300 800}}*{{margin:0;box-sizing:border-box}}body{{width:5400px;height:1350px;position:relative;overflow:hidden;background:{L}}}body>*{{position:absolute}}
.t{{font-family:FD;font-weight:500;line-height:1.02;letter-spacing:-.045em;white-space:nowrap}}.k{{color:{K}}}.w{{color:#fff}}.g{{color:{G}}}.c{{color:#59665f}}.cz{{color:#9aa7a0}}.l{{letter-spacing:-.03em;font-weight:400}}.l b{{font-weight:600;color:{G};margin-right:30px}}.t.m{{font-family:GM;letter-spacing:-.03em}}
u{{text-decoration:none;background:{G};padding:0 .12em .06em;margin-left:-.04em}}.st{{width:100px;height:100px;border-radius:50%;background:{K};color:#fff;border:10px solid #fff;display:grid;place-items:center;font:600 50px/1 FD}}'''
open(AQUI/'seo.html','w').write(f'<meta charset=utf8><style>{CSS}</style><body>{"".join(H)}</body>')
