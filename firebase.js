
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyDNhyDuga3fPMNY30APqP51S3zJBnWOwUA",
    authDomain: "site-spotify-paulo-2026.firebaseapp.com",
    projectId: "site-spotify-paulo-2026",
    storageBucket: "site-spotify-paulo-2026.firebasestorage.app",
    messagingSenderId: "114546441326",
    appId: "1:114546441326:web:991526dec30786ea56ba7f",
    measurementId: "G-57BP3ST8MV"
  };

  const app = initializeApp(firebaseConfig);
  export const db = getFirestore(app);