// Post "Do primeiro olá ao site no ar": os quatro passos do trabalho, num percurso por uma cidade que vai crescendo.
// Prazo, preço, aprovação e "ensino o essencial" vêm do post original do Augusto.
const K='#090b0a',L='#f3f6f4',V='#00e660',T='#071210',S=1080;
const claro={fundo:L,cor:T,ap:'#4d5a53'},preto={fundo:K,cor:L,ap:'#aab5af'},verde={fundo:V,cor:T,ap:'#0b3a20'};
const slide=(t,titulo,apoio,s=136)=>({...t,textos:[{y:76,s,t:titulo},{y:Math.round(76+s*.98*titulo.split('<br>').length+36),s:48,t:apoio,c:'a',cor:t.ap}]});
const cid={[L]:{fundo:L,predio:'#dfe4e1',passeio:'#d9dfdc',linha:'#00e05a',sombra:.17},[K]:{fundo:K,predio:'#27302c',passeio:'#121815',linha:'#00e05a',sombra:.5},[V]:{fundo:V,predio:'#00c852',passeio:'#00cf56',linha:'#ffffff',sombra:.2}};
const slides=[
 slide(claro,'Do primeiro olá<br>ao site no ar.','Quatro passos, sem surpresas.'),
 slide(preto,'Conversamos.','Conte-me o que faz e do que precisa.<br>Sem compromisso e sem termos técnicos.',146),
 slide(claro,'Tudo por escrito.','Preço, prazo e o que está incluído.<br>Só depois decide.',124),
 slide(verde,'Nada fica pronto<br>sem o seu sim.','Vai vendo o site e pede ajustes.',124),
 slide(preto,'No ar. E não<br>fica sozinho.','Entrego a funcionar e ensino o essencial.'),
 slide(claro,'O primeiro<br>olá é seu.','<span style="background:#00e660;color:#071210;font-weight:600;padding:.12em .42em .16em;border-radius:.6em;margin-left:-.05em">Envie-me mensagem</span>',148)];
module.exports={nome:'processo',letra:'site',slides,luz:[-10,9.75,10.5],
cidade:{fi:35,Y0:1000,inicio:1,nevoa:[600,860],noite:[4*S-60,5*S+60],acende:4,baixa:5*S-40,topo:520,semente:3,cores:slides.map((s,i)=>({...cid[s.fundo],nevoa:i>4?[720,930]:i>2?[640,880]:0})),
 //    capa        1            2            3              4            fim
 rota:[1,2,1,0,1, 2,1,0,1,2, 1,0,1,2,1, 0,1,2,1,0,1, 2,1,0,1,2, 1,2,1],
 vazios:[[400,960,3.3],[S+340,900,3],[2*S+430,900,3.4],[2*S+110,960,1.9],[2*S+740,1050,1.5],[3*S+600,920,3.6],[3*S+440,1010,1.9],[3*S+930,960,2.2],[4*S+400,900,3.4],[4*S+150,1000,1.9],[5*S+640,960,3.2]]},
objetos:[
 {tipo:'balao',chao:1,texto:'Olá!',letra:1.5,largura:560,x:205,y:1100,ergue:.75,vira:10},
 {tipo:'balao',chao:1,texto:'Diga-me|tudo.',letra:.98,largura:472,cor:'#f3f6f4',lado:-1,x:S+548,y:1000,ergue:.75,vira:8},{tipo:'pino',chao:1,numero:1,altura:430,x:S+765,y:1118,ergue:.75,vira:-14},
 {tipo:'planta',chao:1,largura:570,itens:['Preço','Prazo','Páginas'],x:2*S+395,y:950,ergue:.7,vira:12},{tipo:'pino',chao:1,numero:2,altura:430,x:2*S+888,y:1118,ergue:.75,vira:-14},
 {tipo:'janela',chao:1,largura:445,falta:['foto','b','c'],x:3*S+576,y:905,ergue:.55,vira:14},{tipo:'grua',chao:1,escala:.74,altura:6,lanca:4.4,gancho:3.45,cabo:.68,carga:'foto',x:3*S+935,y:955,ergue:.55,vira:0},{tipo:'pino',chao:1,numero:3,altura:400,cor:'#101815',x:3*S+218,y:1105,ergue:.75,vira:14},
 {tipo:'janela',chao:1,largura:540,x:4*S+385,y:955,ergue:.55,vira:14},{tipo:'pino',chao:1,numero:4,altura:430,x:4*S+805,y:1118,ergue:.75,vira:-14},
 {tipo:'balao',chao:1,pontos:1,largura:505,x:5*S+545,y:1100,ergue:.75,vira:-8}],
linhas:[]};
