// يخلي الموقع ينزل كتطبيق على الجوال. البيانات دايماً تجي من النت مباشرة.
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => self.clients.claim());
self.addEventListener('fetch', e => {});
