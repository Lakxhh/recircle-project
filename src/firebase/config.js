// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your app's Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdPd__ryO7_fytkZEdfiNdM1oVIcG4eLo",
  authDomain: "recyclink-8961a.firebaseapp.com",
  projectId: "recyclink-8961a",
  storageBucket: "recyclink-8961a.firebasestorage.app",
  messagingSenderId: "23693475038",
  appId: "1:23693475038:web:b4acac023eda465123164f",
  measurementId: "G-L1QZ6PTV8P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
