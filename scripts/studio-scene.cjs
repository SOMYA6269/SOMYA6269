// One registered four-frame character loop inside a hand-built software studio.
module.exports = ({C,content,text,label,rect,rule,image,mark,responsive,save}) => {
  const wrap=(cls,body)=>`<g class="${cls}">${body}</g>`;
  let body=rect(.5,.5,859,399,C.bg,12,C.line)+rect(1,1,858,398,'url(#glow)',12);
  body+='<ellipse cx="690" cy="198" rx="218" ry="165" fill="url(#glow)"/>';
  body+=rect(505,12,343,338,'url(#grid)',0);
  body+='<path d="M500 300H841M515 319H829M542 337H811" stroke="'+C.line+'" stroke-width=".7"/>';
  const desktop=mark(22,22,21)+label(53,36,'MODI STUDIO',10,C.ink)
    +wrap('boot-line',label(24,76,'> BOOTING IDENTITY...',10,C.orange))
    +wrap('ready-line',label(24,76,'> BUILDING USEFUL SOFTWARE',10,C.orange))
    +wrap('identity-enter',text(22,132,'I AM '+content.name.toUpperCase(),36,C.ink,{weight:600,spacing:-.8}))
    +wrap('intro-role',text(24,172,'Founder · Product Builder · Software Developer',14.5,C.muted))
    +wrap('intro-statement',text(24,233,'Useful software.',22,C.ink)+text(24,264,'Thoughtfully shipped.',22,C.ink))
    ;
  const compact=mark(22,15,27)+label(58,36,'MODI STUDIO',22,C.ink)
    +wrap('boot-line',label(24,78,'> BOOTING IDENTITY...',22,C.orange))
    +wrap('ready-line',label(24,78,'> BUILDING USEFUL SOFTWARE',22,C.orange))
    +wrap('identity-enter',text(22,137,'I AM '+content.name.toUpperCase(),43,C.ink,{weight:600,spacing:-1}))
    +wrap('intro-role',text(24,183,'Founder @ Modi Studio',30,C.muted)+text(24,221,'Product Builder · Software Developer',26,C.muted))
    +wrap('intro-statement',text(24,273,'Useful software.',31,C.ink)+text(24,312,'Thoughtfully shipped.',31,C.ink))
    ;
  body+=responsive(desktop,compact);
  for(const [i,name]of ['WINDOWS','ANDROID','WEB'].entries()){const x=24+i*148;body+=responsive(rect(x,318,136,45,C.panel,6,C.line)+text(x+16,346,name,10.5,C.muted),rect(x,352,136,38,C.panel,6,C.line)+text(x+9,379,name,23,C.muted));}
  body+=rule(24,151,61,C.orange);

  // Conceptual build UI; these labels are a narrative, not live telemetry.
  let terminal=rect(514,24,186,58,C.panel,7,C.line)+label(526,40,'STUDIO / DEVELOPMENT LOOP',7.5);
  terminal+=wrap('build-phase',text(526,62,'> build → package',10,C.muted));
  terminal+=wrap('ship-phase',text(526,62,'✓ ready to ship',10,C.light));
  terminal+='<rect class="terminal-cursor" x="652" y="53" width="2" height="10" fill="'+C.orange+'"/>';
  body+=wrap('workspace-window',terminal);
  body+=rect(779,52,59,30,C.raised,6,C.line)+label(791,72,'.EXE',10,C.muted);
  body+=rect(504,245,58,30,C.raised,6,C.line)+label(516,265,'.APK',10,C.muted);
  body+='<path d="M727 40h20v26h26M511 278v23h45" fill="none" stroke="'+C.orange+'" stroke-width=".8" stroke-opacity=".45"/>';
  body+='<svg x="508" y="65" width="330" height="330" viewBox="0 0 480 480" overflow="hidden"><g class="workspace-frames">'+image('illustrations/workspace/somya-workspace-atlas.webp',0,0,960,960)+'</g></svg>';
  body+=wrap('ship-phase',rect(692,304,145,26,C.panel,5,C.line)+image('vayli.png',700,309,16,16)+text(722,321,'Vayli / ready to ship',9,C.light));
  save('hero',860,400,'I am Somya Modi — Modi Studio',content.role+'. I build and ship useful software for Windows, Android and the web. A custom illustrated typing and blink loop in a miniature digital studio.',body);
};
