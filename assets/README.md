# Profile design and maintenance

The README is a collection of self-contained SVG scenes with native GitHub links and a complete expandable text portfolio. No page JavaScript, tracking, remote fonts or external image host is required. All original identity, product, project and technology information remains in `scripts/profile-content.json`.

## Build and update

- `node scripts/build-profile.cjs`: rebuild the portfolio and the activity visual from its stored snapshot. Node.js is sufficient; the licensed Inter font and outline library are local.
- `scripts/studio-scene.cjs`: animated identity hero and registered character loop.
- `scripts/digital-world.cjs`: Vayli launch panel, distinct game canvases, editorial project rows, toolkit rack, workshop, pipeline, shipping ledger and closing scene.
- `scripts/studio-motion.cjs`: shared motion timing and reduced-motion behavior.
- `scripts/update-activity.cjs`: retrieve the real GitHub calendar.
- `scripts/render-activity.cjs`: deterministic activity rendering from saved JSON.

Wide assets adapt internally for narrow image viewports. Linked cards use direct `<a><img></a>` elements and wrap into one column on phones. Inter is outlined into reusable glyphs, so rendered text does not depend on a visitor's installed fonts. Titles, descriptions, alt text and the native text portfolio preserve accessibility.

The palette remains `#0C0E12`, warm white, muted gray and restrained accents `#F26A21`, `#FF8A3D`, `#D94F0B`. The scene formats alternate deliberately: hero, product launch, game boards, quiet project rows, mascot field note, instrument rack, illustrated workbench, pipeline, product ledger, activity landscape and closing character.

## Original art and motion

[Character poses and exact prompt](characters/README.md) document the new built-in image_gen asset sheet. The [workspace atlas and prompt](illustrations/workspace/README.md) document the earlier four-frame typing/blink loop. The [editorial portrait record](illustrations/README.md) remains available. Original photographs, prior illustrations and master PNGs remain preserved; masters are not fetched by the README.

The current character is an original likeness of Somya, not a reference-profile or franchise character. The workshop combines authentic product imagery with an explicitly illustrated desk metaphor. The parcel is a conceptual shipping motif, not a physical product claim.

Identity and Vayli introductions play once and settle. Character, route and pipeline motions are slow and purposeful; most tools stay still. Reduced motion stops animated elements and reveals complete static identity and product content. No contribution counts are animated or presented as live telemetry.

## Factual data

- [Product availability evidence](products/availability.json) records checked destinations and date. The shipping ledger is an availability index, with no fabricated launch dates or release order.
- [Activity data and methodology](stats/README.md) explain the real rolling calendar and automatic refresh.
- [The previous README backup](../backups/README.before-compact-redesign.md) and its assets remain available. Git history preserves later iterations.

## Image and technology sources

| Local original | Source and context |
| --- | --- |
| `somya-modi.webp` | Somya's authentic photograph from [Modi Studio About](https://modistudio.online/about), `/assets/somya-modi-C_YwNbk3.webp`. |
| `vayli-desktop.png` | Authentic product image from [Vayli](https://vayli.in), `/images/product/theme-emberdark-home-1200.png`. Demonstration values within it are not profile statistics. |
| `vayli-ui.webp` | Optimized local derivative of that unchanged PNG. |
| `vayli.png` | <https://vayli.in/icon-96.png>. |
| `arrow-maze.webp` | <https://modistudio.online/assets/newlogo-qEbohXc6.webp>. |
| `draw-shapes.webp` | <https://modistudio.online/assets/Drawshapelogo-CnaZdF4Q.webp>. |
| `brand/modi-studio-mark.svg` | <https://modistudio.online/brand/modi-icon.svg>, adapted to the dark palette without changing its geometry. |
| `technology/*.svg` | Authentic [Devicon](https://github.com/devicons/devicon) marks; [MIT license](technology/LICENSE) retained. Black/white marks receive dark-background contrast adaptations. REST uses a generic interface symbol. |
| `fonts/Inter.ttf` | [Google Fonts Inter](https://github.com/google/fonts/tree/main/ofl/inter); [SIL OFL](fonts/OFL.txt). |
| `../scripts/vendor/opentype.min.js` | Local [opentype.js 1.3.4](https://www.npmjs.com/package/opentype.js/v/1.3.4) authoring library; [MIT license](../scripts/vendor/LICENSE.opentype). Never run in the README. |

## Content provenance

Founder positioning and the stack are preserved from the owner's instructions and existing profile. React, JavaScript, TypeScript, Node.js, Express and MongoDB are additionally supported by selected repositories' manifests.

- [Vayli](https://vayli.in) and [Modi Studio About](https://modistudio.online/about): capabilities and flagship positioning.
- [Arrow Maze](https://modistudio.online/games/arrow-maze) and [Draw Shapes](https://modistudio.online/games/draw-shapes): descriptions and actual Google Play links.
- [House-Of-Shades](https://github.com/SOMYA6269/House-Of-Shades), [HotelLaganPalace](https://github.com/SOMYA6269/HotelLaganPalace), [statebackend](https://github.com/SOMYA6269/statebackend), [Sports-Planning-Assistant](https://github.com/SOMYA6269/Sports-Planning-Assistant): existing project descriptions and source. No individual-authorship, adoption or launch claims are added.
- [Vayli About](https://vayli.in/about/): existing LinkedIn, YouTube and Instagram destinations. LinkedIn blocks automated requests; its exact studio URL is preserved.

The newly supplied reference screenshots and the [reference repository](https://github.com/Meghamittal0920/Meghamittal0920) informed rhythm and composition only. Their artwork, vocabulary, statistics and layout were not copied.
