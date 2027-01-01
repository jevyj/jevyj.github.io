// Knotwork Deep 8.434.1, Open Field: straight from the site, with no offline copy. Nothing registers this file; a copy installed before 8.306.2 updates
// to it on its next visit, clears the game's caches and unregisters. (The name below carries the version for the deploy scripts' guard.)
const CACHE = 'knotwork-8.434.1-retired';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    try { await self.clients.claim(); } catch (_) {}
    try {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith('knotwork')).map((k) => caches.delete(k)));
    } catch (_) {}
    try { await self.registration.unregister(); } catch (_) {}
    try {
      const wins = await self.clients.matchAll({ type: 'window' });
      await Promise.all(wins.filter((c) => c.frameType !== 'nested').map((c) => c.navigate(c.url).catch(() => {})));
    } catch (_) {}
  })());
});
