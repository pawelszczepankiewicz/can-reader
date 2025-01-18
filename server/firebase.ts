import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

// Replace with your Firebase config
let firebaseApp;

const firebaseConfig = {
  apiKey: 'AIzaSyCKVeXNzf9XtcjgdCLiH-tQ0_aTsgTQi-E',
  authDomain: 'can-dbc-decoder.firebaseapp.com',
  projectId: 'can-dbc-decoder',
  storageBucket: 'can-dbc-decoder.firebasestorage.app',
  messagingSenderId: '174424656882',
  appId: '1:174424656882:web:adb2a885ddde1978ee796b',
  measurementId: 'G-RGX1WM5FSK',
};

export function initializeFirebaseStorage() {
  console.log('initializeFirebaseStorage');

  if (!firebaseApp) {
    firebaseApp = initializeApp(firebaseConfig);
  }
  return getStorage(firebaseApp); // Return the storage instance
}
