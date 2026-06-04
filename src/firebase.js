import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyAFoA4CkK7RKevoJttQkT0Gn8V3eX32JVE",
  authDomain: "erp-1-e9e9f.firebaseapp.com",
  projectId: "erp-1-e9e9f",
  storageBucket: "erp-1-e9e9f.firebasestorage.app",
  messagingSenderId: "538086509889",
  appId: "1:538086509889:web:c736758bbdb79fad6fa5c0",
  measurementId: "G-MPK34EGCV9"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export const requestForToken = async () => {
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      // NOTE: You might need to add { vapidKey: "YOUR_PUBLIC_VAPID_KEY" } as second argument 
      // if required by your Firebase project settings (Web Push certificates).
      const currentToken = await getToken(messaging);
      if (currentToken) {
        console.log('Firebase Push Notification Token: ', currentToken);
        // TODO: Send this token to your backend to subscribe the user
        return currentToken;
      } else {
        console.log('No registration token available. Request permission to generate one.');
      }
    } else {
      console.log('Permission not granted for Notification');
    }
  } catch (err) {
    console.log('An error occurred while retrieving token: ', err);
  }
};

export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });

export { messaging };
