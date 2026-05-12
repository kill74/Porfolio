export type Theme = {
  id: string;
  name: string;
  a1: string; // accent-1 var
  a2: string;
  a3: string;
};

export const THEMES: Theme[] = [
  {
    id: "magenta-cyan",
    name: "MAGENTA/CYAN",
    a1: "var(--retro-magenta)",
    a2: "var(--retro-cyan)",
    a3: "var(--retro-yellow)",
  },
  {
    id: "lime-purple",
    name: "LIME/PURPLE",
    a1: "var(--retro-lime)",
    a2: "var(--retro-purple)",
    a3: "var(--retro-magenta)",
  },
  {
    id: "amber-teal",
    name: "AMBER/TEAL",
    a1: "var(--retro-amber)",
    a2: "var(--retro-cyan)",
    a3: "var(--retro-lime)",
  },
  {
    id: "mono-crt",
    name: "MONO/CRT",
    a1: "var(--retro-crt)",
    a2: "var(--retro-crt)",
    a3: "var(--retro-crt)",
  },
];
