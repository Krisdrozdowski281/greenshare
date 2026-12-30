// Quick first check only: no session cookie means go to /login.
// The real verification and role checks happen in lib/dal.js.
import { NextResponse } from "next/server";

export function proxy(request) {
  if (!request.cookies.has("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|login|register|.*\\..*).*)"],
};
