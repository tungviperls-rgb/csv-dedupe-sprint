// Dedupe CSV rows verbatim (header once, first kept, order preserved):
// latin1 keys compare raw bytes; kept runs copy out as whole spans.
import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
fs.mkdirSync(O,{recursive:true});
for(const name of fs.readdirSync(I)){
if(!name.endsWith('.in'))continue;
const b=fs.readFileSync(I+'/'+name);let e=b.length,z=0;
if(e&&b[e-1]==10)e--;
const n=e?b.lastIndexOf(10,e-1):-1,s=n+1;
if(e-s<2&&(e==s||b[s]==13))n<0?z=1:e=n;
const seen=new Set,out=Buffer.alloc(e+1);let span=0,p=0,last;
for(let s=0;!z;){
let n=b.indexOf(10,s);if(n<0||n>e)n=e;
const k=b.toString('latin1',s,n);
if(seen.has(k)){if(span<s)p+=b.copy(out,p,span,s);span=n+1;last=0}
else{seen.add(k);last=1}
if(n>=e)break;s=n+1;}
if(last){p+=b.copy(out,p,span,e);out[p++]=10}
fs.writeFileSync(O+'/'+name.slice(0,-3)+'.out',out.subarray(0,p));}
