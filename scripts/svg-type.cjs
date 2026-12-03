// Inter outlines keep SVG typography consistent without loading remote fonts.
const path = require('node:path');
const font = require('./vendor/opentype.min.js').loadSync(path.join(__dirname, '../assets/fonts/Inter.ttf'));
const used = new Map();
const unit = 1000 / font.unitsPerEm;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
function text(x, y, value, size = 14, fill = '#E8E5DE', opts = {}) {
  let cursor = 0, previous;
  const glyphs = font.stringToGlyphs(String(value));
  const uses = glyphs.map(glyph => {
    if (previous) cursor += font.getKerningValue(previous, glyph) * unit;
    if (!used.has(glyph.index)) used.set(glyph.index, glyph.getPath(0, 0, 1000).toPathData(2));
    const use = `<use href="#g${glyph.index}" x="${cursor.toFixed(2)}"/>`;
    cursor += glyph.advanceWidth * unit + (opts.spacing || 0) * 1000 / size;
    previous = glyph;
    return use;
  }).join('');
  const bold = opts.weight >= 600 ? ' stroke="'+fill+'" stroke-width="'+(opts.weight>=700?45:25)+'" stroke-linejoin="round"' : '';
  return `<g data-text="${esc(value)}" aria-label="${esc(value)}" transform="translate(${x} ${y}) scale(${size / 1000})" fill="${fill}"${bold}>${uses}</g>`;
}
function definitions() {
  const result = [...used].map(([id, d]) => `<path id="g${id}" d="${d}"/>`).join('');
  used.clear();
  return result;
}
module.exports = { text, definitions, width: (s, size) => font.getAdvanceWidth(s, size), esc };
