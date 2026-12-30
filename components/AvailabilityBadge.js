export default function AvailabilityBadge({ available }) {
  const style = available > 0
    ? "border-emerald-600 text-emerald-700 dark:text-emerald-400"
    : "border-red-600 text-red-700 dark:text-red-400";
  return (
    <span className={`rounded-full border px-2 py-0.5 text-sm ${style}`}>
      {available > 0 ? `${available} available` : "Fully booked"}
    </span>
  );
}
