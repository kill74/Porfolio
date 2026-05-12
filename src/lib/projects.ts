export type Project = {
  slug: string;
  title: string;
  blurb: string;
  tags: string[];
  color: "magenta" | "cyan" | "lime" | "yellow" | "purple" | "amber";
  link?: string;
  repo?: string;
  year: number;
};

export const PROJECTS: Project[] = [
  {
    slug: "teampulsebridge",
    title: "TeamPulseBridge",
    blurb:
      "Event ingestion bridge — Slack, Teams, GitHub, GitLab into one hardened pipeline. HMAC/token auth, OpenTelemetry, Prometheus, full Terraform IaC on GCP.",
    tags: ["Go", "Terraform", "GCP"],
    color: "magenta",
    repo: "https://github.com/kill74/TeamPulseBridge",
    year: 2026,
  },
  {
    slug: "chatify",
    title: "Chatify",
    blurb:
      "Self-hosted, terminal-native chat server written in Rust. Ships a WebSocket server, a terminal dashboard client, and an optional Discord relay bridge.",
    tags: ["Rust", "SQLite", "WebSocket"],
    color: "cyan",
    repo: "https://github.com/kill74/Chatify",
    year: 2026,
  },
  {
    slug: "pulsedata",
    title: "PulseData",
    blurb:
      "A full-stack data engineering project built with C# / .NET 8, PostgreSQL, and a clean ETL pipeline. Simulates a real-world BI system for e-commerce.",
    tags: ["C#", ".NET 8", "PostgreSQL"],
    color: "lime",
    repo: "https://github.com/kill74/PulseData",
    year: 2026,
  },
  {
    slug: "spo2sql",
    title: "SPO2SQL",
    blurb:
      "A console application to synchronise SharePoint Online lists with a SQL Server database, including data quality routines for common list inconsistencies.",
    tags: ["C#", "SQL Server", "SharePoint"],
    color: "yellow",
    repo: "https://github.com/kill74/SPO2SQL",
    year: 2026,
  },
];

export const ALL_TAGS = Array.from(new Set(PROJECTS.flatMap((p) => p.tags))).sort();
