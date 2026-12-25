// Naikkan versi setiap kali ada file yang diubah
const CACHE = 'rubik-v2';
const FILES = ["./", "manifest.webmanifest", "three.min.js", "cube.js", "solve.js", "solver-worker.js", "icon-192.png", "icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('rubik-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
// Halaman: internet dulu agar update langsung terlihat. File lain: cache dulu.
self.addEventListener('fetch', e => {
    const cached = () => caches.match(e.request, { ignoreSearch: true });
    e.respondWith(e.request.mode === 'navigate'
        ? fetch(e.request).catch(() => cached().then(r => r || caches.match('./')))
        : cached().then(r => r || fetch(e.request)));
});
