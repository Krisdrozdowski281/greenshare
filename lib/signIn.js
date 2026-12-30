// Browser helper: checks the password with Firebase and returns a short-lived ID token.
import { inMemoryPersistence, setPersistence, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "@/lib/firebaseClient";

export async function getIdTokenFor(email, password) {
  // Keep nothing in browser storage: the httpOnly cookie is the only session.
  await setPersistence(auth, inMemoryPersistence);
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  const idToken = await user.getIdToken();
  await signOut(auth);
  return idToken;
}
