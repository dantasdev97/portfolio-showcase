// Peças 3D do destaque "Dicas", de autoria própria. 1 unidade = 100 px.
import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import{pl,M,pilula,torno}from'./pecas-estudio.js';
const U=100,aco=(o={})=>pl('#d3dad7',{metalness:1,roughness:.2,envMapIntensity:1.15,...o}),preto=(o={})=>pl('#141b18',{roughness:.34,...o});
const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t};
const frente=o=>{o.rotation.x=Math.PI/2;return o};
// luz de painel com número: apagada ou acesa
export function luz({raio,numero,acesa,tomada}){const g=new T.Group();
 g.add(frente(torno([[0,-.3],[.95,-.3],[1,-.24],[1,.3],[.985,.37],[.93,.42],[.86,.42]],preto())),frente(torno([[.9,.36],[.905,.47],[.88,.535],[.835,.56],[.79,.54],[.765,.46],[.76,.36]],aco())));
 const t=tela(1024,1024,d=>{const f=d.createRadialGradient(512,470,40,512,512,512);if(acesa){f.addColorStop(0,'#5bffa0');f.addColorStop(.55,'#00f068');f.addColorStop(1,'#00b94c')}else{f.addColorStop(0,'#4a5751');f.addColorStop(.6,'#35403b');f.addColorStop(1,'#232c28')}d.fillStyle=f;d.fillRect(0,0,1024,1024);d.fillStyle=acesa?'#04120b':'#93a09a';d.font='600 560px FD';d.textAlign='center';d.fillText(numero,512,706)});
 const c=torno([[.78,.4],[.76,.47],[.68,.56],[.52,.64],[.3,.69],[.12,.705],[0,.708]],pl('#fff',{map:t,roughness:.16,toneMapped:!acesa,...(acesa?{emissive:'#fff',emissiveMap:t,emissiveIntensity:.32}:{})}),120);
 const p=c.geometry.attributes.position,u=c.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.6+.5,-p.getZ(i)/1.6+.5);g.add(frente(c));
 if(acesa){const h=new T.Mesh(new T.PlaneGeometry(3.7,3.7),new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,map:tela(512,512,d=>{const f=d.createRadialGradient(256,256,90,256,256,256);f.addColorStop(0,'rgba(0,230,96,.42)');f.addColorStop(.45,'rgba(0,230,96,.16)');f.addColorStop(1,'rgba(0,230,96,0)');d.fillStyle=f;d.fillRect(0,0,512,512)})}));h.position.z=-.29;g.add(h)}
 if(tomada){const s=torno([[.2,0],[.2,.2],[.3,.24],[.34,.2],[.36,.02],[.42,-.02],[.42,-.12]],preto({side:T.DoubleSide}),64);s.rotation.z=Math.PI/2;s.position.set(-1.02,0,.04);g.add(s);const b=M(new T.CircleGeometry(.21,40),new T.MeshBasicMaterial({color:'#000'}));b.rotation.y=-Math.PI/2;b.position.set(-1.1,0,.04);g.add(b)}
 g.scale.setScalar(raio/U);return g}
// ficha na ponta do cabo, a apontar para baixo; o cabo entra pela origem
export function ficha({raio}){const g=new T.Group(),r=raio/U;g.add(torno([[r*.9,.12],[r*1.12,.1],[r*1.3,-.02],[r*1.42,-.16],[r*1.5,-.3],[r*1.5,-.92],[r*1.42,-1],[r*.9,-1.02]].reverse(),preto()));
 for(let i=0;i<5;i++)g.add(M(new T.TorusGeometry(r*1.5,.018,10,60).rotateX(Math.PI/2),preto({color:'#2e3833'}),0,-.4-i*.09,0));
 g.add(torno([[r*.98,-.99],[r*1.02,-1.03],[r*1.02,-1.12],[r*.62,-1.13],[r*.62,-1.42]].reverse(),aco()),torno([[r*.63,-1.46],[r*.63,-1.42]],preto()),torno([[r*.62,-1.64],[r*.62,-1.46]],aco()),torno([[r*.63,-1.68],[r*.63,-1.64]],preto()),torno([[r*.6,-1.68],[r*.42,-1.74],[r*.44,-1.78],[r*.6,-1.86],[r*.5,-1.95],[r*.2,-2.02],[0,-2.03]].reverse(),aco()));return g}
