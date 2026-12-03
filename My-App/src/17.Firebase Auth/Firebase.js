import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCxkosyypkV3WLkFMS8K0sFkEwXtLIAczM",
  authDomain: "react-auth-aa67a.firebaseapp.com",
  projectId: "react-auth-aa67a",
  storageBucket: "react-auth-aa67a.firebasestorage.app",
  messagingSenderId: "1009124220943",
  appId: "1:1009124220943:web:1d2e2da2b4801881b1037a",
  measurementId: "G-4N8Z21YS39"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);