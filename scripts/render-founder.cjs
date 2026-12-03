// Editorial founder introduction with the existing custom illustrated portrait.
module.exports=({C,content,text,label,rect,rule,image,mark,responsive,save})=>{
 let b=rect(.5,.5,859,389,C.bg,10,C.line);
 b+='<ellipse cx="657" cy="191" rx="215" ry="177" fill="url(#glow)"/>';
 b+=rect(568,13,277,344,'url(#grid)',0);
 b+=image('illustrations/somya-editorial.webp',578,14,267,334,'mask="url(#portraitBlend)"');
 const name=(y,size)=>'<g class="identity-enter">'+text(22,y,'Somya Modi',size,'url(#nameAmber)',{weight:700,spacing:-1.8})+'</g>';
 b+=responsive(
   mark(24,23,20)+label(55,37,'MODI STUDIO',10,C.ink)+text(24,91,'Hi, I’m',24,C.ink)+name(157,62)
   +text(24,198,'Founder @ Modi Studio · Product Builder · Software Developer',13.8,C.muted)
   +'<g class="intro-statement">'+text(24,259,'Useful software.',26,C.ink)+text(24,294,'Thoughtfully shipped.',26,C.ink)+'</g>'
   +label(24,355,'WINDOWS / ANDROID / WEB',10,C.muted),
   mark(24,17,27)+label(62,38,'MODI STUDIO',22,C.ink)+text(24,87,'Hi, I’m',34,C.ink)+name(158,69)
   +text(24,207,'Founder @ Modi Studio',28,C.muted)+text(24,244,'Product Builder · Software Developer',24,C.muted)
   +text(24,296,'Useful software.',29,C.ink)+text(24,331,'Thoughtfully shipped.',29,C.ink)+label(24,375,'WINDOWS / ANDROID / WEB',20,C.muted)
 );
 b+=rule(24,174,72,C.orange);
 b+='<path class="trace" d="M560 308V76q0-20 20-20h20" fill="none" stroke="'+C.orange+'" stroke-width="1" stroke-dasharray="6 90"/>';
 b+=responsive(label(594,360,'IDEA → BUILD → SHIP',9,C.orange),label(585,375,'BUILD → SHIP',18,C.orange));
 b+='<circle class="signal" cx="579" cy="356" r="2.5" fill="'+C.orange+'"/>';
 save('hero',860,390,'Hi, I’m Somya Modi — Modi Studio',content.role+'. '+content.positioning+' Useful software. Thoughtfully shipped. Custom hand-drawn founder portrait, amber name lettering and a quiet software shipping signal.',b,
 '<linearGradient id="nameAmber" x1="0" x2="1"><stop stop-color="#FFAA61"/><stop offset="1" stop-color="#F26A21"/></linearGradient><linearGradient id="photoFade" x2="0" y2="1"><stop stop-color="white"/><stop offset=".72" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="portraitBlend" maskUnits="userSpaceOnUse" x="578" y="14" width="267" height="334"><rect x="578" y="14" width="267" height="334" rx="9" fill="url(#photoFade)"/></mask>');
};
