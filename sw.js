const APP_VERSION='1.1.6';
const CACHE_NAME='cancionero-'+APP_VERSION;
const CORE=['./','./index.html','./manifest.webmanifest','./version.json'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE_NAME);await cache.addAll(CORE);self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith('cancionero-')&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);
  if(url.origin!==location.origin)return;
  const isNavigation=event.request.mode==='navigate';
  const isVersion=url.pathname.endsWith('/version.json')||url.pathname.endsWith('/index.html')||url.pathname.endsWith('/manifest.webmanifest');
  if(isNavigation||isVersion){
    event.respondWith((async()=>{try{const fresh=await fetch(event.request,{cache:'no-store'});if(fresh.ok){const cache=await caches.open(CACHE_NAME);cache.put(event.request,fresh.clone());return fresh}}catch(e){}return (await caches.match(event.request))||caches.match('./index.html')})());
    return;
  }
  event.respondWith(caches.match(event.request).then(hit=>hit||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE_NAME).then(cache=>cache.put(event.request,copy))}return response})));
});