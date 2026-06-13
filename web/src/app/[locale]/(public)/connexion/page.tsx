import { setRequestLocale } from "next-intl/server";
import { LoginOtpClient } from "@/components/LoginOtpClient";

export default async function LoginPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="container-page py-12">
      <LoginOtpClient />
    </div>
  );
}
