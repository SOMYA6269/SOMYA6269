module.exports=({C,text,label,rule,responsive,save,width})=>{
 let b=rule(24,1,812);
 const centered=(y,s,size,fill=C.ink,opts={})=>text(430-width(s,size)/2,y,s,size,fill,opts);
 b+='<g class="ending-copy">'+responsive(centered(66,'KEEP BUILDING.',29,C.ink,{weight:600})+centered(104,'KEEP SHIPPING.',29,C.ink,{weight:600}),centered(65,'KEEP BUILDING.',37,C.ink,{weight:600})+centered(111,'KEEP SHIPPING.',37,C.ink,{weight:600}))+'</g>';
 const parcel='M0 10 19 0l19 10v23L19 43 0 33zM0 10l19 10 19-10M19 20v23M10 5l18 10';
 b+='<g transform="translate(411 137)"><path d="'+parcel+'" fill="none" stroke="'+C.line+'" stroke-width="1.1"/><g class="package-fold"><path d="'+parcel+'" fill="none" stroke="'+C.orange+'" stroke-width="1.1"/></g></g>';
 b+='<g class="shipped-stamp">'+responsive(centered(205,'SHIPPED',9,C.orange,{spacing:1.2}),centered(210,'SHIPPED',20,C.orange))+'</g>';
 b+='<g class="ending-copy">'+responsive(centered(246,'Building useful software at Modi Studio.',12,C.muted),centered(256,'Building useful software at Modi Studio.',26,C.muted))+'</g>';
 save('footer',860,274,'Keep building. Keep shipping.','A quiet, open typographic ending. A tiny software parcel assembles beneath the heading and settles into a Shipped state. Building useful software at Modi Studio. This is a conceptual visual, not a build status feed.',b,'<style>@media(prefers-color-scheme:light){.ending-copy [data-text]{fill:#282E37;stroke:#282E37}}</style>');
};
