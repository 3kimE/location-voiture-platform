import { brand } from "@/config/brand";

/**
 * Embedded location map â€” uses Google Maps' keyless embed (output=embed), so it
 * works with no API key. The location comes from the white-label brand config.
 */
export function LocationMap({ className = "", height = 320 }: { className?: string; height?: number }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(brand.mapQuery)}&z=15&output=embed`;
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 ${className}`}>
      <iframe
        title={`Localisation ${brand.name}`}
        src={src}
        width="100%"
        height={height}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        style={{ border: 0, display: "block" }}
      />
    </div>
  );
}
