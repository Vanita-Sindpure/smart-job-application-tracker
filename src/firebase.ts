import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBv0a0LYatdPRXmi5Fs0QUfi3YiBPmOOrk",
  authDomain: "smart-job-tracker-80c51.firebaseapp.com",
  projectId: "smart-job-tracker-80c51",
  storageBucket: "smart-job-tracker-80c51.firebasestorage.app",
  messagingSenderId: "886488847792",
  appId: "1:886488847792:web:2b8681ad337b92ff503275"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);