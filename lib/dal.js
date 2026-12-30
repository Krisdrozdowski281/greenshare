// Data Access Layer: every page and Server Action checks the user here.
import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { adminAuth, db } from "@/lib/firebaseAdmin";

export const SESSION_COOKIE = "session";

// cache() means the cookie is verified once per request, however many components ask.
export const getUser = cache(async () => {
  const session = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!session) return null;

  // Verifying compares expiry with the current time, so it must run at request time.
  await connection();

  try {
    const token = await adminAuth.verifySessionCookie(session, true);
    const profile = await db.collection("users").doc(token.uid).get();
    return {
      uid: token.uid,
      email: token.email,
      name: profile.data()?.name ?? token.email,
      role: token.role === "admin" ? "admin" : "worker",
    };
  } catch (error) {
    // Expired or revoked sessions are treated as signed out. Other errors are real faults.
    if (error.code?.startsWith("auth/")) return null;
    throw error;
  }
});

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/login");
  return user;
}

export async function requireWorker() {
  const user = await requireUser();
  if (user.role !== "worker") redirect("/admin");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/search");
  return user;
}
