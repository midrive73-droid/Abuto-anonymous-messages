// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAU5jhhpdjomcPmySQND7jY_PvFqGEdsys",
  authDomain: "abuto-anonymous-messages.firebaseapp.com",
  projectId: "abuto-anonymous-messages",
  storageBucket: "abuto-anonymous-messages.firebasestorage.app",
  messagingSenderId: "540857334315",
  appId: "1:540857334315:web:b3a0a8db2a355a683cc86e",
  measurementId: "G-0Z64KG2JNX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
