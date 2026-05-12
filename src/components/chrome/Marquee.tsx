import { type ReactNode } from "react";

export function Marquee({
  items,
  tone = "ink",
}: {
  items: ReactNode[];
  tone?: "ink" | "magenta" | "cyan";
}) {
  const bg =
    tone === "magenta"
      ? "bg-retro-magenta"
      : tone === "cyan"
        ? "bg-retro-cyan"
        : "bg-ink text-paper";
  const loop = [...items, ...items];
  return (
    <div
      className={`pixel-border ${bg} overflow-hidden py-2`}
      aria-hidden="true"
    >
      <div className="flex gap-12 animate-marquee whitespace-nowrap font-pixel text-[10px]">
        {loop.map((it, i) => (
          <span key={i} className="flex items-center gap-2">
            <span>★</span>
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}
