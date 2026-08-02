// firebase-messaging-sw.js
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAz3oIl-FvqYxr3XSV5f2LHGggaaIjyFtk",
  authDomain: "prediction2-ac633.firebaseapp.com",
  databaseURL: "https://prediction2-ac633-default-rtdb.firebaseio.com",
  projectId: "prediction2-ac633",
  storageBucket: "prediction2-ac633.firebasestorage.app",
  messagingSenderId: "631989919376",
  appId: "1:631989919376:web:3e1d38a9314bf4ac82c215",
  measurementId: "G-VGZ4RDVMD2"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || 'Reminder';
  const options = {
    body: payload.notification?.body || 'Task starting soon!',
    icon: '🔔',
    vibrate: [200, 100, 200]
  };
  self.registration.showNotification(title, options);
});