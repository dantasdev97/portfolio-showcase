// Factos confirmados no site a 23/12/2026. Sem prestações nem taxas: publicidade a crédito obriga a indicar a TAEG.
// Roda e carro: modelo 3D "Car Concept", de Eric Chadwick (© Darmstadt Graphics Group, CC BY 4.0): indicar o autor na legenda.
// Asfalto: asphalt_02 do Poly Haven (CC0).
const A='#3a6bc9',K='#0b0f0d',L='#e6ece9',G='#00e660',W='#fff',S=1080,P='dados/kromacar/';
const arco=(cx,cy,r,a,b,n=12)=>Array.from({length:n+1},(_,i)=>{const q=(a+(b-a)*i/n)*Math.PI/180;return[cx+r*Math.cos(q),cy+r*Math.sin(q),0]});
module.exports={nome:'trabalho-kromacar',
slides:[
 {fundo:A,cor:W,textos:[{y:70,s:144,t:'Do clique à<br>chave na mão.'}]},
 {fundo:L,cor:K,textos:[{y:70,s:136,t:'Dois negócios.<br>Um só site.'},{y:415,s:190,t:'Carros',c:'n'},{y:583,s:60,t:'seminovos, com garantia',c:'a'},{y:880,s:190,t:'Estética',c:'n'},{y:1060,s:60,t:'cinco tratamentos, com preço',c:'a'}]},
 {fundo:K,cor:W,textos:[{y:70,s:116,t:'Pede-se o crédito<br>pelo telemóvel.'}]},
 {fundo:A,cor:W,textos:[{y:70,s:118,t:'Marcar a lavagem?<br>No próprio site.'}]},
 {fundo:L,cor:K,textos:[{y:70,s:136,t:'E há o que<br>não se vê.'},...['Carros, marcações e contas<br>no mesmo painel','A agenda sabe quantos<br>carros cabem de cada vez','O pedido acompanha-se<br>sem criar conta'].map((t,i)=>({y:430+i*220,s:72,t,css:'line-height:1.08;letter-spacing:-.035em'}))]},
 {fundo:K,cor:W,textos:[{y:70,s:124,t:'E o seu negócio,<br>por onde começa?',css:'font-size:120px'},{y:1180,s:104,t:'Conte-me o que faz',cor:G}]}],
objetos:[
 {tipo:'chave',cor:A,x:415,y:850,z:40,escala:.98,roda:[-14,20,24]},
 {tipo:'velocimetro',raio:345,maximo:9,valor:5,texto:'5 minutos',cor:G,x:2*S+540,y:800,z:0,roda:[-12,14,0]},
 {tipo:'telemovel',ecra:'dados/kromacar-estetica.webp',fundo:'#f3efe8',hora:'01:52',largura:640,x:3*S+610,y:1090,z:0,roda:[-6,-20,-5]},
 {tipo:'imagem',imagem:P+'roda.webp',largura:372,x:3*S+196,y:1150,z:230},
 ...[-190,0,190].map((d,i)=>({tipo:'imagem',imagem:P+'roda.webp',largura:174,x:5*S+540+d,y:675,z:0}))],
linhas:[
 {tipo:'estrada',textura:P+'asfalto.webp',carro:P+'carro.webp',asfalto:'#343b40',carros:[{x:905,y:960},{x:S+690,y:745},{x:2*S+640,y:1230},{x:3*S+1010,y:1085},{x:4*S+520,y:1262}],pontos:[[-200,1240,-60],[0,1240,-60],[300,1240,-60],[600,1225,-40],[800,1150,0],[890,1000,0],[930,850,0],[1000,765,0],[S,745,0],[S+300,745,0],[S+800,745,0],[2*S-40,745,0],[2*S+45,772,0],[2*S+85,850,0],...arco(2*S+540,800,440,158,22,18),[3*S-85,850,0],[3*S-45,768,0],[3*S,738,-20],[3*S+120,735,-120],[3*S+320,745,-190],[3*S+640,765,-200],[3*S+880,830,-150],[3*S+985,960,-40],[3*S+1010,1110,0],[3*S+1050,1220,0],[4*S+60,1262,0],[4*S+300,1262,0],[4*S+720,1262,0],[4*S+850,1240,0],[4*S+905,1160,0],[4*S+940,1075,0],[4*S+1010,1042,0],[5*S-20,1040,0],[5*S,1040,0]]},
 {tipo:'estrada',textura:P+'asfalto.webp',carro:P+'carro.webp',asfalto:'#00c04e',berma:'#00c04e',traco:K,carros:[{x:5*S+800,y:1040}],pontos:[[5*S,1040,0],[5*S+40,1040,0],[5*S+170,1040,0],[5*S+245,1005,0],[5*S+245,940,0],[5*S+195,880,0],[5*S+152,815,0],[5*S+136,730,0],...arco(5*S+286,580,150,180,270,8),[5*S+430,430,0],[5*S+650,430,0],...arco(5*S+794,580,150,270,360,8),...arco(5*S+794,735,150,0,90,8),[5*S+650,885,0],[5*S+510,885,0],[5*S+430,897,0],[5*S+385,940,0],[5*S+385,995,0],[5*S+430,1033,0],[5*S+510,1040,0],[5*S+800,1040,0],[6*S+200,1040,0]]}]};
