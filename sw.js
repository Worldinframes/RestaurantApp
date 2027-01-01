const C='r17';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon192.png','icon512.png']))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin!==location.origin)return;e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l[0]?l[0].focus():clients.openWindow('./')))});
self.addEventListener('push',e=>{let d={title:'Restorant'};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:'icon192.png',tag:'porosi',renotify:true,vibrate:[300,150,300]}))});
