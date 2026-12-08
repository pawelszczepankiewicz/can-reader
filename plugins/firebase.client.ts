import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
import type { FirebaseOptions } from 'firebase/app';

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();

  // Firebase is optional locally: skip it when .env is not configured
  if (!config.public.apiKey) return;

  const firebaseConfig: FirebaseOptions = {
    apiKey: config.public.apiKey,
    authDomain: config.public.authDomain,
    projectId: config.public.projectId,
    storageBucket: config.public.storageBucket,
    messagingSenderId: config.public.messagingSenderId,
    appId: config.public.appId,
    databaseURL: config.public.databaseURL as string,
    measurementId: config.public.measurementId,
  };

  const app = initializeApp(firebaseConfig);
  const analytics = getAnalytics(app);
});
