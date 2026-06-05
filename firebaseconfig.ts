import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCOsExkG0Z42fDXJH9jbjGZ2Ojl_TUEUvs",
  authDomain: "movie-app-a9052.firebaseapp.com",
  projectId: "movie-app-a9052",
  storageBucket: "movie-app-a9052.firebasestorage.app",
  messagingSenderId: "733358278265",
  appId: "1:733358278265:web:b2122d25258cebdcb4b6a8",
  measurementId: "G-5QRZ9V1P5D"
};


export const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);


export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;
