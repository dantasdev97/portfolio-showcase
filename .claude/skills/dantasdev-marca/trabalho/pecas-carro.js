// Peças de carro em 3D para os trabalhos deste ramo. Medidas em px (1 unidade = 100 px).
import * as T from 'three';
const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const pm=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.26,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.7,...o});
const metal=(c='#c9d1d6')=>pm(c,{metalness:.95,roughness:.24,envMapIntensity:1.5,clearcoat:.4});
export const forma=ps=>{const s=new T.Shape();ps.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
export const arred=(w,h,r)=>{const s=new T.Shape(),a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,1.5*Math.PI);return s};
const ext=(s,d,b=.06,bs=b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:bs,bevelThickness:b,bevelSegments:8,curveSegments:40});
// chave de ponta e mola, com o desenho de uma chave verdadeira: friso cromado, botão da mola, palhetão fresado
export function chave({cor='#fff'}){const g=new T.Group(),k=pm('#15191b',{roughness:.5,clearcoat:.35,clearcoatRoughness:.4}),a=metal('#d3dade');a.roughness=.2;
 const canto=(ps,r)=>{const s=new T.Shape(),n=ps.length;ps.forEach((p,i)=>{const A=ps[(i+n-1)%n],B=ps[(i+1)%n],d=(u,v,w)=>{const l=Math.hypot(v[0]-u[0],v[1]-u[1]);return[u[0]+(v[0]-u[0])*w/l,u[1]+(v[1]-u[1])*w/l]},q=d(p,A,r),e=d(p,B,r);i?s.lineTo(...q):s.moveTo(...q);s.quadraticCurveTo(...p,...e)});s.closePath();return s};
 const corpo=e=>[[-.82-e,2.05+e],[.72+e,2.05+e],[1.2+e,1.5],[1.2+e,-1.55],[.66+e,-2.12-e],[-.66-e,-2.12-e],[-1.2-e,-1.55],[-1.2-e,1.6]];
 g.add(M(ext(canto(corpo(0),.3),.5,.12),k,0,0,-.42),M(ext(canto(corpo(.045),.3),.1,.05),a,0,0,-.24));
 // tampa superior, com junta
 g.add(M(ext(canto([[-.72,1.0],[.98,1.0],[1.0,-1.45],[.56,-1.92],[-.56,-1.92],[-1.0,-1.45],[-1.0,.72]],.26),.05,.05),pm('#1d2326',{roughness:.42,clearcoat:.5}),0,0,.17));
 // palhetão: colarinho, lâmina e canal fresado
 g.add(M(ext(canto([[-.98,2.02],[-.3,2.02],[-.36,2.42],[-.92,2.42]],.08),.2,.05),a,0,0,-.22),M(ext(canto([[-.86,2.3],[-.42,2.3],[-.42,4.72],[-.58,4.95],[-.7,4.95],[-.86,4.72]],.07),.12,.035),metal('#c3ccd1'),0,0,-.18));
 const f=[[-.71,2.6],[-.71,3.02],[-.6,3.2],[-.6,3.5],[-.7,3.7],[-.7,3.96],[-.58,4.16],[-.62,4.5],[-.64,4.62]],cv=new T.CatmullRomCurve3(f.map(([x,y])=>new T.Vector3(x,y,-.02)),false,'centripetal'),cn=M(new T.TubeGeometry(cv,120,.062,16),pm('#69747b',{metalness:.9,roughness:.35,clearcoat:.2,envMapIntensity:.8}));cn.scale.z=.35;cn.position.z=-.012;g.add(cn);
 // botão da mola
 g.add(M(new T.CylinderGeometry(.33,.35,.2,64).rotateX(Math.PI/2),pm('#0c0f11'),-.62,1.5,.2),M(new T.CylinderGeometry(.26,.29,.16,64).rotateX(Math.PI/2),a,-.62,1.5,.3),M(new T.SphereGeometry(.262,48,24,0,6.3,0,Math.PI/2).rotateX(Math.PI/2).scale(1,1,.22),a,-.62,1.5,.38));
 // botões com símbolos
 const b=(s,m,x,y)=>g.add(M(ext(s,.09,.055),m,x,y,.27)),ic=(d,x,y,t)=>{const c=document.createElement('canvas');c.width=c.height=256;const q=c.getContext('2d');q.strokeStyle=q.fillStyle='#fff';q.lineWidth=2.1;q.lineCap=q.lineJoin='round';q.scale(256/24,256/24);d.forEach(e=>q.stroke(new Path2D(e)));const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=16;const o=new T.Mesh(new T.PlaneGeometry(t,t),new T.MeshBasicMaterial({map:m,transparent:true,toneMapped:false}));o.position.set(x,y,.425);g.add(o)};
 const pr=()=>pm('#262d31',{roughness:.45,clearcoat:.5});
 b(canto([[-.71,-.31],[.71,-.31],[.71,.31],[-.71,.31]],.3),pm(cor,{roughness:.34}),0,.42);b(canto([[-.71,-.31],[.71,-.31],[.71,.31],[-.71,.31]],.3),pr(),0,-.4);b(canto([[-.71,-.31],[.71,-.31],[.71,.31],[-.71,.31]],.3),pr(),0,-1.22);
 const cad='M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z'; // símbolos do lucide (ISC)
 ic([cad,'M7 11V7a5 5 0 0 1 10 0v4'],0,.42,.4);ic([cad,'M7 11V7a5 5 0 0 1 9.9-1'],0,-.4,.4);ic(['M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2','M9 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0','M9 17h6','M19 17a2 2 0 1 1-4 0a2 2 0 1 1 4 0'],0,-1.22,.5);
 // luz de aviso e argola
 g.add(M(new T.SphereGeometry(.045,24,16),new T.MeshBasicMaterial({color:'#00e660',toneMapped:false}),.62,1.5,.22),M(ext(canto([[-.34,-2.0],[.34,-2.0],[.26,-2.36],[-.26,-2.36]],.1),.16,.04),a,0,0,-.2));
 const r=M(new T.TorusGeometry(.5,.055,20,96),a,.06,-2.72,-.1);r.rotation.set(.25,.35,0);const r2=M(new T.TorusGeometry(.5,.055,20,96),a,.06,-2.72,-.2);r2.rotation.set(.25,.35,0);r.castShadow=r2.castShadow=false;g.add(r,r2);return g}
