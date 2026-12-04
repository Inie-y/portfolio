import { TAGLINE, SECTIONS } from "../constants.js";
import { useFocusGroup } from "../hooks.js";

export default function Home({ onOpen }) {
  const g = useFocusGroup({ visibleOnly: true });
  return (
    <div>
      <section className="hero-section">
        <div className="hero-section__content">
          <p className="meta fade-effect">IT · Network &amp; Cybersecurity · UniSQ</p>
          <nav aria-label="Explore" className="hero-nav">
            {SECTIONS.map(({ id, label }) => {
              const state = g.cls(id);
              return (
              <div key={id}>
                <button
                  className={`hero-nav__link hero-nav__link${state}`}
                  data-move={id}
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
          <p className="fade-effect tagline">{TAGLINE}</p>
        </div>
        <p className="scene-caption">Namsan, Seoul</p>
      </section>
    </div>
  );
}
