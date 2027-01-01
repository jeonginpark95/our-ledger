// 우리 가계부 알림. 알림을 띄우는 일만 하고, 화면이나 내역은 저장하지 않는다
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  var d = {}; try { d = e.data.json(); } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '우리 가계부', { body: d.body || '새 소식이 있어요', icon: 'icon.png' }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (w) { return w.length ? w[0].focus() : self.clients.openWindow('./'); }));
});
