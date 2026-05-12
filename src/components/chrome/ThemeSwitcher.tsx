import { useTheme } from "@/hooks/use-theme";

export function ThemeSwitcher() {
  const { theme, cycle } = useTheme();
  return (
    <button
      onClick={cycle}
      className="pixel-border pixel-shadow-sm bg-paper px-2 py-1 font-pixel text-[8px] inline-flex items-center gap-2 hover:-translate-y-[2px] transition-transform"
      aria-label="Switch color theme"
    >
      <span className="flex gap-[2px]">
        <span className="w-2 h-3" style={{ background: theme.a1 }} />
        <span className="w-2 h-3" style={{ background: theme.a2 }} />
        <span className="w-2 h-3" style={{ background: theme.a3 }} />
      </span>
      {theme.name}
    </button>
  );
}
