import type { Metadata } from "next";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects — Jeremy M. Hayes",
  description: "Case studies, prototypes, and systems work by Jeremy M. Hayes.",
};

export default function ProjectsPage() {
  return (
    <div className="container page">
      <h1>Projects</h1>
      <p className="lead">
        Shipped software, live deployments, and collaborative builds. Each one
        maps to code that exists.
      </p>

      {projects.map((p) => (
        <article className="project-entry" id={p.slug} key={p.slug}>
          <div className="top">
            <h2>{p.title}</h2>
            <span className="year">
              {p.category} · {p.year}
            </span>
          </div>
          <p>{p.description}</p>
          <div className="stack">
            {p.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
            <span>{p.role}</span>
          </div>
          {p.links.length > 0 && (
            <div className="links">
              {p.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {l.label} ↗
                </a>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}