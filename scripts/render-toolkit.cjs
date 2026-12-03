// Branded instrument capsules, with a larger, readable phone layout.
module.exports=({C,text,label,rect,icon,responsive,save})=>{
 const groups=[{title:'BUILD / NATIVE + WEB',color:'#78BFFF',items:[['android','Android','#73D7A3'],['kotlin','Kotlin','#BB9BFF'],['java','Java','#ED9B70'],['react','React','#78D8F3'],['nextjs','Next.js','#DEE6F2'],['typescript','TypeScript','#7DB8FF'],['javascript','JavaScript','#EED66C']]},{title:'BACKEND / SERVICES',color:'#79D8B0',items:[['nodejs','Node.js','#91CE86'],['express','Express','#D2DCEC'],['firebase','Firebase','#FFCB6C'],['mongodb','MongoDB','#83D09D'],[null,'REST APIs','#7CC9D8']]},{title:'TOOLS / STUDIO DESK',color:'#BEA2F5',items:[['git','Git','#F79F87'],['github','GitHub','#DDE6F4'],['vscode','VS Code','#79C9F1'],['figma','Figma','#C2A0F6']]}];
 let d='',m='';
 groups.forEach((g,gi)=>{
  const x=20+gi*281;d+=label(x,29,g.title,9,g.color);
  g.items.forEach(([id,name,color],i)=>{
   const y=45+i*40;
   d+=rect(x,y,258,32,color+'10',6,color+'55')+(id?icon(id,x+12,y+7,18):text(x+11,y+22,'↔',19,color))+text(x+43,y+22,name,12,C.ink,{weight:600});
  });
  const mx=24+gi*279;m+=label(mx,32,g.title,18,g.color);
  g.items.forEach(([id,name,color],i)=>{const y=53+i*38;m+=rect(mx,y,252,32,color+'12',6,color+'66')+(id?icon(id,mx+8,y+5,22):text(mx+8,y+24,'↔',23,color))+text(mx+41,y+24,name,23,C.ink);});
 });
 save('toolkit',860,344,'The working toolkit',groups.map(g=>g.items.map(i=>i[1]).join(', ')).join('; ')+'. Self-hosted authentic brand marks, organized by the work they support.',rect(.5,.5,859,343,'url(#surface)',12,'url(#edge)')+responsive(d,m));
};
