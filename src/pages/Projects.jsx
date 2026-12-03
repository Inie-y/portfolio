import { useFocusGroup } from "../hooks.js";

const articleBase = {
  padding: "36px 0",
  borderTop: "1px solid var(--line)",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
  gap: "32px",
};
const colStyle = { display: "flex", flexDirection: "column", gap: "14px" };
const titleRow = { display: "flex", alignItems: "center", gap: "14px" };
const h2Style = {
  fontSize: "clamp(28px, 3vw, 40px)",
  letterSpacing: "-0.025em",
};
const ulStyle = { margin: "6px 0 0", paddingLeft: "18px", lineHeight: 1.7 };
const linkStyle = {
  alignSelf: "flex-start",
  minHeight: "44px",
  display: "inline-flex",
  alignItems: "center",
};

function BookChiveLogo() {
  return (
    <svg
      viewBox="0 0 136 136"
      width="44"
      height="44"
      role="img"
      aria-label="BookChive logo"
      style={{
        flex: "none",
        display: "block",
        borderRadius: "10px",
        boxShadow: "0 0 0 1px var(--line)",
      }}
    >
      <rect width="136" height="136" rx="30" fill="#FFFFFF" />
      <rect x="36" y="34" width="64" height="66" fill="#D7E3FB" />
      <polygon points="83,34 100,34 100,51" fill="#FFFFFF" />
      <polygon points="83,34 83,51 100,51" fill="#9DB6EE" />
      <path
        d="M48.96 91V44.8H69.69Q77.66 44.8 81.96 47.99Q86.26 51.18 86.26 56.76Q86.26 60.48 84.55 63.07Q82.84 65.67 80.02 67.04Q77.19 68.4 73.9 68.4L75.08 66.43Q79.03 66.43 82.09 67.81Q85.15 69.19 86.9 71.89Q88.66 74.58 88.66 78.53Q88.66 84.45 84.23 87.73Q79.79 91 71.01 91ZM55.52 85.62H70.72Q76.22 85.62 79.13 83.79Q82.04 81.97 82.04 77.97Q82.04 73.98 79.13 72.13Q76.22 70.28 70.72 70.28H54.96V64.9H69.06Q74.1 64.9 76.87 63.07Q79.65 61.24 79.65 57.54Q79.65 53.84 76.87 52.01Q74.1 50.18 69.06 50.18H55.52Z"
        fill="#111111"
      />
      <rect x="36" y="34" width="3" height="66" fill="#2F6BEA" />
      <circle cx="37.5" cy="27" r="6.5" fill="#2F6BEA" />
      <rect x="97" y="51" width="3" height="49" fill="#2F6BEA" />
      <circle cx="98.5" cy="107" r="6.5" fill="#2F6BEA" />
    </svg>
  );
}

function ChopsticksLogo() {
  return (
    <svg
      viewBox="0 0 136 136"
      width="44"
      height="44"
      role="img"
      aria-label="Cheap Chopsticks logo"
      style={{ flex: "none", display: "block", borderRadius: "10px" }}
    >
      <rect width="136" height="136" rx="30" fill="#E5483A" />
      <polygon
        points="68.0,16.0 77.0,22.9 87.9,20.0 93.6,29.8 104.8,31.2 106.2,42.4 116.0,48.1 113.1,59.0 120.0,68.0 113.1,77.0 116.0,87.9 106.2,93.6 104.8,104.8 93.6,106.2 87.9,116.0 77.0,113.1 68.0,120.0 59.0,113.1 48.1,116.0 42.4,106.2 31.2,104.8 29.8,93.6 20.0,87.9 22.9,77.0 16.0,68.0 22.9,59.0 20.0,48.1 29.8,42.4 31.2,31.2 42.4,29.8 48.1,20.0 59.0,22.9"
        fill="#FFF4EA"
        stroke="#FFF4EA"
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <polygon
        points="54.9,99.5 83.7,40.9 80.3,39.1 49.1,96.5"
        fill="#1F1F1F"
      />
      <circle cx="52.0" cy="98.0" r="3.2" fill="#1F1F1F" />
      <circle cx="82.0" cy="40.0" r="1.9" fill="#1F1F1F" />
      <polygon
        points="62.9,101.5 91.7,42.9 88.3,41.1 57.1,98.5"
        fill="#1F1F1F"
      />
      <circle cx="60.0" cy="100.0" r="3.2" fill="#1F1F1F" />
      <circle cx="90.0" cy="42.0" r="1.9" fill="#1F1F1F" />
      <circle cx="48" cy="54" r="8.0" fill="#E5483A" />
      <circle cx="90" cy="86" r="8.0" fill="#E5483A" />
    </svg>
  );
}

