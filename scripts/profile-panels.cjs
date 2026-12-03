// Compact editorial panels. SVG media queries respond to the image's own width.
// HTML cards remain direct image links and wrap without unsupported README CSS.
module.exports = function({C,content,text,label,lines,rect,rule,arrow,image,mark,icon,responsive,save,width}) {
  const shell=(w,h)=>rect(.5,.5,w-1,h-1,C.bg,10);
  const frame=(w,h)=>rect(.5,.5,w-1,h-1,C.panel,10,C.line);
  const section=(id,n,kicker,title)=>save(id,860,64,`${n} / ${kicker} — ${title}`,title,shell(860,64)+responsive(label(20,17,`${n} / ${kicker}`,9.5,C.orange)+text(20,47,title,21,C.ink,{weight:600}),label(20,21,`${n} / ${kicker}`,21,C.orange)+text(20,57,title,32,C.ink,{weight:600})));
  let b;
  require('./studio-scene.cjs')({C,content,text,label,rect,rule,image,mark,responsive,save});

  section('building-heading','01','CURRENTLY BUILDING','Products, in the world.');
  b=frame(860,272)+'<ellipse cx="620" cy="120" rx="290" ry="210" fill="url(#glow)"/>';
  b+=responsive(
    label(22,28,'FLAGSHIP / WINDOWS DESKTOP',9.5,C.orange)+image('vayli.png',22,47,28,28)+text(62,73,'Vayli',29,C.ink,{weight:600})+lines(22,113,['A useful workspace for','the Windows notch.'],16,23,C.ink)+lines(22,178,['Clipboard · Calendar','File shelf · System'],12,20)+rect(22,217,134,31,C.raised,6,C.line)+text(35,237,'OPEN VAYLI',11,C.ink,{weight:600})+arrow(131,232,10),
    label(22,29,'FLAGSHIP / WINDOWS',22,C.orange)+image('vayli.png',22,51,40,40)+text(80,89,'Vayli',48,C.ink,{weight:600})+lines(22,135,['A useful workspace for','the Windows notch.'],30,39,C.ink)+text(22,215,'Clipboard · Calendar · File shelf',22,C.muted)+text(22,253,'OPEN VAYLI',28,C.ink,{weight:600})+arrow(221,244,21)
  );
  b+='<circle class="signal" cx="837" cy="15" r="2.5" fill="'+C.orange+'"/>';
 b+=responsive(rect(552,131,95,12,'#060709',6),rect(586,152,95,12,'#060709',6));
 b+='<g class="product-ui">'+responsive(image('vayli-ui.webp',362,25,474,224),image('vayli-ui.webp',430,61,408,193))+'</g>';
 b+='<g class="product-hint">'+responsive(label(370,18,'CLIPBOARD / CALENDAR / SYSTEM',7,C.dim),label(438,38,'WINDOWS / VAYLI',15,C.dim))+'</g>';
  save('vayli',860,272,'Vayli — flagship Windows desktop utility',content.vayli.description+' '+content.vayli.features+'. Open Vayli.',b);

  content.games.forEach((g,i)=>{
    b=frame(400,174)+image(g.icon,20,20,31,31)+text(64,38,g.name,20,C.ink,{weight:600})+label(65,58,g.category,8.5);
    b+='<path class="'+(i?'draw-route':'maze-route')+'" d="'+(i?'M338 71l33 23-31 24zM348 80v30':'M338 72h35v36h-24V87h12m-4-4 4 4-4 4')+'" fill="none" stroke="'+C.orange+'" stroke-opacity=".2" stroke-width="1.5"/>';
    b+=lines(20,94,g.cardLines,14,21);
    b+=rule(20,133,360)+text(20,155,'GOOGLE PLAY',10.5,C.ink,{weight:600})+arrow(367,151,12);
    save(g.id,400,182,g.name,g.description+' Android. Open Google Play.',b);
  });

  section('selected-heading','02','SELECTED WORK','Built with purpose.');

  content.projects.forEach((p,i)=>{
    const motifs=['M340 22h30v24h-30zM345 28h8v8h-8zM358 28h7m-7 5h7','M340 43V24l12-5 12 5v19m-16-8h7v8m-16 0h26','M340 44V21h26v23m-21-17h5m5 0h5m-15 6h5m5 0h5m-15 6h5m5 0h5','M338 33h8l5-10 8 21 5-11h9'];
 b=rect(.5,.5,399,141,C.bg,10,C.line)+'<path d="'+motifs[i]+'" fill="none" stroke="'+C.orange+'" stroke-width=".8" opacity=".35"/>'+label(20,23,p.category,8.5)+text(20,55,p.name,19,C.ink,{weight:600})+text(20,83,p.cardDescription,13,C.muted)+text(20,121,p.tech,10.5,C.dim)+arrow(367,117,12);
    save(p.id,400,150,p.name,p.description+' '+p.tech+'. View project on GitHub.',b);
  });

  section('technology-heading','03','TECHNOLOGY','The working toolkit.');
  const names=['Android','Kotlin','Java','React','Next.js','TypeScript','JavaScript'];
  const ids=['android','kotlin','java','react','nextjs','typescript','javascript'];
  let d=label(20,22,'DEVELOPMENT',9.5),m=label(20,25,'DEVELOPMENT',22);
  ids.forEach((id,i)=>{
    const x=138+i*101;
    d+=icon(id,x,26,24)+text(x+12-width(names[i],10.5)/2,76,names[i],10.5,C.muted);
    const cx=30+i*118;
    m+=icon(id,cx+24,42,42)+text(cx+45-width(names[i],21)/2,110,names[i],21,C.muted);
  });
  d+=rule(136,99,654); for(let i=0;i<7;i++)d+='<circle cx="'+(150+i*101)+'" cy="99" r="1.5" fill="'+(i===3?C.orange:C.line)+'"/>';
  save('development',860,122,'Development toolkit',names.join(', ')+'. Authentic Devicon marks.',frame(860,122)+responsive(d,m));
  const groups=[
    {id:'backend',title:'BACKEND & SERVICES',ids:['nodejs','express','firebase','mongodb',null],names:['Node.js','Express','Firebase','MongoDB','REST APIs']},
    {id:'tools',title:'TOOLS',ids:['git','github','vscode','figma'],names:['Git','GitHub','VS Code','Figma']}
  ];
  groups.forEach(g=>{
    b=frame(400,107)+label(20,23,g.title,9.5);
    g.ids.forEach((id,i)=>{
      const x=20+i*(g.ids.length===5?75:94);
      b+=id?icon(id,x+14,40,23):'<path d="M'+(x+13)+' 46h25m-20 10h15" stroke="'+C.muted+'" fill="none" stroke-width="1.3"/>';
      b+=text(x+25-width(g.names[i],10.5)/2,88,g.names[i],10.5,C.muted);
    });
    save(g.id,400,107,g.title,g.names.join(', ')+'. Authentic Devicon marks; REST uses a generic interface symbol.',b);
  });

  b=shell(860,106);
  let pd=label(20,20,'04 / FROM IDEA TO RELEASE',9.5,C.orange),pm=label(20,24,'04 / FROM IDEA TO RELEASE',22,C.orange);
  ['IDEA','DESIGN','BUILD','TEST','SHIP'].forEach((step,i)=>{
    const x=20+i*168;
 const symbols=['M0 8a7 7 0 1 1 11 6v4H4v-4A7 7 0 0 1 0 8m4 14h7','M0 2h19v19H0zM5 7h9m-9 5h6','M6 4 0 10l6 6m7-12 6 6-6 6','M0 11l7 7L20 2','M0 18V0h20v18m-15-5 5-6 5 6m-5-6v14'];
 const pdIcon='<g transform="translate('+(x+12)+' 53) scale(.65)" fill="none" stroke="'+C.dim+'" stroke-width="1.4"><path d="'+symbols[i]+'"/></g>';
 const pmIcon='<g transform="translate('+(x+9)+' 63) scale(.7)" fill="none" stroke="'+C.dim+'" stroke-width="1.5"><path d="'+symbols[i]+'"/></g>';
    pd+=rect(x,40,148,43,i===4?'#241A14':C.panel,6,i===4?'#67432D':C.line)+text(x+36,66,step,12,i===4?C.light:C.muted,{weight:600});
    pm+=rect(x,44,148,54,i===4?'#241A14':C.panel,7,i===4?'#67432D':C.line)+text(x+31,79,step,26,i===4?C.light:C.muted,{weight:600});
    pd+=pdIcon;pm+=pmIcon; if(i<4){pd+=arrow(x+154,62,7,C.dim);pm+=arrow(x+154,71,7,C.dim);}
  });
  b+=rule(22,95,790)+'<circle class="release-packet" cx="0" cy="95" r="2" fill="'+C.orange+'"/>';
  save('process',860,106,'From idea to release','Idea → Design → Build → Test → Ship.',b+responsive(pd,pm));

  // The original face is only clipped and scaled; no facial edits or synthesis.
  save('portrait-circle',64,64,'Somya Modi','Original founder portrait with a circular crop.',image('somya-modi.webp',0,-2,64,80,'clip-path="url(#circle)"'),'<clipPath id="circle"><circle cx="32" cy="32" r="31"/></clipPath>');
  b=shell(860,54)+rule(20,1,820);
  b+=responsive(mark(18,17,19)+text(48,34,'Building useful software at Modi Studio.',12,C.muted),mark(18,11,34)+text(67,37,'Building useful software at Modi Studio.',28,C.muted));
  save('footer',860,54,'Modi Studio','Building useful software at Modi Studio.',b);
};
