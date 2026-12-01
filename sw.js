// Public testing has ended. This replaces the browser game's service worker: it removes the offline copy of the game,
// shows the closing page in any window that still has the game open, and unregisters itself. Saves (localStorage)
// are not touched.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('starquarry-'))await caches.delete(k);
  await self.clients.claim();
  const open=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();
  for(const c of open)c.navigate(c.url).catch(()=>{});
})()));
