// Novelo de lã 3D, de autoria própria. 1 unidade = 100 px.
import * as T from 'three';
const sorte=s=>()=>((s=Math.imul(s^s>>>15,1|s)+0x6D2B79F5|0),((s^s>>>14)>>>0)/4294967296);
let fibras;const pelo=()=>{if(fibras)return fibras;const c=document.createElement('canvas');c.width=c.height=512;const g=c.getContext('2d'),r=sorte(7);g.fillStyle='#8c8c8c';g.fillRect(0,0,512,512);for(let i=0;i<5200;i++){const x=r()*512,y=r()*512,a=.35+(r()-.5)*.7,l=14+r()*44;g.strokeStyle=`rgba(${r()>.5?'255,255,255':'0,0,0'},${.08+r()*.2})`;g.lineWidth=.8+r()*1.4;for(const d of[0,-512,512]){g.beginPath();g.moveTo(x+d,y);g.lineTo(x+d+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}fibras=new T.CanvasTexture(c);fibras.wrapS=fibras.wrapT=T.RepeatWrapping;fibras.anisotropy=8;return fibras};
// fio de três cabos torcidos: P pontos, N e B a base em cada ponto
function cabo(P,N,B,R,torcer,A=15){const n=P.length,p=[],u=[],x=[],v=new T.Vector3();let s=0;
 for(let i=0;i<n;i++){if(i)s+=P[i].distanceTo(P[i-1]);for(let j=0;j<=A;j++){const t=j/A*2*Math.PI,r=R*(.7+.36*Math.abs(Math.cos(1.5*(t-s*torcer))));v.copy(P[i]).addScaledVector(N[i],Math.cos(t)*r).addScaledVector(B[i],Math.sin(t)*r);p.push(v.x,v.y,v.z);u.push(s*1.6,j/A)}}
 for(let i=0;i<n-1;i++)for(let j=0;j<A;j++){const a=i*(A+1)+j,b=a+A+1;x.push(a,b,a+1,b,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(x);g.computeVertexNormals();return g}
let formas;function voltas(){if(formas)return formas;const r=sorte(23),R=.062,out=[];
 // cada meada são voltas lado a lado; as últimas ficam por cima e viradas para quem vê
 const M=[[1,.2,.1],[.1,1,.3],[.5,-.6,.8],[-.7,.5,.6],[.2,.9,-.6],[.9,-.5,.35],[-.35,-.85,.5],[.75,.62,.28],[-.78,.6,.22]];
 M.forEach((m,k)=>{const q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),new T.Vector3(...m).normalize()),H=k>6?7:9,Z=.86+k*.022;
  for(let i=0;i<H;i++){const d=(i-(H-1)/2)*.113+(r()-.5)*.02+(k>6?(k-7.5)*.12:0),z=Z+(r()-.5)*.016,a=Math.sqrt(Math.max(.05,z*z-d*d)),P=[],N=[],B=[],w=r()*6.28,bz=new T.Vector3(0,0,1).applyQuaternion(q);
   for(let j=0;j<=170;j++){const f=j/170*2*Math.PI,o=d+Math.sin(f*2+w)*.012,n=new T.Vector3(Math.cos(f)*a,Math.sin(f)*a,o).applyQuaternion(q);P.push(n);const e=n.clone().normalize();N.push(e);B.push(bz.clone().addScaledVector(e,-bz.dot(e)).normalize())}
   out.push(cabo(P,N,B,R,15))}});
 const c=new T.CatmullRomCurve3([[.3,-.78,.68],[.52,-.95,.5],[.8,-1.08,.3],[1.08,-1.02,.3],[1.3,-1.1,.32]].map(p=>new T.Vector3(...p))),n=120,F=c.computeFrenetFrames(n,false);out.push(cabo(c.getSpacedPoints(n),F.normals,F.binormals,R*.95,15));
 return formas=out}
export function novelo({cor,largura}){const g=new T.Group(),m=new T.MeshPhysicalMaterial({color:cor,roughness:1,bumpMap:pelo(),bumpScale:1.4,envMapIntensity:.7,sheen:.6,sheenRoughness:.7,sheenColor:new T.Color(cor).lerp(new T.Color('#fff'),.5),toneMapped:false});
 for(const f of voltas()){const o=new T.Mesh(f,m);o.castShadow=o.receiveShadow=true;g.add(o)}
 const k=new T.Mesh(new T.SphereGeometry(.88,48,32),new T.MeshStandardMaterial({color:new T.Color(cor).multiplyScalar(.45),roughness:1}));g.add(k);g.scale.setScalar(largura/200/1.06);return g}
