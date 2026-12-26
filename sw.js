// يخلي الموقع ينزل كتطبيق على الجوال. البيانات دايماً تجي من النت مباشرة.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req, {cache: 'no-cache'}).catch(() => fetch(req)));
});
