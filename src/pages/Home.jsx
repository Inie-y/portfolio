import { TAGLINE, SECTIONS } from "../constants.js";
import { useFocusGroup } from "../hooks.js";

const kStyle = { fontSize: "clamp(32px, 3.6vw, 52px)" };

export default function Home({ onOpen }) {
  const g = useFocusGroup({ visibleOnly: true });
  return (
    <div>
      <section
        className="hero-section"
        style={{
          minHeight: "calc(100vh - 92px - 96px)",
          display: "flex",
          padding: "32px 0",
        }}
      >
        <div className="hero-section__content">
          <p className="meta fade-effect">IT · Network &amp; Cybersecurity · UniSQ</p>
          <nav
            aria-label="Explore"
            style={{ display: "flex", flexDirection: "column", gap: "10px" }}
          >
            {SECTIONS.map(({ id, label }) => {
              const state = g.cls(id);
              return (
              <div key={id}>
                <button
                  className={`hero-nav__link hero-nav__link${state}`}
                  data-move={id}
                  style={kStyle}
                  {...g.pointer(id)}
                  {...g.focus(id)}
                  onClick={() => onOpen(id)}
                >
                  {label}
                </button>
              </div>
              );
            })}
          </nav>
          <p
            className="fade-effect tagline"
            style={{
              lineHeight: 1.5,
              color: "var(--muted)",
              minHeight: "1.5em",
            }}
          >
            {TAGLINE}
          </p>
        </div>
      </section>
    </div>
  );
}
