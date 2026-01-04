// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCJytwaD_-8c4KKzymKpFIiGQvQ5QnA9i4",
  authDomain: "rapid-blood-a4ed3.firebaseapp.com",
  projectId: "rapid-blood-a4ed3",
  storageBucket: "rapid-blood-a4ed3.firebasestorage.app",
  messagingSenderId: "636727309792",
  appId: "1:636727309792:web:9228734da03c494eb8a785",
  measurementId: "G-KN5BVKC7TM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);