import { Marquee } from "@/components/chrome/Marquee";
import { PixelButton } from "@/components/chrome/PixelButton";
import { Window } from "@/components/chrome/Window";
import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const HeroScene = lazy(() =>
  import("@/components/hero/HeroScene").then((m) => ({ default: m.HeroScene })),
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PIXEL//DEV — Home" },
      {
        name: "description",
        content: "A 90s-pixel-web developer portfolio with a Three.js hero scene.",
      },
      { property: "og:title", content: "PIXEL//DEV — Home" },
      { property: "og:description", content: "Retro developer portfolio. Modern code, 90s vibes." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="space-y-8">
      <section className="relative pixel-border pixel-shadow bg-ink overflow-hidden">
        <div className="aspect-[16/9] relative scanlines">
          <Suspense
            fallback={
              <div className="absolute inset-0 flex items-center justify-center text-retro-crt font-pixel text-xs">
                LOADING<span className="animate-blink">_</span>
              </div>
            }
          >
            <HeroScene />
          </Suspense>

          <div className="absolute left-4 bottom-4 right-4 sm:left-6 sm:bottom-6 z-10 pointer-events-none">
            <div className="inline-block pixel-border bg-paper/95 px-3 py-2 font-pixel text-[10px] mb-3 animate-wobble">
              ★ ONLINE AGORA ★
            </div>
            <h1 className="font-pixel text-paper text-2xl sm:text-4xl md:text-5xl leading-tight drop-shadow-[3px_3px_0_var(--ink)]">
              <span className="text-retro-magenta">HI,</span>{" "}
              <span className="text-retro-yellow">I'M</span>{" "}
              <span className="text-retro-cyan">GUILHERME</span>
              <span className="animate-blink text-retro-lime">_</span>
            </h1>
            <p className="mt-3 max-w-xl text-paper font-mono-retro text-lg sm:text-xl">
              Systems programmer and full-stack engineer. I write correct, scalable, and focused
              software built to survive in production, from APIs down to kernels.
            </p>
          </div>
        </div>
      </section>

      <Marquee
        tone="magenta"
        items={[
          <span key="1">RUST</span>,
          <span key="2">GO</span>,
          <span key="3">C#</span>,
          <span key="4">TYPESCRIPT</span>,
          <span key="5">POSTGRESQL</span>,
          <span key="6">DOCKER</span>,
          <span key="7">LINUX</span>,
          <span key="8">OPEN SOURCE</span>,
        ]}
      />

      <div className="flex flex-wrap gap-3">
        <Link to="/work">
          <PixelButton tone="magenta">► VIEW MY WORK</PixelButton>
        </Link>
        <Link to="/about">
          <PixelButton tone="cyan">ABOUT ME</PixelButton>
        </Link>
        <Link to="/contact">
          <PixelButton tone="yellow">SAY HELLO</PixelButton>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Window title="readme.txt" tone="magenta">
          <p className="font-mono-retro text-lg">
            Welcome, traveler. I love solving problems through code. I work mostly with Open Source
            and systems/backend infrastructure.
          </p>
        </Window>
        <Window title="now.txt" tone="cyan">
          <ul className="font-mono-retro text-lg space-y-1">
            <li>► Focus: Open Source</li>
            <li>► Langs: Rust, Go, C#</li>
            <li>► Based in: Castelo Branco</li>
            <li>► Status: Online and coding</li>
          </ul>
        </Window>
        <Window title="secret.bat" tone="lime">
          <p className="font-mono-retro text-lg">
            Try the{" "}
            <span className="font-pixel text-[10px] bg-ink text-retro-lime px-1">↑↑↓↓←→←→BA</span>{" "}
            code anywhere on the site.
          </p>
        </Window>
      </div>
    </div>
  );
}
