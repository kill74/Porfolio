import { useKonami } from "@/hooks/use-konami";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { AudioPlayer } from "./AudioPlayer";
import { HitCounter } from "./HitCounter";
import { Marquee } from "./Marquee";
import { ThemeSwitcher } from "./ThemeSwitcher";

const TABS = [
  { to: "/", label: "HOME" },
  { to: "/work", label: "WORK" },
  { to: "/about", label: "ABOUT" },
  { to: "/skills", label: "SKILLS" },
  { to: "/contact", label: "CONTACT" },
] as const;

export function SiteChrome({ children }: { children: ReactNode }) {
  const loc = useLocation();
  const konami = useKonami();

  return (
    <div className="min-h-screen flex flex-col">
      {konami && <BootOverlay />}

      <header className="sticky top-0 z-40 backdrop-blur-sm bg-paper/80 border-b-[3px] border-ink">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center gap-3">
          <Link to="/" className="font-pixel text-[14px] flex items-center gap-2">
            <span className="inline-block w-4 h-4 bg-retro-magenta border-2 border-ink animate-flicker" />
            <span className="text-retro-magenta">PIXEL</span>
            <span>//</span>
            <span className="text-retro-cyan">DEV</span>
          </Link>

          <nav className="flex flex-wrap gap-1 ml-auto">
            {TABS.map((t) => {
              const active = loc.pathname === t.to;
              return (
                <Link
                  key={t.to}
                  to={t.to}
                  className={cn(
                    "pixel-border font-pixel text-[10px] px-3 py-2 -mb-[3px] border-b-0",
                    active
                      ? "bg-retro-yellow translate-y-[1px]"
                      : "bg-paper hover:bg-retro-cyan/40",
                  )}
                >
                  {t.label}
                </Link>
              );
            })}
          </nav>

          <ThemeSwitcher />
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">{children}</main>

      <AudioPlayer />

      <footer className="border-t-[3px] border-ink bg-paper">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Marquee
            items={[
              <span key="a">BEST VIEWED IN ANY BROWSER</span>,
              <span key="b">UNDER CONSTRUCTION</span>,
              <span key="c">SIGN MY GUESTBOOK</span>,
              <span key="d">~ CRAFTED WITH LOVE & PIXELS ~</span>,
              <span key="e">TRY THE KONAMI CODE</span>,
              <span key="f">★ WEBRING ★</span>,
            ]}
            tone="ink"
          />
          <div className="mt-4 flex flex-wrap items-center gap-4 justify-between">
            <div className="flex flex-wrap gap-2 font-pixel text-[8px]">
              {TABS.map((t) => (
                <Link
                  key={t.to}
                  to={t.to}
                  className="underline decoration-dashed underline-offset-4 hover:text-retro-magenta"
                >
                  [ {t.label} ]
                </Link>
              ))}
              <Link
                to="/terminal"
                className="underline decoration-dashed underline-offset-4 hover:text-retro-cyan"
              >
                [ TERMINAL ]
              </Link>
            </div>
            <HitCounter />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Link
              to="/skills"
              className="underline decoration-dashed underline-offset-4 hover:text-retro-magenta font-pixel text-[8px]"
            >
              ► ALL BADGES
            </Link>
          </div>

          <p className="mt-4 text-center font-pixel text-[8px] opacity-70">
            © {new Date().getFullYear()} PIXEL//DEV — hand-crafted with retro vibes
          </p>
        </div>
      </footer>
    </div>
  );
}

function BootOverlay() {
  return (
    <div className="fixed inset-0 z-[100] bg-ink text-retro-crt font-mono-retro p-8 text-2xl scanlines relative overflow-hidden">
      <div className="space-y-1">
        <div>:: KONAMI CODE ACCEPTED ::</div>
        <div>BOOTING PIXEL//OS v9.0...</div>
        <div>MEMORY OK ........ 640K</div>
        <div>LOADING NOSTALGIA ........ OK</div>
        <div>UNLOCKING SECRET LEVEL ........ █</div>
        <div className="mt-4">
          &gt; PRESS ANY KEY TO CONTINUE_<span className="animate-blink">█</span>
        </div>
      </div>
    </div>
  );
}
