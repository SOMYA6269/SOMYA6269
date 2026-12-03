// One illuminated workstation. Tools live on rails below the bench, not cards.
module.exports=({C,text,label,rect,rule,image,icon,responsive,save})=>{
 let b=rect(0,0,860,720,C.bg,0);
 b+='<rect class="workshop-glow" width="860" height="720" fill="url(#benchLight)"/>';
 b+=responsive(label(24,26,'03 / THE WORKSHOP',9,C.orange)+text(24,64,'Small ideas. Real software.',27,C.ink,{weight:600}),label(24,29,'03 / THE WORKSHOP',21,C.orange)+text(24,72,'Small ideas. Real software.',34,C.ink,{weight:600}));
 b+='<path d="M541 0v40m-9 0h18v8h-18z" fill="'+C.raised+'" stroke="'+C.dim+'"/><g class="lamp-bulb"><path d="M532 48q-13 14 1 24v7h16v-7q14-10 1-24z" fill="'+C.light+'" stroke="'+C.orange+'"/><path d="M534 83h14" stroke="'+C.dim+'"/></g>';
 b+='<path d="M573 25v62" stroke="'+C.dim+'"/><g class="bench-cord"><path d="M573 87v18" stroke="'+C.orange+'"/><rect x="569" y="105" width="8" height="18" rx="4" fill="'+C.orange+'"/></g>';
 let scene=rect(24,139,284,151,'#07090C',8,C.line)+image('vayli-ui.webp',33,150,266,126)+rect(150,290,32,20,C.raised,2)+rule(109,313,112);
 scene+=responsive(label(33,127,'VAYLI / WINDOWS',9),label(33,128,'VAYLI / WINDOWS',20));
 scene+='<svg x="310" y="75" width="252" height="252" viewBox="0 0 480 480" overflow="hidden"><g class="workspace-frames">'+image('illustrations/workspace/somya-workspace-atlas.webp',0,0,960,960)+'</g></svg>';
 scene+=rect(607,143,65,131,'#080B10',9,C.line)+rect(614,154,51,106,C.panel,4)+image('arrow-maze.webp',624,165,32,32)+image('draw-shapes.webp',624,215,32,32);
 scene+=responsive(label(599,300,'ANDROID / GAMES',9),label(587,301,'ANDROID / GAMES',18));
 scene+=icon('github',720,161,26)+icon('vscode',773,161,26)+icon('figma',746,224,26);
 scene+='<path d="M24 322H836l-40 17H65z" fill="'+C.panel+'" stroke="'+C.line+'"/><path class="bench-signal" d="M42 330H815" fill="none" stroke="'+C.orange+'" stroke-width="1" stroke-dasharray="18 755"/>';
 b+='<g class="bench-scene">'+scene+'</g>';
 b+=responsive(label(24,371,'04 / THE WORKBENCH',9,C.orange)+text(24,399,'Everything I use to turn an idea into something shippable.',16,C.ink),label(24,372,'04 / THE WORKBENCH',21,C.orange)+text(24,407,'Everything I use to make an idea shippable.',28,C.ink));
 const groups=[{title:'BUILD / NATIVE + WEB',items:[['android','Android'],['kotlin','Kotlin'],['java','Java'],['react','React'],['nextjs','Next.js'],['typescript','TypeScript'],['javascript','JavaScript']]},{title:'BACKEND / SERVICES',items:[['nodejs','Node.js'],['express','Express'],['firebase','Firebase'],['mongodb','MongoDB'],[null,'REST APIs']]},{title:'TOOLS / STUDIO DESK',items:[['git','Git'],['github','GitHub'],['vscode','VS Code'],['figma','Figma']]}];
 groups.forEach((g,gi)=>{
  const x=24+gi*281;b+=responsive(label(x,438,g.title,10,C.orange),label(x,443,g.title,17.5,C.orange))+rule(x,451,247);
  let rack=responsive('<path d="M'+(x+9)+' 465v177" stroke="'+C.line+'"/>','<path d="M'+(x+9)+' 465v230" stroke="'+C.line+'"/>');
  g.items.forEach(([id,name],i)=>{
   const row=(y,size)=>'<circle cx="'+(x+9)+'" cy="'+(y+3)+'" r="1.5" fill="'+C.orange+'"/>'+(id?icon(id,x+24,y-8,size>20?24:19):'<path d="M'+(x+25)+' '+(y-1)+'h17m-13 7h9" stroke="'+C.muted+'"/>')+text(x+56,y+9,name,size,C.ink);
   rack+='<g class="bench-tool bench-tool-'+i+'">'+responsive(row(470+i*26,12.5),row(480+i*34,26))+'</g>';
  });b+=rack;
 });
 save('workshop',860,720,'Somya’s working studio and workbench','The pull cord moves; a warm bulb turns on; the original typing character and authentic Vayli and Android product visuals illuminate. BUILD: Android, Kotlin, Java, React, Next.js, TypeScript, JavaScript. BACKEND: Node.js, Express, Firebase, MongoDB, REST APIs. STUDIO: Git, GitHub, VS Code, Figma.',b,'<radialGradient id="benchLight" gradientUnits="userSpaceOnUse" cx="541" cy="80" r="650"><stop stop-color="#FFBC79" stop-opacity=".2"/><stop offset=".5" stop-color="#F28B40" stop-opacity=".07"/><stop offset="1" stop-color="#F26A21" stop-opacity="0"/></radialGradient>');
};
