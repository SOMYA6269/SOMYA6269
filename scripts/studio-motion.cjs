// Embedded into each SVG. No external stylesheet or runtime JavaScript.
module.exports = `
@keyframes identityReveal{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes introRise{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
@keyframes bootAway{0%,65%{opacity:1}100%{opacity:0}}
@keyframes studioFrames{0%,35%{transform:translate(0,0)}36%,43%{transform:translate(-480px,0)}44%,45%{transform:translate(0,-480px)}46%,52%{transform:translate(-480px,-480px)}53%,100%{transform:translate(0,0)}}
@keyframes studioFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes studioBuild{0%,10%,88%,100%{opacity:0}16%,78%{opacity:1}}
@keyframes studioShipped{0%,50%,95%,100%{opacity:0}57%,87%{opacity:1}}
@keyframes productOpen{0%,20%{opacity:0;transform:scale(.94);clip-path:inset(47% 35% 47% 35% round 10px)}60%{opacity:1;clip-path:inset(0)}100%{opacity:1;transform:scale(1);clip-path:inset(0)}}
@keyframes productHint{from{opacity:0}to{opacity:1}}
@keyframes mazeRoute{0%,55%{stroke-dashoffset:48}85%,100%{stroke-dashoffset:0}}
@keyframes drawRoute{0%,25%{stroke-dashoffset:180}65%,95%{stroke-dashoffset:0}100%{stroke-dashoffset:180}}
@keyframes toolkitOrbit{to{transform:rotate(360deg)}}
@keyframes toolkitReady{0%,100%{opacity:.65}50%{opacity:1}}
@keyframes releasePacket{0%,15%{opacity:0;transform:translateX(22px)}20%{opacity:1}80%{opacity:1;transform:translateX(810px)}90%,100%{opacity:0;transform:translateX(810px)}}
.identity-enter{animation:identityReveal 1.1s steps(18,end) .25s both}
.intro-role{animation:introRise .65s ease .8s both}
.intro-statement{animation:introRise .7s ease 1.2s both}
.boot-line{opacity:0;animation:bootAway 1.6s linear both}
.ready-line{animation:productHint .4s ease 1.5s both}
.workspace-frames{animation:studioFrames 12s steps(1,end) infinite}
.workspace-window{animation:studioFloat 12s ease-in-out infinite}
.build-phase{opacity:0;animation:studioBuild 12s ease infinite}
.ship-phase{opacity:0;animation:studioShipped 12s ease infinite}
.product-ui{transform-box:fill-box;transform-origin:center;animation:productOpen 2.8s cubic-bezier(.2,.7,.2,1) both}
.product-hint{animation:productHint .8s ease 1.8s both}
.maze-route{stroke-dasharray:10 2;animation:mazeRoute 12s ease-in-out infinite}
.draw-route{stroke-dasharray:180;animation:drawRoute 12s ease-in-out infinite}
.tool-orbit{transform-box:fill-box;transform-origin:center;animation:toolkitOrbit 36s linear infinite}
.tool-ready{animation:toolkitReady 12s ease-in-out infinite}
.release-packet{opacity:0;animation:releasePacket 12s ease-in-out infinite}
@keyframes stageActive{0%,18%{fill:#241A14;stroke:#F26A21}22%,100%{fill:#111419;stroke:#282E37}}
.stage-card rect{animation:stageActive 15s ease infinite}
.stage-1 rect{animation-delay:-12s}.stage-2 rect{animation-delay:-9s}.stage-3 rect{animation-delay:-6s}.stage-4 rect{animation-delay:-3s}
@media(prefers-reduced-motion:reduce){.stage-card rect{animation:none!important}

 .identity-enter,.intro-role,.intro-statement,.ready-line,.workspace-frames,.workspace-window,.build-phase,.ship-phase,.product-ui,.product-hint,.maze-route,.draw-route,.tool-orbit,.tool-ready,.release-packet{animation:none!important;opacity:1;clip-path:none;transform:none;stroke-dashoffset:0}
 .boot-line,.build-phase,.release-packet{display:none}
}
`;
