# Profile design and sources

## Maintain the portfolio

1. Edit identity, links, project descriptions and technology groups in [profile-content.json](../scripts/profile-content.json).
2. Edit the SVG compositions in [profile-panels.cjs](../scripts/profile-panels.cjs). Shared colors, primitives and README assembly live in [build-profile.cjs](../scripts/build-profile.cjs).
3. Run `node scripts/build-profile.cjs` from the repository root. Only Node.js built-ins are required; there is no install step or runtime service.
4. Review the rendered README at desktop and phone widths, then commit the generated assets alongside the sources.

The design uses `#0B0F1A`, warm white, blue-gray and `#FF6A00`. Separate SVGs provide the hero, factual metadata, flagship feature, game cards, selected-work cards, toolkit and founder process. Each includes a title and description. The README adds descriptive alt text and a complete, expandable text portfolio.

Card images are direct children of real anchors, with a modest HTML width and GitHub's native maximum image width. Two columns wrap into one on narrow screens. This avoids GitHub's sanitizer moving image links out of nested picture elements. There is no CSS, JavaScript, iframe or remote font in the rendered README. The Node scripts run only during authoring.

Raster images are embedded into the SVGs as data URIs; the SVGs make no external requests. These are real founder and product assets, with no generated portrait or fabricated interface. No statistics widget, tracking pixel, animated component or fake metric is used.

## Original image sources

Retrieved from the owner's product sites on 2026-12-03:

| Local source | Original URL | Context |
| --- | --- | --- |
| `somya-modi.webp` | <https://modistudio.online/assets/somya-modi-C_YwNbk3.webp> | Somya Modi's portrait on the studio's [About page](https://modistudio.online/about). |
| `vayli-desktop.png` | <https://vayli.in/images/product/theme-emberdark-home-1200.png> | Actual Vayli interface, linked from its product homepage. Values within the image belong to the product demonstration, not profile statistics. |
| `vayli.png` | <https://vayli.in/icon-96.png> | Vayli product icon. |
| `arrow-maze.webp` | <https://modistudio.online/assets/newlogo-qEbohXc6.webp> | Icon used on the Arrow Maze product page. |
| `draw-shapes.webp` | <https://modistudio.online/assets/Drawshapelogo-CnaZdF4Q.webp> | Icon used on the Draw Shapes product page. |

## Content evidence

Reviewed on 2026-12-03. Founder identity, approach and the existing technology list come from the original profile README and owner instructions. React, JavaScript, TypeScript, Node.js, Express and MongoDB are additionally supported by current repository manifests. Do not add tools based only on popularity.

- Vayli capabilities and flagship positioning: [Vayli](https://vayli.in) and [Modi Studio About](https://modistudio.online/about).
- Game descriptions and Google Play URLs: [Arrow Maze](https://modistudio.online/games/arrow-maze) and [Draw Shapes](https://modistudio.online/games/draw-shapes).
- House of Shades: `package.json` and `src/components/` in [House-Of-Shades](https://github.com/SOMYA6269/House-Of-Shades).
- Hotel Lagan Palace: `package.json`, `src/components/sections/` and `src/assets/` in [HotelLaganPalace](https://github.com/SOMYA6269/HotelLaganPalace).
- Prime Properties API: `README.md` and `package.json` in [statebackend](https://github.com/SOMYA6269/statebackend).
- ScoreHub Live: `README.md`, `package.json`, `models/` and `routes/` in [Sports-Planning-Assistant](https://github.com/SOMYA6269/Sports-Planning-Assistant). The portfolio describes the repository without claiming individual authorship or adoption figures.
- LinkedIn, Instagram and the Vayli YouTube channel: linked from [Vayli About](https://vayli.in/about/). YouTube `@vayli.in1` and Instagram `modistudi0` returned HTTP 200. LinkedIn blocks automated access (HTTP 999); its exact studio URL is preserved. The former `@modistudioo` YouTube URL returned 404 and is not used.

Reference screenshots were mentioned in the brief but were not included in the available attachments. The compositions follow the owner's written art direction and use the owner's authentic material.
