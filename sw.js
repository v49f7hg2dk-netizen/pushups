// Service Worker for Pushups & Abs PWA
const CACHE_NAME = 'push200-v27';

self.addEventListener('install', e => {
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(clients.claim());
});

self.addEventListener('push', e => {
  let payload = {
    title: 'Тренировка ждёт! 💪',
    body: 'Пора размяться и сделать подход',
    url: './'
  };
  if (e.data) {
    try {
      payload = Object.assign(payload, e.data.json());
    } catch (err) {
      payload.body = e.data.text();
    }
  }
  const opts = {
    body: payload.body,
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    data: { url: payload.url || './' },
    vibrate: [200, 100, 200]
  };
  e.waitUntil(self.registration.showNotification(payload.title, opts));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const targetUrl = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) return client.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
