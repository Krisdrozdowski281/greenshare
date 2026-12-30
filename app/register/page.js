import Link from "next/link";
import RegisterForm from "./RegisterForm";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <div className="mx-auto w-full max-w-sm">
      <h1 className="mb-4 text-2xl font-semibold">Create a Worker account</h1>
      <RegisterForm />
      <p className="mt-4 text-sm">
        Already registered? <Link href="/login" className="underline">Sign in</Link>
      </p>
    </div>
  );
}
