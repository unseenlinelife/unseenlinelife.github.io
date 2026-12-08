self.addEventListener("install", () => { self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    } catch (err) {}
    try { await self.registration.unregister(); } catch (err) {}
    try {
      const wins = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
      await Promise.all(wins.map(c => (c.navigate ? c.navigate(c.url).catch(() => {}) : null)));
    } catch (err) {}
  })());
});
