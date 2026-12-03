module.exports=k=>{
 const {C,text,label,rule,responsive,save}=k;
 const theme='<style>@media(prefers-color-scheme:light){.closing-copy [data-text]{fill:#282E37;stroke:#282E37}}</style>';
 let b=rule(24,1,812)+'<g class="closing-copy">'+responsive(
   text(24,58,'BUILDING USEFUL SOFTWARE.',30,C.ink,{weight:600})+text(24,94,'Independent software studio focused on thoughtful products',14,C.muted)+text(24,116,'for Windows, Android and the web.',14,C.muted),
   text(24,61,'BUILDING USEFUL SOFTWARE.',37,C.ink,{weight:600})+text(24,104,'Independent software studio focused on thoughtful products',26,C.muted)+text(24,140,'for Windows, Android and the web.',26,C.muted)
 )+'</g>';
 save('footer',860,160,'Building useful software.','Independent software studio focused on thoughtful products for Windows, Android and the web. A quiet editorial closing followed by six independently linked contact cards.',b,theme);
 require('./render-contact.cjs')(k);
 b=rule(24,1,812)+'<g class="closing-copy">'+responsive(
   text(24,45,'SOMYA MODI',16,C.ink,{weight:600,spacing:.5})+text(24,72,'Founder · Modi Studio',12,C.muted)+text(24,112,'Building useful software, one release at a time.',13,C.muted),
   text(24,53,'SOMYA MODI',28,C.ink,{weight:600,spacing:.5})+text(24,91,'Founder · Modi Studio',24,C.muted)+text(24,139,'Building useful software, one release at a time.',26,C.muted)
 )+'</g>';
 save('sign-off',860,166,'Somya Modi — Founder · Modi Studio','Building useful software, one release at a time. An understated founder sign-off with no portrait, illustration or status claims.',b,theme);
};
