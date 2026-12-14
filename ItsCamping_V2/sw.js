const CACHE = 'its-camping-v2-3';

const FILES = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './manifest.json',
    './prompts.json',
    './assets/camping_homepage_v2.png',
    './assets/icon-192.png',
    './assets/icon-512.png'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE)
            .then(c => c.addAll(FILES))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys()
            .then(keys => Promise.all(
                keys.filter(k =>
                    k.startsWith('its-camping-') &&
                    k !== CACHE
                ).map(k => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', e => {
    if (e.request.method !== 'GET' ||
        new URL(e.request.url).origin !== self.location.origin)
        return;

    e.respondWith(
        caches.match(e.request).then(r =>
            r || fetch(e.request).catch(err => {
                if (e.request.mode === 'navigate')
                    return caches.match('./index.html');
                throw err;
            })
        )
    );
});
