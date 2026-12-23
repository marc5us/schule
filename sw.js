// marc5us Schule – Service Worker (Push im Hintergrund + Klick öffnet die App)
// Hinweis: Eine eventuell vorhandene Offline-Zwischenspeicherung der alten sw.js
// ist hier nicht enthalten. Falls du sie gebraucht hast, sag Bescheid.
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyAXLpW1wgaZP9JSIUpRjeP7c-ue6gQqFAM",
  authDomain: "marc5us-schule.firebaseapp.com",
  projectId: "marc5us-schule",
  messagingSenderId: "733676505676",
  appId: "1:733676505676:web:6b78408aaad672c76902e9"
});

const messaging = firebase.messaging();

// Nachricht kommt, während die App zu ist: Anzeige übernimmt der Browser bei
// „notification“-Nachrichten. Für reine Daten-Nachrichten zeigen wir sie selbst an.
messaging.onBackgroundMessage(payload => {
  const n = payload.notification || {};
  const title = n.title || payload.data?.title || "marc5us Schule";
  const body = n.body || payload.data?.body || "";
  return self.registration.showNotification(title, {
    body,
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    tag: "marc5us-schule"
  });
});

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// Klick auf die Benachrichtigung öffnet oder fokussiert die App
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = e.notification.data?.FCM_MSG?.notification?.click_action || "/";
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) { if ("focus" in c) return c.focus(); }
    return self.clients.openWindow(url);
  })());
});
