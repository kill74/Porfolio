import { useEffect, useState } from "react";

export function HitCounter() {
  const [n, setN] = useState(133337);
  useEffect(() => {
    const key = "pixel-hits";
    const stored =
      Number(typeof window !== "undefined" ? (localStorage.getItem(key) ?? 133337) : 133337) + 1;
    if (typeof window !== "undefined") localStorage.setItem(key, String(stored));
    setN(stored);
  }, []);
  const digits = String(n).padStart(7, "0").split("");
  return (
<div className="inline-flex items-center gap-2 font-pixel text-[10px]">
    <span aria-hidden="true">VISITORS:</span>
    <span className="sr-only">Visitors: </span>
    <div
      className="flex gap-[2px] pixel-border bg-ink p-[3px]"
      role="status"
      aria-label="Visitor count"
    >
      {digits.map((d, i) => (
        <span
          key={i}
          className="w-3 h-4 flex items-center justify-center bg-retro-lime text-ink font-pixel text-[10px] leading-none"
        >
          {d}
        </span>
      ))}
    </div>
  </div>
  );
}
