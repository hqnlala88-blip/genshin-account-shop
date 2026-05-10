import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBO7LfkanGUgbZLL9Drfq6WFzd_HbkrCZ4",
  authDomain: "shopacc-cc4d7.firebaseapp.com",
  projectId: "shopacc-cc4d7",
  storageBucket: "shopacc-cc4d7.firebasestorage.app",
  messagingSenderId: "279921704231",
  appId: "1:279921704231:web:9f1beabab50a118f283d02"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
