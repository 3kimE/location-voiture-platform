import { CheckoutClient } from "@/components/admin/CheckoutClient";

export default async function CheckoutPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <CheckoutClient refId={decodeURIComponent(ref)} />;
}
