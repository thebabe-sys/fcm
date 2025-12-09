// app/lib/firebase.ts

// This module is SSR-safe: it avoids calling browser-only APIs at module
// initialization. Firebase App and Messaging are lazily imported/initialized
// only when `requestNotificationPermission` runs in the browser.

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

let _app: any | null = null;

async function getOrInitApp() {
  if (_app) return _app;
  const { initializeApp } = await import('firebase/app');
  _app = initializeApp(firebaseConfig);
  return _app;
}

export async function requestNotificationPermission(): Promise<string | null> {
  if (typeof window === 'undefined') {
    // Running on the server — don't attempt to call browser APIs.
    return null;
  }

  try {
    const app = await getOrInitApp();
    const { getMessaging, getToken } = await import('firebase/messaging');
    const messaging = getMessaging(app);

    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return null;

    // Register the service worker (if needed) and get token
    const swReg = await navigator.serviceWorker.register('/firebase-messaging-sw.js');

    return await getToken(messaging, {
      vapidKey: 'YOUR_VAPID_KEY',
      serviceWorkerRegistration: swReg,
    });
  } catch (error) {
    console.error('Error getting token:', error);
    throw error;
  }
}
