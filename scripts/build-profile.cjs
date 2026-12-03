// Self-contained SVG authoring. Motion uses embedded CSS; no profile JavaScript.
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const type = require('./svg-type.cjs');
const content = require('./profile-content.json');
const root = path.resolve(__dirname, '..');
const out = path.join(root, 'assets/profile');
const C = {bg:'#0C0E12',panel:'#111419',raised:'#191D24',line:'#282E37',ink:'#EAE7E1',muted:'#A5ABB5',dim:'#858D99',orange:'#F26A21',light:'#FF8A3D',deep:'#D94F0B'};
const text = type.text;
const label = (x,y,s,size=10,fill=C.dim) => text(x,y,s,size,fill,{spacing:1.2});
const lines = (x,y,a,size=14,gap=21,fill=C.muted,opts={}) => a.map((s,i)=>text(x,y+i*gap,s,size,fill,opts)).join('');
const rect = (x,y,w,h,fill=C.panel,r=10,stroke='none') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const rule = (x,y,w,color=C.line) => `<path d="M${x} ${y}h${w}" stroke="${color}" stroke-width=".7"/>`;
const arrow = (x,y,s=10,color=C.orange) => `<path d="M${x} ${y}h${s}m-${s*.4} -${s*.4} ${s*.4} ${s*.4}-${s*.4} ${s*.4}" fill="none" stroke="${color}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>`;
const rasterDimensions = require('./raster-dimensions.json');
const rasters = new Map();
const image = (file,x,y,w,h,extra='') => {
  if(!rasters.has(file)) {
    const id='raster'+rasters.size, [rw,rh]=rasterDimensions[file];
    const mime=file.endsWith('.webp')?'image/webp':'image/png';
    rasters.set(file,{id,svg:'<symbol id="'+id+'" viewBox="0 0 '+rw+' '+rh+'" preserveAspectRatio="xMidYMid slice"><image width="'+rw+'" height="'+rh+'" href="data:'+mime+';base64,'+fs.readFileSync(path.join(root,'assets',file)).toString('base64')+'"/></symbol>'});
  }
  const use='<use href="#'+rasters.get(file).id+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/>';
  return extra?'<g '+extra+'>'+use+'</g>':use;
};
const mark = (x,y,s=20) => {
  let svg=fs.readFileSync(path.join(root,'assets/brand/modi-studio-mark.svg'),'utf8').replace(/<!--[\s\S]*?-->/g,'');
  let inner=svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>')).replaceAll('#111111',C.ink).replaceAll('#FF6B00',C.orange).replace(/>\s+</g,'><').trim();
  return `<g transform="translate(${x} ${y}) scale(${s/100})">${inner}</g>`;
};
const icon = (id,x,y,s=22) => {
  const svg=fs.readFileSync(path.join(root,'assets/technology',id+'.svg'),'utf8');
  const vb=(svg.match(/viewBox="([^"]+)"/)||[])[1].split(/\s+/).map(Number);
  let inner=svg.slice(svg.indexOf('>')+1,svg.lastIndexOf('</svg>'));
if(['github','nextjs'].includes(id)) inner=inner.replace(/fill="(?!none)[^"]*"/g,'fill="#EAE7E1"');
  const colors={android:'#3DDC84',kotlin:'#A97BFF',java:'#EA7650',react:'#61DAFB',nextjs:'#EAE7E1',typescript:'#3178C6',javascript:'#F0DB4F',nodejs:'#5FA04E',express:'#D4D8DE',firebase:'#FFC400',mongodb:'#47A248',git:'#F05032',github:'#EAE7E1',vscode:'#23A9F2',figma:'#A259FF'};
  const motion=id==='react'?'tool-orbit':id==='nodejs'?'tool-ready':'';
  return `<g fill="${colors[id]||C.muted}" transform="translate(${x} ${y}) scale(${s/vb[2]})"><g class="${motion}">${inner}</g></g>`;
};
const responsive=(desktop,compact)=>`<g class="desktop">${desktop}</g><g class="compact">${compact}</g>`;
function save(id,w,h,title,desc,body,extra='') {
  const defs=type.definitions()+[...rasters.values()].map(r=>r.svg).join('');
  rasters.clear();
  const common=`<style>${require('./studio-motion.cjs')}@keyframes trace{to{stroke-dashoffset:-96}}@keyframes breathe{0%,100%{opacity:.45}50%{opacity:1}}.trace{animation:trace 14s linear infinite}.signal{animation:breathe 5s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.trace,.signal{animation:none}}.compact{display:none}@media(max-width:600px){.desktop{display:none}.compact{display:inline}}</style><radialGradient id="glow"><stop stop-color="${C.orange}" stop-opacity=".1"/><stop offset="1" stop-color="${C.orange}" stop-opacity="0"/></radialGradient><linearGradient id="fade" x2="0" y2="1"><stop offset=".6" stop-color="${C.bg}" stop-opacity="0"/><stop offset="1" stop-color="${C.bg}" stop-opacity=".9"/></linearGradient><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${C.line}" stroke-width=".5" stroke-opacity=".5"/></pattern>`;
  fs.writeFileSync(path.join(out,id+'.svg'),`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="title desc"><title id="title">${type.esc(title)}</title><desc id="desc">${type.esc(desc)}</desc><defs>${common}${defs}${extra}</defs>${body}</svg>\n`);
}
fs.mkdirSync(out,{recursive:true});
require('./profile-panels.cjs')({C,content,text,label,lines,rect,rule,arrow,image,mark,icon,responsive,save,width:type.width});
require('./render-activity.cjs')();
const esc=type.esc;
// New filenames avoid stale raw-image caches, including caches ignoring queries.
const publishedDir=path.join(out,'published');
fs.mkdirSync(publishedDir,{recursive:true});
const publishedFiles=new Set();
const panel=(id,alt,width='100%')=>{
  const bytes=fs.readFileSync(path.join(out,id+'.svg'));
  const version=createHash('sha256').update(bytes).digest('hex').slice(0,12);
  const file=id+'-'+version+'.svg';
  fs.writeFileSync(path.join(publishedDir,file),bytes);
  publishedFiles.add(file);
  return `<img src="assets/profile/published/${file}" width="${width}" alt="${esc(alt)}">`;
};
const linked=(id,alt,url,width='100%')=>`<a href="${esc(url)}">${panel(id,alt,width)}</a>`;
const row=cards=>'<p>\n'+cards.join('\n')+'\n</p>';
const url=p=>'https://github.com/SOMYA6269/'+p.repo;
const L=content.links;
const readme=`<!-- Self-contained SVG portfolio generated by scripts/build-profile.cjs. Content: scripts/profile-content.json. -->
${panel('hero','I am '+content.name+' — Founder @ Modi Studio · Product Builder · Software Developer. Useful software. Thoughtfully shipped. Windows / Android / Web.')}

<p><sub><a href="${L.studio}">Modi Studio</a> &nbsp; / &nbsp; <a href="${L.vayli}">Vayli</a> &nbsp; / &nbsp; <a href="${L.linkedin}">LinkedIn</a></sub></p>

${panel('building-heading','01 / Currently Building — Products, in the world.')}

${linked('vayli','Vayli — flagship Windows desktop utility. '+content.vayli.description+' '+content.vayli.features+'. Open Vayli.',L.vayli)}

${row(content.games.map(g=>linked(g.id,g.name+'. '+g.category+'. '+g.description+' Open Google Play.',g.url,'400')))}

${panel('field-note','From an idea to something you can use. An original Somya mascot carries a conceptual software parcel.')}

${panel('process','02 / From Idea to Release — Idea → Design → Build → Test → Ship.')}

<p><sub>Modi Studio is my independent software studio, where I take product ideas from concept to launch.<br>Product thinking. UI/UX. Development. Testing, optimization and iteration.</sub></p>

${panel('workshop-switch','Somya’s workshop light switch — use the disclosure below to open the studio.')}

<details>
<summary><strong>↓ Pull the cord — studio light switch</strong></summary>

${panel('workshop',"Somya's workshop — actual Vayli interface, Android product icons, founder mascot, GitHub, Figma and a software-building workbench.")}

${panel('technology-heading','03 / Technology — The working toolkit.')}

${panel('development','Development — Android, Kotlin, Java, React, Next.js, TypeScript and JavaScript. Authentic technology marks in brand colors.')}

${row([panel('backend','Backend and services — Node.js, Express, Firebase, MongoDB and REST APIs.','400'),panel('tools','Tools — Git, GitHub, VS Code and Figma.','400')])}

${panel('tool-connections','Tools connected to actual work: Android games, React websites, Node.js and MongoDB APIs.')}

</details>

${panel('selected-heading','04 / Selected Work — Built with purpose.')}

${row(content.projects.slice(0,2).map(p=>linked(p.id,p.name+'. '+p.description+' '+p.tech+'. View project.',url(p),'400')))}

${row(content.projects.slice(2).map(p=>linked(p.id,p.name+'. '+p.description+' '+p.tech+'. View project.',url(p),'400')))}

${panel('shipping-ledger','Shipping ledger — Vayli for Windows, Arrow Maze and Draw Shapes for Android. Availability snapshot, with no invented release dates.')}

<img src="assets/stats/activity.svg" width="100%" alt="Real GitHub calendar activity. Desktop: one building per day, height log-scaled by contributions. Phone: exact monthly totals. Snapshot and source data are available in the repository.">

<p><sub>Daily GitHub contribution counts · Log-scaled building heights · <a href="assets/stats/activity.json">Source data</a> · <a href="scripts/update-activity.cjs">Generator</a></sub></p>

${panel('footer','Keep building. Keep shipping. Building useful software at Modi Studio.')}

<p><sub><a href="${L.studio}">Studio</a> · <a href="${L.vayli}">Vayli</a> · <a href="${L.github}">GitHub</a> · <a href="${L.linkedin}">LinkedIn</a> · <a href="${L.youtube}">YouTube</a> · <a href="${L.instagram}">Instagram</a></sub></p>

<details>
<summary>Portfolio details &amp; links</summary>

### ${content.name}

Founder @ ${content.studio} · Product Builder · Software Developer

${content.positioning}

**[Vayli](${L.vayli}) — Windows desktop utility.** ${content.vayli.description} ${content.vayli.detail}

${content.games.map(g=>`**[${g.name}](${g.url}) — Android game.** ${g.description} [Product page](${g.about}).`).join('\n\n')}

${content.projects.map(p=>`**[${p.name}](${url(p)})** — ${p.description} ${p.tech}.`).join('\n\n')}

${content.stack.map(s=>`**${s.label}:** ${s.lines.join(' · ')}`).join('\n\n')}

${content.story}

</details>
`;
fs.writeFileSync(path.join(root,'README.md'),readme);
// Only retire our own content-addressed exports, inside this dedicated directory.
for(const file of fs.readdirSync(publishedDir)){
  if(/^[a-z0-9-]+-[a-f0-9]{12}\.svg$/.test(file)&&!publishedFiles.has(file))fs.unlinkSync(path.join(publishedDir,file));
}
console.log('Built compact static portfolio.');
