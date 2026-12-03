module.exports=({C,text,label,rect,rule,responsive,save,width})=>{
 let b=rect(0,0,860,200,C.bg,0)+responsive(label(24,25,'04 / THE WORKFLOW',9,C.orange)+text(24,56,'From idea to shipped.',24,C.ink,{weight:600}),label(24,29,'04 / THE WORKFLOW',21,C.orange)+text(24,67,'From idea to shipped.',33,C.ink,{weight:600}));
 const symbols=['M0 8a7 7 0 1 1 11 6v4H4v-4A7 7 0 0 1 0 8m4 14h7','M0 2h19v19H0zM5 7h9m-9 5h6','M6 4 0 10l6 6m7-12 6 6-6 6','M0 11l7 7L20 2','M0 18V0h20v18m-15-5 5-6 5 6m-5-6v14'];
 ['IDEA','DESIGN','BUILD','TEST','SHIP'].forEach((name,i)=>{const cx=97+i*166;
  b+='<g class="stage-card stage-'+i+'">'+rect(cx-34,82,68,4,C.panel,2,C.line)+'</g>';
  b+='<path d="M'+(cx-21)+' 117v23h42v-23" fill="none" stroke="'+C.line+'"/>';
  b+='<g class="production-state production-'+i+'"><g class="station-icon" transform="translate('+(cx-10)+' 95)" fill="none" stroke="'+C.muted+'" stroke-width="1.3"><path d="'+symbols[i]+'"/></g>';
  b+=responsive(text(cx-width(name,11)/2,157,name,11,C.muted),text(cx-width(name,23)/2,164,name,23,C.muted))+'</g>';
 });
 b+='<path d="M24 180H814m-790 6h790" stroke="'+C.line+'" stroke-width=".7"/>';
 b+='<circle class="release-packet" cx="0" cy="180" r="3" fill="'+C.orange+'"/><path class="ship-success" d="M790 94l5 5 9-11" fill="none" stroke="'+C.light+'" stroke-width="2" stroke-linecap="round"/>';
 save('process',860,200,'From idea to shipped','Five stations in a software production line: Idea, Design, Build, Test and Ship. The traveling indicator and active station share one fifteen-second cycle; Ship ends with a small success check. Conceptual process, not live telemetry.',b);
};
