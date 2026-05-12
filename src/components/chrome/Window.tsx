import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  children: ReactNode;
  className?: string;
  tone?: "magenta" | "cyan" | "lime" | "yellow" | "purple" | "amber" | "ink";
};

const TONE: Record<NonNullable<Props["tone"]>, string> = {
  magenta: "bg-retro-magenta",
  cyan: "bg-retro-cyan",
  lime: "bg-retro-lime",
  yellow: "bg-retro-yellow",
  purple: "bg-retro-purple text-paper",
  amber: "bg-retro-amber",
  ink: "bg-ink text-paper",
};

export function Window({ title, children, className, tone = "magenta" }: Props) {
  return (
    <div className={cn("pixel-border bg-paper pixel-shadow", className)}>
      <div
        className={cn(
          "flex items-center justify-between px-2 py-1 border-b-[3px] border-ink",
          TONE[tone],
        )}
      >
        <span className="font-pixel text-[10px] truncate">{title}</span>
        <div className="flex gap-1">
          <span className="w-3 h-3 bg-paper border-2 border-ink" />
          <span className="w-3 h-3 bg-paper border-2 border-ink" />
          <span className="w-3 h-3 bg-paper border-2 border-ink" />
        </div>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}
