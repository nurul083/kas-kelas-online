import auth from "../firebase/auth";

import {
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

/**
 * Login menggunakan email dan password
 */
export async function login(email, password) {
  return await signInWithEmailAndPassword(auth, email, password);
}

/**
 * Logout
 */
export async function logout() {
  return await signOut(auth);
}