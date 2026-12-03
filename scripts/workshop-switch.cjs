// Real interaction is the adjacent native Markdown <details> control.
// This illustrated cue and the lit scene are portable, self-contained SVGs.
module.exports=({C,text,label,rect,rule,icon,responsive,save})=>{
 const bulb=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0-40V0m-12 17a16 16 0 1 1 24 0l-4 9H-8zM-8 30H8m-6 5H6" fill="none" stroke="${C.muted}" stroke-width="1.5"/><path d="M24-30V52" stroke="${C.dim}"/><g class="cord-pull"><path d="M24 52v12" stroke="${C.orange}"/><rect x="20" y="64" width="8" height="16" rx="4" fill="${C.orange}"/></g></g>`;
 let b=rect(.5,.5,859,139,C.bg,10)+rule(24,1,90,C.orange)+bulb(744,39);
 b+=responsive(label(24,29,'03 / INSIDE THE WORKSHOP',9,C.orange)+text(24,66,'A little light. A working studio.',25,C.ink,{weight:600})+text(24,106,'Pull the cord below to explore the tools behind the products.',12,C.muted),label(24,29,'03 / INSIDE THE WORKSHOP',21,C.orange)+text(24,72,'A little light. A working studio.',32,C.ink,{weight:600})+text(24,118,'PULL THE CORD BELOW TO EXPLORE',22,C.muted));
 save('workshop-switch',860,140,'The workshop light switch','An illustrated unlit bulb and pull cord. Use the native disclosure immediately below this image to open or close Somya’s workshop. Click or press Enter; no drag gesture is required.',b);
 b=rect(.5,.5,859,159,C.bg,10);
 const links=[{icon:'android',title:'ANDROID',a:'Arrow Maze',b:'Draw Shapes'},{icon:'react',title:'REACT',a:'House of Shades',b:'Hotel Lagan Palace'},{icon:'nodejs',title:'NODE.JS + MONGODB',a:'Prime Properties API',b:'Listings / filters'}];
 links.forEach((g,i)=>{const x=24+i*281;b+=icon(g.icon,x,18,24)+responsive(label(x+36,34,g.title,9,C.orange),label(x+36,36,g.title,18,C.orange));b+=`<path d="M${x+12} 51v32h15m-15 0v39h15" fill="none" stroke="${C.line}"/><circle class="signal" cx="${x+12}" cy="70" r="2" fill="${C.orange}"/>`;b+=responsive(text(x+34,88,g.a,13,C.ink)+text(x+34,127,g.b,11.5,C.muted),text(x+31,89,g.a,23,C.ink)+text(x+31,130,g.b,19,C.muted));});
 save('tool-connections',860,160,'Tools connected to actual work','Android → Arrow Maze and Draw Shapes. React → House of Shades and Hotel Lagan Palace. Node.js and MongoDB → Prime Properties API. These relationships come from the existing project descriptions.',b);
};
