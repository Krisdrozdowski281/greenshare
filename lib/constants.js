// The brief allows bookings on these three days only.
export const BOOKING_DATES = [
  { value: "2027-02-01", label: "Mon 1 Feb 2027" },
  { value: "2027-02-02", label: "Tue 2 Feb 2027" },
  { value: "2027-02-03", label: "Wed 3 Feb 2027" },
];

export const EQUIPMENT_TYPES = ["Tool", "Sustainability Equipment"];

export function availableOn(item, date) {
  return Math.max(0, item.stock - (item.booked?.[date] ?? 0));
}
