import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInWithRedirect,
} from "firebase/auth";
import { auth } from "../../../firebase/config";

const googleProvider = new GoogleAuthProvider();

export const registerWithEmail = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

export const loginWithEmail = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const loginWithGoogle = () => {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  if (isMobile) {
    return signInWithRedirect(auth, googleProvider);
  }

  return signInWithPopup(auth, googleProvider);
};

export const logout = () => {
  return signOut(auth);
};
