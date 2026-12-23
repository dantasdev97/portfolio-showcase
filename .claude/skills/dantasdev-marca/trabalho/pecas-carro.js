// Peças de carro em 3D para os trabalhos deste ramo. Medidas em px (1 unidade = 100 px).
import * as T from 'three';
const M=(g,m,x=0,y=0,z=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;return o};
const pm=(c,o={})=>new T.MeshPhysicalMaterial({color:c,roughness:.26,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:.7,...o});
const metal=(c='#c9d1d6')=>pm(c,{metalness:.95,roughness:.24,envMapIntensity:1.5,clearcoat:.4}),borracha=()=>pm('#15191b',{roughness:.7,clearcoat:.15});
export const forma=ps=>{const s=new T.Shape();ps.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s};
export const arred=(w,h,r)=>{const s=new T.Shape(),a=w/2,b=h/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.absarc(a-r,-b+r,r,-Math.PI/2,0);s.lineTo(a,b-r);s.absarc(a-r,b-r,r,0,Math.PI/2);s.lineTo(-a+r,b);s.absarc(-a+r,b-r,r,Math.PI/2,Math.PI);s.lineTo(-a,-b+r);s.absarc(-a+r,-b+r,r,Math.PI,1.5*Math.PI);return s};
const ext=(s,d,b=.06,bs=b)=>new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:b>0,bevelSize:bs,bevelThickness:b,bevelSegments:8,curveSegments:40});
export function roda({raio}){const g=new T.Group(),k=raio/100,b=borracha(),a=metal();
 const p=[[.66,-.2],[.72,-.26],[.92,-.26],[.985,-.2],[1,-.1],[1,.1],[.985,.2],[.92,.26],[.72,.26],[.66,.2]].map(q=>new T.Vector2(...q));g.add(M(new T.LatheGeometry(p,96).rotateX(Math.PI/2),b));
 for(let i=0;i<80;i++){const t=i/80*2*Math.PI,o=M(new T.BoxGeometry(.05,.012,.46),b,Math.cos(t)*1.002,Math.sin(t)*1.002,0);o.rotation.set(0,0,t+Math.PI/2);g.add(o)}
 g.add(M(new T.TorusGeometry(.665,.04,20,96),a,0,0,.2),M(new T.CylinderGeometry(.67,.67,.3,72,1,true).rotateX(Math.PI/2),pm('#5b6468',{metalness:.9,roughness:.35,side:T.DoubleSide})),M(new T.CylinderGeometry(.5,.5,.03,64).rotateX(Math.PI/2),pm('#7d868a',{metalness:.9,roughness:.4}),0,0,-.05),M(new T.CylinderGeometry(.66,.66,.02,64).rotateX(Math.PI/2),pm('#0e1113'),0,0,-.13));
 for(let i=0;i<5;i++)for(const d of[-.17,.17]){const h=new T.Group(),o=M(ext(forma([[-.045,.1],[.045,.1],[.06,.64],[-.06,.64]]),.06,.02),a,0,0,.08);o.rotation.z=d*.55;h.add(o);h.rotation.z=i/5*2*Math.PI+d*.55;g.add(h)}
 g.add(M(new T.CylinderGeometry(.15,.18,.14,48).rotateX(Math.PI/2),a,0,0,.12),M(new T.CylinderGeometry(.09,.09,.03,40).rotateX(Math.PI/2),pm('#0e1113'),0,0,.2));for(let i=0;i<5;i++){const t=(i+.5)/5*2*Math.PI;g.add(M(new T.CylinderGeometry(.018,.018,.05,16).rotateX(Math.PI/2),metal('#8b9498'),.125*Math.cos(t),.125*Math.sin(t),.19))}
 g.scale.setScalar(k);return g}
