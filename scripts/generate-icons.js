// Icon Generator Script for A. Studio
// This script generates PWA icons in different sizes

const fs = require('fs');
const path = require('path');

// SVG icon content - A. Studio logo
const svgIcon = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <rect width="512" height="512" fill="#000000"/>
  <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Georgia, serif" font-size="320" font-weight="900" letter-spacing="-0.05em">A<tspan fill="#ffffff" font-size="120" baseline-shift="super">.</tspan></text>
</svg>
`.trim();

const publicDir = path.join(__dirname, '../public');

// Save the SVG file
fs.writeFileSync(path.join(publicDir, 'icon.svg'), svgIcon);

console.log('✅ SVG icon created at public/icon.svg');
console.log('\n📝 Next steps:');
console.log('1. Use an online converter or image editing tool to convert icon.svg to PNG:');
console.log('   - icon-192.png (192x192)');
console.log('   - icon-512.png (512x512)');
console.log('   - apple-touch-icon.png (180x180)');
console.log('\n🔗 Recommended tools:');
console.log('   - https://cloudconvert.com/svg-to-png');
console.log('   - https://www.adobe.com/express/feature/image/convert/svg-to-png');
console.log('   - Or use ImageMagick: convert -background none -resize 512x512 icon.svg icon-512.png');
