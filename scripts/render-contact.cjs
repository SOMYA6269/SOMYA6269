const fs=require('node:fs'),path=require('node:path');
// Six separate Markdown links: small, neutral cards with authentic local marks.
module.exports=({C,text,rect,arrow,mark,icon,image,save})=>{
 const social=(id)=>{
  const svg=fs.readFileSync(path.join(__dirname,'../assets/social',id+'.svg'),'utf8');
  const vb=svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  let inner=svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));
  // Preserve LinkedIn's foreground/background contrast in a neutral palette.
  if(id==='linkedin')inner=inner.replace('#0076b2',C.muted).replace('#fff',C.bg);
  return '<g transform="translate(12 17) scale('+(17/vb[2])+')" fill="'+C.muted+'">'+inner+'</g>';
 };
 for(const [id,name]of [['studio','Studio'],['vayli','Vayli'],['github','GitHub'],['linkedin','LinkedIn'],['youtube','YouTube'],['instagram','Instagram']]){
  const logo=id==='studio'?mark(12,17,17):id==='vayli'?image('vayli.png',12,17,17,17):id==='github'?icon('github',12,17,17):social(id);
  const b=rect(.5,.5,131,51,C.panel,6,C.line)+logo+text(38,31,name,11.5,C.ink)+arrow(116,26,7,C.orange);
  save('contact-'+id,132,52,name,'Visit '+name+' using the existing profile destination.',b);
 }
};
