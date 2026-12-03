const email = "inie.yoon86@gmail.com";

export default function Footer() {
  return (
    <footer className="meta site-footer">
      <span>© 2026 Sangin Yoon</span>
      <nav className="footer-links" aria-label="Contact links">
        <a href={"mailto:" + email}>{email}</a>
        <a href="https://github.com/Inie-y" target="_blank" rel="noopener">
          GitHub ↗
        </a>
        <a
          href="https://www.linkedin.com/in/yoon-sangin-824aa7451"
          target="_blank"
          rel="noopener"
        >
          LinkedIn ↗
        </a>
      </nav>
    </footer>
  );
}