export function chave({cor='#fff'}){const g=new T.Group(),k=pm('#101416'),a=metal();
 g.add(M(ext(arred(2.3,4,.8),.42,.16),k,0,0,-.2),M(ext(arred(1.86,3.5,.62),.05,.04),pm('#1d2326',{roughness:.4}),0,0,.36));
 [1.02,.05,-.92].forEach((y,i)=>g.add(M(ext(arred(1.3,.74,.3),.08,.05),pm(i?'#2a3135':cor),0,y,.42)));
 const br=pm('#f4f8f6'),z=.6,ar=M(new T.TorusGeometry(.13,.035,16,32,Math.PI),br,0,1.08,z);g.add(ar,M(ext(arred(.36,.26,.05),.03,.02),br,0,.95,z-.03));
 const ab=M(new T.TorusGeometry(.13,.035,16,32,Math.PI),br,.24,.12,z);g.add(ab,M(ext(arred(.36,.26,.05),.03,.02),br,0,-.02,z-.03));
 g.add(M(ext(forma([[-.34,-1.12],[-.2,-.92],[-.12,-.8],[.12,-.8],[.2,-.92],[.34,-1.12]]),.03,.02),br,0,.06,z-.03));
 const L=[[-.3,0],[.3,0],[.3,.5],[.2,.62],[.2,.95],[.3,1.05],[.18,1.22],[.3,1.4],[.16,1.58],[.3,1.76],[.2,1.95],[.3,2.12],[.12,2.5],[-.12,2.62],[-.3,2.45]];g.add(M(ext(forma(L),.1,.04),a,0,2.05,-.05),M(new T.BoxGeometry(.09,1.9,.03),metal('#7f898e'),-.1,3.1,.1),M(ext(arred(1,.44,.12),.2,.06),a,0,2.12,-.1));
 g.add(M(new T.TorusGeometry(.62,.075,24,80),a,0,-2.5,.02));const e=M(new T.TorusGeometry(.2,.07,20,48),a,0,-2.12,.02);e.rotation.y=Math.PI/2;g.add(e);return g}
export function velocimetro({raio,numero,unidade,cor,ponteiro}){const g=new T.Group(),R=raio/100,F=.12;
 g.add(M(new T.CylinderGeometry(R,R*.97,.5,128).rotateX(Math.PI/2),pm('#14191b'),0,0,-.2),M(new T.TorusGeometry(R,.13,32,160),metal(),0,0,.05),M(new T.CylinderGeometry(R*.96,R*.96,.05,128).rotateX(Math.PI/2),new T.MeshStandardMaterial({color:'#0c1113',roughness:1,envMapIntensity:.15}),0,0,.05));
 for(let i=0;i<=40;i++){const t=(225-270*i/40)*Math.PI/180,G=i%5==0,l=G?.42:.2,o=M(new T.BoxGeometry(l,G?.085:.045,.05),pm(i/40<=ponteiro?cor:'#e8eeeb',{envMapIntensity:.3}),Math.cos(t)*(R*.88-l/2),Math.sin(t)*(R*.88-l/2),F);o.rotation.z=t;g.add(o)}
 const t=(225-270*ponteiro)*Math.PI/180,n=M(ext(forma([[-.5,-.1],[R*.62,-.028],[R*.62,.028],[-.5,.1]]),.05,.03),pm(cor),0,0,.24);n.rotation.z=t;g.add(n,M(new T.CylinderGeometry(.27,.31,.3,64).rotateX(Math.PI/2),pm('#1c2225'),0,0,.3),M(new T.TorusGeometry(.27,.035,16,64),metal(),0,0,.44));
 const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.fillStyle='#fff';x.textAlign='center';x.font='600 330px FD';x.letterSpacing='-14px';x.fillText(numero,512,880);x.font='500 118px FD';x.letterSpacing='-3px';x.fillText(unidade,512,1004);const q=new T.CanvasTexture(c);q.colorSpace=T.SRGBColorSpace;q.anisotropy=16;const l=new T.Mesh(new T.PlaneGeometry(R*1.5,R*1.5),new T.MeshBasicMaterial({map:q,transparent:true,toneMapped:false}));l.position.set(0,-R*.06,.16);g.add(l);return g}
