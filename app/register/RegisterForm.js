"use client";

import { useActionState } from "react";
import { createSession, registerWorker } from "@/app/actions/auth";
import { getIdTokenFor } from "@/lib/signIn";
import FormMessage from "@/components/FormMessage";
import SubmitButton from "@/components/SubmitButton";
import TextField from "@/components/TextField";

async function register(previousState, formData) {
  const values = Object.fromEntries(["name", "email", "password"].map((key) => [key, formData.get(key)]));
  const kept = { name: values.name, email: values.email };

  const created = await registerWorker(values);
  if (created.error) return { error: created.error, ...kept };

  let idToken;
  try {
    idToken = await getIdTokenFor(values.email, values.password);
  } catch {
    return { error: "Account created. Please sign in from the login page.", ...kept };
  }
  const result = await createSession(idToken); // redirects when it succeeds
  return { ...result, ...kept };
}

export default function RegisterForm() {
  const [state, formAction] = useActionState(register, {});
  return (
    <form action={formAction} className="flex flex-col gap-4">
      <FormMessage error={state?.error} />
      <TextField label="Name" name="name" autoComplete="name" defaultValue={state?.name} />
      <TextField label="Email" name="email" type="email" autoComplete="email" defaultValue={state?.email} />
      <TextField label="Password (8+ characters, letters and numbers)" name="password" type="password" autoComplete="new-password" minLength={8} />
      <SubmitButton pendingText="Creating account…">Create account</SubmitButton>
    </form>
  );
}
