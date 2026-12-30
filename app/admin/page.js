import { requireAdmin } from "@/lib/dal";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const user = await requireAdmin();
  return (
    <>
      <h1 className="text-2xl font-semibold">Admin dashboard</h1>
      <p className="mt-2">Signed in as {user.name}. Inventory tools are coming later.</p>
    </>
  );
}
