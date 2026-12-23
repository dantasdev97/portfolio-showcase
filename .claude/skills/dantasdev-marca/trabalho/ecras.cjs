// Fotografa páginas de um site no tamanho do telemóvel do molde.
// Uso: node ecras.cjs <https://site> <nome> </caminho[:descer]> ...   Ex.: node ecras.cjs https://kromacar.pt kromacar / /viaturas:200
const {chromium,devices}=require('playwright'),{join}=require('node:path');const [u,n,...c]=process.argv.slice(2);if(!c.length){console.error('Uso: node ecras.cjs <site> <nome> </caminho[:descer]> ...');process.exit(1)}
(async()=>{const b=await chromium.launch();try{const x=await b.newContext({...devices['iPhone 14 Pro'],viewport:{width:393,height:798},locale:'pt-PT',timezoneId:'Europe/Lisbon'});
await Promise.all(c.map(async(q,i)=>{const [k,y]=q.split(':'),p=await x.newPage();await p.goto(new URL(k,u).href,{waitUntil:'load',timeout:40000});await p.waitForTimeout(2500);const r=p.getByRole('button',{name:/rejeitar|recusar/i}).first();if(await r.count())await r.click().catch(()=>{});await p.waitForTimeout(600);if(+y){await p.evaluate(y=>scrollTo(0,y),+y);await p.waitForTimeout(900)}
const f=join(__dirname,'dados',`${n}-${i+1}.png`);await p.screenshot({path:f});console.log(f,await p.evaluate(()=>getComputedStyle(document.body).backgroundColor))}))}finally{await b.close()}})()
