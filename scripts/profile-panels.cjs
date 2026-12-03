// Universal compositions: large enough type for a narrow GitHub column.
// Card images use a fixed HTML width and naturally wrap into one column.
module.exports = function render({ C, content, text, lines, label, rect, line, image, arrow, save }) {
  let body;

  // Founder portrait from Modi Studio, with an editorial identity block.
  body = rect(0, 0, 600, 360, C.bg, 18);
  body += '<ellipse cx="510" cy="180" rx="230" ry="220" fill="url(#warm)"/>';
  body += rect(380, 0, 220, 360, 'url(#grid)', 0);
  body += label(24, 37, 'MODI STUDIO', 20);
  body += text(21, 106, content.name.toUpperCase(), 55, C.ink, 'font-weight="650" letter-spacing="-2"');
  body += text(25, 149, 'Founder @ Modi Studio', 25, C.muted);
  body += lines(25, 181, ['Product Builder /', 'Software Developer'], 25, 32, C.muted);
  body += lines(24, 278, ['Useful software.', 'Thoughtfully shipped.'], 31, 41, C.ink, 'font-family="Georgia,serif"');
  body += label(25, 346, 'WINDOWS / ANDROID / WEB', 17, C.dim);
  body += rect(405, 76, 175, 243, C.raised, 16, C.line);
  body += image('somya-modi.webp', 411, 65, 163, 235, 'clip-path="url(#portrait)"');
  body += rect(411, 182, 163, 118, 'url(#fade)', 0);
  body += '<path d="M399 96V58h35M585 270v38h-35" fill="none" stroke="#FF6A00" stroke-width="1.5"/>';
  save('hero', 600, 360, 'Somya Modi — Founder @ Modi Studio', content.role + '. ' + content.positioning, body, '<clipPath id="portrait"><rect x="411" y="65" width="163" height="235" rx="13"/></clipPath>');

  // Two compact metadata rows; all values are factual, with no metrics.
  body = rect(0, 0, 600, 200, C.bg, 14);
  [['FOUNDER', 'Modi Studio'], ['FLAGSHIP', 'Vayli'], ['PLATFORMS', 'Windows · Android · Web'], ['STATUS', 'Building & shipping']].forEach(([k, v], i) => {
    const x = 24 + (i % 2) * 290, y = 32 + Math.floor(i / 2) * 95;
    body += label(x, y, k, 18, C.dim) + text(x, y + 35, v, i === 2 ? 21 : 26);
  });
  save('metadata', 600, 200, 'Founder. Flagship. Platforms. Status.', 'Modi Studio · Vayli · Windows, Android and Web · Building and shipping.', body);

  // Asymmetric flagship panel with an actual interface image, not a mockup.
  body = rect(0, 0, 600, 475, C.bg, 18);
  body += label(24, 31, '01 / CURRENTLY BUILDING', 19);
  body += text(24, 81, 'Products, in the world.', 40, C.ink, 'font-family="Georgia,serif"');
  body += rect(.5, 110, 599, 364, C.panel, 16, C.line);
  body += '<ellipse cx="470" cy="300" rx="260" ry="170" fill="url(#warm)"/>';
  body += label(24, 144, 'FLAGSHIP / WINDOWS', 18);
  body += image('vayli.png', 24, 169, 43, 43);
  body += text(82, 208, 'Vayli', 53, C.ink, 'font-weight="600"');
  body += lines(24, 258, ['A useful workspace', 'for the Windows notch.'], 26, 35);
  body += lines(24, 341, ['Clipboard · Calendar', 'File shelf · System'], 22, 31, C.muted);
  body += image('vayli-desktop.png', 300, 213, 280, 132);
  body += label(301, 370, 'ACTUAL PRODUCT INTERFACE', 11, C.dim);
  body += rect(24, 404, 211, 43, C.orange, 8);
  body += text(40, 433, 'OPEN VAYLI', 22, C.bg, 'font-weight="700"') + arrow(190, 425, 22, C.bg);
  save('vayli', 600, 475, 'Vayli — flagship Windows utility', content.vayli.description + ' ' + content.vayli.detail + ' Open Vayli.', body);

  content.games.forEach((game, index) => {
    body = rect(.5, .5, 489, 306, C.panel, 16, C.line);
    body += `<path d="${index ? 'M350 60l90 80-85 92z' : 'M330 65h100v100h-70v-60h35'}" fill="none" stroke="${C.orange}" stroke-opacity=".09" stroke-width="12"/>`;
    body += label(24, 35, game.category, 17, C.dim);
    body += image(game.icon, 24, 59, 51, 51);
    body += text(24, 151, game.name, 38, C.ink, 'font-weight="600" letter-spacing="-.5"');
    body += lines(24, 195, game.desktopLines, 25, 34, C.muted);
    body += line(24, 251, 466, 251);
    body += text(24, 286, 'GOOGLE PLAY', 22, C.ink, 'font-weight="600"') + arrow(441, 278, 22);
    save(game.id, 490, 307, game.name + ' — Android game', game.description + ' Open Google Play.', body);
  });

  body = rect(0, 0, 600, 112, C.bg, 14);
  body += label(24, 29, '02 / SELECTED WORK', 19);
  body += text(24, 80, 'Built with purpose.', 40, C.ink, 'font-family="Georgia,serif"');
  save('selected-heading', 600, 112, '02 / Selected Work — Built with purpose.', 'Selected public GitHub projects.', body);
  content.projects.forEach(project => {
    body = rect(.5, .5, 489, 319, C.bg, 16, C.line);
    body += label(24, 36, project.category, 16, C.dim);
    body += '<path d="M24 67h58" stroke="#FF6A00" stroke-width="2"/>';
    body += text(24, 119, project.name, 35, C.ink, 'font-weight="600" letter-spacing="-.6"');
    body += lines(24, 171, project.desktopLines, 23, 32, C.muted);
    body += text(24, 251, project.tech, 20, C.dim);
    body += text(24, 292, 'VIEW PROJECT', 21, C.ink, 'font-weight="600"') + arrow(440, 284, 22);
    save(project.id, 490, 320, project.name, project.description + ' ' + project.tech + '. View project on GitHub.', body);
  });

  // One monochrome symbol per discipline; no wall of colorful logos or pills.
  body = rect(0, 0, 600, 483, C.bg, 18);
  body += label(24, 31, '03 / TECHNOLOGY', 19);
  body += text(24, 81, 'The working toolkit.', 40, C.ink, 'font-family="Georgia,serif"');
  const rows = [
    {y: 142, symbol: '‹/›', label: 'DEVELOPMENT', values: ['Android · Kotlin · Java · React', 'Next.js · TypeScript · JavaScript']},
    {y: 277, symbol: '≡', label: 'BACKEND & SERVICES', values: ['Node.js · Express · Firebase', 'MongoDB · REST APIs']},
    {y: 412, symbol: '↗', label: 'TOOLS', values: ['Git · GitHub · VS Code · Figma']}
  ];
  rows.forEach(({y, symbol, label: k, values}, i) => {
    body += rect(24, y - 24, 40, 40, C.raised, 10) + text(31, y + 4, symbol, 24, C.orange);
    body += label(82, y - 1, k, 18, C.dim) + lines(82, y + 39, values, 26, 36);
    if (i < 2) body += line(82, y + 102, 576, y + 102);
  });
  save('technology', 600, 483, '03 / Technology — The working toolkit.', content.stack.map(x => x.label + ': ' + x.lines.join('. ')).join('; '), body);

  body = rect(0, 0, 600, 439, C.bg, 18);
  body += label(24, 31, '04 / ABOUT', 19);
  body += text(24, 81, 'From idea to release.', 40, C.ink, 'font-family="Georgia,serif"');
  ['IDEA', 'DESIGN', 'BUILD', 'TEST', 'SHIP'].forEach((step, i) => {
    const x = 24 + i * 113;
    body += rect(x, 119, 100, 62, i === 4 ? C.orange : C.raised, 8);
    body += text(x + 12, 157, step, 21, i === 4 ? C.bg : C.ink, 'font-weight="600"');
    if (i < 4) body += arrow(x + 104, 150, 5, C.dim);
  });
  body += lines(24, 241, ['Modi Studio is my independent software', 'studio, where I take product ideas', 'from concept to launch.'], 27, 37);
  body += lines(24, 374, ['Product thinking. UI/UX. Development.', 'Testing, optimization and iteration.'], 25, 35, C.muted);
  save('founder-story', 600, 439, '04 / About — From idea to release.', 'Idea → Design → Build → Test → Ship. ' + content.story, body);
};
