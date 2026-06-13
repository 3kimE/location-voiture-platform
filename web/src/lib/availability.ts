import { prisma } from "./prisma";
import { BookingStatus } from "@prisma/client";

/**
 * Availability engine. A car is unavailable for a requested window if it has any
 * overlapping booking (in a blocking status) or maintenance block — plus a buffer
 * for cleaning/turnaround between rentals.
 *
 * Overlap rule: two ranges [aStart,aEnd] and [bStart,bEnd] overlap iff
 *   aStart < bEnd  &&  bStart < aEnd
 */

const BUFFER_HOURS = 2;

// Statuses that occupy a car. PENDING also holds the slot so two customers
// can't both request the same car/time.
const BLOCKING_STATUSES: BookingStatus[] = [
  BookingStatus.PENDING,
  BookingStatus.CONFIRMED,
  BookingStatus.IN_PROGRESS,
];

function withBuffer(start: Date, end: Date) {
  const s = new Date(start.getTime() - BUFFER_HOURS * 3600_000);
  const e = new Date(end.getTime() + BUFFER_HOURS * 3600_000);
  return { s, e };
}

/** True if a single car is free for the window. Optionally ignore one booking (for edits). */
export async function isCarAvailable(
  carId: string,
  pickupAt: Date,
  returnAt: Date,
  ignoreBookingId?: string,
): Promise<boolean> {
  const { s, e } = withBuffer(pickupAt, returnAt);

  const conflict = await prisma.booking.findFirst({
    where: {
      carId,
      id: ignoreBookingId ? { not: ignoreBookingId } : undefined,
      status: { in: BLOCKING_STATUSES },
      pickupAt: { lt: e },
      returnAt: { gt: s },
    },
    select: { id: true },
  });
  if (conflict) return false;

  const block = await prisma.block.findFirst({
    where: { carId, startDate: { lt: returnAt }, endDate: { gt: pickupAt } },
    select: { id: true },
  });
  return !block;
}

/** Return the ids of cars that ARE available for the window, from a candidate set. */
export async function availableCarIds(
  candidateIds: string[],
  pickupAt: Date,
  returnAt: Date,
): Promise<Set<string>> {
  const { s, e } = withBuffer(pickupAt, returnAt);

  const busy = await prisma.booking.findMany({
    where: {
      carId: { in: candidateIds },
      status: { in: BLOCKING_STATUSES },
      pickupAt: { lt: e },
      returnAt: { gt: s },
    },
    select: { carId: true },
  });
  const blocked = await prisma.block.findMany({
    where: { carId: { in: candidateIds }, startDate: { lt: returnAt }, endDate: { gt: pickupAt } },
    select: { carId: true },
  });

  const taken = new Set([...busy, ...blocked].map((r) => r.carId));
  return new Set(candidateIds.filter((id) => !taken.has(id)));
}
