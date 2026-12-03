// Distinct editorial formats: launch panel, game canvases, source rows,
// instrument rack, illustrated workshop, shipping ledger and closing scene.
module.exports = k => {
  const availability=require('../assets/products/availability.json');
  const checked=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(availability.checkedOn+'T00:00:00Z')).toUpperCase();
  const {C,content,text,label,lines,rect,rule,arrow,image,mark,icon,responsive,save,width}=k;
  const bg=(w,h)=>rect(.5,.5,w-1,h-1,C.bg,12);
  // Restore the earlier charcoal panels and quiet grey outlines (963ee5b).
  const frame=(w,h)=>rect(.5,.5,w-1,h-1,C.panel,10,C.line);
  const heading=(id,n,kicker,title)=>save(id,860,70,title,`${n} / ${kicker}. ${title}`,bg(860,70)+responsive(label(24,22,`${n} / ${kicker}`,9,C.orange)+text(24,53,title,22,C.ink,{weight:600}),label(24,24,`${n} / ${kicker}`,21,C.orange)+text(24,61,title,34,C.ink,{weight:600})));
  heading('building-heading','01','THE PRODUCTS','Products, in the world.');
  let b=frame(860,340)+rect(1,1,858,338,'url(#glow)',10)+rule(24,1,135,C.orange);
  b+=responsive(
    label(24,30,'FLAGSHIP / WINDOWS DESKTOP',10,C.orange)+image('vayli.png',24,58,38,38)+text(76,92,'Vayli',38,C.ink,{weight:600})+lines(24,140,['A useful workspace for','the Windows notch.'],17,25,C.ink)+lines(24,211,['Clipboard · Calendar','File shelf · System'],12,21)+rect(24,272,150,34,C.raised,6,C.line)+text(38,294,'OPEN VAYLI',12,C.ink,{weight:600})+arrow(147,289,12),
    label(24,32,'FLAGSHIP / WINDOWS',22,C.orange)+image('vayli.png',24,65,42,42)+text(83,105,'Vayli',52,C.ink,{weight:600})+lines(24,166,['A useful workspace for','the Windows notch.'],30,39,C.ink)+lines(24,260,['Clipboard · Calendar','File shelf · System'],24,33)+text(24,326,'OPEN VAYLI',27,C.ink,{weight:600})+arrow(220,317,20)
  );
  b+=responsive(rect(357,38,479,253,'#07090D',10,C.line)+label(370,55,'vayli.exe',8)+rect(554,169,95,12,'#060709',6),rect(420,92,420,211,'#07090D',10,C.line)+rect(585,196,95,12,'#060709',6));
  b+='<g class="product-ui">'+responsive(image('vayli-ui.webp',369,66,455,215),image('vayli-ui.webp',430,108,400,189))+'</g>';
  b+='<g class="product-hint">'+responsive(label(370,316,'EVERYDAY TOOLS / ONE FOCUSED WORKSPACE',8),label(432,325,'WINDOWS / DESKTOP UTILITY',16))+'</g>';
  b+='<path class="product-signal" d="M370 298h452" fill="none" stroke="'+C.orange+'" stroke-width="1.2" stroke-dasharray="24 428"/>';
  b+='<circle class="signal" cx="831" cy="22" r="2" fill="'+C.orange+'"/>';
  save('vayli',860,340,'Vayli — flagship Windows utility',content.vayli.description+' '+content.vayli.detail,b);

  // Different game identities: directional board versus a drawing canvas.
  content.games.forEach((g,i)=>{
    b=frame(400,218)+rule(20,1,i?44:96,C.orange)+image(g.icon,20,24,34,34)+text(66,44,g.name,21,C.ink,{weight:600})+label(66,64,g.category,9);
    if(!i){b+=rect(262,78,118,118,C.panel,8,C.line);for(let x=0;x<4;x++)for(let y=0;y<4;y++)b+='<circle cx="'+(277+x*29)+'" cy="'+(93+y*29)+'" r="1" fill="'+C.line+'"/>';b+='<path class="maze-route" d="M278 177V93h58v57h28m-5-5 5 5-5 5" fill="none" stroke="'+C.orange+'" stroke-width="1.8"/>';}
    else {b+='<path d="M276 92h103M276 119h103M276 146h103M276 173h103" stroke="'+C.line+'" stroke-width=".5"/><path class="draw-route" d="M287 169 328 90l40 79zM307 150q21-23 42 0" fill="none" stroke="'+C.light+'" stroke-width="1.5"/>';}
    b+=i?'<circle class="draw-pen" r="2.3" fill="'+C.ink+'"/>':'<circle class="maze-cursor" r="3" fill="'+C.light+'"/>';
    b+=lines(20,105,i?['Guided shape tracing.','Drawing, with a little play.']:['Directional maze puzzles.','Plan the order. Clear the path.'],13,22);
    b+=text(20,189,'GOOGLE PLAY',10.5,C.ink,{weight:600})+arrow(122,185,11);
    b+='<circle class="signal" cx="379" cy="26" r="2" fill="'+C.orange+'"/>';
    save(g.id,400,226,g.name,g.description+' Android. Open Google Play.',b);
  });
  heading('selected-heading','05','SELECTED WORK','Built with purpose.');
  content.projects.forEach(p=>{
    b=rule(24,118,812)+responsive(label(24,22,p.category,9)+text(24,58,p.name,20,C.ink,{weight:600})+text(24,91,p.cardDescription,13,C.muted)+text(510,58,p.tech,11,C.dim),label(24,23,p.category,17)+text(24,65,p.name,32,C.ink,{weight:600})+text(24,103,p.cardDescription,25,C.muted)+text(490,62,p.tech,18,C.dim))+arrow(812,91,13);
    save(p.id,860,130,p.name,p.description+' '+p.tech+'. View project on GitHub.',b);
  });
  b=bg(860,176)+image('illustrations/founder-system/ship.webp',614,8,222,148);
  b+=responsive(label(24,26,'PRODUCT MODE / BUILD → TEST → SHIP',9,C.orange)+text(24,58,'From an idea to something you can use.',20,C.ink)+text(24,88,'Product thinking. Design. Development. Shipping.',12,C.muted),label(24,28,'PRODUCT MODE / BUILD → TEST → SHIP',19,C.orange)+text(24,68,'From an idea to something you can use.',28,C.ink)+text(24,106,'THINK / DESIGN / BUILD / SHIP',23,C.muted));
  [['Vayli','vayli.png'],['Arrow Maze','arrow-maze.webp'],['Draw Shapes','draw-shapes.webp']].forEach(([n,f],i)=>{const x=24+i*178;b+=image(f,x,124,23,23)+responsive(text(x+32,141,n,12,C.muted),text(x+32,146,n,23,C.muted));});
  save('field-note',860,176,'From an idea to something you can use.','A smaller consistent founder illustration checks a software parcel, with authentic Vayli, Arrow Maze and Draw Shapes icons. A build/test/ship metaphor, not a product screenshot or release feed.',b);

  require('./workshop-switch.cjs')(k);
  require('./render-workbench.cjs')(k);
  require('./render-production.cjs')(k);

  // Order is product priority, not invented release dates.
  b=bg(860,206)+responsive(label(24,25,'06 / SHIPPING LEDGER',9,C.orange)+text(24,57,'Software out in the world.',22,C.ink,{weight:600}),label(24,27,'06 / SHIPPING LEDGER',21,C.orange)+text(24,65,'Software out in the world.',34,C.ink,{weight:600}));
  b+=rule(54,100,747);
  [['Vayli','WINDOWS / DESKTOP','vayli.png'],['Arrow Maze','ANDROID / PUZZLE','arrow-maze.webp'],['Draw Shapes','ANDROID / DRAWING','draw-shapes.webp']].forEach(([n,p,f],i)=>{const x=24+i*282;b+='<circle class="signal" cx="'+(x+14)+'" cy="100" r="4" fill="'+C.orange+'"/>';b+=image(f,x,117,27,27);b+=responsive(text(x+39,137,n,16,C.ink,{weight:600})+label(x,164,p,9),text(x+36,140,n,28,C.ink,{weight:600})+label(x,174,p,17));});
  b+=responsive(label(24,193,'AVAILABILITY CHECKED / '+checked,8),label(24,202,'AVAILABILITY SNAPSHOT / '+checked,17));
  save('shipping-ledger',860,206,'Shipping ledger','Vayli for Windows; Arrow Maze and Draw Shapes for Android. Availability checked '+availability.checkedOn+'. Product index ordered by focus, not a claim about release dates.',b);

  require('./render-final-frame.cjs')(k);
};
