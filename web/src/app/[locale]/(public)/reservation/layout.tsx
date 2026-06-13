import { BookingSummary } from "@/components/BookingSummary";

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-page py-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px]">
        <div>{children}</div>
        <BookingSummary />
      </div>
    </div>
  );
}
