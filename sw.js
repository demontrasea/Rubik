// Naikkan versi setiap kali ada file yang diubah
const CACHE = 'rubik-v1';
const FILES = ["rubik.html", "manifest.webmanifest", "three.min.js", "cube.js", "solve.js", "solver-worker.js", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('rubik-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
// Dari cache dulu (cepat, bisa offline)
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))));
