# Editorial portrait and visual direction

Built-in image_gen tool; identity reference: the original `assets/somya-modi.webp`. Original photograph retained. `somya-editorial-source.png` is the transparent generation master; `somya-editorial.webp` is the optimized display asset.

## Final generation prompt

Use case: style-transfer / identity-preserve. Transform the reference portrait of Somya Modi into an original sophisticated hand-drawn editorial portrait for a software founder's personal brand. Preserve recognizable facial structure, hairstyle, beard, warm smile, and exact burgundy patterned Nehru vest over white shirt. Chest-up composition, centered, entire head visible with breathing space. Tasteful Ghibli-inspired hand-painted warmth and clean delicate ink linework, subtle paper texture, warm cinematic light, restrained realistic adult proportions; commissioned editorial illustration quality. Transparent background, no scenery, no text, no borders, no UI, no logos, no additional people, no stock anime features. Strong likeness to source. Output only the isolated illustrated founder.

## Reference research

Reviewed before implementation:

- https://github.com/sindresorhus/css-in-readme-like-wat — modular SVG composition.
- https://github.com/abhisheknaiidu/abhisheknaiidu — a character scene as a personal accent.
- https://github.com/DenverCoder1 — coherent technology presentation.
- https://github.com/anuraghazra — concise personal and product hierarchy.

These inform general principles, not copied artwork, text or layouts. The portfolio keeps its compact structure and verified content.

Two CSS animations inside the SVG images provide a slow dashed hero trace and a gentle Vayli indicator. Both stop under `prefers-reduced-motion: reduce`. The static frame remains complete. No page or SVG scripts are used.
