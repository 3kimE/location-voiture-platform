import { redirect } from "@/i18n/routing";

// Step 1 (dates & lieux) happens on the car detail panel. Entering /reservation
// directly sends the user to the fleet to pick a car first.
export default async function ReservationIndex({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect({ href: "/voitures", locale });
}
