"use client";

import { useEffect, useRef } from "react";

/** Hero backdrop: scroll-parallax car image + Ken Burns zoom + drifting aurora glows. */
export function HeroBackdrop() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (layerRef.current) layerRef.current.style.transform = `translateY(${y * 0.18}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* drifting aurora glows */}
      <div className="aurora absolute -left-10 -top-24 h-72 w-72 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="aurora absolute right-0 top-16 h-80 w-80 rounded-full bg-sand-400/10 blur-3xl" style={{ animationDelay: "-7s" }} />

      {/* parallax car layer */}
      <div ref={layerRef} className="absolute inset-y-0 right-0 w-full will-change-transform lg:w-3/5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1600&q=80"
          alt=""
          className="animate-kenburns h-full w-full object-cover opacity-50 lg:opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
      </div>
    </div>
  );
}
