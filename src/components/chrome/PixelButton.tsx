import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "magenta" | "cyan" | "lime" | "yellow" | "ink";
};

const TONE = {
  magenta: "bg-retro-magenta",
  cyan: "bg-retro-cyan",
  lime: "bg-retro-lime",
  yellow: "bg-retro-yellow",
  ink: "bg-ink text-paper",
} as const;

export function PixelButton({ children, tone = "magenta", className, ...rest }: Props) {
  return (
    <button
      {...rest}
      className={cn(
        "pixel-border pixel-shadow-sm font-pixel text-[10px] px-4 py-3 transition-transform",
        "hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0_0_var(--ink)]",
        "active:translate-x-[2px] active:translate-y-[2px] active:shadow-none",
        TONE[tone],
        className,
      )}
    >
      {children}
    </button>
  );
}
