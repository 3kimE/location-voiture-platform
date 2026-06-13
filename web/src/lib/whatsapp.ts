import { brand } from "@/config/brand";

/** Build a wa.me deep link with a prefilled message — the primary booking/contact channel in Morocco. */
export function whatsappLink(message?: string): string {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? brand.whatsapp;
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function bookingWhatsappMessage(opts: {
  car: string;
  pickup: string;
  dropoff: string;
  ref?: string;
}): string {
  const lines = [
    `Bonjour ${brand.name},`,
    `Je souhaite réserver : ${opts.car}`,
    `Du : ${opts.pickup}`,
    `Au : ${opts.dropoff}`,
  ];
  if (opts.ref) lines.push(`Réf : ${opts.ref}`);
  return lines.join("\n");
}
