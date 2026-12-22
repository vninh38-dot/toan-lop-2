// Lưu thư viện + bộ nhận diện tư thế sau lần tải đầu, để lần sau mở nhanh và chơi được khi mất mạng.
const C = 'toan-lop2-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin === location.origin || !u.protocol.startsWith('http')) return;
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()).catch(() => {});
    return r;
  }));
});
