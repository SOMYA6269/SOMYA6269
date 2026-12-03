const fs=require('node:fs'),path=require('node:path');
const type=require('./svg-type.cjs');
const root=path.resolve(__dirname,'..');
module.exports=function renderActivity(){
  const data=JSON.parse(fs.readFileSync(path.join(root,'assets/stats/activity.json'),'utf8'));
  const days=data.weeks.flatMap(w=>w.contributionDays);
  if(!days.length||days.some(d=>!Number.isInteger(d.contributionCount)||d.contributionCount<0)||new Set(days.map(d=>d.date)).size!==days.length||days.reduce((s,d)=>s+d.contributionCount,0)!==data.totalContributions)throw Error('Invalid contribution snapshot');
  const C={bg:'#0C0E12',line:'#282E37',ink:'#EAE7E1',muted:'#A5ABB5',dim:'#858D99',accent:'#F26A21'};
  const t=(x,y,s,size=14,fill=C.ink)=>type.text(x,y,s,size,fill);
  const active=days.filter(d=>d.contributionCount>0).length;
  const range=data.from.slice(0,10)+' → '+data.to.slice(0,10);
  const months=new Map();for(const d of days){const k=d.date.slice(0,7);months.set(k,(months.get(k)||0)+d.contributionCount);}
  let desktop=t(24,25,'07 / ACTIVITY',10,C.accent)+t(24,58,'A year of building, day by day.',23);
  desktop+=t(24,84,range,9,C.dim);
  desktop+=t(594,28,String(data.totalContributions),25)+t(640,28,'contributions',10,C.muted)+t(594,51,active+' active days',11,C.muted)+t(594,72,'Updated '+data.updatedOn+' UTC',9,C.dim);
  const colors=['#151B22','#50311F','#8C4724','#C45C28','#F26A21'];
  data.weeks.forEach((week,wi)=>week.contributionDays.forEach(d=>{
    const x=115+wi*12-d.weekday*12,y=151+wi*3.5+d.weekday*6;
    const height=d.contributionCount?Math.min(48,8+Math.log2(d.contributionCount+1)*10):0;
    const color=colors[Math.min(4,['NONE','FIRST_QUARTILE','SECOND_QUARTILE','THIRD_QUARTILE','FOURTH_QUARTILE'].indexOf(d.contributionLevel))]||colors[0];
    const top=`${x},${y-height} ${x+10},${y+5-height} ${x},${y+10-height} ${x-10},${y+5-height}`;
    desktop+='<g><title>'+type.esc(d.date+': '+d.contributionCount+' contributions')+'</title>';
    if(height)desktop+='<path d="M'+x+' '+(y+10-height)+'l10-5v'+height+'l-10 5z" fill="#9B4724"/><path d="M'+x+' '+(y+10-height)+'l-10-5v'+height+'l10 5z" fill="#5B2D1A"/>';
    desktop+='<polygon points="'+top+'" fill="'+color+'" stroke="#30333A" stroke-width=".4"/></g>';
  }));
  desktop+=t(24,123,'OLDER',8,C.dim)+t(690,394,'RECENT',8,C.dim)+t(24,410,'ONE TILE = ONE DAY / HEIGHT = LOG-SCALED DAILY CONTRIBUTIONS',8,C.dim);
  const max=Math.max(1,...months.values());
  desktop+=t(24,105,'THE SMALL STEPS BEHIND THE SOFTWARE.',8.5,C.muted)+t(604,106,'MONTHLY CONTRIBUTIONS',8,C.accent);
  let mi=0;for(const [key,count]of months){const x=605+mi*16,h=count?Math.max(2,count/max*50):1;desktop+='<g><title>'+type.esc(key+': '+count+' contributions')+'</title><rect x="'+x+'" y="'+(169-h)+'" width="10" height="'+h+'" rx="1" fill="'+(count?C.accent:C.line)+'"/></g>';desktop+=t(x-1,182,key.slice(5),6.5,C.dim);mi++;}
  let mobile=t(24,28,'07 / ACTIVITY',21,C.accent)+t(24,74,'A year of building.',35);
  mobile+=t(24,124,data.totalContributions+' contributions',34)+t(24,159,active+' active days · GitHub calendar',26,C.muted);
  mobile+=t(24,190,range,21,C.dim);
  let i=0;for(const [key,count]of months){const x=30+i*61,h=count?Math.max(3,count/max*125):2;mobile+='<rect x="'+x+'" y="'+(340-h)+'" width="35" height="'+h+'" rx="3" fill="'+(count?C.accent:'#252B35')+'"/>';mobile+=t(x-2,369,key.slice(5),21,C.muted);if(count)mobile+=t(x,332-h,String(count),22,C.muted);i++;}
  mobile+=t(24,404,'MONTHLY TOTALS / UPDATED '+data.updatedOn,21,C.dim);
  const desc=`${data.login}: ${data.totalContributions} GitHub calendar contributions across ${active} active days, ${range}. One desktop tile represents one day; height is log-scaled. Phone layout shows exact monthly totals. Snapshot updated ${data.updatedOn} UTC. These are contributions, not a count of commits or shipped features.`;
  const glyphs=type.definitions();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="860" height="430" viewBox="0 0 860 430" role="img" aria-labelledby="title desc"><title id="title">Somya's activity landscape</title><desc id="desc">${type.esc(desc)}</desc><defs>${glyphs}<style>.phone{display:none}@media(max-width:600px){.desk{display:none}.phone{display:inline}}</style></defs><rect width="860" height="430" rx="12" fill="${C.bg}" stroke="${C.line}" stroke-width="1"/><g class="desk">${desktop}</g><g class="phone">${mobile}</g></svg>\n`;
  fs.writeFileSync(path.join(root,'assets/stats/activity.svg'),svg);
  // New visual edition; keep the legacy URL available for existing links.
  fs.writeFileSync(path.join(root,'assets/stats/activity-studio.svg'),svg);
  return {total:data.totalContributions,activeDays:active,days:days.length,range};
};
if(require.main===module)console.log(module.exports());
