self.addEventListener('install', e => {
  e.waitUntil(caches.open('tm-ultra-v2').then(c=>c.addAll([
    './','./index.html','./styles.css','./manifest.webmanifest'
  ])));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res=>res || fetch(e.request)));
});
