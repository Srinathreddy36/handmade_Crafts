// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCdBzEzfke4-segKiaZYK-PpL0abUCcvf4",
  authDomain: "handmadecrafts-70faa.firebaseapp.com",
  projectId: "handmadecrafts-70faa",
  storageBucket: "handmadecrafts-70faa.firebasestorage.app",
  messagingSenderId: "803835402259",
  appId: "1:803835402259:web:f3b8ba2186e923a72887e6",
  measurementId: "G-Z6BGMQCBVC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);