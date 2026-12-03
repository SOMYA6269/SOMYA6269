# Somya's animated digital studio

This iteration preserves the profile's existing structure, product information, selected projects, stack, social destinations and native GitHub contribution area. It replaces the hero portrait presentation with a miniature illustrated studio, not a fabricated website screenshot.

## Assets and identity

- `somya-workspace-master.png`: transparent 2×2 animation atlas generated with built-in image_gen from the original Somya photograph and the existing editorial illustration. Both references remain unchanged in the repository.
- `somya-workspace-atlas.webp`: optimized 960×960 display atlas, four 480×480 cells, embedded once in the hero SVG. Runtime does not fetch the PNG master.
- `somya-workspace-idle.webp`: small first-frame preview for documentation/future static use.

The four frames show the same adult founder and laptop, with small finger/shoulder changes and a blink. The vest, white shirt, hair, beard and overall likeness follow the supplied portrait. No stock character or downloaded GIF is used.

## Exact generation prompt

Create a production animation sprite sheet: exactly FOUR equal square cells in a precise 2-by-2 grid, no gutters or lines, transparent background. Every cell shows the SAME small adult Somya Modi from the reference, seated at the SAME tiny dark laptop at a minimalist desk, three-quarter front view, full head and upper body and hands visible, laptop lower right. Preserve source facial likeness, hair, beard and burgundy patterned Nehru vest over white shirt. Sophisticated hand-drawn Japanese animated-film warmth, clean ink, subtle paper texture, soft cinematic shading, restrained realistic adult proportions; premium commissioned editorial illustration, not chibi. Identity reference photo is Image1; style/likeness reference is Image2. Four successive frames of an extremely subtle typing-and-breathing loop. Keep camera, scale, silhouette, desk, laptop, chair, clothing, face proportions and positions EXACTLY registered across cells. Only fingers change typing pose slightly, shoulders breathe one pixel, eyes blink in bottom-left frame. Top-left: resting typing pose, eyes open. Top-right: slight finger tap, eyes open. Bottom-left: same pose with blink. Bottom-right: return to original pose. Put character centered at identical relative coordinates in every square, with generous identical transparent padding, no crop at cell boundaries. No text, no logos, no extra objects, no frames, no scenery. Image is an animation atlas, not four different illustrations. Output square 2x2 sprite atlas on actual alpha transparency.

## Motion direction

The system is coordinated around a 12-second studio cycle, rather than unrelated looping widgets:

1. Identity introduction plays once: boot line, name reveal, role and positioning. The full identity then remains visible.
2. Character frame changes use registered cells at 0/0, -480/0, 0/-480 and -480/-480. The blink lasts briefly; the idle frame occupies most of the loop.
3. A small conceptual terminal moves from build/package to ready-to-ship. These are illustrative storytelling labels, not real-time build telemetry or release claims.
4. Vayli opens once from a notch-sized crop into the genuine existing screenshot, then stays readable.
5. Arrow Maze follows a short route; Draw Shapes traces a geometric stroke. The release pipeline shares the same long cycle. React's orbit is slower (36 seconds); Node's signal is gentle. Other logos remain still.

All animation is CSS inside local SVG images. No page JavaScript, external animation service, live counters, fabricated contribution grid, or remote font is required. `prefers-reduced-motion: reduce` stops motion, freezes the first character frame, immediately shows the complete identity and Vayli interface, and removes the moving packet. SVG without animation still presents a complete static portfolio.

Source modules: `scripts/studio-scene.cjs`, `scripts/studio-motion.cjs`, `scripts/profile-panels.cjs`. Rebuild with `node scripts/build-profile.cjs`. Inter outlines, Devicon marks and existing product assets keep their established licenses and provenance.

## Reference research

Reviewed current public repositories before implementation:

- [ryanpolasky/ryme.md](https://github.com/ryanpolasky/ryme.md): self-contained SVG/GIF playback, terminal sequences, and keeping a usable static state.
- [Het161/Het161](https://github.com/Het161/Het161): coherent animated scenes rather than disconnected decorations.
- [Sindre's SVG experiment](https://github.com/sindresorhus/css-in-readme-like-wat): modular self-hosted visual components. This implementation uses SVG primitives rather than copying its XHTML/CSS composition.
- [Abhishek Naidu](https://github.com/abhisheknaiidu/abhisheknaiidu): a character scene as a memorable identity accent.

These informed principles only; no reference layout, character, copy or animation template was copied. No separate reference screenshot attachment was available with this message, so the written art direction and public source examples guided the work.

## Verification

Checked GitHub Markdown output, desktop and phone layouts, SVG XML and internal references. The original URL set, native text portfolio and content JSON are unchanged. Browser checks exercised all four registered sprite positions, the initial and settled Vayli states, and reduced-motion fallbacks with no running animation. The SVG fallback keeps the complete name and product interface visible.
