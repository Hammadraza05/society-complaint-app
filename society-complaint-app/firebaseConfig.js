// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

  const firebaseConfig = {
    apiKey: "AIzaSyDol4_JcVC5EstsnoF77BxS8ahL36cFaHA",
    authDomain: "gechs-app.firebaseapp.com",
    projectId: "gechs-app",
    storageBucket: "gechs-app.firebasestorage.app",
    messagingSenderId: "658327856757",
    appId: "1:658327856757:web:074d77cbb2fd554cc4fa3c",
    measurementId: "G-HYRYBRNJ5Y"
  };

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
