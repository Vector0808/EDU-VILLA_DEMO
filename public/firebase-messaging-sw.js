/* eslint-disable no-undef */
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging-compat.js');

const firebaseConfig = {
  apiKey: "AIzaSyAFoA4CkK7RKevoJttQkT0Gn8V3eX32JVE",
  authDomain: "erp-1-e9e9f.firebaseapp.com",
  projectId: "erp-1-e9e9f",
  storageBucket: "erp-1-e9e9f.firebasestorage.app",
  messagingSenderId: "538086509889",
  appId: "1:538086509889:web:c736758bbdb79fad6fa5c0",
  measurementId: "G-MPK34EGCV9"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  const notificationTitle = payload.notification?.title || 'New Message';
  const notificationOptions = {
    body: payload.notification?.body || '',
    icon: '/vite.svg'
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});
