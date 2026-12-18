/* sw.js — dispositif terminé.
   Ce service worker remplace celui de l'application : il vide les caches, se
   désinscrit, puis recharge les pages ouvertes pour qu'elles affichent la page
   de fin au lieu de l'ancienne application gardée hors ligne. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const nom of await caches.keys()) await caches.delete(nom);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
