// Stories do destaque "Como faço". Os passos são os do site (src/components/home/Process.tsx).
// No último, colar por baixo da seta o autocolante "Link" do Instagram.
const K='#090b0a',L='#f3f6f4',S=1080,Y=1580,claro={fundo:L,cor:'#071210',ap:'#4d5a53'},preto={fundo:K,cor:L,ap:'#aab5af'};
const story=(t,titulo,apoio,s=136)=>({...t,textos:[{y:290,s,t:titulo},{y:Math.round(290+s*1.96+44),s:50,t:apoio,c:'a',cor:t.ap}]});
const canto=(cx,cy,r,a,b)=>Array.from({length:9},(_,i)=>{const q=(a+(b-a)*i/8)*Math.PI/180;return[cx+r*Math.cos(q),cy+r*Math.sin(q),0]});
// degraus: o fio sobe por cima deles, por isso roda com eles
const D={x:215,y:1660,z:-160,rx:14,ry:-20,w:215,h:[230,450,670]},R=34;
const gira=(x,y,z)=>{const a=D.ry*Math.PI/180,b=D.rx*Math.PI/180,X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a);return[D.x+X,D.y-(y*Math.cos(b)-Z*Math.sin(b)),D.z+y*Math.sin(b)+Z*Math.cos(b)]};
const[a,b,c]=D.h.map(h=>h+R),w=D.w,sobe=[[-52,a-120],[-46,a-40],[-10,a],[60,a],[w-85,a],[w-46,a+30],[w-40,a+90],[w-40,b-80],[w-28,b-22],[w+20,b],[2*w-85,b],[2*w-46,b+30],[2*w-40,b+90],[2*w-40,c-80],[2*w-28,c-22],[2*w+20,c],[3*w-40,c],[3*w+16,c-14],[3*w+44,c-60],[3*w+50,c-140],[3*w+50,c-300],[3*w+50,190]].map(([x,y])=>gira(x,y,10));
const e=(x,y,z=0)=>[S+x,Y-(1040-y)*1.2,z];// balão: o mesmo das capas, um pouco mais alto
const p=2*S,f=3*S,i=4*S,u=5*S,M=1200;
module.exports={nome:'como-faco',letra:'site',alto:1920,chao:-150,
slides:[
 story(preto,'Como é fazer<br>um site comigo?','São quatro passos. Do primeiro ao último,<br>fala sempre comigo.',132),
 story(claro,'Primeiro,<br>conversamos.','Conte-me o que faz e o que precisa.<br>Pode ser por mensagem ou por chamada.'),
 story(preto,'Depois, vem<br>a proposta.','O que vai ser feito e quanto custa.<br>Por escrito, antes de decidir.'),
 story(claro,'Vê o site<br>a crescer.','Acompanha tudo num endereço de teste<br>e pede ajustes pelo caminho.'),
 story(preto,'E vai<br>para o ar.','Publico, ligo o domínio e confirmo<br>que os contactos chegam até si.'),
 story(claro,'O primeiro<br>passo é seu.','Conte-me o que faz.<br>O orçamento é sem compromisso.')],
objetos:[
 {tipo:'degraus',largura:w,alturas:D.h,cor:'#eef3f0',x:D.x,y:D.y,z:D.z,roda:[D.rx,D.ry,0]},
 ...[0,1,2].map(k=>({tipo:'bola',raio:54,cor:'#101613',x:S+355+k*185,y:1136,z:10})),
 {tipo:'folha',largura:610,x:p+520,y:1335,z:0,roda:[-8,-12,-5],linhas:[['titulo','O que vai ser feito'],['item','As páginas do seu site'],['item','Formulário ligado ao seu email'],['item','Preparado para o Google'],['titulo','Quanto custa'],['valor','Valor total']]},
 {tipo:'caneta',comprimento:560,x:p+700,y:1625,z:140,roda:[10,-8,32]},
 {tipo:'telemovel',ecra:'../stories/site-a-meio.webp',fundo:K,tinta:'#fff',hora:'09:41',largura:640,x:f+560,y:1465,z:0,roda:[-6,-18,-4]},
 {tipo:'interruptor',largura:700,x:i+540,y:M,z:0,roda:[-10,14,0]},
 {tipo:'seta',raio:R,tamanho:120,x:u+540,y:1235,z:0}],
linhas:[{raio:R,pontos:[[-200,Y,0],[-60,Y,0],[40,Y,-90],[120,Y-14,-130],...sobe,[985,Y-8,105],[S,Y,75],
 e(170,1040,25),e(262,1005),e(258,940),e(205,880),e(158,820),e(140,740),...canto(S+310,1040,170,180,270),[S+430,870,0],[S+650,870,0],...canto(S+770,1040,170,270,360),...canto(S+770,1232,170,0,90),[S+650,1402,0],e(500,892),e(440,903),e(395,945),e(392,995),e(435,1033),e(500,1040),e(800,1040),
 [p,Y,0],[p+90,Y-10,-60],[p+190,1480,-150],[p+330,1250,-160],[p+520,1000,-160],[p+610,910,-130],[p+640,853,-60],[p+668,836,30],[p+694,860,110],[p+700,938,140],[p+700,1023,140],[p+712,1070,140],[p+742,1090,140],[p+772,1070,140],[p+784,1023,140],[p+784,938,140],[p+790,853,110],[p+818,823,30],[p+846,850,-60],[p+856,938,-130],[p+868,1130,-160],[p+905,1350,-160],[p+970,1520,-120],
 [f,Y,-60],[f+110,1555,-100],[f+240,1400,-170],[f+400,1150,-190],[f+600,980,-190],[f+800,900,-190],[f+940,950,-160],[f+1020,1095,-20],
 [i,M-34,80],[i+75,M-20,118],[i+165,M-17,95]]},
{raio:R,pontos:[[i+922,M+17,-94],[i+1010,M+19,-116],
 [u,M+13,-90],[u+110,M-12,-30],[u+215,1130,0],[u+262,1020,0],[u+310,910,0],[u+400,860,0],[u+490,900,0],[u+534,1000,0],[u+540,1110,0],[u+540,1230,0]]}]};
