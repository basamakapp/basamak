// Web dosyalarını (depo kökündeki PWA) Capacitor'un kullandığı www/ klasörüne kopyalar.
// GitHub Pages siteyi depo kökünden yayınladığı için kaynak dosyalar kökte kalır.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const out = path.join(root, 'www');
const files = [
  'index.html',
  'sw.js',
  'manifest.webmanifest',
  'icon-192.png',
  'icon-512.png',
  'icon-maskable-512.png',
];

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of files) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log(`www/ hazır (${files.length} dosya)`);
