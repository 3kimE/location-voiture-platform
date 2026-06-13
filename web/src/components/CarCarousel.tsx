"use client";

import { CarCard, type CarCardData } from "./CarCard";
import { TiltCard } from "./TiltCard";

/**
 * Auto-scrolling car rail — cards glide continuously right-to-left (infinite loop).
 * Pauses on hover so cards stay readable/clickable. Disabled for reduced-motion.
 */
export function CarCarousel({ cars }: { cars: CarCardData[] }) {
  // Duplicate the set so the -50% translate loops seamlessly.
  const row = [...cars, ...cars];

  return (
    <div className="marquee -mx-4 overflow-hidden px-4 py-3">
      <div className="marquee-track" style={{ animationDuration: "45s" }}>
        {row.map((car, i) => (
          <TiltCard key={i} className="me-6 w-[280px] shrink-0 sm:w-[320px]">
            <CarCard car={car} />
          </TiltCard>
        ))}
      </div>
    </div>
  );
}
