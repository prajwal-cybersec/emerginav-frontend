const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, 'public');
const srcDir = path.join(__dirname, 'src');

const manifestContent = `{
  "name": "EmerginAV",
  "short_name": "EmerginAV",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#ef4444",
  "icons": [
    {
      "src": "/icons/icon-192x192.svg",
      "sizes": "192x192",
      "type": "image/svg+xml"
    },
    {
      "src": "/icons/icon-512x512.svg",
      "sizes": "512x512",
      "type": "image/svg+xml"
    }
  ]
}
`;
fs.writeFileSync(path.join(publicDir, 'manifest.json'), manifestContent);

const swContent = `const CACHE_NAME = 'emerginav-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  '/icons/icon-192x192.svg',
  '/icons/icon-512x512.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) return response;
      return fetch(event.request).catch(() => {
        // Return offline fallback if network fails
      });
    })
  );
});
`;
fs.writeFileSync(path.join(publicDir, 'sw.js'), swContent);

fs.mkdirSync(path.join(publicDir, 'icons'), { recursive: true });
const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#ef4444"/><path d="M40 30h20v40H40zM30 40h40v20H30z" fill="#ffffff"/></svg>`;
fs.writeFileSync(path.join(publicDir, 'icons', 'icon-192x192.svg'), iconSvg);
fs.writeFileSync(path.join(publicDir, 'icons', 'icon-512x512.svg'), iconSvg);

const indexHtmlPath = path.join(publicDir, '..', 'index.html');
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
indexHtml = indexHtml.replace('</head>', `  <link rel="manifest" href="/manifest.json" />\n  <meta name="theme-color" content="#ef4444" />\n</head>`);
fs.writeFileSync(indexHtmlPath, indexHtml);

const indexCssPath = path.join(srcDir, 'index.css');
let indexCss = fs.readFileSync(indexCssPath, 'utf8');
indexCss += `\n
/* High Contrast Mode for WCAG AAA Compliance */
.high-contrast {
  background-color: #000000 !important;
  color: #ffffff !important;
}

.high-contrast a, .high-contrast button {
  color: #ffff00 !important; /* Yellow for links/buttons against black */
  border-color: #ffff00 !important;
}

.high-contrast .bg-red-500, .high-contrast .bg-red-600 {
  background-color: #cc0000 !important; /* Darker red for contrast */
  color: #ffffff !important;
}
`;
fs.writeFileSync(indexCssPath, indexCss);
