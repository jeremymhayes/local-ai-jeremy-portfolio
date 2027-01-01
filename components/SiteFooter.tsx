export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Jeremy M. Hayes</span>
        <a href="https://jeremymhayes.com">jeremymhayes.com</a>
      </div>
    </footer>
  );
}