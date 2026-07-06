import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "nesta-architect",
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "nesta-architect.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "331525216959",
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:331525216959:web:d94884bcd58582266e840a"
};

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore
const db = getFirestore(app);

// Initialize Storage
const storage = getStorage(app);

export { app, db, storage };
