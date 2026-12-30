// A Server Component: next/form puts the choices in the URL, so no client state is needed.
import Form from "next/form";
import Link from "next/link";
import { BOOKING_DATES, EQUIPMENT_TYPES } from "@/lib/constants";

const selectStyle = "rounded-md border border-zinc-400 bg-background px-3 py-2 text-base font-normal";

function Select({ label, name, value, anyLabel, options }) {
  return (
    <label className="flex flex-col gap-1 text-sm font-medium">
      {label}
      <select name={name} defaultValue={value} className={selectStyle}>
        <option value="">{anyLabel}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

export default function SearchFilters({ filters, libraries }) {
  return (
    // The key remounts the form when the URL changes, so the boxes always match the results.
    <Form key={JSON.stringify(filters)} action="/search" className="mt-4 flex flex-wrap items-end gap-4">
      <Select label="Type" name="type" value={filters.type} anyLabel="Any type"
        options={EQUIPMENT_TYPES.map((type) => ({ value: type, label: type }))} />
      <Select label="Library" name="libraryId" value={filters.libraryId} anyLabel="Any library"
        options={libraries.map((library) => ({ value: library.id, label: library.name }))} />
      <Select label="Date" name="date" value={filters.date} anyLabel="Any date" options={BOOKING_DATES} />
      <button type="submit" className="rounded-md bg-emerald-700 px-4 py-2 font-medium text-white hover:bg-emerald-800">
        Search
      </button>
      <Link href="/search" className="py-2 text-sm underline">Clear</Link>
    </Form>
  );
}
