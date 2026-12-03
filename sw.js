self.addEventListener('install', (event) => {
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(clients.claim());
});

// รับสัญญาณแจ้งเตือนเมื่อปิดหน้าเว็บอยู่
self.addEventListener('push', (event) => {
    const data = event.data ? event.data.json() : {};
    const title = data.title || 'ร้านมักอาชีวะ';
    const options = {
        body: data.body || 'คุณมีการแจ้งเตือนใหม่จากร้านมักอาชีวะ',
        icon: 'ICON.jpg',
        badge: 'ICON.jpg',
        vibrate: [200, 100, 200],
        data: { url: data.url || './index.html' }
    };
    event.waitUntil(self.registration.showNotification(title, options));
});

// เมื่อลูกค้ากดที่แจ้งเตือน ให้เปิดหน้าเว็บขึ้นมาทันที
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    event.waitUntil(clients.openWindow(event.notification.data.url));
});