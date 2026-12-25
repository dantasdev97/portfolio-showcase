// node faz.mjs junta | lista <escala> <pasta> <tabela.json> <de> <ate> | fotos <escala> <pasta> q1,q2,… | troço <de> <ate> <ficheiro>
import{bundle}from'@remotion/bundler';import{selectComposition,renderStill,renderFrames,openBrowser}from'@remotion/renderer';import{mkdirSync,readFileSync}from'fs';import path from'path';
const D=path.dirname(new URL(import.meta.url).pathname),[,,m,a,b,c,e,g2]=process.argv,exe='/opt/pw-browsers/chromium_headless_shell';import{readdirSync,statSync}from'fs';
const acha=d=>{for(const f of readdirSync(d)){const p=d+'/'+f;if(statSync(p).isDirectory()){const r=acha(p);if(r)return r}else if(/^(chrome-)?headless[-_]shell$/.test(f))return p}};
const E={browserExecutable:statSync(exe).isDirectory()?acha(exe):exe,chromiumOptions:{gl:'swangle'},logLevel:'error',timeoutInMilliseconds:60000};
if(m=='junta'){await bundle({entryPoint:D+'/src/index.jsx',outDir:D+'/'+(process.env.PRONTO||'pronto'),publicDir:D+'/public',enableCaching:true});process.exit()}
const url=D+'/'+(process.env.PRONTO||'pronto'),browser=await openBrowser('chrome',E),ip=m=='lista'?{tabela:JSON.parse(readFileSync(c))}:{},comp=await selectComposition({serveUrl:url,id:'mes',inputProps:ip,puppeteerInstance:browser,...E});
if(m=='fotos'){mkdirSync(b,{recursive:true});const L=c.split(',').map(Number),g=async()=>{for(;L.length;){const f=L.shift();await renderStill({composition:comp,serveUrl:url,frame:f,scale:+a,output:`${b}/${String(f).padStart(4,'0')}.jpg`,imageFormat:'jpeg',jpegQuality:92,overwrite:true,puppeteerInstance:browser,...E})}};await Promise.all([g(),g(),g()])}
if(m=='troco'){mkdirSync(c,{recursive:true});await renderFrames({composition:comp,serveUrl:url,inputProps:{},frameRange:[+a,+b],outputDir:c,imageFormat:'jpeg',jpegQuality:95,concurrency:2,onStart(){},onFrameUpdate(){},puppeteerInstance:browser,...E})}
if(m=='lista'){mkdirSync(b,{recursive:true});await renderFrames({composition:comp,serveUrl:url,inputProps:ip,frameRange:[+e,Math.min(+g2,ip.tabela.length-1)],outputDir:b,imageFormat:'jpeg',jpegQuality:95,scale:+a,concurrency:2,onStart(){},onFrameUpdate(){},puppeteerInstance:browser,...E})}
process.exit();
