// Exporta um carrossel feito num só HTML largo (n × 1080) para PNG, com a tira e o aviso de textos perto das margens.
// Uso: node exportar.cjs <ficheiro.html> <pasta-de-saída>
const {mkdirSync}=require('node:fs'),{join,resolve,basename}=require('node:path'),{pathToFileURL}=require('node:url'),{chromium}=require('playwright');
const [f,o]=process.argv.slice(2);if(!f||!o){console.error('Uso: node exportar.cjs <ficheiro.html> <pasta-de-saída>');process.exit(1)}
(async()=>{mkdirSync(o,{recursive:true});const b=await chromium.launch();try{const p=await b.newPage({viewport:{width:1080,height:1350}});
p.on('requestfailed',r=>{console.error('Não carregou: '+r.url());process.exitCode=1});
await p.goto(pathToFileURL(resolve(f)).href);const L=await p.evaluate(()=>document.body.scrollWidth);await p.setViewportSize({width:L,height:1350});
await p.evaluate(async()=>{await document.fonts.load('500 50px FD');await document.fonts.load('500 50px GM');await document.fonts.ready});
// risco verde por trás dos textos com a classe "r"
await p.evaluate(()=>{for(const e of document.querySelectorAll('.r')){const r=e.getBoundingClientRect(),w=r.width+28,d=document.createElement('div');d.style.cssText=`left:${r.left-14}px;top:${r.top+r.height*.5-16}px`;d.innerHTML=`<svg width="${w}" height="46"><path d="M9 30C${w*.3} 10 ${w*.6} 38 ${w-9} 14" fill="none" stroke="#00e660" stroke-width="18" stroke-linecap="round"/></svg>`;e.before(d)}});
// texto que corre dentro do túnel (só na segurança)
await p.evaluate(()=>{const N='http://www.w3.org/2000/svg',S=document.getElementById('tu'),P=document.getElementById('tp');if(!P)return;const T=P.getTotalLength();
const em=x=>{let a=0,b=T;for(let i=0;i<40;i++){const m=(a+b)/2;P.getPointAtLength(m).x<x?a=m:b=m}return a};
const fs=56,ad=33.6;const w=(o,s,c)=>{const t=document.createElementNS(N,'text');t.setAttribute('font-family','GM');t.setAttribute('font-size',fs);t.setAttribute('fill',c);t.setAttribute('dy',19);t.setAttribute('xml:space','preserve');const q=document.createElementNS(N,'textPath');q.setAttribute('href','#tp');q.setAttribute('startOffset',o);q.textContent=s;t.append(q);S.append(t)};
const a='Olá, quero um orçamento',z='Olá, quero um orçamento';const o1=em(64),o2=em(5480);w(o1,a,'#fff');w(o2,z,'#fff');
let s=21;const R=()=>(s=(s*16807)%2147483647)/2147483647,AL='abcdefghkmnpqrstuvxyzABCDEFGHKLMNPRSTUVXYZ23456789#$%&@*+=?/';
const i0=o1+ad*(a.length+1),n=Math.floor((o2-ad*1.2-i0)/ad);let c='';for(let i=0;i<n;i++)c+=AL[Math.floor(R()*AL.length)];w(i0,c,'#00e660');
const e=P.getPointAtLength(T);S.insertAdjacentHTML('beforeend',`<g transform="translate(${e.x} ${e.y})"><circle r="48" fill="#00e660"/><path d="m-20 1 14 15 27-30" fill="none" stroke="#0b0f0d" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></g>`)});
const av=await p.evaluate(()=>[...document.querySelectorAll('.t')].map(e=>{const g=document.createRange();g.selectNodeContents(e);const r=g.getBoundingClientRect(),s=Math.floor(r.left/1080);return[s+1,e.innerText.slice(0,24),Math.round(r.left-s*1080),Math.round((s+1)*1080-r.right)]}).filter(a=>a[2]<30||a[3]<40));
for(const a of av){console.error(`Slide ${a[0]}, perto da margem: ${a[1].replace(/\n/g,' ')} (${a[2]} / ${a[3]} px)`);if(a[3]<0||a[2]<0)process.exitCode=1}
const n=basename(f,'.html');for(let i=0;i<L/1080;i++)await p.screenshot({path:join(o,`${n}-${i+1}.png`),clip:{x:i*1080,y:0,width:1080,height:1350}});
await p.screenshot({path:join(o,'tira.png')})}finally{await b.close()}})()
