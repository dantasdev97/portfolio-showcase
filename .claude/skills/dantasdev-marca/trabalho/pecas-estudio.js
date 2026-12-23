// Peças 3D para falar do meu trabalho, de autoria própria. 1 unidade = 100 px.
import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const U=100;export const pl=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.26,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.7,...o});
export const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
export const pilula=(w,h)=>{const s=new T.Shape(),a=w/2-h/2,r=h/2;s.moveTo(0,-r);s.absarc(a,0,r,-Math.PI/2,Math.PI/2);s.absarc(-a,0,r,Math.PI/2,1.5*Math.PI);s.closePath();return s};
export const torno=(p,m,n=96)=>M(new T.LatheGeometry(p.map(a=>new T.Vector2(...a)),n),m);
// degraus: alturas em px, do primeiro ao último, a partir do canto inferior esquerdo
export function degraus({largura,alturas,cor}){const g=new T.Group(),w=largura/U;alturas.forEach((h,i)=>g.add(M(new RoundedBoxGeometry(w-.05,h/U,w,8,.16),pl(cor),w*(i+.5),h/U/2,0)));return g}
// proposta: duas folhas com a ponta levantada
export function folha({largura,linhas}){const g=new T.Group(),w=largura/U,h=w*1.36,c=document.createElement('canvas');c.width=1500;c.height=2040;const d=c.getContext('2d');d.fillStyle='#fbfcfb';d.fillRect(0,0,1500,2040);
 let y=430;d.fillStyle='#071210';d.letterSpacing='-6px';d.font='600 176px FD';d.fillText('Proposta',130,y);y+=150;
 for(const[t,v]of linhas){d.letterSpacing='-1px';if(t=='titulo'){y+=70;d.fillStyle='#071210';d.font='600 74px Geist';d.fillText(v,130,y);y+=118}
  if(t=='item'){d.strokeStyle='#00b84d';d.lineWidth=13;d.lineCap=d.lineJoin='round';d.beginPath();d.moveTo(138,y-22);d.lineTo(160,y);d.lineTo(202,y-48);d.stroke();d.fillStyle='#45524b';d.font='400 66px Geist';d.fillText(v,248,y);y+=104}
  if(t=='valor'){d.fillStyle='#00e660';d.beginPath();d.roundRect(130,y-62,620,120,26);d.fill();d.fillStyle='#071210';d.font='600 66px Geist';d.fillText(v,170,y+21);y+=130}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;
 for(const k of[0,1]){const q=new T.PlaneGeometry(w,h,60,80),p=q.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)/w+.5,b=.5-p.getY(i)/h,e=Math.max(0,(a+b-1.5)*2);p.setZ(i,(k?.0:.05)+e*e*(k?.55:.95)+Math.sin(b*3.1)*.05)}q.computeVertexNormals();
  const o=M(q,new T.MeshStandardMaterial({color:k?'#cdd5d1':'#e3e7e5',map:k?null:t,side:T.DoubleSide,roughness:.85,envMapIntensity:.55}));if(k){o.rotation.z=-.045;o.position.set(.1,-.06,-.12)}g.add(o)}return g}
// esferográfica com mola de metal, deitada ao longo do eixo x, com o bico à esquerda
export function caneta({comprimento,cor='#101613'}){const g=new T.Group(),c=new T.Group(),m=pl('#d9dfdc',{metalness:1,roughness:.2,envMapIntensity:1.1});
 c.add(torno([[0,-3.02],[.02,-3.01],[.035,-2.9],[.05,-2.84],[.13,-2.42],[.15,-2.36]],m),torno([[.15,-2.36],[.185,-2.2],[.2,-1.9],[.2,-1],[.2,.35],[.19,.4]],pl(cor)),torno([[.19,.4],[.212,.41],[.212,.52],[.19,.53]],m),torno([[.19,.53],[.2,.56],[.2,2.2],[.185,2.34],[.13,2.4]],pl(cor)),torno([[.13,2.4],[.1,2.41],[.1,2.72],[.085,2.76],[0,2.77]],m));
 for(let i=0;i<7;i++)c.add(M(new T.TorusGeometry(.198,.011,10,60).rotateX(Math.PI/2),pl('#2b3531'),0,-1.98+i*.13,0));
 const k=new T.Shape();k.moveTo(-.07,0);k.lineTo(.07,0);k.lineTo(.055,-1.5);k.absarc(0,-1.5,.055,0,-Math.PI,true);k.lineTo(-.07,0);c.add(M(new T.ExtrudeGeometry(k,{depth:.03,bevelSize:.012,bevelThickness:.012,bevelSegments:3}),m,0,2.28,.24),M(new RoundedBoxGeometry(.14,.12,.2,4,.03),m,0,2.24,.19));
 c.rotation.z=-Math.PI/2;g.add(c);g.scale.setScalar(comprimento/U/5.8);return g}
// interruptor ligado, com a entrada e a saída do fio
export function interruptor({largura,cor='#00e05a'}){const g=new T.Group(),w=6.4,h=3.3,s=pilula(w,h);s.holes.push(new T.Path(pilula(w-.62,h-.62).getPoints(40)));
 const casco=pl('#e4eae7',{metalness:.25,roughness:.3});g.add(M(new T.ExtrudeGeometry(s,{depth:.62,bevelEnabled:true,bevelSize:.09,bevelThickness:.11,bevelSegments:10,curveSegments:60}),casco,0,0,-.4));
 g.add(M(new T.ExtrudeGeometry(pilula(w-.5,h-.5),{depth:.1,bevelEnabled:false,curveSegments:60}),pl(cor,{roughness:.34}),0,0,-.34));
 const r=1.2,b=torno([[0,.6],[.55,.605],[.86,.64],[1.02,.66],[1.12,.62],[1.185,.53],[r,.4],[r,-.1],[1.16,-.2]].reverse(),pl('#fbfdfc',{roughness:.22}),120);b.rotation.x=Math.PI/2;b.position.set(1.48,0,.12);g.add(b);
 const i=M(new RoundedBoxGeometry(.17,.92,.05,5,.024),pl('#f6fffa',{roughness:.4}),-1.62,0,-.22);g.add(i);
 for(const l of[-1,1]){const c=torno([[.36,0],[.52,.02],[.56,.08],[.56,.3],[.52,.36],[.47,.38],[.47,.62],[.43,.66],[.36,.66]],pl('#1b2320'),64);c.rotation.z=-l*Math.PI/2;c.position.set(l*(w/2+.02),0,-.08);g.add(c)}
 g.scale.setScalar(largura/U/w);return g}
// ponta de seta para o fim de uma linha: aponta para baixo, com o bico na origem
export function seta({raio,tamanho,cor='#00e05a'}){const g=new T.Group(),r=raio/U,l=tamanho/U;for(const s of[-1,1]){const c=M(new T.CapsuleGeometry(r,l,16,40),pl(cor));c.position.set(s*l/2*Math.SQRT1_2,l/2*Math.SQRT1_2,0);c.rotation.z=-s*Math.PI/4;g.add(c)}return g}
