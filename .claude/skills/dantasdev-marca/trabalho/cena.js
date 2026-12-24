import * as T from 'three';import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import{chave,velocimetro,estrada,roda,carro}from'./pecas-carro.js';
import{novelo}from'./pecas-la.js';import{degraus,folha,caneta,interruptor,seta}from'./pecas-estudio.js';import*as testes from'./pecas-testes.js';import*as contacto from'./pecas-contacto.js';import*as mapa from'./pecas-mapa.js';import{iniciaFilme}from'./filme.js';
const PECAS={chave,velocimetro,roda,carro,novelo,degraus,folha,caneta,interruptor,seta,...testes,...contacto,...mapa};
// 1 unidade = 100 px. Coordenadas dos dados em px, com o zero no canto superior esquerdo do carrossel.
const U=100,VD='#00e05a';
const V=(x,y,z=0)=>new T.Vector3(x/U,-y/U,z/U);
const mt=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.26,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.65,...o});
const sh=o=>{o.castShadow=o.receiveShadow=true;return o};
const ret=(w,h,r)=>{const s=new T.Shape(),a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,1.5*Math.PI);return s};
const carrega=u=>new Promise((ok,e)=>new T.TextureLoader().load(u,t=>{t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;ok(t)},0,e));
async function ecra(src,fundo,hora,lado,tinta='#0b0f0d'){const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=1179;c.height=2556;const g=c.getContext('2d');g.fillStyle=fundo;g.fillRect(0,0,1179,2556);if(lado){g.fillStyle=lado.cor;g.fillRect(lado.x*3,0,1179,2556)}g.drawImage(i,0,162,1179,i.height*1179/i.width);g.fillStyle=tinta;g.font='600 50px FD';g.fillText(hora,130,112);
 if(lado)g.fillStyle='#fff';g.lineWidth=5;g.strokeStyle=g.fillStyle;g.beginPath();g.roundRect(985,72,74,38,12);g.stroke();g.beginPath();g.roundRect(993,80,50,22,6);g.fill();[12,20,28,36].forEach((h,k)=>{g.beginPath();g.roundRect(890+k*17,110-h,11,h,4);g.fill()});
 g.fillStyle='#000';g.beginPath();g.roundRect(402,38,375,110,55);g.fill();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;return t}
function telemovel(tex,L){const g=new T.Group(),w=L/U,h=w*2.07,r=w*.155,e=w*.085;
 const c=new T.ExtrudeGeometry(ret(w-.1,h-.1,r),{depth:e,bevelEnabled:true,bevelSize:.05,bevelThickness:.07,bevelSegments:8,curveSegments:48});c.translate(0,0,-e);g.add(sh(new T.Mesh(c,mt('#3a403d',{metalness:.85,roughness:.32,envMapIntensity:1.3}))));
 const p=new T.Mesh(new T.ShapeGeometry(ret(w-.06,h-.06,r),48),mt('#050706'));p.position.z=.075;g.add(p);
 const sw=w*.925,sg=new T.ShapeGeometry(ret(sw,sw*2556/1179,r*.8),48),q=sg.attributes.position,uv=sg.attributes.uv;for(let i=0;i<q.count;i++)uv.setXY(i,q.getX(i)/sw+.5,q.getY(i)/(sw*2556/1179)+.5);
 const s=new T.Mesh(sg,new T.MeshBasicMaterial({map:tex,toneMapped:false}));s.position.z=.09;g.add(s);return g}
const PADRAO={ // cada cliente tem o seu: devolve uma imagem que se repete ao longo da linha
 riscas:cs=>{const n=512,c=document.createElement('canvas');c.width=c.height=n;const d=c.getContext('2d').createImageData(n,n),q=cs.map(h=>new T.Color(h).getRGB({},T.SRGBColorSpace));for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=q[Math.floor(((x/n+y/n)%1)*q.length)],i=(y*n+x)*4;d.data.set([k.r*255,k.g*255,k.b*255,255],i)}c.getContext('2d').putImageData(d,0,0);return c},
 liso:cs=>PADRAO.riscas([cs[0]])};
// fotografia recortada (webp com transparência), virada para a câmara
async function imagem(o){const t=await carrega(o.imagem),w=o.largura/U,m=new T.Mesh(new T.PlaneGeometry(w,w*t.image.height/t.image.width),new T.MeshBasicMaterial({map:t,transparent:true,alphaTest:.35,toneMapped:false}));m.castShadow=true;return m}
// fio de lã: três cabos torcidos, com uma textura de lã digitalizada
function fio(c,f,t){const g=new T.Group(),L=c.getLength(),r=(f.raio||30)/U,q=r*.56,N=Math.round(L*26),F=c.computeFrenetFrames(N,false),P=c.getSpacedPoints(N),v=L/((f.passo||150)/U)*2*Math.PI;
 for(let k=0;k<3;k++){const pts=P.map((p,i)=>{const a=v*i/N+k*2*Math.PI/3;return p.clone().addScaledVector(F.normals[i],Math.cos(a)*q).addScaledVector(F.binormals[i],Math.sin(a)*q)});
  const x=t.clone();x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=16;x.repeat.set(L*.55,1);x.needsUpdate=true;
  const G=new T.TubeGeometry(new T.CatmullRomCurve3(pts),N*2,r*.6,14);if(f.cores){const q=G.attributes.position,h=f.cores.map(h=>new T.Color(h)),a=new Float32Array(q.count*3);for(let i=0;i<q.count;i++)h[Math.min(h.length-1,Math.max(0,Math.floor(q.getX(i)/10.8)))].toArray(a,i*3);G.setAttribute('color',new T.BufferAttribute(a,3))}
  g.add(sh(new T.Mesh(G,new T.MeshStandardMaterial({color:f.cores?'#fff':f.cor,vertexColors:!!f.cores,map:x,bumpMap:x,bumpScale:2.5,roughness:1,envMapIntensity:.55,toneMapped:false}))))}
 return g}