// conta-minutos com o desenho de um conta-rotações: aro cromado, mostrador iluminado, visor, ponteiro e vidro
export function velocimetro({raio,maximo=9,valor,texto,cor}){const g=new T.Group(),R=raio/100,H=R*.9,tt=v=>(231-207*v/maximo)*Math.PI/180;
 const lat=(ps,m)=>{const o=M(new T.LatheGeometry(ps.map(([a,b])=>new T.Vector2(a*R,b*R)),200).rotateX(Math.PI/2),m);m.side=T.DoubleSide;g.add(o)};
 lat([[.9,-.08],[1.0,-.1],[1.045,-.02],[1.05,.06],[1.03,.115],[.995,.13],[.965,.115],[.95,.08]],pm('#c4ccd1',{metalness:.95,roughness:.17,envMapIntensity:1.5,clearcoat:.6}));lat([[.955,.085],[.93,.05],[.9,.0],[.89,-.05]],pm('#0a0e10',{roughness:.35,envMapIntensity:.8}));
 const c=document.createElement('canvas');c.width=c.height=2048;const x=c.getContext('2d'),C=1024,q=C/.9*.9,P=(a,r)=>[C+Math.cos(a)*r*C,C-Math.sin(a)*r*C];let d=x.createRadialGradient(C,C*.8,60,C,C,C);d.addColorStop(0,'#1f282b');d.addColorStop(.62,'#12181a');d.addColorStop(1,'#080b0c');x.fillStyle=d;x.fillRect(0,0,2048,2048);
 x.beginPath();x.arc(C,C,C*.5,0,7);x.fillStyle='rgba(0,0,0,.28)';x.fill();x.lineCap='butt';
 const arco=(r,w,a,b,k,luz)=>{x.save();x.beginPath();x.arc(C,C,r*C,-tt(a),-tt(b));x.lineWidth=w;x.strokeStyle=k;if(luz){x.shadowColor=cor;x.shadowBlur=luz}x.stroke();x.restore()};
 arco(.955,9,0,maximo,cor,40);arco(.88,86,0,valor,cor+'2e');
 for(let i=0;i<=maximo*10;i++){const v=i/10,a=tt(v),G=i%10==0,m=i%5==0,k=v<=valor+.001;x.save();x.beginPath();x.moveTo(...P(a,.93));x.lineTo(...P(a,G?.815:m?.845:.87));x.lineWidth=G?17:m?11:8;x.strokeStyle=k?cor:'#eef4f1';if(k){x.shadowColor=cor;x.shadowBlur=22}x.stroke();x.restore()}
 x.textAlign='center';x.textBaseline='middle';for(let v=0;v<=maximo;v++){x.save();x.font=(v==valor?'600 214px':'600 150px')+' FD';x.fillStyle=v==valor?cor:'#eef4f1';if(v==valor){x.shadowColor=cor;x.shadowBlur=46}const[a,b]=P(tt(v),v==valor?.655:.69);x.fillText(v,a,b+8);x.restore()}
 const vx=C-325,vy=1530,vw=690,vh=226;x.save();x.shadowColor=cor;x.shadowBlur=70;d=x.createLinearGradient(0,vy,0,vy+vh);d.addColorStop(0,'#12f576');d.addColorStop(1,'#00c853');x.fillStyle=d;x.beginPath();x.roundRect(vx,vy,vw,vh,44);x.fill();x.restore();x.fillStyle='rgba(0,40,18,.07)';for(let i=0;i<vh;i+=8)x.fillRect(vx,vy+i,vw,3);x.fillStyle='#04140b';x.font='600 142px FD';x.letterSpacing='-5px';x.fillText(texto,vx+vw/2,vy+vh/2+10);
 const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=16;const f=new T.Mesh(new T.CircleGeometry(R*.93,160),new T.MeshBasicMaterial({map:m,toneMapped:false}));f.position.z=-R*.045;g.add(f);
 // sombra do aro e do ponteiro no mostrador
 const so=(e,o,X,Y,Z)=>{const k=new T.Mesh(e,new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:o,depthWrite:false}));k.position.set(X,Y,Z);g.add(k);return k};
 const pt=[[-.2,-.034],[-.17,-.042],[.46,-.011],[.49,0],[.46,.011],[-.17,.042],[-.2,.034]].map(([a,b])=>[a*R,b*R]),a=tt(valor);for(const[o,e]of[[.22,1.25],[.3,1]]){const k=so(new T.ShapeGeometry(forma(pt.map(([u,v])=>[u,v*e*1.4]))),o,R*.03,-R*.045,-R*.03);k.rotation.z=a}so(new T.CircleGeometry(R*.15,64),.35,R*.03,-R*.045,-R*.028);
 const n=M(ext(forma(pt),R*.012,R*.008),new T.MeshPhysicalMaterial({color:cor,emissive:cor,emissiveIntensity:.35,roughness:.3,clearcoat:1,envMapIntensity:.5}),0,0,R*.05);n.rotation.z=a;g.add(n);
 lat([[0,.15],[.05,.148],[.09,.138],[.112,.115],[.12,.08],[.12,.0]],pm('#1b2124',{roughness:.22,envMapIntensity:1.2}));lat([[.12,.03],[.136,.03],[.14,.015],[.14,-.03]],metal());
 // reflexo do vidro
 const e=document.createElement('canvas');e.width=e.height=1024;const y=e.getContext('2d');y.beginPath();y.arc(512,512,500,0,7);y.clip();y.beginPath();y.ellipse(400,150,640,430,-.35,0,7);d=y.createLinearGradient(250,0,520,560);d.addColorStop(0,'rgba(255,255,255,.2)');d.addColorStop(1,'rgba(255,255,255,.015)');y.fillStyle=d;y.fill();const h=new T.CanvasTexture(e);h.colorSpace=T.SRGBColorSpace;const u=new T.Mesh(new T.CircleGeometry(R*.95,128),new T.MeshBasicMaterial({map:h,transparent:true,depthWrite:false,toneMapped:false}));u.position.z=R*.1;u.renderOrder=3;g.add(u);g.traverse(o=>{o.castShadow=false});return g}
