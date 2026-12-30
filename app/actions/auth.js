"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { adminAuth, db } from "@/lib/firebaseAdmin";
import { FieldValue } from "firebase-admin/firestore";
import { getUser, SESSION_COOKIE } from "@/lib/dal";
import { registerSchema } from "@/lib/schemas";

const FIVE_DAYS = 5 * 24 * 60 * 60 * 1000;

// Swaps a fresh Firebase ID token for an httpOnly session cookie.
export async function createSession(idToken) {
  let role;
  try {
    const token = await adminAuth.verifyIdToken(String(idToken), true);
    // Only accept a sign-in from the last five minutes.
    if (Date.now() / 1000 - token.auth_time > 5 * 60) {
      return { error: "Please sign in again." };
    }
    const sessionCookie = await adminAuth.createSessionCookie(String(idToken), { expiresIn: FIVE_DAYS });
    (await cookies()).set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: FIVE_DAYS / 1000,
    });
    role = token.role;
  } catch (error) {
    console.error("createSession failed", error.code ?? error);
    return { error: "Could not sign you in. Please try again." };
  }
  // redirect() works by throwing, so it must stay outside try/catch.
  redirect(role === "admin" ? "/admin" : "/search");
}

// Self-registration always creates a Worker. Admins are only created by the seed script.
export async function registerWorker(input) {
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const { name, email, password } = parsed.data;

  let uid;
  try {
    ({ uid } = await adminAuth.createUser({ email, password, displayName: name }));
    await adminAuth.setCustomUserClaims(uid, { role: "worker" });
    await db.collection("users").doc(uid).set({
      name,
      email,
      role: "worker",
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (error) {
    if (error.code === "auth/email-already-exists") {
      return { error: "An account with that email already exists." };
    }
    console.error("registerWorker failed", error.code ?? error);
    if (uid) await adminAuth.deleteUser(uid); // do not leave a half-made account
    return { error: "Could not create the account. Please try again." };
  }
  return { ok: true };
}

export async function signOut() {
  const user = await getUser();
  if (user) await adminAuth.revokeRefreshTokens(user.uid);
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/login");
}
