import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

/**
 * Registro de usuario con Firebase Auth y guardado en Firestore
 */
export async function signUp(email: string, password: string, displayName?: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (displayName) {
    await updateProfile(cred.user, { displayName });
  }
  await setDoc(doc(db, "users", cred.user.uid), {
    uid: cred.user.uid,
    email: cred.user.email,
    displayName: cred.user.displayName ?? displayName ?? "",
    createdAt: serverTimestamp(),
  }, { merge: true });
  return cred.user;
}

/**
 * Inicio de sesión
 */
export async function signIn(email: string, password: string) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

/**
 * Cierre de sesión
 */
export function logOut() {
  return signOut(auth);
}