// barra de pesquisa com uma lente que amplia de verdade o que está por baixo
export function pesquisa({largura,altura,texto,lente}){const g=new T.Group(),w=largura/U,h=altura/U,E=2;
 const escreve=d=>{const m=altura/2;d.lineCap='round';d.strokeStyle='#5b6861';d.lineWidth=9;d.beginPath();d.arc(m+8,m-5,24,0,7);d.moveTo(m+26,m+13);d.lineTo(m+44,m+31);d.stroke();d.fillStyle='#071210';d.letterSpacing='-1.5px';d.font=`400 ${altura*.41}px Geist`;d.fillText(texto,m+82,m+altura*.14);const x=m+82+d.measureText(texto).width+10;d.fillStyle='#00c853';d.beginPath();d.roundRect(x,m-altura*.23,7,altura*.46,3);d.fill()};
 g.add(M(new T.ExtrudeGeometry(pilula(w-.12,h-.12),{depth:.3,bevelEnabled:true,bevelSize:.06,bevelThickness:.08,bevelSegments:8,curveSegments:48}),pl('#f4f7f5'),0,0,-.38));
 const f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:tela(largura*E,altura*E,d=>{d.scale(E,E);escreve(d)})}));f.position.z=.012;g.add(f);
 const R=lente.raio,z=lente.zoom,l=new T.Mesh(new T.CircleGeometry(R/U,96),new T.MeshBasicMaterial({toneMapped:false,map:tela(R*4,R*4,d=>{d.scale(2,2);d.fillStyle='#161d1a';d.fillRect(0,0,2*R,2*R);d.translate(R,R);d.scale(z,z);d.translate(-largura/2-lente.x,-altura/2);d.fillStyle='#fbfdfc';d.beginPath();d.roundRect(0,0,largura,altura,altura/2);d.fill();escreve(d);d.setTransform(2,0,0,2,0,0);const s=d.createRadialGradient(R,R,R*.62,R,R,R);s.addColorStop(0,'rgba(7,18,16,0)');s.addColorStop(1,'rgba(7,18,16,.34)');d.fillStyle=s;d.fillRect(0,0,2*R,2*R);
  d.strokeStyle='rgba(255,255,255,.75)';d.lineCap='round';d.lineWidth=13;d.beginPath();d.arc(R,R,R*.8,3.5,4.15);d.stroke();d.lineWidth=13;d.beginPath();d.arc(R,R,R*.8,4.32,4.4);d.stroke()})}));l.position.set(lente.x/U,0,.8);g.add(l);return g}
// cabo da lupa: eixo vertical, com a anilha de metal em cima
export function punho({comprimento,raio}){const g=new T.Group(),h=comprimento/U/2,r=raio/U;g.add(torno([[r*.5,h+.14],[r*.93,h+.14],[r*1.01,h+.08],[r*1.01,h-.14],[r*.93,h-.2]].reverse(),aco()),torno([[r*.93,h-.18],[r,h-.24],[r*1.03,h-.6],[r*.94,0],[r*.98,-h+.4],[r*1.08,-h+.16],[r*1,-h+.03],[r*.6,-h]].reverse(),preto()));return g}
// cronómetro de dez segundos, parado no três
export function cronometro({raio}){const g=new T.Group(),A=Math.PI/180,pol=(a,r)=>[1024+Math.sin(a*A)*r,1024-Math.cos(a*A)*r];
 g.add(frente(torno([[0,-.62],[2.2,-.6],[2.75,-.46],[2.96,-.22],[3,0],[2.97,.2],[2.86,.36]],aco(),160)),frente(torno([[2.88,.3],[2.92,.42],[2.86,.54],[2.72,.6],[2.6,.56],[2.54,.44],[2.53,.2]],aco({roughness:.12}),160)));
 const m=tela(2048,2048,d=>{d.fillStyle='#fcfdfc';d.fillRect(0,0,2048,2048);d.lineCap='butt';d.strokeStyle='#00e660';d.lineWidth=96;d.beginPath();d.arc(1024,1024,884,-90*A,18*A);d.stroke();
  for(let i=0;i<100;i++){const a=i*3.6,G=i%10==0,H=i%5==0;d.strokeStyle='#071210';d.lineWidth=G?17:H?9:5;d.beginPath();d.moveTo(...pol(a,932));d.lineTo(...pol(a,G?800:H?842:872));d.stroke()}
  d.fillStyle='#071210';d.textAlign='center';d.textBaseline='middle';for(let i=1;i<=10;i++){const[x,y]=pol(i*36,672);d.font=`600 ${i==3?236:176}px FD`;d.fillText(i,x,y+12)}
  d.font='400 92px Geist';d.fillStyle='#5b6861';d.fillText('segundos',1024,1400)});
 const q=new T.Mesh(new T.CircleGeometry(2.58,120),new T.MeshStandardMaterial({color:'#eef1ef',map:m,roughness:.7,envMapIntensity:.55}));q.receiveShadow=true;q.position.z=.3;g.add(q);
 const v=new T.Shape();v.moveTo(-.075,-.62);v.lineTo(.075,-.62);v.lineTo(.03,1.2);v.lineTo(0,1.32);v.lineTo(-.03,1.2);const n=M(new T.ExtrudeGeometry(v,{depth:.03,bevelSize:.014,bevelThickness:.014,bevelSegments:3}),preto());n.rotation.z=-108*A;n.position.z=.46;g.add(n,frente(torno([[.2,.44],[.2,.52],[.16,.57],[0,.58]],preto())),frente(torno([[.09,.57],[.08,.61],[0,.62]],aco())));
 g.add(torno([[.34,2.86],[.34,3.02],[.27,3.06],[.27,3.2]],aco(),64));const k=torno([[.27,3.18],[.38,3.2],[.41,3.24],[.41,3.5],[.37,3.56],[0,3.58]],aco(),64);g.add(k);for(let i=0;i<26;i++){const a=i/26*2*Math.PI;g.add(M(new T.CapsuleGeometry(.032,.2,4,8),aco(),Math.cos(a)*.41,3.37,Math.sin(a)*.41))}
 const b=M(new T.TorusGeometry(.98,.1,24,120,Math.PI*1.72),aco());b.rotation.z=-Math.PI*.36;b.position.y=3.42;g.add(b);
 for(const s of[-1,1]){const c=torno([[.15,0],[.15,.2],[.23,.22],[.25,.26],[.25,.4],[.21,.45],[0,.46]],aco(),48);c.rotation.z=-s*38*A;c.position.set(s*Math.sin(38*A)*2.9,Math.cos(38*A)*2.9,0);g.add(c)}
 g.scale.setScalar(raio/U/3);return g}