// estrada: fita virada para a câmara, em três camadas (bermas, asfalto, tracejado)
export function estrada(c,{largura=104,asfalto='#262c30',mapa,berma='#f4f8f6',traco='#f4f8f6'}){const g=new T.Group(),L=c.getLength(),n=Math.round(L*20),P=c.getSpacedPoints(n);
 const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)];const x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1;return[-y/l,x/l]});
 const fita=(w,z,i0,i1,cor,som)=>{const v=[],q=[],uv=[];for(let i=i0;i<=i1;i++){const p=P[i],m=N[i];v.push(p.x+m[0]*w,p.y+m[1]*w,p.z+z,p.x-m[0]*w,p.y-m[1]*w,p.z+z);uv.push(i/52,0,i/52,w);if(i<i1){const k=(i-i0)*2;q.push(k,k+1,k+2,k+1,k+3,k+2)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(q);e.computeVertexNormals();const o=new T.Mesh(e,new T.MeshStandardMaterial({color:cor,roughness:.95,envMapIntensity:.25,side:T.DoubleSide,...(cor==asfalto&&mapa?{map:mapa,bumpMap:mapa,bumpScale:1.2}:{})}));o.castShadow=som;o.receiveShadow=true;g.add(o)};
 const w=largura/200;fita(w,-.03,0,n,'#000',false);const sb=g.children[0];sb.material=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.16,side:T.DoubleSide});sb.position.set(.07,-.16,-.02);sb.receiveShadow=false;fita(w,0,0,n,berma,false);fita(w*.88,.03,0,n,asfalto,false);const t=11,s=20;for(let i=4;i+t<n;i+=s)fita(w*.07,.06,i,i+t,traco,false);return g}
