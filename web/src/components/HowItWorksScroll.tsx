"use client";

import { useEffect, useRef, useState } from "react";

export type Step = { title: string; desc: string };

/** Pinned scroll-storytelling: a sticky panel updates as each step scrolls through center. */
export function HowItWorksScroll({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      {/* Sticky panel (desktop) */}
      <div className="hidden lg:block">
        <div className="card sticky top-28 min-h-[340px] overflow-hidden p-10">
          <div className="aurora absolute -right-8 -top-8 h-44 w-44 rounded-full bg-brand-500/20 blur-3xl" />
          <div className="relative font-display text-8xl font-bold text-brand-500/30">
            0{active + 1}
          </div>
          <h3 className="relative mt-4 font-display text-3xl font-bold text-white">{steps[active].title}</h3>
          <p className="relative mt-3 text-slate-300">{steps[active].desc}</p>
        </div>
      </div>

      {/* Scrolling steps */}
      <div className="space-y-6">
        {steps.map((s, i) => (
          <div
            key={i}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className={`card p-6 transition duration-300 ${
              active === i ? "border-brand-500/60 bg-white/[0.06]" : "opacity-60"
            }`}
          >
            <div className="font-display text-3xl font-bold text-sand-400">{i + 1}</div>
            <h4 className="mt-2 font-display text-lg font-semibold text-white">{s.title}</h4>
            <p className="mt-1 text-sm text-slate-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
