// Factos confirmados no site a 23/12/2026.
const O='#ff9000',K='#0b0f0d',L='#e6ece9',G='#00e660',W='#fff',B='#f9f8f4',S=1080;
// volta a um telemóvel: entra por trás, sai à direita, cruza à frente e volta por trás até ao fundo
const volta=(x,e,d,ya,yb,yc)=>[[e-70,ya,-250],[e+140,ya+20,-260],[x,ya+80,-235],[d-90,ya+190,-200],[d+30,yb-215,-60],[d+5,yb-140,110],[x+130,yb-85,190],[x-130,yb-30,190],[e+10,yb+15,130],[e-55,yb+70,-30],[e+60,yc-5,-190],[x,yc,-235],[d,yc,-150]];
const canto=(cx,cy,r,a,b)=>Array.from({length:9},(_,i)=>{const q=(a+(b-a)*i/8)*Math.PI/180;return[cx+r*Math.cos(q),cy+r*Math.sin(q),0]});
module.exports={nome:'trabalho-of-brothers',
slides:[
 {fundo:O,cor:K,textos:[{y:70,s:148,t:'Fechada. E dá<br>para marcar.'}]},
 {fundo:L,cor:K,textos:[{y:70,s:136,t:'Duas casas.<br>Um só site.'},{y:470,s:360,t:'25',c:'n'},{x:500,y:560,s:60,t:'serviços no<br>centro de Leiria',c:'a'},{y:830,s:360,t:'8',c:'n'},{x:500,y:920,s:60,t:'serviços em<br>Vale de Lobos',c:'a'}]},
 {fundo:K,cor:W,textos:[{y:70,s:136,t:'O preço vem<br>antes da conversa.',css:'font-size:117px'}]},
 {fundo:O,cor:K,textos:[{y:70,s:126,t:'Um cartão que<br>ninguém perde.'}]},
 {fundo:L,cor:K,textos:[{y:70,s:136,t:'E há o que<br>não se vê.'},...['A equipa troca o vídeo<br>da capa sem me ligar','Degradê, corte e barba têm<br>página própria para o Google','Só mede visitas a quem<br>dá autorização'].map((t,i)=>({y:430+i*220,s:72,t,css:'line-height:1.08;letter-spacing:-.035em'}))]},
 {fundo:K,cor:W,textos:[{y:70,s:136,t:'E o seu negócio,<br>depois de fechar?',css:'font-size:124px'},{y:1180,s:104,t:'Conte-me o que faz',cor:G}]}],
objetos:[
 {tipo:'telemovel',ecra:'dados/barbearia-home.webp',fundo:B,hora:'01:36',largura:720,x:600,y:1175,z:0,roda:[-6,-20,-5]},
 {tipo:'telemovel',ecra:'dados/barbearia-preco.webp',fundo:B,hora:'01:36',largura:640,x:2*S+520,y:1090,z:0,roda:[-6,20,5]},
 {tipo:'telemovel',ecra:'dados/barbearia-pontos.webp',fundo:B,hora:'01:36',largura:640,x:3*S+560,y:1090,z:0,roda:[-6,-20,-5]},
 ...[-150,0,150].map(d=>({tipo:'bola',raio:46,cor:'#f4f8f6',x:5*S+540+d,y:680}))],
linhas:[
 {padrao:'riscas',cores:[W,'#ff8400',W,K],pontos:[[-300,690,0],[-100,690,0],[0,690,-170],...volta(575,235,945,690,1215,1290),[S,1262,-40],
  [S+300,1262,0],[S+800,1262,0],[2*S-60,1255,0],[2*S,1225,0],[2*S+80,1120,-90],[2*S+230,990,-210],[2*S+520,890,-230],[2*S+850,790,-200],[2*S+990,735,-60],[3*S,720,-30],
  ...volta(3*S+545,3*S+225,3*S+885,735,1150,1280),[4*S,1262,-40],[4*S+300,1262,0],[4*S+720,1262,0],[4*S+850,1240,0],[4*S+905,1160,0],[4*S+940,1075,0],[4*S+1010,1042,0],[5*S-20,1040,0],[5*S,1040,0]]},
 {pontos:[[5*S,1040,0],[5*S+40,1040,0],[5*S+190,1040,0],[5*S+262,1005,0],[5*S+258,940,0],[5*S+205,880,0],[5*S+158,820,0],[5*S+140,740,0],...canto(5*S+290,590,150,180,270),[5*S+430,440,0],[5*S+650,440,0],...canto(5*S+790,590,150,270,360),...canto(5*S+790,750,150,0,90),[5*S+650,900,0],[5*S+500,900,0],[5*S+440,908,0],[5*S+395,945,0],[5*S+392,995,0],[5*S+435,1033,0],[5*S+500,1040,0],[5*S+800,1040,0],[6*S+200,1040,0]]}]};
