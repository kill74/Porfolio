import { Window } from "@/components/chrome/Window";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — PIXEL//DEV" },
      {
        name: "description",
        content: "Who I am, what I build, and why I love the web of yesterday and today.",
      },
      { property: "og:title", content: "About — PIXEL//DEV" },
      {
        property: "og:description",
        content: "Developer bio, fun facts and current cassette tape.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="space-y-6">
      <h1 className="font-pixel text-2xl sm:text-3xl">► ABOUT.ME</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Window title="avatar.bmp" tone="cyan" className="md:col-span-1">
          <div
            className="aspect-square pixel-border bg-retro-yellow grid grid-cols-8 grid-rows-8"
            aria-label="Pixel avatar"
          >
            {AVATAR.map((row, y) =>
              row
                .split("")
                .map((c, x) => (
                  <span key={`${x}-${y}`} style={{ background: PALETTE[c] ?? "transparent" }} />
                )),
            )}
          </div>
          <p className="mt-3 font-pixel text-[10px] text-center">PLAYER_001</p>
        </Window>

        <Window title="bio.txt" tone="magenta" className="md:col-span-2">
          <div className="font-mono-retro text-lg space-y-3">
            <p>
              Hi, I'm Guilherme. I'm a systems programmer and full-stack engineer from Castelo
              Branco, Portugal.
            </p>
            <p>
              I work across the full stack — from bare-metal kernels and system daemons up to REST
              APIs and production UIs. My focus is writing software that is correct, observable, and
              built to survive contact with production.
            </p>
            <p>
              I love Open Source and I'm always focused on contributing to the community and
              building projects that solve real problems.
            </p>
          </div>
        </Window>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Window title="fun-facts.dat" tone="lime">
          <ul className="font-mono-retro text-lg list-none space-y-1">
            <li>► Focused on Open Source</li>
            <li>► Tech: Rust, Go, C, C#</li>
            <li>► Based in: Castelo Branco, PT</li>
            <li>► Passionate about infra & systems</li>
            <li>► Always learning something new</li>
          </ul>
        </Window>

        <Window title="now-playing.tape" tone="yellow">
          <div className="pixel-border bg-ink text-paper p-3 font-mono-retro">
            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                <span
                  className="block w-8 h-8 rounded-full border-4 border-paper animate-spin"
                  style={{ animationDuration: "3s" }}
                />
                <span
                  className="block w-8 h-8 rounded-full border-4 border-paper animate-spin"
                  style={{ animationDuration: "3s" }}
                />
              </div>
              <div>
                <div className="text-retro-cyan font-pixel text-[10px]">SIDE A</div>
                <div className="text-xl">Lo-Fi Beats Vol. 7</div>
                <div className="opacity-80">► dusty samples / 2:34</div>
              </div>
            </div>
            <div className="mt-3 h-2 bg-paper/20 pixel-border">
              <div className="h-full bg-retro-magenta" style={{ width: "42%" }} />
            </div>
          </div>
        </Window>
      </div>
    </div>
  );
}

const PALETTE: Record<string, string> = {
  ".": "transparent",
  k: "#1a1a2e",
  s: "#ffd6a5",
  h: "#5a2a1a",
  e: "#3ef0ff",
  m: "#ff3ea5",
};

const AVATAR = [
  "..hhhh..",
  ".hssssh.",
  "hsekekes",
  "hsssssss",
  "hsmmmmsh",
  ".hssssh.",
  "..hkkh..",
  ".kk..kk.",
];
