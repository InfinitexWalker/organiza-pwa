const CACHE = 'organiza-pwa-v1';
const ROOT = new URL('./', self.location.href).href;
const APP_FILES = ['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
self.addEventListener('install', event => {event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(APP_FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate', event => {event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('organiza-pwa-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch', event => {
  const req=event.request; const url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
  if(req.mode==='navigate'){
    event.respondWith(fetch(req).catch(()=>caches.match(new URL('./index.html',ROOT).href)));return;
  }
  event.respondWith(caches.match(req).then(cached=>cached||fetch(req)));
});
