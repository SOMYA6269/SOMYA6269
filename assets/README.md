# Profile design and sources

## Maintain the portfolio

1. Edit identity, links and descriptions in [profile-content.json](../scripts/profile-content.json). Short card copy is kept separately from the full accessible descriptions.
2. Edit compositions in [profile-panels.cjs](../scripts/profile-panels.cjs). Shared palette, SVG primitives and README assembly live in [build-profile.cjs](../scripts/build-profile.cjs).
3. Run `node scripts/build-profile.cjs` from the repository root. Node.js is sufficient; the licensed typography library and font are local. No installation, build service or remote font is required.
4. Inspect GitHub-rendered output on desktop and phones. Commit the generated SVGs with their sources.

The compact system uses near-black `#0C0E12`, warm white, muted gray, `#F26A21`, `#FF8A3D` and `#D94F0B`. Inter is outlined into reusable SVG glyphs by [svg-type.cjs](../scripts/svg-type.cjs), so browsers do not substitute fonts. SVG titles/descriptions and README alt text retain the meaning; an expandable native-text portfolio provides selectable descriptions and links.

Wide panels have self-contained SVG media queries that adjust text within the same aspect ratio when the image itself is narrow. They do not depend on page CSS, JavaScript, picture-element rewriting or GitHub theme scripts. Linked cards are direct `<a><img></a>` elements; two columns wrap naturally on phones. The hero illustration preserves the original likeness; the unmodified photograph remains available. A circular crop is also available as `profile/portrait-circle.svg`.

Raster content is embedded once per SVG and reused through symbols. The optimized Vayli WebP is derived from the authentic PNG; the original remains unchanged. No fabricated product screenshots, tracking pixels, statistics widgets or external SVG requests are used.

## Backup

[README.before-compact-redesign.md](../backups/README.before-compact-redesign.md) is the exact README before this iteration. Its previous visual assets are copied into `backups/assets/profile/`, preserving its relative image paths. Original photographs, icons and screenshots remain in this repository. The older metadata, technology and founder-story assets remain available but are not used by the compact README.

## Asset provenance and licenses

Retrieved or reviewed on 2026-12-03:

| Local source | Original source | Use |
| --- | --- | --- |
| `somya-modi.webp` | [Modi Studio About](https://modistudio.online/about), image `/assets/somya-modi-C_YwNbk3.webp` | Authentic founder portrait; face unchanged. |
| `vayli-desktop.png` | [Vayli](https://vayli.in), image `/images/product/theme-emberdark-home-1200.png` | Actual product interface. Demonstration values within it are not profile statistics. |
| `vayli-ui.webp` | Local, optimized copy of `vayli-desktop.png` | Smaller embedded product image; original retained. |
| `vayli.png` | <https://vayli.in/icon-96.png> | Vayli icon. |
| `arrow-maze.webp` | <https://modistudio.online/assets/newlogo-qEbohXc6.webp> | Actual Arrow Maze icon. |
| `draw-shapes.webp` | <https://modistudio.online/assets/Drawshapelogo-CnaZdF4Q.webp> | Actual Draw Shapes icon. |
| `brand/modi-studio-mark.svg` | <https://modistudio.online/brand/modi-icon.svg> | Real studio mark, adapted to the dark palette without changing its geometry. |
| `technology/*.svg` | [Devicon](https://github.com/devicons/devicon), `icons/<name>/<variant>.svg` | Actual marks, rendered monochrome; originals retained. [MIT license](technology/LICENSE). REST APIs uses an ordinary interface symbol, not an invented brand logo. |
| `fonts/Inter.ttf` | [Google Fonts Inter](https://github.com/google/fonts/tree/main/ofl/inter), `Inter[opsz,wght].ttf` | Inter outlines. [SIL Open Font License](fonts/OFL.txt). |
| `scripts/vendor/opentype.min.js` | [opentype.js 1.3.4](https://www.npmjs.com/package/opentype.js/v/1.3.4) | Local authoring library. [MIT license](../scripts/vendor/LICENSE.opentype). Never loaded by the profile. |

Devicon variants: Android plain, Kotlin plain, Java plain, React original, Next.js plain, TypeScript plain, JavaScript plain, Node.js plain, Express original, Firebase plain, MongoDB plain, Git plain, GitHub original, VS Code plain, Figma plain.

## Content evidence

Identity, founder positioning and the technology list are preserved from the owner's instructions and existing README. Repository manifests additionally support React, JavaScript, TypeScript, Node.js, Express and MongoDB. Do not add technologies because they are fashionable.

- Vayli capabilities and flagship positioning: [Vayli](https://vayli.in) and [Modi Studio About](https://modistudio.online/about).
- Game descriptions and Google Play URLs: [Arrow Maze](https://modistudio.online/games/arrow-maze) and [Draw Shapes](https://modistudio.online/games/draw-shapes).
- House of Shades: `package.json` and `src/components/` in [House-Of-Shades](https://github.com/SOMYA6269/House-Of-Shades).
- Hotel Lagan Palace: `package.json`, `src/components/sections/` and `src/assets/` in [HotelLaganPalace](https://github.com/SOMYA6269/HotelLaganPalace).
- Prime Properties API: `README.md` and `package.json` in [statebackend](https://github.com/SOMYA6269/statebackend).
- ScoreHub Live: `README.md`, `package.json`, `models/` and `routes/` in [Sports-Planning-Assistant](https://github.com/SOMYA6269/Sports-Planning-Assistant); no individual-authorship or adoption claim is made.
- Social links: [Vayli About](https://vayli.in/about/). YouTube `@vayli.in1` and Instagram `modistudi0` returned 200. LinkedIn returns 999 to automated requests; its existing studio URL is preserved.

## Previous signature iteration

That iteration introduced an explicitly requested illustrated derivative generated with built-in image_gen. See [portrait provenance, prompt and references](illustrations/README.md). Technology marks retain their source colors, with dark-background contrast adaptations for black/white marks. Contextual project motifs and functional pipeline icons are original SVG details. Two restrained SVG CSS animations honor reduced-motion preferences. Earlier descriptions of a photographic hero, monochrome marks and unanimated visuals refer to the previous iteration.

## Animated studio iteration

The current hero is a four-frame illustrated laptop workspace with a one-time identity boot sequence. Vayli opens into its authentic screenshot; the existing content and links are preserved. [Workspace provenance, exact prompt, reference research and motion behavior](illustrations/workspace/README.md) document the built-in image_gen source and local SVG implementation. The master PNG is not loaded by the profile. Reduced motion presents the full static identity and product screenshot immediately.
