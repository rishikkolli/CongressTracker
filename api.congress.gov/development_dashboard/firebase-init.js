// Firebase bootstrap for the static dashboard.
// Provide your Firebase config before loading pages:
// window.CONGRESS_FIREBASE_CONFIG = { apiKey: '...', authDomain: '...', projectId: '...', ... };
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore, collection, addDoc, getDocs, setDoc, doc, getDoc,
  query, where, orderBy, limit, serverTimestamp, onSnapshot
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = window.CONGRESS_FIREBASE_CONFIG || {
  apiKey: "AIzaSyDKf6bzzDQlQFFaI3_UBR50fElvSl_Y3yk",
  authDomain: "congresstracker-cce22.firebaseapp.com",
  projectId: "congresstracker-cce22",
  storageBucket: "congresstracker-cce22.firebasestorage.app",
  messagingSenderId: "801464492576",
  appId: "1:801464492576:web:cf646bf3cc5e2ef5125245",
  measurementId: "G-LKZR0484D7"
};

let db = null;

function ensureUserId() {
  const key = 'ct-user-id';
  let uid = localStorage.getItem(key);
  if (!uid) {
    uid = `user-${crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2)}`;
    localStorage.setItem(key, uid);
  }
  return uid;
}

async function initDb() {
  if (db) return db;
  if (!firebaseConfig.apiKey) {
    throw new Error('Firebase config missing. Set window.CONGRESS_FIREBASE_CONFIG before loading.');
  }
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  return db;
}

const ready = initDb().catch(err => {
  console.warn('Firebase not initialized:', err.message || err);
  return null;
});

window.CongressFirebase = {
  ready,
  initDb,
  getUserId: ensureUserId,
  firebaseConfig,
  firestore: {
    collection, addDoc, getDocs, setDoc, doc, getDoc,
    query, where, orderBy, limit, serverTimestamp, onSnapshot
  }
};
