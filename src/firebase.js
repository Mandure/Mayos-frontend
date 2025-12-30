import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  signOut // <-- ADD THIS
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAPHcc7yzOGN6PsgSVdVT0UrtAL6Bu26G8",
  authDomain: "mayoskids.firebaseapp.com",
  projectId: "mayoskids",
  storageBucket: "mayoskids.firebasestorage.app",
  messagingSenderId: "988420464806",
  appId: "1:988420464806:web:865f7a91f722140482d467",
  measurementId: "G-Y967CPLSWR"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export {
  auth,
  googleProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  updatePassword,
  signOut // <-- EXPORT IT TOO
};
