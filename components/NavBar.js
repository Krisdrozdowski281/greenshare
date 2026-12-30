import Link from "next/link";
import { signOut } from "@/app/actions/auth";
import { getUser } from "@/lib/dal";
import SubmitButton from "@/components/SubmitButton";

const links = {
  worker: [{ href: "/search", label: "Search" }],
  admin: [{ href: "/admin", label: "Dashboard" }],
};

export default async function NavBar() {
  const user = await getUser();
  if (!user) return null;

  return (
    <nav className="flex flex-1 items-center justify-between gap-4">
      <ul className="flex gap-4">
        {links[user.role].map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:underline">{link.label}</Link>
          </li>
        ))}
      </ul>
      <form action={signOut} className="flex items-center gap-3 text-sm">
        <span>{user.name} ({user.role === "admin" ? "Admin" : "Worker"})</span>
        <SubmitButton pendingText="Signing out…" className="rounded-md border border-zinc-400 px-3 py-1">
          Sign out
        </SubmitButton>
      </form>
    </nav>
  );
}
