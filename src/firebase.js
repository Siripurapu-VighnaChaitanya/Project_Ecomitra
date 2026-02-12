import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
    apiKey: "AIzaSyBWvf4flTMMI03cQZcqrgmoarqu6GEcuGA",
    authDomain: "e-commerce-67e82.firebaseapp.com",
    projectId: "e-commerce-67e82",
    storageBucket: "e-commerce-67e82.firebasestorage.app",
    messagingSenderId: "580072493160",
    appId: "1:580072493160:web:d9487ec629fe42145e2bdd",
    measurementId: "G-BD8Y745LYH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app); // Export auth instance
// const analytics = getAnalytics(app);
