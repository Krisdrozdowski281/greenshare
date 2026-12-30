import { requireWorker } from "@/lib/dal";

export const metadata = { title: "Search" };

export default async function SearchPage() {
  const user = await requireWorker();
  return (
    <>
      <h1 className="text-2xl font-semibold">Welcome, {user.name}</h1>
      <p className="mt-2">Equipment search is coming in the next step.</p>
    </>
  );
}
