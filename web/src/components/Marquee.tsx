/** Infinite horizontal marquee. Items are duplicated so the loop is seamless. */
export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-white/10 bg-white/[0.02] py-4">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={i} className="mx-8 flex items-center gap-2 whitespace-nowrap text-sm font-medium text-slate-300">
            <span className="text-brand-400">◆</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
