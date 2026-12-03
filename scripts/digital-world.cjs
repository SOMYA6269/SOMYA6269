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
  save('vayli',860,340,'Vayli — flagship Windows utility',content.vayli.description+' '+content.vayli.detail,b);

  // Different game identities: directional board versus a drawing canvas.
  content.games.forEach((g,i)=>{
    b=frame(400,218)+rule(20,1,i?44:96,C.orange)+image(g.icon,20,24,34,34)+text(66,44,g.name,21,C.ink,{weight:600})+label(66,64,g.category,9);
    if(!i){b+=rect(262,78,118,118,C.panel,8,C.line);for(let x=0;x<4;x++)for(let y=0;y<4;y++)b+='<circle cx="'+(277+x*29)+'" cy="'+(93+y*29)+'" r="1" fill="'+C.line+'"/>';b+='<path class="maze-route" d="M278 177V93h58v57h28m-5-5 5 5-5 5" fill="none" stroke="'+C.orange+'" stroke-width="1.8"/>';}
    else {b+='<path d="M276 92h103M276 119h103M276 146h103M276 173h103" stroke="'+C.line+'" stroke-width=".5"/><path class="draw-route" d="M287 169 328 90l40 79zM307 150q21-23 42 0" fill="none" stroke="'+C.light+'" stroke-width="1.5"/>';}
    b+=i?'<circle class="draw-pen" r="2.3" fill="'+C.ink+'"/>':'<circle class="maze-cursor" r="3" fill="'+C.light+'"/>';
    b+=lines(20,105,i?['Guided shape tracing.','Drawing, with a little play.']:['Directional maze puzzles.','Plan the order. Clear the path.'],13,22);
    b+=text(20,189,'GOOGLE PLAY',10.5,C.ink,{weight:600})+arrow(122,185,11);
    save(g.id,400,226,g.name,g.description+' Android. Open Google Play.',b);
  });
  heading('selected-heading','04','SELECTED WORK','Built with purpose.');
  content.projects.forEach((p,i)=>{
    b=rect(.5,.5,399,145,C.bg,10,C.line)+rule(20,135,360)+label(20,22,p.category,9)+text(20,55,p.name,19,C.ink,{weight:600})+text(20,83,p.cardDescription,13,C.muted)+text(20,118,p.tech,10.5,C.muted)+arrow(366,114,12);
    const motifs=['M337 16h40v34h-40zM343 22h12v12h-12zM360 23h11m-11 6h11m-28 12h28','M344 49V20l13-6 13 6v29m-20-16h14m-14 7h14','M343 49V16h29v33m-23-26h6m5 0h6m-17 8h6m5 0h6m-17 8h6m5 0h6','M337 33h10l5-13 8 26 6-13h12'];
    b+='<path d="'+motifs[i]+'" fill="none" stroke="'+C.orange+'" stroke-width=".8" opacity=".3"/>';
    save(p.id,400,154,p.name,p.description+' '+p.tech+'. View project on GitHub.',b);
  });

  b=bg(860,124)+rule(24,61,475);
  b+=responsive(label(24,26,'FIELD NOTES / PRODUCT MODE',9,C.orange)+text(24,51,'From an idea to something you can use.',19,C.ink)+text(24,89,'Product thinking. Design. Development. Shipping.',12,C.muted),label(24,28,'FIELD NOTES / PRODUCT MODE',21,C.orange)+text(24,62,'From an idea to something you can use.',28,C.ink)+text(24,108,'THINK / DESIGN / BUILD / SHIP',23,C.muted));
  b+=image('characters/somya-ship.webp',687,0,124,124);
  save('field-note',860,124,'From an idea to something you can use.','A small original founder mascot carries a conceptual software parcel. Product thinking, design, development and shipping.',b);

  heading('technology-heading','03','THE TOOLKIT','Tools for the work.');
  const ids=['android','kotlin','java','react','nextjs','typescript','javascript'],names=['Android','Kotlin','Java','React','Next.js','TypeScript','JavaScript'];
  let d=label(24,25,'BUILD / NATIVE + WEB',9,C.orange),m=label(24,25,'BUILD / NATIVE + WEB',21,C.orange);
  ids.forEach((id,i)=>{const x=74+i*110;d+='<g class="tool-ignite ignite-'+i+'">'+rect(x-14,40,58,55,C.panel,6,C.line)+icon(id,x+1,47,24)+text(x+13-width(names[i],10.5)/2,115,names[i],10.5,C.muted)+'</g>';const cx=30+i*118;m+='<g class="tool-ignite ignite-'+i+'">'+icon(id,cx+22,44,42)+text(cx+43-width(names[i],21)/2,118,names[i],21,C.muted)+'</g>';});
  save('development',860,142,'Build toolkit',names.join(', ')+'. Authentic technology marks.',frame(860,142)+responsive(d,m));
  for(const g of [{id:'backend',title:'BACKEND / SERVICES',ids:['nodejs','express','firebase','mongodb',null],names:['Node.js','Express','Firebase','MongoDB','REST APIs']},{id:'tools',title:'TOOLS / STUDIO DESK',ids:['git','github','vscode','figma'],names:['Git','GitHub','VS Code','Figma']}]){
    b=frame(400,118)+label(20,24,g.title,9,C.orange)+rule(20,36,360);
    g.ids.forEach((id,i)=>{const x=20+i*(g.ids.length===5?75:94);b+=id?icon(id,x+13,50,23):'<path d="M'+(x+14)+' 55h24m-20 10h16" stroke="'+C.muted+'" stroke-width="1.3"/>';b+=text(x+25-width(g.names[i],10.5)/2,99,g.names[i],10.5,C.muted);});
    save(g.id,400,126,g.title,g.names.join(', '),b);
  }

  require('./workshop-switch.cjs')(k);

  // A genuine product screen meets a metaphorical illustrated workbench.
  b=bg(860,360)+rect(1,1,858,358,'url(#glow)',12);
  b+='<path class="workshop-glow" d="M546 73 250 335H838Z" fill="url(#lampLight)"/>';
  b+='<path d="M546 0v39m-9 0h18v7h-18z" fill="'+C.raised+'" stroke="'+C.dim+'"/><g class="lamp-bulb"><path d="M537 46q-12 15 2 24v7h14v-7q14-9 2-24z" fill="'+C.light+'" stroke="'+C.orange+'"/><path d="M540 80h12" stroke="'+C.dim+'"/></g>';

  b+=responsive(label(24,25,"03 / SOMYA'S WORKSHOP",9,C.orange)+text(24,58,'Small ideas. Real software.',23,C.ink,{weight:600}),label(24,27,"03 / SOMYA'S WORKSHOP",21,C.orange)+text(24,67,'Small ideas. Real software.',35,C.ink,{weight:600}));
  b+='<path d="M24 302H833l-60 29H87zM46 310h758M111 334h648" fill="'+C.panel+'" stroke="'+C.line+'" stroke-width="1"/>';
  b+=rect(25,119,322,168,'#07090C',10,C.line)+image('vayli-ui.webp',35,130,302,143)+rect(165,287,41,16,C.raised,2)+rect(122,303,128,4,C.line,2);
  b+=responsive(label(35,109,'WINDOWS / VAYLI',9),label(35,111,'WINDOWS / VAYLI',20));
  b+=image('characters/somya-coffee.webp',329,77,236,236);
  b+=rect(578,94,237,56,C.panel,7,C.line)+label(590,112,'STUDIO / WORKING NOTES',8)+text(590,135,'idea → design → build → ship',12,C.muted);
  b+=rect(606,172,70,125,'#080B10',9,C.line)+rect(614,184,54,96,C.panel,4)+image('arrow-maze.webp',622,196,36,36)+image('draw-shapes.webp',622,239,36,36);
  b+=icon('github',722,189,24)+icon('figma',772,189,24)+icon('git',745,242,24);
  b+='<path class="trace" d="M354 220h31m170 0h37M685 220h22" fill="none" stroke="'+C.orange+'" stroke-width="1" stroke-dasharray="5 91"/>';
  b+=responsive(label(610,319,'ANDROID / GAMES',9),label(583,348,'ANDROID / GAMES',20));
  save('workshop',860,360,"Somya's workshop",'An illustrated software workbench: a hanging lamp illuminates the authentic Vayli interface, actual Android product icons, original Somya mascot, GitHub, Git and Figma. A studio metaphor, not a product screenshot.',b,'<radialGradient id="lampLight" cx=".5" cy="0" r="1"><stop stop-color="#FFB465" stop-opacity=".24"/><stop offset="1" stop-color="#F26A21" stop-opacity="0"/></radialGradient>');

  b=bg(860,138)+responsive(label(24,25,'02 / FROM IDEA TO SHIP',9,C.orange),label(24,25,'02 / FROM IDEA TO SHIP',21,C.orange));
  const stepIcons=['M0 8a7 7 0 1 1 11 6v4H4v-4A7 7 0 0 1 0 8m4 14h7','M0 2h19v19H0zM5 7h9m-9 5h6','M6 4 0 10l6 6m7-12 6 6-6 6','M0 11l7 7L20 2','M0 18V0h20v18m-15-5 5-6 5 6m-5-6v14'];
  ['IDEA','DESIGN','BUILD','TEST','SHIP'].forEach((s,i)=>{const x=24+i*166;b+='<g class="stage-card stage-'+i+'">'+rect(x,49,146,56,i===4?'#241A14':C.panel,7,C.line)+'</g>';b+='<g transform="translate('+(x+12)+' 66) scale(.8)" fill="none" stroke="'+(i===4?C.orange:C.dim)+'" stroke-width="1.4"><path d="'+stepIcons[i]+'"/></g>';b+=responsive(text(x+40,83,s,12,i===4?C.light:C.muted),text(x+34,84,s,25,i===4?C.light:C.muted));if(i<4)b+=arrow(x+152,77,8,C.dim);});
  b+=rule(24,121,790)+'<circle class="release-packet" cx="0" cy="121" r="2" fill="'+C.orange+'"/>';
  save('process',860,138,'From idea to ship','Idea → Design → Build → Test → Ship. The active stage changes through a conceptual software-building loop.',b);

  // Order is product priority, not invented release dates.
  b=bg(860,206)+responsive(label(24,25,'05 / SHIPPING LEDGER',9,C.orange)+text(24,57,'Software out in the world.',22,C.ink,{weight:600}),label(24,27,'05 / SHIPPING LEDGER',21,C.orange)+text(24,65,'Software out in the world.',34,C.ink,{weight:600}));
  b+=rule(54,100,747);
  [['Vayli','WINDOWS / DESKTOP','vayli.png'],['Arrow Maze','ANDROID / PUZZLE','arrow-maze.webp'],['Draw Shapes','ANDROID / DRAWING','draw-shapes.webp']].forEach(([n,p,f],i)=>{const x=24+i*282;b+='<circle cx="'+(x+14)+'" cy="100" r="4" fill="'+C.orange+'"/>';b+=image(f,x,117,27,27);b+=responsive(text(x+39,137,n,16,C.ink,{weight:600})+label(x,164,p,9),text(x+36,140,n,28,C.ink,{weight:600})+label(x,174,p,17));});
  b+=responsive(label(24,193,'AVAILABILITY CHECKED / '+checked,8),label(24,202,'AVAILABILITY SNAPSHOT / '+checked,17));
  save('shipping-ledger',860,206,'Shipping ledger','Vayli for Windows; Arrow Maze and Draw Shapes for Android. Availability checked '+availability.checkedOn+'. Product index ordered by focus, not a claim about release dates.',b);

  b=bg(860,196)+rule(24,1,145,C.orange)+image('characters/somya-wave.webp',620,0,192,192);
  b+=responsive(text(24,65,'KEEP BUILDING.',26,C.ink,{weight:600})+text(24,100,'KEEP SHIPPING.',26,C.ink,{weight:600})+text(24,153,'Building useful software at Modi Studio.',12,C.muted),text(24,67,'KEEP BUILDING.',34,C.ink,{weight:600})+text(24,112,'KEEP SHIPPING.',34,C.ink,{weight:600})+text(24,165,'Building useful software at Modi Studio.',27,C.muted));
  b+='<g transform="translate(490 72)"><path d="M0 13 25 0l25 13v30L25 56 0 43zM0 13l25 13 25-13M25 26v30M12 7l25 13" fill="'+C.panel+'" stroke="'+C.orange+'" stroke-width="1"/></g>';
  b+='<g class="shipped-stamp">'+rect(477,135,88,24,C.bg,3,C.orange)+responsive(label(486,151,'SHIPPED',10,C.orange),label(480,153,'SHIPPED',17,C.orange))+'</g>';
  save('footer',860,196,'Keep building. Keep shipping.','Building useful software at Modi Studio. Original illustrated Somya sits beside a laptop and waves goodbye.',b);
};
