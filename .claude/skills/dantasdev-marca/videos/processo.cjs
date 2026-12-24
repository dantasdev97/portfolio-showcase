// Reel "Do primeiro olá ao site no ar": o mesmo percurso do post, em movimento. Tempos em segundos.
const P=require('../posts/processo.cjs'),S=1080,I=[0,2.9,5.8,8.7,12.6,15.5];
const em=[.3, 3.02,3.42, 5.98,6.42, 9.45,9.1,9.0, 12.75,13.2, 16.35];
const obj=P.objetos.map((o,i)=>({...o,em:em[i]}));obj[5].chega={foto:[10.1,11.0,9.7],b:11.3,c:11.45};
module.exports={...P,nome:'processo',fps:30,fim:18.6,inicio:I,viagem:.95,desce:270,capa:2.2,ica:'foto',acende:[13.1,1.5,4],
 slides:P.slides.map(s=>({...s,textos:s.textos.map((e,i)=>({...e,y:e.y+214,...(i&&e.t.startsWith('<span')?{t:'Envie-me mensagem',selo:1,s:52,y:e.y+226}:i?{s:50}:{})}))})),
 cidade:{...P.cidade,avanco:760},objetos:obj,
 // segundo, x a que a linha chegou
 linha:[[0,205],[.75,205],[2.35,900],[2.45,900],[3.45,S+765],[5.35,S+765],[6.45,2*S+888],[8.2,2*S+888],[9.02,3*S+218],[9.5,3*S+218],[11.8,3*S+880],[12.1,3*S+880],[13.22,4*S+805],[15.0,4*S+805],[16.35,5*S+548],[99,5*S+548]]};