iniciaFilme(PECAS);
window.faz=async D=>{await Promise.all(['600 50px FD','400 50px Geist','600 50px Geist'].map(f=>document.fonts.load(f)));const n=D.slides.length,A=D.alto||1350,m=A/200,s=new T.Scene();
 const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(2);r.setSize(1080,A);r.toneMapping=T.NeutralToneMapping;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 s.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;
 const W=n*10.8,l=new T.DirectionalLight('#fff',2);l.position.set(W/2-5,9.75-m,16);l.target.position.set(W/2,-m,0);s.add(l,l.target);l.castShadow=true;Object.assign(l.shadow.camera,{left:-W/2-4,right:W/2+4,top:4.25+m,bottom:-4.25-m,near:.1,far:60});l.shadow.mapSize.set(8192,2048);l.shadow.radius=5;l.shadow.bias=-.0006;l.shadow.normalBias=.03;
 const junto=D.alto>1350||D.cidade,luz=D.luz||[-5,9.75,16];if(junto){l.position.set(l.target.position.x+luz[0],luz[1]-m,luz[2]);r.shadowMap.type=T.PCFShadowMap;Object.assign(l.shadow.camera,{left:-12,right:12,top:15,bottom:-15});l.shadow.mapSize.set(6144,6144);l.shadow.radius=6} // stories: a luz acompanha cada um, para a sombra ficar nítida e macia

 const chao=new T.Mesh(new T.PlaneGeometry(W+10,6.5+2*m),new T.ShadowMaterial({opacity:D.alto>1350?.15:.2}));chao.position.set(W/2,-m,(D.chao||-260)/U);chao.receiveShadow=true;s.add(chao);
 const cid=D.cidade&&mapa.cidade(D.cidade);if(cid){chao.visible=false;s.add(cid.grupo)}
 for(const o of D.objetos){let g;if(o.tipo=='telemovel')g=telemovel(await ecra(o.ecra,o.fundo,o.hora,o.lado,o.tinta),o.largura);if(o.tipo=='bola')g=sh(new T.Mesh(new T.SphereGeometry(o.raio/U,48,48),mt(o.cor)));if(o.tipo=='imagem')g=await imagem(o);if(PECAS[o.tipo])g=PECAS[o.tipo](o);if(o.escala&&o.tipo!='carro')g.scale.multiplyScalar(o.escala);if(cid&&o.chao){cid.poe(g,o.x,o.y,o.ergue,o.vira);continue}g.position.copy(V(o.x||0,o.y||0,o.z||0));if(o.roda)g.rotation.set(...o.roda.map(a=>a*Math.PI/180));s.add(g)}
 for(const f of D.linhas){const c=new T.CatmullRomCurve3(f.pontos.map(p=>V(...p)),false,'centripetal');c.arcLengthDivisions=4000;if(f.tipo=='fio'){s.add(fio(c,f,await carrega(f.la)));continue}if(f.tipo=='estrada'){s.add(estrada(c,f));for(const k of f.carros||[]){const q=c.getSpacedPoints(4000),X=k.x/U,Y=-k.y/U;let b=0;q.forEach((p,i)=>{if((p.x-X)**2+(p.y-Y)**2<(q[b].x-X)**2+(q[b].y-Y)**2)b=i});const t=c.getTangentAt(b/4000),g=carro(k);g.position.copy(q[b]);g.position.z+=.42;g.traverse(o=>{o.castShadow=false});const e=.72,m=new T.Mesh(new T.ShapeGeometry(ret(2.8*e,1.2*e,.4*e)),new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.35}));m.rotation.z=Math.atan2(t.y,t.x);m.position.set(q[b].x+.07,q[b].y-.12,q[b].z+.07);s.add(m);const h=new T.Group();g.rotation.set(0,0,Math.atan2(t.y,t.x));h.add(g);s.add(h)}continue}
  const L=c.getLength(),R=(f.raio||36)/U,g=new T.TubeGeometry(c,Math.round(L*24),R,40);let m;
  if(f.padrao){const t=new T.CanvasTexture(PADRAO[f.padrao](f.cores));t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=16;t.repeat.set(Math.round(L/((f.passo||230)/U)),1);m=mt('#cfcfcf',{map:t,envMapIntensity:.5,clearcoat:.7,toneMapped:false})}else m=mt(f.cor||VD);s.add(sh(new T.Mesh(g,m)))}
 if(cid)s.traverse(o=>{if(o.material)o.material.fog=!!o.material.userData.cidade});
 const c=new T.OrthographicCamera(0,10.8,0,-A/100,.1,100);c.position.z=40;const out=[];for(let i=0;i<n;i++){c.left=i*10.8;c.right=c.left+10.8;c.updateProjectionMatrix();if(junto){l.position.x=c.left+5.4+luz[0];l.target.position.x=c.left+5.4}if(cid)cid.antes(i,s);r.render(s,c);out.push(r.domElement.toDataURL())}return out};
