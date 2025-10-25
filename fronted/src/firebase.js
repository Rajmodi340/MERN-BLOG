// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "mern-blog-689c2.firebaseapp.com",
  projectId: "mern-blog-689c2",
  storageBucket: "mern-blog-689c2.firebasestorage.app",
  messagingSenderId: "138885007675",
  appId: "1:138885007675:web:f671aac680aa8fa508cf1e"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);
