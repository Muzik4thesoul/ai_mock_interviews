// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBRvZGuKssg6bBKi9clMl6O1-jfRcFgBxY",
  authDomain: "prepwise-b53a0.firebaseapp.com",
  projectId: "prepwise-b53a0",
  storageBucket: "prepwise-b53a0.firebasestorage.app",
  messagingSenderId: "441796740521",
  appId: "1:441796740521:web:6303ec224de8c3e988f0b8",
  measurementId: "G-PF393B6CR2"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);