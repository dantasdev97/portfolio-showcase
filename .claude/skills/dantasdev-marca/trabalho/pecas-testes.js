// Peças 3D do destaque "Dicas", de autoria própria. 1 unidade = 100 px.
import * as T from 'three';import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';import{pl,M,pilula,torno}from'./pecas-estudio.js';
const U=100;export const aco=(o={})=>pl('#d3dad7',{metalness:1,roughness:.2,envMapIntensity:1.15,...o}),preto=(o={})=>pl('#141b18',{roughness:.34,...o});
export const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t};
export const frente=o=>{o.rotation.x=Math.PI/2;return o};
// luz de painel com número. portas: ângulos onde o cabo entra; vazia: ângulo de uma tomada sem cabo; fio: raio do cabo em px
export function luz({raio,numero,acesa,portas=[],vazia,fio=34}){const g=new T.Group(),k=fio/raio;
 g.add(frente(torno([[0,-.44],[.93,-.44],[.99,-.38],[1,-.3],[1,.26],[.985,.34],[.94,.4],[.86,.41]],preto(),140)),frente(torno([[.915,.34],[.92,.45],[.895,.52],[.845,.55],[.8,.53],[.775,.46],[.765,.34]],aco({roughness:.14}),140)));
 const t=tela(1024,1024,d=>{const f=d.createRadialGradient(512,560,30,512,512,520);if(acesa){f.addColorStop(0,'#d6ffe4');f.addColorStop(.3,'#7dffac');f.addColorStop(.62,'#12f26f');f.addColorStop(.88,'#00d056');f.addColorStop(1,'#00a144')}else{f.addColorStop(0,'#46524c');f.addColorStop(.6,'#313b36');f.addColorStop(1,'#1d2522')}d.fillStyle=f;d.fillRect(0,0,1024,1024);d.fillStyle=acesa?'#04120b':'#aeb9b3';d.font='600 580px FD';d.textAlign='center';d.fillText(numero,512,714)});
 const c=torno([[.785,.38],[.765,.45],[.69,.53],[.53,.6],[.3,.645],[.12,.66],[0,.662]],acesa?pl('#0c0f0d',{emissive:'#fff',emissiveMap:t,emissiveIntensity:1,roughness:.14,envMapIntensity:.55,toneMapped:false}):pl('#fff',{map:t,roughness:.14,envMapIntensity:.6}),140);
 const p=c.geometry.attributes.position,u=c.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/1.6+.5,-p.getZ(i)/1.6+.5);g.add(frente(c));
 // acesa: o verde reflete-se no aro de metal, sem mancha na parede
 if(acesa)g.add(frente(torno([[.8,.5],[.79,.535],[.765,.5]],new T.MeshBasicMaterial({color:'#7dffab',toneMapped:false}),140)));
 for(const q of[...portas,...(vazia==null?[]:[vazia])]){const v=q===vazia,h=new T.Group(),e=torno([[k*1.75,-.12],[k*1.75,.05],[k*1.62,.09],[k*1.42,.1]],aco({roughness:.18}),72),b=torno([[k*1.4,.08],[k*1.42,.2],[k*1.34,.27],[k*1.2,.29],[k*1.04,.28],[k*1.02,.22]].concat(v?[[k*1.02,.02]]:[]),preto({side:T.DoubleSide}),72);h.add(e,b);
  if(v){const f=new T.Mesh(new T.CircleGeometry(k*1.03,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#020403'}));f.position.y=.05;h.add(f)}
  h.position.y=.985;const w=new T.Group();w.add(h);w.rotation.z=(q-90)*Math.PI/180;w.position.z=-.04;g.add(w)}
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
// cronómetro de dez segundos, parado no três. Os números ficam por fora da escala, para o ponteiro não os tapar
export function cronometro({raio}){const g=new T.Group(),A=Math.PI/180,pol=(a,r)=>[1024+Math.sin(a*A)*r,1024-Math.cos(a*A)*r];
 g.add(frente(torno([[0,-.62],[2.2,-.6],[2.72,-.5],[2.93,-.3],[3,-.06],[3,.06],[2.95,.24],[2.88,.33]],aco(),180)),frente(torno([[2.9,.28],[2.93,.4],[2.88,.52],[2.76,.59],[2.66,.57],[2.61,.48],[2.6,.2]],aco({roughness:.1}),180)));
 const m=tela(2048,2048,d=>{d.fillStyle='#fdfefd';d.fillRect(0,0,2048,2048);d.lineCap='butt';d.strokeStyle='#00e660';d.lineWidth=92;d.beginPath();d.arc(1024,1024,694,-90*A,18*A);d.stroke();
  d.strokeStyle='#071210';d.lineWidth=5;d.beginPath();d.arc(1024,1024,742,0,7);d.stroke();
  for(let i=0;i<100;i++){const a=i*3.6,G=i%10==0,H=i%5==0;d.lineWidth=G?17:H?9:5;d.beginPath();d.moveTo(...pol(a,742));d.lineTo(...pol(a,G?622:H?668:698));d.stroke()}
  d.fillStyle='#071210';d.textAlign='center';d.textBaseline='middle';for(let i=1;i<=10;i++){const[x,y]=pol(i*36,872);d.font=`600 ${i==3?222:164}px FD`;d.fillText(i,x,y+12)}
  d.font='400 84px Geist';d.fillStyle='#5b6861';d.fillText('segundos',1024,1330);
  const v=d.createRadialGradient(1024,1024,900,1024,1024,1024);v.addColorStop(0,'rgba(7,18,16,0)');v.addColorStop(1,'rgba(7,18,16,.2)');d.fillStyle=v;d.fillRect(0,0,2048,2048)});
 const q=new T.Mesh(new T.CircleGeometry(2.63,140),new T.MeshBasicMaterial({map:m,toneMapped:false}));q.position.z=.3;g.add(q);
 const pont=()=>{const v=new T.Shape();v.moveTo(-.1,-.66);v.lineTo(.1,-.66);v.lineTo(.062,0);v.lineTo(.03,1.62);v.lineTo(0,1.74);v.lineTo(-.03,1.62);v.lineTo(-.062,0);v.closePath();return v};
 for(const[x,y,o]of[[.05,-.07,.1],[.06,-.085,.08],[.075,-.1,.06]]){const h=new T.Mesh(new T.ShapeGeometry(pont()),new T.MeshBasicMaterial({color:'#071210',transparent:true,opacity:o,depthWrite:false}));h.rotation.z=-108*A;h.position.set(x,y,.31+o/50);g.add(h)}
 const n=M(new T.ExtrudeGeometry(pont(),{depth:.03,bevelSize:.012,bevelThickness:.014,bevelSegments:3}),preto());n.rotation.z=-108*A;n.position.z=.42;g.add(n,frente(torno([[.21,.4],[.21,.5],[.17,.55],[0,.56]],preto())),frente(torno([[.1,.55],[.09,.59],[0,.6]],aco())));
 // reflexo do vidro
 const rx=new T.Mesh(new T.CircleGeometry(2.6,140),new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,map:tela(1024,1024,d=>{const f=d.createLinearGradient(120,60,620,640);f.addColorStop(0,'rgba(255,255,255,.26)');f.addColorStop(1,'rgba(255,255,255,0)');d.fillStyle=f;d.beginPath();d.arc(512,512,500,Math.PI*.86,Math.PI*1.62);d.arc(690,700,640,Math.PI*1.52,Math.PI*.98,true);d.closePath();d.fill()})}));rx.position.z=.62;g.add(rx);
 // coroa, botões e argola presa ao colo da coroa
 g.add(torno([[.42,2.8],[.42,2.98],[.33,3.04],[.3,3.1],[.3,3.26],[.33,3.3]],aco(),72),torno([[.3,3.28],[.42,3.3],[.46,3.35],[.46,3.68],[.41,3.75],[.2,3.78],[0,3.785]],aco(),72));for(let i=0;i<30;i++){const a=i/30*2*Math.PI;g.add(M(new T.CapsuleGeometry(.03,.24,4,8),aco(),Math.cos(a)*.46,3.515,Math.sin(a)*.46))}
 const R=.98,y=3.17,cy=y+Math.sqrt(R*R-.36*.36),ab=Math.asin(.36/R),b=M(new T.TorusGeometry(R,.1,28,140,2*Math.PI-2*ab),aco({roughness:.12}));b.rotation.z=-Math.PI/2+ab;b.position.y=cy;g.add(b);for(const l of[-1,1])g.add(M(new T.SphereGeometry(.15,32,24),aco(),l*.36,y,0));
 for(const l of[-1,1]){const c=torno([[.2,-.1],[.2,.06],[.15,.09],[.15,.2],[.24,.22],[.26,.26],[.26,.42],[.21,.47],[0,.48]],aco(),56);c.rotation.z=-l*40*A;c.position.set(l*Math.sin(40*A)*2.95,Math.cos(40*A)*2.95,0);g.add(c)}
 g.scale.setScalar(raio/U/3);return g}
// envelope aberto, forrado a verde, com um cartão a sair
export function envelope({largura,titulo,texto}){const g=new T.Group(),W=6,H=3.9,a=W/2,b=H/2,papel=c=>pl(c,{clearcoat:0,roughness:.86,envMapIntensity:.5});
 const pol=(p,r)=>{const s=new T.Shape(),n=p.length;p.forEach((q,i)=>{const A=new T.Vector2(...p[(i+n-1)%n]),B=new T.Vector2(...q),C=new T.Vector2(...p[(i+1)%n]),k=q[2]??r,u=B.clone().add(A.sub(B).setLength(k)),v=B.clone().add(C.sub(B).setLength(k));i?s.lineTo(u.x,u.y):s.moveTo(u.x,u.y);s.quadraticCurveTo(B.x,B.y,v.x,v.y)});s.closePath();return s};
 const chapa=(p,r,m,z,e=.03)=>{const o=M(new T.ExtrudeGeometry(pol(p,r),{depth:e,bevelSize:.014,bevelThickness:.012,bevelSegments:4,curveSegments:28}),m);o.position.z=z;return o};
 // sombra suave desenhada: a mesma forma, várias vezes, um pouco maior e mais abaixo
 const sombra=(p,r,z,dy,n=7,op=.05)=>{for(let i=1;i<=n;i++){const o=new T.Mesh(new T.ShapeGeometry(pol(p,r),24),new T.MeshBasicMaterial({color:'#0a1f16',transparent:true,opacity:op,depthWrite:false,toneMapped:false}));o.scale.setScalar(1+i*.007);o.position.set(0,dy*i/n,z+i*.0004);o.renderOrder=1;g.add(o)}};
 // aba aberta e forro
 const aba=[[-a,0,.06],[a,0,.06],[0,2.42,.55]],fo=[[-a+.4,.1,.08],[a-.4,.1,.08],[0,2.14,.44]],t=new T.Group();t.add(chapa(aba,.1,papel('#b9c0bd'),-.02,.02),chapa(fo,.1,papel('#00c44e'),.012,.006));t.position.set(0,b-.05,-.06);t.rotation.x=-.1;g.add(t);
 g.add(chapa([[-a,-b,.12],[a,-b,.12],[a,b,.05],[-a,b,.05]],.1,papel('#8f9995'),-.1,.03));
 const cw=4.2,ch=3.4,cy=b-.42,cp=[[-cw/2,cy-ch/2],[cw/2,cy-ch/2],[cw/2,cy+ch/2],[-cw/2,cy+ch/2]];sombra(cp,.12,-.02,-.05,7,.045);g.add(chapa(cp,.12,papel('#dfe3e1'),.02,.02));
 const l=new T.Mesh(new T.PlaneGeometry(cw,ch),new T.MeshBasicMaterial({transparent:true,toneMapped:false,map:tela(1260,1020,d=>{d.fillStyle='#071210';d.letterSpacing='-8px';d.font='600 236px FD';d.fillText(titulo,92,262);d.letterSpacing='-1px';d.fillStyle='#45524b';d.font='400 116px Geist';d.fillText(texto,98,416)})}));l.position.set(0,cy,.062);l.renderOrder=2;g.add(l);
 // bolso da frente: um corpo só, com o recorte em V, e as três abas por cima
 const v=[[-a,b,.05],[-a,-b,.12],[a,-b,.12],[a,b,.05],[0,-.2,.2]],e=[[-a,b,.05],[-a,-b,.12],[.12,-.29,.2]],d=[[a,b,.05],[-.12,-.29,.2],[a,-b,.12]],f=[[-a+.04,-b,.1],[a-.04,-b,.1],[0,.3,.5]];
 sombra(v,.1,.07,.09,7,.05);g.add(chapa(v,.1,papel('#a3aca8'),.09,.05),chapa(e,.1,papel('#adb6b2'),.15,.012),chapa(d,.1,papel('#adb6b2'),.15,.012));sombra(f,.1,.19,.1,8,.045);g.add(chapa(f,.1,papel('#c2c9c6'),.21,.016));
 g.scale.setScalar(largura/U/W);return g}
