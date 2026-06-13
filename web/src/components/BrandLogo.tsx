import { brand } from "@/config/brand";

/** Renders the configured brand name; second word (if any) in the accent color. */
export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      {brand.name}
      {brand.nameAccent ? <span className="text-sand-500">{brand.nameAccent}</span> : null}
    </span>
  );
}
