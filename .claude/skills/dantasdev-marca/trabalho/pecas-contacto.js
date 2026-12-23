// Peças 3D do destaque "Contacto", de autoria própria. 1 unidade = 100 px.
import * as T from 'three';import{pl,M,torno}from'./pecas-estudio.js';import{aco,preto,tela,frente}from'./pecas-testes.js';
const U=100;
// lata de telefone de fio: o eixo é vertical, com o fundo para cima e a boca para baixo. O cabo entra pelo fundo.
// deitada: o rótulo lê-se ao longo da lata. linhas: texto do rótulo
export function lata({raio,comprimento,linhas,letra,deitada,fio=34}){const e=raio/U/1.6,g=new T.Group(),h=comprimento/U/e/2,k=fio/U/e,o=[[1.52,-h+.02],[1.56,-h-.05],[1.65,-h-.05],[1.7,-h+.03],[1.69,-h+.12],[1.6,-h+.17]];
 // nervuras do metal nas duas pontas, fora do rótulo
 const L=h-.62,nerv=(a,b,n)=>{for(let i=0;i<=n*10;i++)o.push([1.6-.035*(1-Math.cos(i/10*2*Math.PI)),a+(b-a)*i/(n*10)])};nerv(-h+.2,-L-.04,2);nerv(L+.04,h-.2,2);
 o.push([1.6,h-.17],[1.69,h-.12],[1.705,h-.02],[1.66,h+.05],[1.58,h+.05],[1.53,h-.02],[1.51,h-.13],[1.4,h-.15],[1.33,h-.1],[1.2,h-.1],[1.13,h-.15],[1,h-.15],[.93,h-.11],[.6,h-.1],[0,h-.1]);
 g.add(torno(o,aco({roughness:.23,shadowSide:T.DoubleSide}),180));const d=torno([[1.55,-h-.01],[1.5,-h+.06],[1.5,h-.2]],aco({roughness:.4,side:T.DoubleSide,color:'#8b9490'}),120);g.add(d);
 // rótulo de papel, com a emenda atrás
 const c=2*Math.PI*1.615,W=3072,H=Math.round(W*2*L/c),R=new T.CylinderGeometry(1.615,1.615,2*L,180,1,true,Math.PI,2*Math.PI),px=W/c/e/U*1;
 const t=tela(W,H,x=>{x.fillStyle='#fff';x.fillRect(0,0,W,H);const f=.17*W/c;x.fillStyle='#00e660';x.fillRect(0,0,W,f*1.5);x.fillRect(0,H-f*1.5,W,f*1.5);x.translate(W/2,H/2);if(deitada)x.rotate(-Math.PI/2);x.fillStyle='#071210';x.textAlign='center';x.textBaseline='middle';const s=letra*px;x.font=`600 ${s}px FD`;x.letterSpacing=`${-.036*s}px`;linhas.forEach((l,i)=>x.fillText(l,-.018*s,(i-(linhas.length-1)/2)*s*.96+s*.03))});
 g.add(M(R,pl('#e9eceb',{map:t,roughness:.5,clearcoat:.35,clearcoatRoughness:.3,envMapIntensity:.5})));
 // anilha de borracha onde o cabo entra
 const a=torno([[k*1.95,0],[k*1.95,.07],[k*1.85,.13],[k*1.6,.16],[k*1.5,.2],[k*1.46,.42],[k*1.34,.5],[k*1.12,.52],[k*1.02,.47],[k*1.02,.2]],preto({side:T.DoubleSide}),80);a.position.y=h-.1;g.add(a);
 g.scale.setScalar(e);return g}
// etiqueta de papel com ilhó de metal: o cabo passa pelo furo. lado: -1 ilhó à esquerda, 1 à direita
export function etiqueta({largura,altura,texto,letra,lado,furo}){const g=new T.Group(),a=largura/U/2,b=altura/U/2,r=.16,q=.52,f=furo/U,s=new T.Shape(),X=lado*(a-1.02);
 const p=[[-a,-b],[a,-b],[a,b],[-a,b]].flatMap(([x,y])=>Math.sign(x)==lado?(Math.sign(x)*Math.sign(y)>0?[[x,y-Math.sign(y)*q],[x-Math.sign(x)*q,y]]:[[x-Math.sign(x)*q,y],[x,y-Math.sign(y)*q]]):[[x,y]]);
 p.forEach((v,i)=>{const n=p.length,A=new T.Vector2(...p[(i+n-1)%n]),B=new T.Vector2(...v),C=new T.Vector2(...p[(i+1)%n]),u=B.clone().add(A.sub(B).setLength(r)),w=B.clone().add(C.sub(B).setLength(r));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);s.quadraticCurveTo(B.x,B.y,w.x,w.y)});s.closePath();
 const h=new T.Path();h.absarc(X,0,f+.03,0,2*Math.PI,true);s.holes.push(h);
 g.add(M(new T.ExtrudeGeometry(s,{depth:.05,bevelSize:.014,bevelThickness:.014,bevelSegments:4,curveSegments:40}),pl('#dde2df',{clearcoat:0,roughness:.85,envMapIntensity:.5}),0,0,-.03));
 const i=torno([[f-.005,-.05],[f-.005,.06],[f+.03,.11],[f+.09,.125],[f+.16,.1],[f+.2,.05],[f+.2,.03]].reverse(),aco({roughness:.16,side:T.DoubleSide}),90);frente(i);i.position.set(X,0,.02);g.add(i);
 const E=2,l=new T.Mesh(new T.PlaneGeometry(2*a,2*b),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:tela(largura*E,altura*E,d=>{d.scale(E,E);d.fillStyle='#071210';d.font=`600 ${letra}px Geist`;d.letterSpacing=`${-.03*letra}px`;d.textBaseline='middle';d.fillText(texto,lado<0?210:64,altura/2+letra*.05)})}));l.position.z=.045;g.add(l);return g}
