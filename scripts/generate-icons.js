// Simple script to create placeholder SVG icons for the PWA
const fs = require('fs');
const path = require('path');

const createSVGIcon = (size) => {
  return `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#000000"/>
  <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${size * 0.3}" fill="#ffffff" text-anchor="middle" dy=".3em" font-weight="bold">💪</text>
</svg>`;
};

const publicDir = path.join(__dirname, '..', 'public');

fs.writeFileSync(path.join(publicDir, 'icon-192x192.svg'), createSVGIcon(192));
fs.writeFileSync(path.join(publicDir, 'icon-512x512.svg'), createSVGIcon(512));

console.log('✓ PWA icons generated');
