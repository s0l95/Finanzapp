// Die App ist umgezogen nach https://s0l95.github.io/ClaudeApps/finanz-dashboard/
// Dieser Service Worker räumt die alte Installation auf: Cache leeren, sich selbst abmelden.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('ausgaben-')) await caches.delete(k); // nur Caches der alten Version
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
