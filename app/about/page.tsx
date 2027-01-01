import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Jeremy M. Hayes",
};

export default function AboutPage() {
  return (
    <div className="container page prose">
      <h1>About</h1>
      <p>
        I&apos;m Jeremy M. Hayes, a developer focused on secure software and
        the web. My work splits into three lanes: Windows security tooling,
        legal workflow software, and web applications deployed on Cloudflare
        Workers.
      </p>
      <p>
        I care about releases with checksums, test counts, and clear technical
        decisions attached — not another animated skills list.
      </p>

      <h2>What I work with</h2>
      <ul>
        <li>
          <strong>Desktop:</strong> C#, WinUI 3, WebView2, ONNX
        </li>
        <li>
          <strong>Web:</strong> TypeScript, Next.js, React, Tailwind CSS,
          Cloudflare Workers
        </li>
        <li>
          <strong>Backend:</strong> Go, PostgreSQL
        </li>
        <li>
          <strong>Games:</strong> Luau, Roblox Studio
        </li>
      </ul>

      <h2>Certifications</h2>
      <ul>
        <li>CompTIA Tech+ and A+ — published on jeremymhayes.com</li>
        <li>Currently studying for CompTIA Network+ and GitHub Foundations</li>
      </ul>

      <h2>More</h2>
      <ul>
        <li>
          <a href="https://jeremymhayes.com">jeremymhayes.com</a> — main site
          with case studies and resume
        </li>
        <li>
          <a href="https://sentineltools.net">sentineltools.net</a> — live
          security tools suite
        </li>
      </ul>
    </div>
  );
}