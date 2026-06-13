import { setRequestLocale } from "next-intl/server";
import { AccountBookingDetailClient } from "@/components/AccountBookingDetailClient";

export default async function AccountBookingDetailPage({
  params,
}: {
  params: Promise<{ locale: string; ref: string }>;
}) {
  const { locale, ref } = await params;
  setRequestLocale(locale);
  return (
    <div className="container-page py-12">
      <AccountBookingDetailClient refId={decodeURIComponent(ref)} />
    </div>
  );
}
