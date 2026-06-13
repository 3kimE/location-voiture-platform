/** Generate a human-friendly booking reference like AD-2026-0457. */
export function bookingRef(year: number, sequence: number): string {
  return `AD-${year}-${String(sequence).padStart(4, "0")}`;
}
