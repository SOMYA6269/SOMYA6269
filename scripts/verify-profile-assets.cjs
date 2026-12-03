// Catch missing local assets and SVG definitions consumed by the wrong panel.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),readme=fs.readFileSync(path.join(root,'README.md'),'utf8');
let bytes=0,panels=0;
for(const src of new Set([...readme.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]))){
 const file=path.join(root,src);assert(fs.existsSync(file),'Missing '+src);
 const svg=fs.readFileSync(file,'utf8');assert(!/<script\b|<foreignObject\b/i.test(svg),'Unsupported active content '+src);
 const ids=new Set([...svg.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
 const refs=[...svg.matchAll(/(?:href="#|url\(#)([^"\s)]+)/g)].map(m=>m[1]);
 for(const ref of refs)assert(ids.has(ref),src+': missing #'+ref);
 assert(/<title\b/.test(svg)&&/<desc\b/.test(svg),'Missing accessible metadata '+src);
 bytes+=fs.statSync(file).size;panels++;
}
console.log(JSON.stringify({panels,bytes,localAssets:true,internalReferences:true,accessibleMetadata:true}));
