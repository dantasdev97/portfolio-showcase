// Stories do destaque "Contacto": um telefone de latas, ligado pela linha verde, sem ninguém pelo meio.
// No último, colar por baixo da lata os autocolantes "Link" do WhatsApp e do dantasdev.pt.
const K='#090b0a',L='#f3f6f4',S=1080,claro={fundo:L,cor:'#071210',ap:'#4d5a53'},preto={fundo:K,cor:L,ap:'#aab5af'},R=34,g=Math.PI/180,p=2*S;
const story=(t,titulo,apoio,s=136)=>({...t,textos:[{y:290,s,t:titulo},{y:Math.round(290+s*.98*titulo.split('<br>').length+44),s:50,t:apoio,c:'a',cor:t.ap}]});
// ponto preso a uma peça rodada: d px ao longo do eixo da lata, a partir do centro
const eixo=(l,d)=>{const[a,b,c]=l.roda.map(q=>q*g),x=-d*Math.sin(c),y=d*Math.cos(c),X=x*Math.cos(b),Z=-x*Math.sin(b);return[l.x+X,l.y-(y*Math.cos(a)-Z*Math.sin(a)),l.z+y*Math.sin(a)+Z*Math.cos(a)]};
const entra=l=>[1.55,1.18,1.0].map(k=>eixo(l,l.comprimento/2*k+(k>1?20:0)));
const A={tipo:'lata',raio:205,comprimento:600,deitada:1,linhas:['O seu','negócio'],letra:90,x:425,y:1190,z:0,roda:[6,-33,-84]},B={tipo:'lata',raio:192,comprimento:372,linhas:['Eu'],letra:168,x:p+560,y:1085,z:0,roda:[27,0,-5]};
const y1=905,y2=1180,y3=1455,E=S+207,D=S+863;
// meia volta de uma etiqueta para a seguinte: sai por trás e chega à frente do ilhó
const volta=(x,a,b,l)=>Array.from({length:13},(_,i)=>{const q=(i/12-.5)*Math.PI,r=(b-a)/2,k=Math.min(1,Math.max(0,(i-2)/6));return[x+l*r*Math.cos(q),(a+b)/2+r*Math.sin(q),i>11?22:-78+148*k*k*(3-2*k)]});
module.exports={nome:'contacto',letra:'site',alto:1920,chao:-190,
slides:[
 story(claro,'Fala sempre<br>com quem faz.','Sou eu que leio, respondo e construo.'),
 story(preto,'Basta dizer-me<br>três coisas.','O resto pergunto eu.'),
 story(claro,'Escreva-me.','Por WhatsApp ou pelo site.<br>O orçamento é sem compromisso.',148)],
objetos:[A,B,
 ...[['O que faz',y1,-1,-1.5],['Onde trabalha',y2,1,1.5],['O que quer resolver',y3,-1,-1]].map(([texto,y,lado,r])=>({tipo:'etiqueta',texto,lado,letra:63,largura:820,altura:200,furo:48,x:S+(lado<0?515:555),y,z:0,roda:[-7,lado*5,r]}))],
linhas:[
 {raio:R,pontos:[...entra(A).reverse(),[950,1085,125],[1015,985,110],[S+5,925,90],[S+95,y1+1,75],[E-50,y1+2,55],[E+6,y1+3,-10],[E+75,y1+3,-70],[E+300,y1+2,-85],[S+780,y1,-85],...volta(D+8,y1,y2,1),[D-50,y2,-45],[D-110,y2,-80],[D-300,y2,-85],[S+290,y2,-85],...volta(E-8,y2,y3,-1),[E+50,y3,-45],[E+110,y3+1,-80],[E+300,y3+2,-85],[S+880,y3+4,-70],[S+1000,y3+2,-40],[p,y3-15,-20],[p+80,y3-75,0],[p+118,y3-210,10],[p+128,1060,20],[p+165,890,40],[p+262,765,70],[p+400,712,100],[p+520,745,120],...entra(B)]}]};
