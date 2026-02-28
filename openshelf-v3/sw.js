const CACHE = 'openshelf-v3';
const ASSETS = ['/', '/index.html', '/css/main.css', '/css/features.css', '/js/app.js', '/js/features.js', '/js/social.js', '/data/content.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));
