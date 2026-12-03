// Distinct editorial formats: launch panel, game canvases, source rows,
// instrument rack, illustrated workshop, shipping ledger and closing scene.
module.exports = k => {
  const availability=require('../assets/products/availability.json');
  const checked=new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(availability.checkedOn+'T00:00:00Z')).toUpperCase();
  const {C,content,text,label,lines,rect,rule,arrow,image,mark,icon,responsive,save,width}=k;
  const bg=(w,h)=>rect(.5,.5,w-1,h-1,'url(#surface)',12,'url(#edge)');
  const heading=(id,n,kicker,title)=>save(id,860,70,title,`${n} / ${kicker}. ${title}`,responsive(label(24,22,`${n} / ${kicker}`,9,C.orange)+text(24,53,title,22,C.ink,{weight:600}),label(24,24,`${n} / ${kicker}`,21,C.orange)+text(24,61,title,34,C.ink,{weight:600})));
  heading('building-heading','01','THE PRODUCTS','Products, in the world.');
  let b=bg(860,340)+rect(1,1,858,338,'url(#glow)',12)+rule(24,1,135,C.orange);
  b+=responsive(
    label(24,30,'FLAGSHIP / WINDOWS DESKTOP',10,C.orange)+image('vayli.png',24,58,38,38)+text(76,92,'Vayli',38,C.ink,{weight:600})+lines(24,140,['A useful workspace for','the Windows notch.'],17,25,C.ink)+lines(24,211,['Clipboard · Calendar','File shelf · System'],12,21)+rect(24,272,150,34,C.orange,6,C.orange)+text(38,294,'OPEN VAYLI',12,'#111622',{weight:600})+arrow(147,289,12,'#111622'),
    label(24,32,'FLAGSHIP / WINDOWS',22,C.orange)+image('vayli.png',24,65,42,42)+text(83,105,'Vayli',52,C.ink,{weight:600})+lines(24,166,['A useful workspace for','the Windows notch.'],30,39,C.ink)+lines(24,260,['Clipboard · Calendar','File shelf · System'],24,33)+text(24,326,'OPEN VAYLI',27,C.ink,{weight:600})+arrow(220,317,20)
  );
  b+=responsive(rect(357,38,479,253,'#07090D',10,C.line)+label(370,55,'vayli.exe',8)+rect(554,169,95,12,'#060709',6),rect(420,92,420,211,'#07090D',10,C.line)+rect(585,196,95,12,'#060709',6));
  b+='<g class="product-ui">'+responsive(image('vayli-ui.webp',369,66,455,215),image('vayli-ui.webp',430,108,400,189))+'</g>';
  b+='<g class="product-hint">'+responsive(label(370,316,'EVERYDAY TOOLS / ONE FOCUSED WORKSPACE',8),label(432,325,'WINDOWS / DESKTOP UTILITY',16))+'</g>';
  save('vayli',860,340,'Vayli — flagship Windows utility',content.vayli.description+' '+content.vayli.detail,b);

  // Different game identities: directional board versus a drawing canvas.
  content.games.forEach((g,i)=>{
    b=bg(400,218)+rect(1,1,398,216,i?'#8F6BD51A':'#338FDC1A',12)+rule(20,1,i?44:96,C.orange)+image(g.icon,20,24,34,34)+text(66,44,g.name,21,C.ink,{weight:600})+label(66,64,g.category,9);
    if(!i){b+=rect(262,78,118,118,C.panel,8,C.line);for(let x=0;x<4;x++)for(let y=0;y<4;y++)b+='<circle cx="'+(277+x*29)+'" cy="'+(93+y*29)+'" r="1" fill="'+C.line+'"/>';b+='<path class="maze-route" d="M278 177V93h58v57h28m-5-5 5 5-5 5" fill="none" stroke="'+C.orange+'" stroke-width="1.8"/>';}
    else {b+='<path d="M276 92h103M276 119h103M276 146h103M276 173h103" stroke="'+C.line+'" stroke-width=".5"/><path class="draw-route" d="M287 169 328 90l40 79zM307 150q21-23 42 0" fill="none" stroke="'+C.light+'" stroke-width="1.5"/>';}
    b+=lines(20,105,i?['Guided shape tracing.','Drawing, with a little play.']:['Directional maze puzzles.','Plan the order. Clear the path.'],13,22);
    b+=text(20,189,'GOOGLE PLAY',10.5,C.ink,{weight:600})+arrow(122,185,11);
    save(g.id,400,226,g.name,g.description+' Android. Open Google Play.',b);
  });
  heading('selected-heading','02','SELECTED WORK','Built with purpose.');
  content.projects.forEach((p,i)=>{
    b=bg(400,146)+rule(20,135,360)+rect(20,12,3,13,['#D69CFF','#74D5AC','#F8B268','#66B8F1'][i],1)+label(30,22,p.category,8.5,['#D69CFF','#74D5AC','#F8B268','#66B8F1'][i])+text(20,55,p.name,19,C.ink,{weight:600})+text(20,83,p.cardDescription,12.5,C.muted)+text(20,118,p.tech,10,C.dim)+arrow(366,114,12);
    const motifs=['M337 16h40v34h-40zM343 22h12v12h-12zM360 23h11m-11 6h11m-28 12h28','M344 49V20l13-6 13 6v29m-20-16h14m-14 7h14','M343 49V16h29v33m-23-26h6m5 0h6m-17 8h6m5 0h6m-17 8h6m5 0h6','M337 33h10l5-13 8 26 6-13h12'];
    b+='<path d="'+motifs[i]+'" fill="none" stroke="'+C.orange+'" stroke-width=".8" opacity=".3"/>';
    save(p.id,400,154,p.name,p.description+' '+p.tech+'. View project on GitHub.',b);
  });

  b=bg(860,124)+rule(24,61,475);
  b+=responsive(label(24,26,'FIELD NOTES / PRODUCT MODE',9,C.orange)+text(24,51,'From an idea to something you can use.',19,C.ink)+text(24,89,'Product thinking. Design. Development. Shipping.',12,C.muted),label(24,28,'FIELD NOTES / PRODUCT MODE',21,C.orange)+text(24,62,'From an idea to something you can use.',28,C.ink)+text(24,108,'THINK / DESIGN / BUILD / SHIP',23,C.muted));
  b+=image('characters/somya-ship.webp',687,0,124,124);
  save('field-note',860,124,'From an idea to something you can use.','A small original founder mascot carries a conceptual software parcel. Product thinking, design, development and shipping.',b);

  heading('technology-heading','03','THE TOOLKIT','Tools for the work.');
  require('./render-toolkit.cjs')(k);

  // Commissioned conceptual illustration beside the authentic product UI.
  b=bg(860,360)+rect(1,1,858,358,'url(#blueLight)',12);
  b+=image('illustrations/somya-workbench.webp',16,16,407,328,'clip-path="url(#artCrop)"');
  b+=responsive(label(448,39,"04 / SOMYA'S WORKSHOP",9,C.orange)+text(448,76,'Small ideas.',27,C.ink,{weight:700})+text(448,111,'Real software.',27,C.ink,{weight:700})+lines(448,145,['Product thinking. UI/UX.','Development. Shipping.'],12,19),label(448,39,"04 / THE WORKSHOP",19,C.orange)+text(448,82,'Small ideas.',37,C.ink,{weight:700})+text(448,124,'Real software.',37,C.ink,{weight:700})+text(448,168,'THINK / BUILD / SHIP',22,C.muted));
  b+=rect(446,193,389,146,'#080D16',8,C.line)+image('vayli-ui.webp',454,201,373,130);
  save('workshop',860,360,"Somya's workshop",'A custom conceptual founder illustration in warm amber and cool blue light, beside the authentic Vayli interface. Product thinking, UI/UX, development and shipping.',b,'<clipPath id="artCrop"><rect x="16" y="16" width="407" height="328" rx="8"/></clipPath>');

  b=bg(860,138)+responsive(label(24,25,'05 / FROM IDEA TO SHIP',9,C.orange),label(24,25,'05 / FROM IDEA TO SHIP',21,C.orange));
  const stepIcons=['M0 8a7 7 0 1 1 11 6v4H4v-4A7 7 0 0 1 0 8m4 14h7','M0 2h19v19H0zM5 7h9m-9 5h6','M6 4 0 10l6 6m7-12 6 6-6 6','M0 11l7 7L20 2','M0 18V0h20v18m-15-5 5-6 5 6m-5-6v14'];
  ['IDEA','DESIGN','BUILD','TEST','SHIP'].forEach((s,i)=>{const x=24+i*166;b+='<g class="stage-card stage-'+i+'">'+rect(x,49,146,56,i===4?'#241A14':C.panel,7,C.line)+'</g>';b+='<g transform="translate('+(x+12)+' 66) scale(.8)" fill="none" stroke="'+(i===4?C.orange:C.dim)+'" stroke-width="1.4"><path d="'+stepIcons[i]+'"/></g>';b+=responsive(text(x+40,83,s,12,i===4?C.light:C.muted),text(x+34,84,s,25,i===4?C.light:C.muted));if(i<4)b+=arrow(x+152,77,8,C.dim);});
  b+=rule(24,121,790)+'<circle class="release-packet" cx="0" cy="121" r="2" fill="'+C.orange+'"/>';
  save('process',860,138,'From idea to ship','Idea → Design → Build → Test → Ship. The active stage changes through a conceptual software-building loop.',b);

  // Order is product priority, not invented release dates.
  b=bg(860,206)+responsive(label(24,25,'06 / SHIPPING LEDGER',9,C.orange)+text(24,57,'Software out in the world.',22,C.ink,{weight:600}),label(24,27,'06 / SHIPPING LEDGER',21,C.orange)+text(24,65,'Software out in the world.',34,C.ink,{weight:600}));
  b+=rule(54,100,747);
  [['Vayli','WINDOWS / DESKTOP','vayli.png'],['Arrow Maze','ANDROID / PUZZLE','arrow-maze.webp'],['Draw Shapes','ANDROID / DRAWING','draw-shapes.webp']].forEach(([n,p,f],i)=>{const x=24+i*282;b+='<circle cx="'+(x+14)+'" cy="100" r="4" fill="'+C.orange+'"/>';b+=image(f,x,117,27,27);b+=responsive(text(x+39,137,n,16,C.ink,{weight:600})+label(x,164,p,9),text(x+36,140,n,28,C.ink,{weight:600})+label(x,174,p,17));});
  b+=responsive(label(24,193,'AVAILABILITY CHECKED / '+checked,8),label(24,202,'AVAILABILITY SNAPSHOT / '+checked,17));
  save('shipping-ledger',860,206,'Shipping ledger','Vayli for Windows; Arrow Maze and Draw Shapes for Android. Availability checked '+availability.checkedOn+'. Product index ordered by focus, not a claim about release dates.',b);

  b=bg(860,196)+rule(24,1,145,C.orange)+image('characters/somya-wave.webp',620,0,192,192);
  b+=responsive(text(24,65,'KEEP BUILDING.',26,C.ink,{weight:600})+text(24,100,'KEEP SHIPPING.',26,C.ink,{weight:600})+text(24,153,'Building useful software at Modi Studio.',12,C.muted),text(24,67,'KEEP BUILDING.',34,C.ink,{weight:600})+text(24,112,'KEEP SHIPPING.',34,C.ink,{weight:600})+text(24,165,'Building useful software at Modi Studio.',27,C.muted));
  save('footer',860,196,'Keep building. Keep shipping.','Building useful software at Modi Studio. Original illustrated Somya sits beside a laptop and waves goodbye.',b);
  require('./render-connect.cjs')(k);
};
