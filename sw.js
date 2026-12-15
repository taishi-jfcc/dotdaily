// ドットデイリー:通知の受け口
const V='dd-3';
const SHELL=['./','index.html','manifest.webmanifest','icons/logo.png','icons/icon-192.png','icons/badge-96.png'];
const APP='https://claude.ai/artifact/Q8LmaumBBNkUWycFC9b22o';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(_){d={body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'ドットデイリー',{body:d.body||'',icon:d.icon||'icons/icon-192.png',badge:'icons/badge-96.png',tag:d.tag||'dd',renotify:true,data:{url:d.url||APP}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow((e.notification.data&&e.notification.data.url)||APP))});
