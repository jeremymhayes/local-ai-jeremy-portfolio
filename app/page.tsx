import Link from "next/link";
import { projects } from "@/lib/projects";

const featured = ["filelocker", "sentinel-tools", "stolenmule"];

export default function Home() {
  const featuredProjects = featured
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="container landing">
      <h1>Jeremy M. Hayes</h1>
      <p className="tagline">
        I build Windows security tools, legal workflow software, and
        Cloudflare-deployed web applications.
      </p>
      <div className="cta">
        <Link href="/projects">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
      </div>

      <section className="work-list">
        <h2>Selected work</h2>
        {featuredProjects.map((p, i) => (
          <Link href={`/projects#${p.slug}`} className="work-row" key={p.slug}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <span className="title">{p.title}</span>
            <span className="desc">{p.category}</span>
            <span className="meta">{p.year}</span>
          </Link>
        ))}
        <p className="all-work">
          <Link href="/projects">All {projects.length} projects →</Link>
        </p>
      </section>
    </div>
  );
}