"""Carrossel da MimiArt. python3 mimiart.py <pasta> [n]  → fundo-N.png; depois node compor.cjs <pasta>.
Funcionalidades confirmadas no site a 23/12/2026. Sem preços, a pedido do Augusto."""
import sys, os, json
from pathlib import Path
A=Path(__file__).parent; sys.path.insert(0,str(A))
from costura import Pano
M=A/'mimiart'; PF=str(M/'playfair-600-italic.woff'); S=1080
ROSA,CREME,LILAS,SALVA,AZUL,VERDE='#b56f79','#f1e7dc','#c3b1da','#a9c6b4','#b4cfe2','#00e660'
W,K='#fff','#1f1714'
FIO=[(-80,1010),(150,1075),(420,1090),(700,1060),(900,1090),(1080,1160),(1300,1215),(1700,1215),(2000,1190),(2160,1130),(2400,1080),(2700,1100),(3000,1140),(3200,1130),(3270,1000),(3285,600),(3330,440),(3500,410),(3780,440),(4060,415),(4320,410),(4700,420),(5140,410),(5310,430),(5352,560),(5350,900),(5348,1080),(5372,1150),(5425,1150),(5490,1090),(5560,1055),(5685,1040)]
def s1(p): p.letras('Maria',PF,328,52,690,'#fbf3ea',esp=5); p.pesponto(FIO,'#fbf3ea')
def s2(p):
    p.pesponto(FIO,'#7d5fa8')
    for i,c in enumerate(['#a98fd0','#f0b9c4','#d9a02f','#b0656f']): p.circulo(168+i*248,476,84,c,seed=5+i)
def s3(p): p.letras('2 a 5',PF,310,44,640,'#2f5a48',esp=2,seed=9); p.pesponto(FIO,'#2f5a48')
def s4(p): p.pesponto(FIO,'#8d4d58')
def s5(p):
    p.pesponto(FIO,'#2d5878')
    for i,c in enumerate(['#b56f79','#f1e7dc','#d9a02f']): p.botao(130,520+i*215,66,c,'#2d5878' if i!=1 else '#b56f79',rot=.3+i*.5)
def s6(p):
    q=5*S; p.pesponto(FIO[-6:]+[(q+300,960),(q+200,905),(q+95,850),(q+80,700),(q+95,480),(q+200,425),(q+540,415),(q+880,425),(q+985,480),(q+1000,650),(q+985,840),(q+880,900),(q+650,912),(q+520,925),(q+430,1000),(q+475,1062),(q+600,1070)],K)
    for i,c in enumerate(['#fbf3ea','#b56f79','#fbf3ea']): p.botao(300+i*240,665,88,c,K,rot=.2+i*.6)
    p.agulha(q+775,1064,360,-.03,esp=20)
# iphone: (ecrã, x do centro, y do topo, largura, rotação)
SL=[(ROSA,s1,W,[(70,122,'Esta loja pergunta<br>o nome do bebé.','')],('coelha',600,752,640,-5)),
 (LILAS,s2,K,[(70,136,'A cor escolhe-se<br>no ecrã.','')],('cores',540,612,620,4)),
 (SALVA,s3,K,[(70,136,'O prazo vê-se<br>antes de pagar.',''),(552,86,'semanas','left:686px')],('inicio',540,745,700,-4)),
 (CREME,s4,K,[(70,136,'Treze categorias<br>e uma pesquisa.','font-size:122px')],('produtos',560,500,680,3)),
 (AZUL,s5,K,[(70,144,'E há o que<br>não se vê.','')]+[(452+i*215,64,t,'left:240px;font-weight:500;line-height:1.08;letter-spacing:-.035em') for i,t in enumerate(['Paga-se com cartão<br>ou MB Way','A encomenda segue com<br>código de rastreio','As estatísticas só ligam<br>com autorização'])],None),
 (VERDE,s6,K,[(70,124,'E o que faz à mão,<br>onde se vende?','font-size:118px'),(1175,104,'Conte-me o que faz','')],None)]
if __name__=='__main__':
    o=Path(sys.argv[1]); o.mkdir(parents=True,exist_ok=True)
    for i in ([int(sys.argv[2])] if len(sys.argv)>2 else range(1,7)):
        c,f=SL[i-1][:2]; p=Pano(c,(i-1)*S,seed=i*11); f(p); p.gravar(o/f'fundo-{i}.png')
    (o/'textos.json').write_text(json.dumps({'nome':'trabalho-mimiart','slides':[{'cor':s[2],'textos':s[3],'iphone':[str(M/(s[4][0]+'.webp'))]+list(s[4][1:]) if s[4] else None} for s in SL]}))
