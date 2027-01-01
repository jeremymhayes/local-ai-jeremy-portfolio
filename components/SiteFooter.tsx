export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Jeremy M. Hayes</span>
        <span>
          Written by a local AI (qwen4-35b-a3b) using my AI harness,{" "}
          <a href="https://github.com/LocalCoreAI/Core">Core</a>
        </span>
        <a href="https://jeremymhayes.com">jeremymhayes.com</a>
      </div>
    </footer>
  );
}