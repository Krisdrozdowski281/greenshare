import { Suspense } from "react";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/dal";

async function HomeRedirect() {
  const user = await requireUser();
  redirect(user.role === "admin" ? "/admin" : "/search");
}

export default function Home() {
  return (
    <Suspense fallback={<p>Loading…</p>}>
      <HomeRedirect />
    </Suspense>
  );
}
