// Loja online completa, sem preços. Funcionalidades confirmadas no site e no código da loja a 23/12/2026.
// Ecrãs reais. Painel, pagamento e email foram abertos localmente com dados inventados: nunca usar dados de clientes.
// Novelos 3D de autoria própria (pecas-la.js), nas cores da loja. Textura do fio: knitted_fleece do Poly Haven (CC0, domínio público).
// Cores e letras do dantasdev.pt (src/index.css): fundo, texto e verde; Funnel Display 600 e Geist.
const K='#090b0a',L='#f3f6f4',G='#00e660',T='#071210',S=1080,P='dados/mimiart/';
const volta=(x,e,d,ya,yb,yc)=>[[e-70,ya,-250],[e+140,ya+20,-260],[x,ya+80,-235],[d-90,ya+190,-200],[d+30,yb-215,-60],[d+5,yb-140,110],[x+130,yb-85,190],[x-130,yb-30,190],[e+10,yb+15,130],[e-55,yb+70,-30],[e+60,yc-5,-190],[x,yc,-235],[d,yc,-150]];
const canto=(cx,cy,r,a,b)=>Array.from({length:9},(_,i)=>{const q=(a+(b-a)*i/8)*Math.PI/180;return[cx+r*Math.cos(q),cy+r*Math.sin(q),0]});
const fone=(ecra,o)=>({tipo:'telemovel',ecra:P+ecra+'.webp',fundo:'#f4eeec',hora:'09:41',z:0,...o}),LA={lilas:'#8f74c4',rosa:'#dc9db0',mostarda:'#c78f12',velho:'#8c3846',creme:'#d9d0c0'},novelo=(cor,o)=>({tipo:'novelo',cor:LA[cor],z:90,...o});
const q=6*S,fio=G,neve='#fbfdfb';
module.exports={nome:'trabalho-mimiart',letra:'site',
slides:[
 {fundo:G,cor:T,textos:[{y:76,s:140,t:'Feito à mão.<br>Vendido online.'}]},
 {fundo:L,cor:T,textos:[{y:76,s:128,t:'O cliente escolhe<br>e personaliza.',css:'font-size:122px'}]},
 {fundo:K,cor:L,textos:[{y:76,s:128,t:'Paga com cartão<br>ou MB Way.'}]},
 {fundo:G,cor:T,textos:[{y:76,s:136,t:'O email chega<br>com o nome certo.',css:'font-size:114px'}]},
 {fundo:L,cor:T,textos:[{y:76,s:136,t:'E um painel para<br>gerir a loja.',css:'font-size:128px'}]},
 {fundo:G,cor:T,textos:[{y:76,s:136,t:'Tudo isto<br>sem me ligar.'},...[['Criar produtos','com fotografias, cores e categorias'],['Enviar encomendas','e o cliente recebe logo um email'],['Cancelar e devolver','o dinheiro volta pelo mesmo caminho']].flatMap(([a,b],i)=>[{y:440+i*205,s:76,t:a,css:'letter-spacing:-.03em'},{y:526+i*205,s:46,t:b,c:'a'}])]},
 {fundo:K,cor:L,textos:[{y:76,s:140,t:'E a sua loja,<br>quando abre?'},{y:1180,s:100,t:'Conte-me o que faz',cor:G}]}],
objetos:[
 fone('produto',{largura:720,x:600,y:1175,roda:[-6,-20,-5]}),
 fone('nome',{largura:680,x:S+690,y:1130,roda:[-6,-18,-4]}),
 ...['lilas','rosa','mostarda','velho'].map((c,i)=>novelo(c,{largura:184,x:S+158,y:505+i*206,roda:[i*17,i*31,-20+i*35]})),
 fone('pagar',{largura:720,x:2*S+520,y:1160,roda:[-6,20,5]}),
 fone('email',{fundo:'#faf6f0',largura:700,x:3*S+570,y:1155,roda:[-6,-20,-5]}),
 fone('painel',{fundo:'#ffffff',lado:{x:256,cor:'#302e2d'},largura:700,x:4*S+540,y:1145,roda:[-6,18,4]}),
 ...['velho','creme','lilas'].map((c,i)=>novelo(c,{largura:150,x:q+355+i*185,y:672,roda:[i*14,i*26,i*40]}))],
linhas:[{tipo:'fio',la:P+'la.webp',cores:[neve,fio,fio,neve,fio,neve,fio],pontos:[[-300,690,0],[-100,690,0],[0,690,-170],...volta(575,235,945,690,1230,1300),[S,1300,-40],[S+250,1300,0],[S+420,1290,-120],[S+700,1200,-250],[S+950,1040,-240],[2*S,900,-200],[2*S+150,830,-240],[2*S+520,800,-260],[2*S+880,790,-240],[3*S-40,760,-120],[3*S,745,-150],
 ...volta(3*S+555,3*S+210,3*S+915,745,1345,1290),[4*S,1262,-60],[4*S+140,1245,-180],[4*S+540,1235,-260],[4*S+900,1240,-240],[5*S-40,1240,-120],[5*S+60,1240,-20],[5*S+180,1242,0],[5*S+500,1245,0],[5*S+780,1225,0],[5*S+900,1130,0],[5*S+1000,1055,0],[q,1040,0],
 [q+40,1040,0],[q+190,1040,0],[q+262,1005,0],[q+258,940,0],[q+205,880,0],[q+158,820,0],[q+140,740,0],...canto(q+290,590,150,180,270),[q+430,440,0],[q+650,440,0],...canto(q+790,590,150,270,360),...canto(q+790,750,150,0,90),[q+650,900,0],[q+500,900,0],[q+440,908,0],[q+395,945,0],[q+392,995,0],[q+435,1033,0],[q+500,1040,0],[q+800,1040,0],[q+S+200,1040,0]]}]};