export function carro({cor='#f4f8f6',escala=1}){ // visto de cima, frente para +x
 const g=new T.Group(),k=pm(cor,{envMapIntensity:.6}),v=pm('#10171b',{roughness:.12,envMapIntensity:1.2}),f=(ps,d,b,m,z)=>{const s=new T.Shape();const n=ps.length,mid=(a,c)=>[(a[0]+c[0])/2,(a[1]+c[1])/2];let p=mid(ps[n-1],ps[0]);s.moveTo(...p);ps.forEach((q,i)=>{const e=mid(q,ps[(i+1)%n]);s.quadraticCurveTo(...q,...e)});g.add(M(ext(s,d,b,b*.8),m,0,0,z))};
 for(const x of[-.72,.74])for(const y of[-.48,.48])g.add(M(new T.CylinderGeometry(.2,.2,.16,32),borracha(),x,y,.06));
 f([[-1.28,-.3],[-1.2,-.53],[-.6,-.52],[.2,-.5],[.9,-.52],[1.22,-.46],[1.36,-.2],[1.36,.2],[1.22,.46],[.9,.52],[.2,.5],[-.6,.52],[-1.2,.53],[-1.28,.3]],.24,.1,k,.1);
 f([[-.98,-.36],[-.8,-.42],[.3,-.42],[.62,-.38],[.7,0],[.62,.38],[.3,.42],[-.8,.42],[-.98,.36]],.12,.08,v,.4);
 f([[-.66,-.31],[-.4,-.34],[.1,-.34],[.24,-.3],[.28,0],[.24,.3],[.1,.34],[-.4,.34],[-.66,.31]],.08,.06,k,.56);
 for(const y of[-1,1]){const l=M(new T.SphereGeometry(.1,24,24),pm('#fffbe0',{emissive:'#fff3b0',emissiveIntensity:.5}),1.27,y*.36,.3);l.scale.set(.7,1.2,.6);const r=M(new T.BoxGeometry(.07,.24,.1),pm('#e0322f'),-1.31,y*.34,.3),e=M(new T.SphereGeometry(.08,20,20),k,.42,y*.53,.42);e.scale.set(.8,1.3,.8);g.add(l,r,e)}
 g.scale.setScalar(escala);return g}
// estrada: fita virada para a câmara, em três camadas (bermas, asfalto, tracejado)
export function estrada(c,{largura=104,asfalto='#262c30',berma='#f4f8f6',traco='#f4f8f6'}){const g=new T.Group(),L=c.getLength(),n=Math.round(L*20),P=c.getSpacedPoints(n);
 const N=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n,i+1)];const x=b.x-a.x,y=b.y-a.y,l=Math.hypot(x,y)||1;return[-y/l,x/l]});
 const fita=(w,z,i0,i1,cor,som)=>{const v=[],q=[];for(let i=i0;i<=i1;i++){const p=P[i],m=N[i];v.push(p.x+m[0]*w,p.y+m[1]*w,p.z+z,p.x-m[0]*w,p.y-m[1]*w,p.z+z);if(i<i1){const k=(i-i0)*2;q.push(k,k+1,k+2,k+1,k+3,k+2)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(v,3));e.setIndex(q);e.computeVertexNormals();const o=new T.Mesh(e,new T.MeshStandardMaterial({color:cor,roughness:.95,envMapIntensity:.25,side:T.DoubleSide}));o.castShadow=som;o.receiveShadow=true;g.add(o)};
 const w=largura/200;fita(w,-.03,0,n,'#000',false);const sb=g.children[0];sb.material=new T.MeshBasicMaterial({color:'#000',transparent:true,opacity:.16,side:T.DoubleSide});sb.position.set(.07,-.16,-.02);sb.receiveShadow=false;fita(w,0,0,n,berma,false);fita(w*.88,.03,0,n,asfalto,false);const t=11,s=20;for(let i=4;i+t<n;i+=s)fita(w*.07,.06,i,i+t,traco,false);return g}
