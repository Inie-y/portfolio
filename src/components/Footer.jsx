import { BIO } from "../constants.js";

const email = "inie.yoon86@gmail.com";

export default function Footer({ showProfile }) {
  return (
    <footer className="meta site-footer">
      {showProfile && (
        <div className="site-footer__profile">
          <p className="site-footer__name">Sangin Yoon</p>
          <p className="site-footer__bio">{BIO}</p>
        </div>
      )}
      <span>© 2026 Sangin Yoon</span>
      <nav className="footer-links" aria-label="Contact links">
        <a href={"mailto:" + email}>
          <span className="footer-links__wide">{email}</span>
          <span className="footer-links__narrow">Email</span>
        </a>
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
