export interface Project {
  slug: string;
  title: string;
  year: string;
  category: string;
  stack: string[];
  description: string;
  role: string;
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    slug: "filelocker",
    title: "FileLocker",
    year: "2025–2026",
    category: "Software Development",
    stack: ["C#", "WinUI 3", "WebView2", "React", "Inno Setup"],
    description:
      "A local-first Windows security suite: encryption with modern AEAD payloads, file integrity checks, metadata review, secure delete, and guided system care. Shipped through a repeatable Inno Setup release path with SHA-256 checksums.",
    role: "Solo developer",
    links: [{ label: "jeremymhayes.com", href: "https://jeremymhayes.com" }],
  },
  {
    slug: "sentinel-tools",
    title: "Sentinel Tools",
    year: "2026",
    category: "Web Development",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Cloudflare Workers"],
    description:
      "A live suite of security tools — URL scanner, GitHub repository health scanner, and browser-local file integrity checker — plus a product hub. Four Next.js apps on custom subdomains sharing one component library, a transparent 100-point risk model, CI, and 47 unit tests.",
    role: "Designer & full-stack developer",
    links: [{ label: "sentineltools.net", href: "https://sentineltools.net" }],
  },
  {
    slug: "stolenmule",
    title: "StolenMule",
    year: "2026",
    category: "Web Development",
    stack: ["Go", "React 19", "PostgreSQL"],
    description:
      "A multi-tenant practice-management platform for Illinois real-estate law firms: matters, closings, billing, trust accounting, documents, and reviewable AI workflows. Private collaborator work.",
    role: "Full-stack collaborator",
    links: [],
  },
  {
    slug: "privacylens",
    title: "PrivacyLens",
    year: "2026",
    category: "Software Development",
    stack: ["C#", "WinUI 3", "ONNX"],
    description:
      "A WinUI 3 desktop app exploring real-time screen capture, detection pipelines, and censor overlays for sensitive content, built on a modular capture → detection → overlay architecture.",
    role: "Solo developer",
    links: [],
  },
  {
    slug: "vacancy-filled",
    title: "Vacancy Filled",
    year: "2025",
    category: "Game Development",
    stack: ["Luau", "Roblox Studio"],
    description:
      "A private Roblox horror collaboration built around slow-burn tension and environmental storytelling. Connected gameplay systems and tightened interaction flow.",
    role: "Gameplay scripter",
    links: [],
  },
  {
    slug: "the-survivors",
    title: "The Survivors",
    year: "2024",
    category: "Game Development",
    stack: ["Luau", "Roblox Studio"],
    description:
      "A collaborative Roblox project where I owned the engineering mainline: core mechanics, integrating scripters' and UI designers' work, and resolving bugs until the experience was playable.",
    role: "Lead engineer",
    links: [],
  },
  {
    slug: "portfolio-website",
    title: "Portfolio Website",
    year: "2026",
    category: "Web Development",
    stack: ["Next.js", "React", "TypeScript"],
    description:
      "The site at jeremymhayes.com — a responsive portfolio with a structured content model, project case studies, and low-friction contact paths.",
    role: "Solo developer",
    links: [{ label: "jeremymhayes.com", href: "https://jeremymhayes.com" }],
  },
];