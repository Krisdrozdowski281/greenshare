import Link from "next/link";
import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <h1 className="mb-4 text-2xl font-semibold">Sign in</h1>
      <LoginForm />
      <p className="mt-4 text-sm">
        New here? <Link href="/register" className="underline">Create a Worker account</Link>
      </p>
    </div>
  );
}
