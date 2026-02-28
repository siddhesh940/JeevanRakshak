const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'public', 'icons');
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

sizes.forEach(size => {
  const r = Math.round(size * 0.15);
  const f1 = Math.round(size * 0.13);
  const f2 = Math.round(size * 0.20);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <rect width="${size}" height="${size}" rx="${r}" fill="#DC2626"/>
  <text x="50%" y="35%" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="bold" font-size="${f1}" fill="white">JEEVAN</text>
  <text x="50%" y="52%" text-anchor="middle" dominant-baseline="central" font-family="Arial,sans-serif" font-weight="bold" font-size="${f1}" fill="white">RAKSHAK</text>
  <text x="50%" y="75%" text-anchor="middle" dominant-baseline="central" font-size="${f2}" fill="white">+</text>
</svg>`;
  fs.writeFileSync(path.join(dir, `icon-${size}x${size}.svg`), svg);
  console.log(`Created icon-${size}x${size}.svg`);
});

console.log('Done! All icons created.');
