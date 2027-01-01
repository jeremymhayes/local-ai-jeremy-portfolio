import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Jeremy M. Hayes",
};

export default function ContactPage() {
  return (
    <div className="container page">
      <h1>Contact</h1>
      <p className="lead">
        The fastest ways to reach me or see the work.
      </p>
      <div className="contact-list">
        <a href="https://jeremymhayes.com">
          <span className="label">Main site</span>
          <span className="value">jeremymhayes.com</span>
        </a>
        <a href="https://sentineltools.net" target="_blank" rel="noopener noreferrer">
          <span className="label">Sentinel Tools</span>
          <span className="value">sentineltools.net</span>
        </a>
        <a href="https://jeremymhayes.com/projects">
          <span className="label">Project archive</span>
          <span className="value">jeremymhayes.com/projects</span>
        </a>
      </div>
    </div>
  );
}