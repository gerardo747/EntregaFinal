// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";

import { getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8rkquQ1f3zj0KecnQi4Bhrgs5gsbqZPU",
  authDomain: "curso-react-2026-992c3.firebaseapp.com",
  projectId: "curso-react-2026-992c3",
  storageBucket: "curso-react-2026-992c3.firebasestorage.app",
  messagingSenderId: "175589900969",
  appId: "1:175589900969:web:ba686f5c08f39f21a59fb8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

