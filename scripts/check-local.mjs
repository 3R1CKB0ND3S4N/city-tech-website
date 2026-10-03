import fs from 'node:fs/promises';
import path from 'node:path';
const base=process.env.BASE_URL || 'http://127.0.0.1:3000';
const files=await fs.readdir('public',{recursive:true});
const targets=['/','/digital','/ai-automation','/audiovisual','/robots.txt','/sitemap.xml','/opengraph-image'];
for(const f of files){if((await fs.stat(path.join('public',f))).isFile())targets.push('/'+f.split(path.sep).map(encodeURIComponent).join('/'));}
let index=0;const results=[];
await Promise.all(Array.from({length:4},async()=>{while(index<targets.length){const url=targets[index++];const res=await fetch(base+url,{method:'HEAD'});results.push({url,status:res.status});}}));
const report={checked:results.length,failed:results.filter(r=>r.status!==200),results};
await fs.mkdir('docs/production',{recursive:true});
await fs.writeFile('docs/production/asset-check.json',JSON.stringify(report,null,2));
console.log(JSON.stringify({checked:report.checked,failed:report.failed}));
if(report.failed.length)process.exitCode=1;
