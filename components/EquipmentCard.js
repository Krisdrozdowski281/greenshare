import Link from "next/link";
import AvailabilityBadge from "@/components/AvailabilityBadge";
import { availableOn } from "@/lib/constants";

export default function EquipmentCard({ item, date }) {
  return (
    <li className="flex flex-col gap-2 rounded-lg border border-zinc-300 p-4 dark:border-zinc-700">
      <h2 className="text-lg font-semibold">
        <Link href={`/equipment/${item.id}`} className="hover:underline">{item.name}</Link>
      </h2>
      <p className="text-sm">{item.type} at {item.libraryName}</p>
      <p>
        {date ? <AvailabilityBadge available={availableOn(item, date)} /> : <span className="text-sm">Stock: {item.stock}</span>}
      </p>
    </li>
  );
}
