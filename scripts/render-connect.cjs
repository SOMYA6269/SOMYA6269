const fs=require('node:fs'),path=require('node:path');
module.exports=({C,text,rect,icon,mark,image,save})=>{
 const social=(id,x,y,size)=>{
  const svg=fs.readFileSync(path.join(__dirname,'../assets/social',id+'.svg'),'utf8');
  const vb=svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const inner=svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));
  return `<g transform="translate(${x} ${y}) scale(${size/vb[2]})" fill="${id==='youtube'?'#FF716B':'#E2AEFF'}">${inner}</g>`;
 };
 for(const [id,name,color] of [['studio','Studio','#FFA66E'],['vayli','Vayli','#7BBFFF'],['github','GitHub','#D6DDEC'],['linkedin','LinkedIn','#70B9F5'],['youtube','YouTube','#FF8F89'],['instagram','Instagram','#D7A1F3']]){
  const logo=id==='studio'?mark(12,14,19):id==='vayli'?image('vayli.png',12,14,19,19):id==='github'?icon('github',12,14,19):social(id,12,14,19);
  save('connect-'+id,132,48,name,'Visit '+name,rect(.5,.5,131,47,'url(#surface)',8,color+'77')+logo+text(39,29,name,11.5,C.ink,{weight:600}));
 }
};
