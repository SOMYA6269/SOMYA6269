// A small cinematic founder frame supports the editorial close, not a portrait banner.
module.exports=k=>{
 const {C,text,label,rule,image,responsive,save}=k;
 const theme='<style>@media(prefers-color-scheme:light){.closing-copy [data-text]{fill:#282E37;stroke:#282E37}}</style>';
 let b=rule(24,1,812);
 b+=image('illustrations/founder-system/closing.webp',574,46,262,175,'mask="url(#frameFade)"');
 b+=responsive(label(24,37,'MODI STUDIO / INDEPENDENT SOFTWARE',9,C.orange),label(24,39,'MODI STUDIO / INDEPENDENT SOFTWARE',18,C.orange));
 b+='<g class="closing-copy">'+responsive(
  text(24,91,'Building useful software.',28,C.ink,{weight:600})+text(24,129,'One product at a time.',28,C.ink,{weight:600})
  +text(24,183,'Independent software studio focused on thoughtful',13.5,C.muted)+text(24,205,'products for Windows, Android and the web.',13.5,C.muted),
  text(24,96,'Building useful software.',36,C.ink,{weight:600})+text(24,141,'One product at a time.',36,C.ink,{weight:600})
  +text(24,191,'Independent software studio focused on',24,C.muted)+text(24,224,'thoughtful products for Windows, Android',24,C.muted)+text(24,257,'and the web.',24,C.muted)
 )+'</g>';
 save('footer',860,288,'Building useful software. One product at a time.','Modi Studio / Independent Software. Independent software studio focused on thoughtful products for Windows, Android and the web. A small, quiet founder-at-laptop film frame accompanies the closing copy.',b,theme+'<linearGradient id="frameEdge"><stop stop-color="black"/><stop offset=".12" stop-color="white"/><stop offset=".88" stop-color="white"/><stop offset="1" stop-color="black"/></linearGradient><mask id="frameFade" maskUnits="userSpaceOnUse" x="574" y="46" width="262" height="175"><rect x="574" y="46" width="262" height="175" fill="url(#frameEdge)"/></mask>');
 b=rule(24,1,812);
 b+=responsive(text(24,49,'SOMYA MODI',20,C.orange,{weight:700,spacing:.5}),text(24,58,'SOMYA MODI',32,C.orange,{weight:700,spacing:.5}));
 b+='<g class="closing-copy">'+responsive(text(24,78,'Founder · Modi Studio',12,C.muted)+text(24,117,'Building useful software, thoughtfully shipped.',12,C.muted),text(24,99,'Founder · Modi Studio',24,C.muted)+text(24,143,'Building useful software, thoughtfully shipped.',24,C.muted))+'</g>';
 b+='<circle class="building-status" cx="27" cy="177" r="2.5" fill="'+C.orange+'"/>';
 b+=responsive(label(37,180,'BUILDING',8,C.muted),label(39,184,'BUILDING',18,C.muted));
 save('sign-off',860,210,'Somya Modi — Founder · Modi Studio','Building useful software, thoughtfully shipped. A tiny breathing orange Building indicator represents the continuing studio practice, not a live telemetry feed.',b,theme);
};
