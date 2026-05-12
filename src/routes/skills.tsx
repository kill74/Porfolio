import { Window } from "@/components/chrome/Window";
import { SKILL_GROUPS } from "@/lib/skills";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Competências — PIXEL//DEV" },
      { name: "description", content: "Linguagens, frameworks e ferramentas." },
      { property: "og:title", content: "Competências — PIXEL//DEV" },
      { property: "og:description", content: "Inventário de habilidades e ferramentas." },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <div className="space-y-8">
      <h1 className="font-pixel text-2xl sm:text-3xl">► INVENTÁRIO</h1>
      <p className="font-mono-retro text-lg opacity-80">
        Passa o rato pelos itens. Barras cheias = mestria.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {SKILL_GROUPS.map((g) => (
          <Window key={g.title} title={`${g.title.toLowerCase()}.bag`} tone="ink">
            <div className="grid grid-cols-3 gap-2">
              {g.skills.map((s) => (
                <div
                  key={s.name}
                  className="group pixel-border bg-paper p-2 hover:-translate-y-1 transition-transform"
                  title={`${s.name} — ${s.level}%`}
                >
                  <div
                    className="aspect-square pixel-border flex items-center justify-center font-pixel text-base mb-2"
                    style={{ background: g.color }}
                  >
                    {s.icon}
                  </div>
                  <div className="font-pixel text-[9px] truncate">{s.name}</div>
                  <div className="mt-1 h-2 bg-ink/10 pixel-border">
                    <div className="h-full" style={{ width: `${s.level}%`, background: g.color }} />
                  </div>
                </div>
              ))}
            </div>
          </Window>
        ))}
      </div>

      {/* Badges Section */}
      <section className="space-y-3">
        <h2 className="font-pixel text-lg sm:text-xl">► BADGES</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Window
            title="BUILT WITH"
            tone="cyan"
            className="pixel-border bg-paper cursor-pointer hover:-translate-y-1 transition-transform"
          >
            <div className="grid grid-rows-2">
              <span className="bg-retro-cyan text-ink text-center font-pixel text-[8px] py-1">BUILT WITH</span>
              <span className="bg-ink text-retro-cyan text-center font-pixel text-[8px] py-1">REACT</span>
            </div>
          </Window>

          <Window
            title="100% PIXEL"
            tone="magenta"
            className="pixel-border bg-paper cursor-pointer hover:-translate-y-1 transition-transform"
          >
            <div className="grid grid-rows-2">
              <span className="bg-retro-magenta text-paper text-center font-pixel text-[8px] py-1">100%</span>
              <span className="bg-ink text-retro-magenta text-center font-pixel text-[8px] py-1">PIXELS</span>
            </div>
          </Window>

          <Window
            title="HOSTED ON"
            tone="lime"
            className="pixel-border bg-paper cursor-pointer hover:-translate-y-1 transition-transform"
          >
            <div className="grid grid-rows-2">
              <span className="bg-retro-lime text-ink text-center font-pixel text-[8px] py-1">HOSTED ON</span>
              <span className="bg-ink text-retro-lime text-center font-pixel text-[8px] py-1">CLOUDFLARE</span>
            </div>
          </Window>

          <Window
            title="BEST IN"
            tone="yellow"
            className="pixel-border bg-paper cursor-pointer hover:-translate-y-1 transition-transform"
          >
            <div className="grid grid-rows-2">
              <span className="bg-retro-yellow text-ink text-center font-pixel text-[8px] py-1">BEST IN</span>
              <span className="bg-ink text-retro-yellow text-center font-pixel text-[8px] py-1">RUST/GO</span>
            </div>
          </Window>
        </div>
      </section>
    </div>
  );
}
