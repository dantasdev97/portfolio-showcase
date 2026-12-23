// Stories do destaque "Dicas": três testes que a pessoa faz ao próprio site.
// As luzes 1, 2 e 3 começam apagadas; no fim, a que falhou tem o cabo solto. Por baixo, colar o autocolante "Perguntas" do Instagram.
const K='#090b0a',L='#f3f6f4',S=1080,claro={fundo:L,cor:'#071210',ap:'#4d5a53'},preto={fundo:K,cor:L,ap:'#aab5af'},R=34;
const story=(t,titulo,apoio,s=136)=>({...t,textos:[{y:290,s,t:titulo},{y:Math.round(290+s*1.96+44),s:50,t:apoio,c:'a',cor:t.ap}]});
const p=2*S,e=3*S,f=4*S,g=Math.PI/180;
// lupa: o fio sobe por dentro do cabo, dá a volta à lente e volta a descer
const C=[S+734,1150],r=196,h=68,ang=(a,z=90)=>[C[0]+r*Math.cos(a*g),C[1]+r*Math.sin(a*g),z],cabo=(d,l,z=90)=>[C[0]+Math.cos(h*g)*d-Math.sin(h*g)*l,C[1]+Math.sin(h*g)*d+Math.cos(h*g)*l,z],aro=Array.from({length:35},(_,i)=>ang(h+13+(334*i)/34));
// luzes: o cabo entra e sai pelas tomadas, que rodam com a peça
const luz=(x,y,raio,portas,o)=>({x,y,raio,portas,roda:[-10,12,0],...o}),porta=(l,a,d)=>{const[u,v]=l.roda.map(q=>q*g),X=Math.cos(a*g)*d,Y=Math.sin(a*g)*d,W=-.04*l.raio,x=X*Math.cos(v)+W*Math.sin(v),z=-X*Math.sin(v)+W*Math.cos(v);return[l.x+x,l.y-(Y*Math.cos(u)-z*Math.sin(u)),Y*Math.sin(u)+z*Math.cos(u)]};
const sai=(l,a)=>[1.02,1.15,1.3].map(k=>porta(l,a,l.raio*k)),entra=(l,a)=>sai(l,a).reverse();
const A=[luz(250,880,152,[180,0]),luz(800,1180,152,[90,180]),luz(280,1480,152,[90,0])],Z=[luz(f+172,950,106,[180,0]),luz(f+490,950,106,[180,0],{acesa:1}),luz(f+888,950,106,[],{vazia:180})];Z[0].acesa=1;
module.exports={nome:'dicas',letra:'site',alto:1920,chao:-190,
slides:[
 story(claro,'Três testes<br>ao seu site.','Faça-os agora mesmo, no telemóvel.'),
 story(preto,'Não procure<br>o seu nome.','Escreva no Google o que vende<br>e a sua cidade. Aparece?'),
 story(claro,'Conte<br>até três.','Desligue o Wi-Fi e abra o site.<br>Ao três, já se vê tudo?'),
 story(preto,'Escreva<br>a si mesmo.','Preencha o formulário do seu site.<br>A mensagem chegou?'),
 story(claro,'Falhou<br>algum?','Envie-me o link do site.<br>Digo-lhe por onde começar.')],
objetos:[
 ...A.map((l,i)=>({tipo:'luz',numero:i+1,z:0,...l})),
 {tipo:'pesquisa',largura:920,altura:190,texto:'florista em leiria',lente:{x:C[0]-S-540,raio:174,zoom:1.42},x:S+540,y:C[1],z:0},
 {tipo:'punho',comprimento:250,raio:84,x:cabo(r+165,0)[0],y:cabo(r+165,0)[1],z:90,roda:[0,0,90-h]},
 {tipo:'cronometro',raio:306,x:p+540,y:1360,z:0,roda:[-8,-12,4]},
 {tipo:'envelope',largura:680,titulo:'Olá!',texto:'É só um teste.',x:e+500,y:1290,z:0,roda:[-8,10,-4]},
 ...Z.map((l,i)=>({tipo:'luz',numero:i+1,z:0,...l})),
 {tipo:'ficha',raio:R,x:f+694,y:1150,z:0,roda:[0,0,-4]}],
linhas:[
 {raio:R,pontos:[[-200,A[0].y+10,20],[-60,A[0].y+10,20],...entra(A[0],180)]},
 {raio:R,pontos:[...sai(A[0],0),[A[1].x-190,A[0].y+4,-20],[A[1].x-88,A[0].y+18,-26],[A[1].x-22,A[0].y+58,-32],...entra(A[1],90)]},
 {raio:R,pontos:[...sai(A[1],180),[A[2].x+190,A[1].y+4,20],[A[2].x+88,A[1].y+18,0],[A[2].x+22,A[1].y+58,-24],...entra(A[2],90)]},
 {raio:R,pontos:[...sai(A[2],0),[S-190,1490,0],[S,1530,0],[S+150,1612,20],[S+400,1665,60],[S+660,1668,90],cabo(r+330,34),cabo(r+250,34),cabo(r+120,34),cabo(r+45,42),...aro,cabo(r+45,-42),cabo(r+120,-34),cabo(r+250,-34),cabo(r+320,-40,80),[S+1012,1660,40],
 [p-6,1668,0],[p+70,1590,20],[p+112,1440,40],[p+142,1240,60],[p+212,1060,75],[p+330,960,75],[p+440,928,50],[p+512,922,-50],[p+590,930,-125],[p+710,965,-130],[p+850,1060,-110],[p+940,1230,-90],[p+985,1420,-70],
 [e+20,1545,-70],[e+130,1600,-100],[e+320,1590,-120],[e+560,1500,-130],[e+780,1330,-120],[e+930,1140,-90],[e+985,1010,-70],[e+982,905,-40],[e+925,832,-5],[e+850,826,20],[e+792,880,35],[e+800,955,45],[e+868,1004,50],[e+955,1000,42],[e+1040,970,32],...entra(Z[0],180).slice(1)]},
 {raio:R,pontos:[...sai(Z[0],0).slice(0,2),...entra(Z[1],180).slice(1)]},
 {raio:R,pontos:[...sai(Z[1],0),[f+665,972,0],[f+690,1040,0],[f+694,1145,0]]}]};
