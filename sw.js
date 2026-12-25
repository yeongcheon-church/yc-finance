// 휴대폰 알림: 「재정현황 웹」이 보낸 알림을 띄우고, 누르면 앱을 연다 (자료를 저장하지 않음)
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json().data || {}; } catch (x) {}
  e.waitUntil(self.registration.showNotification(d.title || '영천재정', {
    body: d.body || '새 간편지출이 있습니다.', icon: 'icon-192.png', tag: 'yc-expense', renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const open = list.find(c => c.url.startsWith(self.registration.scope));
    return open ? open.focus() : clients.openWindow('./');
  }));
});
