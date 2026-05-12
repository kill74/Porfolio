import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ALL_TAGS, PROJECTS, type Project } from "@/lib/projects";
import { Window } from "@/components/chrome/Window";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Projetos — PIXEL//DEV" },
      {
        name: "description",
        content: "Projetos selecionados: apps realtime, jogos, edge APIs, shaders e afins.",
      },
      { property: "og:title", content: "Projetos — PIXEL//DEV" },
      { property: "og:description", content: "Seleção de projetos." },
    ],
  }),
  component: WorkPage,
});

const COLOR: Record<Project["color"], string> = {
  magenta: "bg-retro-magenta",
  cyan: "bg-retro-cyan",
  lime: "bg-retro-lime",
  yellow: "bg-retro-yellow",
  purple: "bg-retro-purple text-paper",
  amber: "bg-retro-amber",
};

function WorkPage() {
  const [tag, setTag] = useState<string | null>(null);
  const filtered = useMemo(
    () => (tag ? PROJECTS.filter((p) => p.tags.includes(tag)) : PROJECTS),
    [tag],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-pixel text-2xl sm:text-3xl">► PROJETOS.DIR</h1>
        <p className="font-mono-retro text-lg mt-1 opacity-80">
          Uma seleção de projetos, demos e experiências.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Chip active={tag === null} onClick={() => setTag(null)}>
          TODOS
        </Chip>
        {ALL_TAGS.map((t) => (
          <Chip key={t} active={tag === t} onClick={() => setTag(t)}>
            {t.toUpperCase()}
          </Chip>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {filtered.map((p, i) => (
          <article
            key={p.slug}
            className="relative transition-transform hover:-translate-y-1 hover:rotate-0"
            style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (1 + (i % 3) * 0.4)}deg)` }}
          >
            <Window title={`${p.slug}.exe`} tone={p.color === "purple" ? "purple" : "ink"}>
              <div
                className={cn(
                  "aspect-video pixel-border mb-3 flex items-center justify-center font-pixel text-2xl",
                  COLOR[p.color],
                )}
              >
                {p.title
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </div>
              <h2 className="font-pixel text-sm">{p.title}</h2>
              <p className="font-mono-retro text-base mt-1">{p.blurb}</p>
              <div className="mt-3 flex flex-wrap gap-1">
                {p.tags.map((t) => (
                  <span key={t} className="font-pixel text-[8px] pixel-border bg-paper px-2 py-1">
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex gap-3 font-pixel text-[10px]">
                {p.link && (
                  <a
                    href={p.link}
                    className="underline decoration-dashed underline-offset-4 hover:text-retro-magenta"
                  >
                    ► ONLINE
                  </a>
                )}
                {p.repo && (
                  <a
                    href={p.repo}
                    className="underline decoration-dashed underline-offset-4 hover:text-retro-cyan"
                  >
                    ► CÓDIGO
                  </a>
                )}
                <span className="ml-auto opacity-70">{p.year}</span>
              </div>
            </Window>
          </article>
        ))}
      </div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "pixel-border font-pixel text-[9px] px-2 py-1 transition-transform hover:-translate-y-[2px]",
        active ? "bg-retro-magenta pixel-shadow-sm" : "bg-paper",
      )}
    >
      {children}
    </button>
  );
}
