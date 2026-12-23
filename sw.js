self.addEventListener('push',e=>{
  const d=e.data.json();
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.title,renotify:true,vibrate:[200,100,200]}));
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w[0]&&w[0].focus()))});
