// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhZA0AUxTeI4wUgo9FUwrBNtx5pe6wga4",
  authDomain: "animalquiz-a3541.firebaseapp.com",
  projectId: "animalquiz-a3541",
  storageBucket: "animalquiz-a3541.firebasestorage.app",
  messagingSenderId: "256487615052",
  appId: "1:256487615052:web:46744b54568f8abfd422e9",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
