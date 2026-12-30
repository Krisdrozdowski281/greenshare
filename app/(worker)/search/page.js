import EquipmentCard from "@/components/EquipmentCard";
import SearchFilters from "@/components/SearchFilters";
import { BOOKING_DATES, EQUIPMENT_TYPES } from "@/lib/constants";
import { requireWorker } from "@/lib/dal";
import { getLibraries, searchEquipment } from "@/lib/data";

export const metadata = { title: "Search" };

export default async function SearchPage({ searchParams }) {
  await requireWorker();
  const params = await searchParams;
  const libraries = await getLibraries();

  // Anything in the URL that is not a known option is ignored.
  const filters = {
    type: EQUIPMENT_TYPES.includes(params.type) ? params.type : "",
    libraryId: libraries.some((library) => library.id === params.libraryId) ? params.libraryId : "",
    date: BOOKING_DATES.some((date) => date.value === params.date) ? params.date : "",
  };
  const items = await searchEquipment(filters);

  return (
    <>
      <h1 className="text-2xl font-semibold">Find equipment</h1>
      <SearchFilters filters={filters} libraries={libraries} />
      <p className="mt-6 text-sm" role="status">{items.length} {items.length === 1 ? "item" : "items"} found</p>
      {items.length === 0 ? (
        <p className="mt-2">Nothing matches. Try a different date or clear the filters.</p>
      ) : (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <EquipmentCard key={item.id} item={item} date={filters.date} />
          ))}
        </ul>
      )}
    </>
  );
}
