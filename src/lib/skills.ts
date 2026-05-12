export type Skill = { name: string; level: number; icon: string };
export type SkillGroup = { title: string; color: string; skills: Skill[] };

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "SYSTEMS & BACKEND",
    color: "var(--retro-magenta)",
    skills: [
      { name: "Rust", level: 90, icon: "RS" },
      { name: "Go", level: 85, icon: "GO" },
      { name: "C#", level: 90, icon: "C#" },
      { name: "Python", level: 85, icon: "PY" },
      { name: "Node.js", level: 80, icon: "NJ" },
      { name: "C", level: 75, icon: "C" },
    ],
  },
  {
    title: "FRONTEND",
    color: "var(--retro-cyan)",
    skills: [
      { name: "TypeScript", level: 90, icon: "TS" },
      { name: "React", level: 85, icon: "⚛" },
      { name: "Next.js", level: 80, icon: "N" },
      { name: "JavaScript", level: 90, icon: "JS" },
    ],
  },
  {
    title: "DATA & INFRA",
    color: "var(--retro-lime)",
    skills: [
      { name: "PostgreSQL", level: 90, icon: "PG" },
      { name: "SQL Server", level: 85, icon: "MS" },
      { name: "Docker", level: 85, icon: "🐳" },
      { name: "Terraform", level: 80, icon: "TF" },
      { name: "Linux", level: 95, icon: "🐧" },
      { name: "SQLite", level: 85, icon: "DB" },
    ],
  },
  {
    title: "OTHER",
    color: "var(--retro-amber)",
    skills: [
      { name: "Git", level: 95, icon: "G" },
      { name: "Bash", level: 85, icon: "SH" },
      { name: "Lua", level: 70, icon: "LU" },
      { name: "Assembly", level: 60, icon: "ASM" },
    ],
  },
];
