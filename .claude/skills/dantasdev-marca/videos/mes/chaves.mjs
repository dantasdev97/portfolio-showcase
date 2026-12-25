// Que imagem 3D usa cada posição (null fora dos trechos rápidos): node chaves.mjs tab.json tab-k.json
// Os números são os de im3() em src/cenas.jsx: início da cena, trecho em quartos de fotograma, último fotograma.
import{Q}from'./src/tempo.mjs';import{readFileSync,writeFileSync}from'fs';
const[,,e,o]=process.argv,C=[['fecha',116,11,39.7,59],['aberto',756,0,29.7,69]];
writeFileSync(o,JSON.stringify(JSON.parse(readFileSync(e)).map(f=>{const q=Q(f);for(const[n,i,a,b,fim]of C)if(q>i&&q<i+b){const x=Math.min(fim,q-i);return n+(x>=a?Math.round(x*4)/4:Math.round(x))}return null})));
