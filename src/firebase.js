import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBoMwj8Ep1e05iggL_q3TNrNLO8qMjhiEk",
  authDomain: "eoc-ia.firebaseapp.com",
  projectId: "eoc-ia",
  storageBucket: "eoc-ia.firebasestorage.app",
  messagingSenderId: "283926872082",
  appId: "1:283926872082:web:08a12d0c9cc12962a1d8cb",
  measurementId: "G-498MB1ELKX"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
