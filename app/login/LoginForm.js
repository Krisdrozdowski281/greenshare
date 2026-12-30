"use client";

import { useActionState } from "react";
import { createSession } from "@/app/actions/auth";
import { getIdTokenFor } from "@/lib/signIn";
import FormMessage from "@/components/FormMessage";
import SubmitButton from "@/components/SubmitButton";
import TextField from "@/components/TextField";

async function login(previousState, formData) {
  const email = formData.get("email");
  let idToken;
  try {
    idToken = await getIdTokenFor(email, formData.get("password"));
  } catch {
    return { error: "Email or password is incorrect.", email };
  }
  const result = await createSession(idToken); // redirects when it succeeds
  return { ...result, email };
}

export default function LoginForm() {
  const [state, formAction] = useActionState(login, {});
  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormMessage error={state?.error} />
      <TextField label="Email" name="email" type="email" autoComplete="email" defaultValue={state?.email} />
      <TextField label="Password" name="password" type="password" autoComplete="current-password" />
      <SubmitButton pendingText="Signing in…">Sign in</SubmitButton>
    </form>
  );
}