export default function Projects({ h1Cls }) {
  const g = useFocusGroup();
  return (
    <div
      style={{
        paddingTop: "72px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <h1 eyebrow="Artefacts" h1Cls={h1Cls}>
        Projects
      </h1>
      <div
        className="item-list rise-animation"
        style={{ display: "flex", flexDirection: "column" }}
      >
        <article
          className={`item-list__item${g.cls("book")}`}
          {...g.pointer("book")}
          style={articleBase}
        >
          <div style={colStyle}>
            <div style={titleRow}>
              <BookChiveLogo />
              <h2 style={h2Style}>BookChive</h2>
            </div>
            <p className="muted">Personal reading archive and mobile reader</p>
            <ul style={ulStyle}>
              <li>
                Synced local PC data with Cloudflare for offline mobile access
                and deferred edits.
              </li>
              <li>
                Reduced library loading time from ~10s to ~2s for 6,000 items.
              </li>
              <li>
                Replaced error-prone automatic series merging with
                user-confirmed suggestions to prevent missing episodes.
              </li>
            </ul>
            <p className="meta" style={{ lineHeight: 1.7 }}>
              Python · Flask · SQLite · React · TypeScript · Cloudflare
              (Workers, D1, R2)
            </p>
            <a
              href="https://github.com/Inie-y/BookChive-public"
              target="_blank"
              rel="noopener"
              style={linkStyle}
            >
              View on GitHub ↗
            </a>
          </div>
          <img
            className="screenshot-image"
            src="/images/works/bookchive/library_desktop.png"
            alt="BookChive desktop library: continue-reading card and a list of saved works with ratings and tags"
          />
          <div className="image-gallery">
            <img
              className="screenshot-image image-gallery__wide"
              src="/images/works/bookchive/reader_desktop.png"
              alt="BookChive desktop reader with a highlighted passage and page controls"
            />
            <img
              className="screenshot-image"
              src="/images/works/bookchive/library_mobile.png"
              alt="BookChive mobile library view"
            />
            <img
              className="screenshot-image"
              src="/images/works/bookchive/reader_mobile.png"
              alt="BookChive mobile reader view"
            />
          </div>
        </article>

        <article
          className={`item-list__item${g.cls("chop")}`}
          {...g.pointer("chop")}
          style={{ ...articleBase, borderBottom: "1px solid var(--line)" }}
        >
          <div style={colStyle}>
            <p className="meta">In development</p>
            <div style={titleRow}>
              <ChopsticksLogo />
              <h2 style={h2Style}>Cheap Chopsticks</h2>
            </div>
            <p className="muted">
              Supermarket specials-based Korean meal recommendation web app. Eat
              Asian, Spend Less.
            </p>
            <ul style={ulStyle}>
              <li>
                Developing a web application that connects supermarket specials
                with Korean recipes and estimated meal costs.
              </li>
              <li>
                Integrating backend APIs and a React frontend to provide recipe
                and cost information.
              </li>
            </ul>
            <p className="meta" style={{ lineHeight: 1.7 }}>
              Python · FastAPI · React · TypeScript · Supabase · Vercel
            </p>
            <a
              href="https://github.com/Inie-y/FridgeChef"
              target="_blank"
              rel="noopener"
              style={linkStyle}
            >
              View on GitHub ↗
            </a>
          </div>
        </article>
      </div>
    </div>
  );
}