// envelope aberto, forrado a verde, com um cartão a sair
export function envelope({largura,titulo,texto}){const g=new T.Group(),W=6,H=3.8,a=W/2,b=H/2,papel=(c='#b4bfb9')=>pl(c,{clearcoat:0,roughness:.8,envMapIntensity:.6});
 const pol=(p,r)=>{const s=new T.Shape(),n=p.length;p.forEach((q,i)=>{const A=new T.Vector2(...p[(i+n-1)%n]),B=new T.Vector2(...q),C=new T.Vector2(...p[(i+1)%n]),k=q[2]??r,u=B.clone().add(A.sub(B).setLength(k)),v=B.clone().add(C.sub(B).setLength(k));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);s.quadraticCurveTo(B.x,B.y,v.x,v.y)});s.closePath();return s};
 const chapa=(p,r,m,z,e=.03)=>{const o=M(new T.ExtrudeGeometry(pol(p,r),{depth:e,bevelSize:.018,bevelThickness:.014,bevelSegments:4,curveSegments:24}),m);o.position.z=z;return o};
 g.add(chapa([[-a,-b],[a,-b],[a,b],[-a,b]],.14,papel(),-.1));
 const t=chapa([[-a+.04,0,.1],[a-.04,0,.1],[0,2.5,.5]],.1,papel(),0);t.position.set(0,b-.03,-.08);t.rotation.x=-.12;const f=chapa([[-a+.42,.02,.1],[a-.42,.02,.1],[0,2.24,.42]],.1,pl('#00e05a',{clearcoat:0,roughness:.75}),0,.01);f.position.set(0,b-.02,-.035);f.rotation.x=-.12;g.add(t,f);
 const cw=3.9,ch=3.4,c=chapa([[-cw/2,-ch/2],[cw/2,-ch/2],[cw/2,ch/2],[-cw/2,ch/2]],.12,papel('#e3e7e5'),0);c.position.set(0,b-.45,.06);g.add(c);
 const l=new T.Mesh(new T.PlaneGeometry(cw,ch),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:tela(1170,1020,d=>{d.fillStyle='#071210';d.letterSpacing='-6px';d.font='600 190px FD';d.fillText(titulo,96,232);d.letterSpacing='-1px';d.fillStyle='#4d5a53';d.font='400 104px Geist';d.fillText(texto,100,362)})}));l.position.set(0,b-.45,.115);g.add(l);
 g.add(chapa([[-a,b,.1],[-.1,-.1,.3],[-a,-b,.14]],.1,papel('#a9b5ae'),.17),chapa([[a,b,.1],[a,-b,.14],[.1,-.1,.3]],.1,papel('#a9b5ae'),.17),chapa([[-a,-b,.14],[a,-b,.14],[.0,.32,.5]],.1,papel('#bcc7c1'),.25));
 g.scale.setScalar(largura/U/W);return g}
