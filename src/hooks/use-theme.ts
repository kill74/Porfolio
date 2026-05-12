import { useEffect, useState } from "react";
import { THEMES, type Theme } from "@/lib/themes";

const KEY = "pixel-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(THEMES[0]);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem(KEY) : null;
    const found = THEMES.find((t) => t.id === saved) ?? THEMES[0];
    apply(found);
    setTheme(found);
  }, []);

  const cycle = () => {
    const idx = THEMES.findIndex((t) => t.id === theme.id);
    const next = THEMES[(idx + 1) % THEMES.length];
    apply(next);
    setTheme(next);
    if (typeof window !== "undefined") localStorage.setItem(KEY, next.id);
  };

  return { theme, cycle };
}

function apply(t: Theme) {
  if (typeof document === "undefined") return;
  const r = document.documentElement;
  r.style.setProperty("--accent-1", t.a1);
  r.style.setProperty("--accent-2", t.a2);
  r.style.setProperty("--accent-3", t.a3);
}
