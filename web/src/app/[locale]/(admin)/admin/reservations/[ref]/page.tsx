import { BookingDetailClient } from "@/components/admin/BookingDetailClient";

export default async function AdminBookingDetailPage({
  params,
}: {
  params: Promise<{ ref: string }>;
}) {
  const { ref } = await params;
  return <BookingDetailClient refId={decodeURIComponent(ref)} />;
}
