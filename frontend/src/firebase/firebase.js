/**
 * Firebase Configuration & Initialization
 * 
 * ⚠️  IMPORTANT:
 * 1. Create .env.local file with Firebase credentials
 * 2. All variables MUST start with VITE_ (Vite requirement)
 * 3. NEVER commit .env.local to Git
 * 4. Restart dev server after changing .env.local
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, initializeFirestore, memoryLocalCache } from 'firebase/firestore';

/**
 * FIREBASE INITIALIZATION
 * 
 * ⚠️ REQUIRED:
 * 1. Create a Firebase Project in the Console
 * 2. Create a Firestore Database (Choose correct region)
 * 3. Add your config to .env.local
 */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize App only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Auth
const auth = getAuth(app);

// Initialize Firestore once – Explicitly disable offline persistence
// This prevents "Failed to get document because the client is offline" errors
let db;
try {
  // Try to get existing instance (prevents error on HMR)
  db = getFirestore(app);
} catch (e) {
  // If no instance exists, initialize with specific memory cache settings
  db = initializeFirestore(app, {
    localCache: memoryLocalCache()
  });
}

console.log('✅ Firebase initialized');
console.log(`   Project: ${firebaseConfig.projectId}`);

export { auth, db, app };
export default app;



