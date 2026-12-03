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
@keyframes releasePacket{0%{transform:translateX(97px)}20%{transform:translateX(263px)}40%{transform:translateX(429px)}60%{transform:translateX(595px)}80%,100%{transform:translateX(761px)}}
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
.tool-orbit{transform-box:fill-box;transform-origin:center}
.tool-ready{animation:toolkitReady 12s ease-in-out infinite}
.release-packet{opacity:1;animation:releasePacket 15s linear infinite}
@keyframes cordPull{0%,75%,100%{transform:translateY(0)}82%,88%{transform:translateY(5px)}}
@keyframes lightOn{0%,8%{opacity:.2}18%,94%{opacity:1}100%{opacity:.2}}
@keyframes toolIgnite{0%,8%{opacity:.55}18%,100%{opacity:1}}
@keyframes pathTravel{0%,15%{offset-distance:0%}75%,95%{offset-distance:100%}100%{offset-distance:0%}}
@keyframes penTravel{0%,25%{offset-distance:0%;opacity:0}27%{opacity:1}65%{offset-distance:100%;opacity:1}68%,100%{offset-distance:100%;opacity:0}}
@keyframes productSignal{to{stroke-dashoffset:-452}}
@keyframes shippedStamp{0%,35%{opacity:0;transform:translateY(-5px)}42%,92%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(0)}}
@keyframes cursorBlink{0%,45%{opacity:1}50%,100%{opacity:0}}
.cord-pull{animation:cordPull 10s ease-in-out infinite}
.lamp-bulb,.workshop-glow{animation:lightOn 18s ease-in-out infinite}
.tool-ignite{animation:toolIgnite 18s ease both infinite}
.ignite-1{animation-delay:.18s}.ignite-2{animation-delay:.36s}.ignite-3{animation-delay:.54s}.ignite-4{animation-delay:.72s}.ignite-5{animation-delay:.9s}.ignite-6{animation-delay:1.08s}
.maze-cursor{offset-path:path('M278 177V93h58v57h28');animation:pathTravel 12s ease-in-out infinite}
.draw-pen{offset-path:path('M287 169 328 90l40 79zM307 150q21-23 42 0');animation:penTravel 12s ease-in-out infinite}
.product-signal{animation:productSignal 14s linear infinite}
.shipped-stamp{animation:shippedStamp 12s ease infinite}
.terminal-cursor{animation:cursorBlink 1.4s steps(1,end) infinite}
@keyframes benchPull{0%,2%,10%,100%{transform:translateY(0)}4%,6%{transform:translateY(7px)}}
@keyframes benchLight{0%,6%{opacity:.15}12%,96%{opacity:1}100%{opacity:.15}}
@keyframes benchReveal{0%,8%{opacity:.4}18%,100%{opacity:1}}
@keyframes benchTools{0%,12%{opacity:.4}22%,100%{opacity:1}}
@keyframes benchSignal{to{stroke-dashoffset:-773}}
@keyframes shipSuccess{0%,77%{opacity:0;stroke-dashoffset:22}84%,100%{opacity:1;stroke-dashoffset:0}}
@keyframes packageFold{0%,20%{stroke-dashoffset:180}65%,100%{stroke-dashoffset:0}}
@keyframes benchGlow{0%,6%{opacity:0;transform:scale(.8)}20%,96%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}
@keyframes studioLampSwing{0%,20%,100%{transform:rotate(0)}7%{transform:rotate(.8deg)}12%{transform:rotate(-.4deg)}}
.bench-cord{animation:benchPull 18s ease infinite}
.workshop-glow,.lamp-bulb{animation:benchLight 18s ease infinite}
.lamp-bulb{transform-origin:541px 0;animation:benchLight 18s ease infinite,studioLampSwing 18s ease-in-out infinite}
.workshop-glow{transform-origin:541px 80px;animation:benchGlow 18s ease infinite}
.bench-scene{animation:benchReveal 18s ease infinite}
.bench-tool{animation:benchTools 18s ease infinite}
.bench-tool-1{animation-delay:.18s}.bench-tool-2{animation-delay:.36s}.bench-tool-3{animation-delay:.54s}.bench-tool-4{animation-delay:.72s}.bench-tool-5{animation-delay:.9s}.bench-tool-6{animation-delay:1.08s}
.bench-signal{animation:benchSignal 18s linear infinite}
.ship-success{stroke-dasharray:22;animation:shipSuccess 15s ease infinite}
.package-fold path{stroke-dasharray:180;animation:packageFold 12s ease infinite}
@keyframes productionState{0%,19.99%{fill:#F26A21;stroke:#F26A21}20%,100%{fill:#A5ABB5;stroke:#A5ABB5}}
@keyframes buildingStatus{0%,100%{opacity:.55}50%{opacity:1}}
.production-state{fill:#A5ABB5;stroke:#A5ABB5;animation:productionState 15s steps(1,end) infinite}
.production-state [data-text]{fill:inherit}.production-state .station-icon{stroke:inherit}
.production-1{animation-delay:-12s}.production-2{animation-delay:-9s}.production-3{animation-delay:-6s}.production-4{animation-delay:-3s}
.building-status{animation:buildingStatus 6s ease-in-out infinite}
@keyframes stageActive{0%,18%{fill:#241A14;stroke:#F26A21}22%,100%{fill:#111419;stroke:#282E37}}
.stage-card rect{animation:stageActive 15s ease infinite}
.stage-1 rect{animation-delay:-12s}.stage-2 rect{animation-delay:-9s}.stage-3 rect{animation-delay:-6s}.stage-4 rect{animation-delay:-3s}
@media(prefers-reduced-motion:reduce){.stage-card rect{animation:none!important}
 .production-state,.building-status{animation:none!important;opacity:1}.production-4{fill:#F26A21;stroke:#F26A21}
 .bench-cord,.bench-scene,.bench-tool,.bench-signal,.ship-success,.package-fold path{animation:none!important;opacity:1;transform:none;stroke-dashoffset:0}
 .cord-pull,.lamp-bulb,.workshop-glow,.tool-ignite,.maze-cursor,.draw-pen,.product-signal,.shipped-stamp,.terminal-cursor{animation:none!important;opacity:1;transform:none}
 .maze-cursor{offset-distance:100%}.draw-pen{display:none}

 .identity-enter,.intro-role,.intro-statement,.ready-line,.workspace-frames,.workspace-window,.build-phase,.ship-phase,.product-ui,.product-hint,.maze-route,.draw-route,.tool-orbit,.tool-ready,.release-packet{animation:none!important;opacity:1;clip-path:none;transform:none;stroke-dashoffset:0}
 .boot-line,.build-phase,.release-packet{display:none}
}
`;
