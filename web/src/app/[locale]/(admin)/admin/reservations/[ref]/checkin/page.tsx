import { CheckinClient } from "@/components/admin/CheckinClient";

export default async function CheckinPage({ params }: { params: Promise<{ ref: string }> }) {
  const { ref } = await params;
  return <CheckinClient refId={decodeURIComponent(ref)} />;
}
