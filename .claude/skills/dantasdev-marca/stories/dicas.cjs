// Stories do destaque "Dicas": três testes que a pessoa faz ao próprio site.
// As luzes 1, 2 e 3 começam apagadas; no fim, a que falhou tem o cabo solto. Por baixo, colar o autocolante "Perguntas" do Instagram.
const K='#090b0a',L='#f3f6f4',S=1080,claro={fundo:L,cor:'#071210',ap:'#4d5a53'},preto={fundo:K,cor:L,ap:'#aab5af'},R=34;
const story=(t,titulo,apoio,s=136)=>({...t,textos:[{y:290,s,t:titulo},{y:Math.round(290+s*1.96+44),s:50,t:apoio,c:'a',cor:t.ap}]});
const p=2*S,e=3*S,f=4*S,g=Math.PI/180;
// lupa: o fio sobe por dentro do cabo, dá a volta à lente e volta a descer
const C=[S+734,1150],r=196,h=68,ang=(a,z=90)=>[C[0]+r*Math.cos(a*g),C[1]+r*Math.sin(a*g),z],cabo=(d,l,z=90)=>[C[0]+Math.cos(h*g)*d-Math.sin(h*g)*l,C[1]+Math.sin(h*g)*d+Math.cos(h*g)*l,z],aro=Array.from({length:35},(_,i)=>ang(h+13+(334*i)/34));
module.exports={nome:'dicas',letra:'site',alto:1920,chao:-190,
slides:[
 story(claro,'Três testes<br>ao seu site.','Faça-os agora mesmo, no telemóvel.'),
 story(preto,'Não procure<br>o seu nome.','Escreva no Google o que vende<br>e a sua cidade. Aparece?'),
 story(claro,'Conte<br>até três.','Desligue o Wi-Fi e abra o site.<br>Ao três, já se vê tudo?'),
 story(preto,'Escreva<br>a si mesmo.','Preencha o formulário do seu site.<br>A mensagem chegou?'),
 story(claro,'Falhou<br>algum?','Envie-me o link do site.<br>Digo-lhe por onde começar.')],
objetos:[
 ...[[240,930],[540,1190],[840,1450]].map(([x,y],i)=>({tipo:'luz',numero:i+1,raio:158,x,y,z:0,roda:[-12,16,0]})),
 {tipo:'pesquisa',largura:920,altura:190,texto:'florista em leiria',lente:{x:C[0]-S-540,raio:174,zoom:1.42},x:S+540,y:C[1],z:0},
 {tipo:'punho',comprimento:250,raio:84,x:cabo(r+165,0)[0],y:cabo(r+165,0)[1],z:90,roda:[0,0,90-h]},
 {tipo:'cronometro',raio:320,x:p+540,y:1330,z:0,roda:[-8,-14,4]},
 {tipo:'envelope',largura:640,titulo:'Olá!',texto:'É só um teste.',x:e+540,y:1290,z:0,roda:[-8,12,-4]},
 {tipo:'luz',numero:1,acesa:1,raio:122,x:f+190,y:910,z:0,roda:[-12,12,0]},{tipo:'luz',numero:2,acesa:1,raio:122,x:f+485,y:910,z:0,roda:[-12,12,0]},{tipo:'luz',numero:3,tomada:1,raio:122,x:f+885,y:910,z:0,roda:[-12,12,0]},
 {tipo:'ficha',raio:R,x:f+672,y:1072,z:10,roda:[0,0,-6]}],
linhas:[{raio:R,pontos:[[-200,930,-20],[60,930,-20],[240,930,-20],[400,990,-20],[540,1190,-20],[680,1390,-20],[840,1450,-20],[1000,1470,-10],[S,1500,0],
 [S+150,1610,20],[S+400,1665,60],[S+660,1668,90],cabo(r+330,34),cabo(r+250,34),cabo(r+120,34),cabo(r+45,42),...aro,cabo(r+45,-42),cabo(r+120,-34),cabo(r+250,-34),cabo(r+320,-40,80),[S+1012,1660,40],
 [p-8,1668,0],[p+90,1570,40],[p+190,1330,70],[p+260,1090,80],[p+350,950,75],[p+440,914,50],[p+510,906,-45],[p+590,912,-125],[p+710,950,-140],[p+830,1070,-140],[p+930,1270,-130],[p+1010,1430,-80],
 [e,1510,-60],[e+150,1580,-110],[e+400,1610,-120],[e+700,1595,-110],[e+860,1548,-60],[e+938,1475,60],[e+860,1412,170],[e+700,1410,200],[e+400,1440,200],[e+200,1420,170],[e+105,1330,40],[e+130,1200,-120],[e+300,1090,-140],[e+600,1000,-140],[e+900,930,-110],
 [f,912,-30],[f+190,910,-20],[f+485,910,-20],[f+600,915,-10],[f+650,948,0],[f+666,1000,5],[f+673,1065,10]]}]};
