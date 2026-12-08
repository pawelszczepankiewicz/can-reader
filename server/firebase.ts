import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

let firebaseApp;

export function initializeFirebaseStorage() {
  if (!firebaseApp) {
    const config = useRuntimeConfig().public;

    firebaseApp = initializeApp({
      apiKey: config.apiKey,
      authDomain: config.authDomain,
      projectId: config.projectId,
      storageBucket: config.storageBucket,
      messagingSenderId: config.messagingSenderId,
      appId: config.appId,
      measurementId: config.measurementId,
    });
  }
  return getStorage(firebaseApp); // Return the storage instance
}
