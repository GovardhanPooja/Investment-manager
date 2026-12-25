// Clean-up for an older version of this app. It clears old saved copies of the pages and removes itself,
// so the new version loads. Your saved data is not touched.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const keys=await caches.keys();await Promise.all(keys.map(k=>caches.delete(k)));
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:'window'});cs.forEach(c=>{try{c.navigate(c.url)}catch(e){}});
})())});
