// app/lib/firebase.ts

import { initializeApp } from "firebase/app";
import { getMessaging, getToken } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);

export async function requestNotificationPermission() {
  try {
    const permission = await Notification.requestPermission();

    if (permission !== "granted") {
      return null;
    }

    const swReg = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

    return await getToken(messaging, {
      vapidKey: "YOUR_VAPID_KEY",
      serviceWorkerRegistration: swReg
    });

  } catch (error) {
    console.error("Error getting token:", error);
    throw error;
  }
}
