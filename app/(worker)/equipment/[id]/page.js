import Link from "next/link";
import { notFound } from "next/navigation";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { availableOn, BOOKING_DATES } from "@/lib/constants";
import { requireWorker } from "@/lib/dal";
import { getEquipment } from "@/lib/data";

export const metadata = { title: "Equipment" };

export default async function EquipmentPage({ params }) {
  await requireWorker();
  const { id } = await params;
  const item = await getEquipment(id);
  if (!item) notFound();

  return (
    <>
      <Link href="/search" className="text-sm underline">Back to search</Link>
      <h1 className="mt-3 text-2xl font-semibold">{item.name}</h1>
      <p className="mt-1 text-sm">{item.type} at {item.libraryName}</p>
      <p className="mt-3">{item.description}</p>

      <table className="mt-6 w-full max-w-md border-collapse text-left">
        <caption className="mb-2 text-left font-semibold">Availability (total stock: {item.stock})</caption>
        <thead>
          <tr className="border-b border-zinc-400">
            <th scope="col" className="py-2">Date</th>
            <th scope="col" className="py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {BOOKING_DATES.map((date) => (
            <tr key={date.value} className="border-b border-zinc-300 dark:border-zinc-700">
              <th scope="row" className="py-2 font-normal">{date.label}</th>
              <td className="py-2"><AvailabilityBadge available={availableOn(item, date.value)} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
