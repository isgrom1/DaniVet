// DApp se integró en FreelanceVet. Este archivo reemplaza al service worker de la app instalada: se activa
// de inmediato, borra SOLO las cachés de esta ruta (/DaniVet/; FreelanceVet comparte el dominio y no se toca),
// se desinstala y recarga las ventanas abiertas, que entonces muestran el aviso con el enlace nuevo.
// No toca la base de datos local (IndexedDB): nada se borra de lo que la persona haya guardado.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const scope = self.registration.scope;
      const names = await caches.keys();
      await Promise.all(names.filter((name) => name.includes(scope)).map((name) => caches.delete(name)));
      await self.registration.unregister();
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const client of windows) {
        if (client.url.startsWith(scope)) client.navigate(client.url).catch(() => {});
      }
    })(),
  );
});
