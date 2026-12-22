self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('🎭 چت ناشناس ایگو',{body:'یه پیام ناشناس جدید داری!',vibrate:[120,60,120,60,240],tag:'aigo',renotify:true,dir:'rtl',lang:'fa'})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():clients.openWindow('./#inbox')))});
