import { useCallback, useEffect, useRef, useState } from "react";
import { SECTIONS, THEMES } from "./constants.js";
import { NOTES } from "./data/notes.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Resume from "./pages/Resume.jsx";
import Projects from "./pages/Projects.jsx";
import { NotesList, NotePost } from "./pages/Notes.jsx";
import Contact from "./pages/Contact.jsx";

const prefersReducedMotion = () => {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
};

function useSystemDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setDark(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return dark;
}

const email = "inie.yoon86@gmail.com";

export default function App({ theme = "auto" }) {
  // view: 'home' | 'identity' | 'resume' | 'artefacts' | 'reflections' | 'contact'
  const [nav, setNav] = useState({ view: "home", post: null });
  const [leaving, setLeaving] = useState(false);
  const [flew, setFlew] = useState(false); // false until the first page change: lets the page heading fade in once
  const [tag, setTag] = useState("all");
  const timer = useRef(null);
  const sysDark = useSystemDark();

  useEffect(() => () => clearTimeout(timer.current), []);

  const scrollTop = () => {
    try {
      window.scrollTo({ top: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  };

  // soft blur out, swap the page, blur in
  const go = useCallback(
    (view, post = null) => {
      if (leaving || (view === nav.view && post === nav.post)) return;
      const swap = () => {
        setNav({ view, post });
        setFlew(true);
        setLeaving(false);
        scrollTop();
      };
      if (prefersReducedMotion()) {
        swap();
        return;
      }
      setLeaving(true);
      timer.current = setTimeout(swap, 200);
    },
    [leaving, nav],
  );

  const themeName = theme === "auto" ? (sysDark ? "dim" : "light") : theme;
  const t = THEMES[themeName] || THEMES.light;

  const { view, post } = nav;
  const h1Cls = flew ? "" : "heading-fade-in";
  const noteIdx = NOTES.findIndex((n) => n.id === post);
  const step = (d) =>
    go("reflections", NOTES[(noteIdx + d + NOTES.length) % NOTES.length].id);
  const cur = (id) => (view === id ? " navbtn--current" : "");

  const rootStyle = {
    "--bg": t.bg,
    "--fg": t.fg,
    "--muted": t.muted,
    "--line": t.line,
    "--line2": t.line2,
    "--blurred": t.blurred,
    "--veil": t.veil,
    "--codebg": t.codebg,
    "--codeline": t.codeline,
    "--codekey": t.codekey,
    "--blur": "0px",
    "--m": 0,
    "--tx": "0px",
    "--ty": "0px",
    "--sc": 1,
    position: "relative",
    minHeight: "100vh",
    overflow: "hidden",
    background: "var(--bg)",
    color: "var(--fg)",
    fontFamily: "'Geist', system-ui, sans-serif",
    transition: "background .4s, color .4s",
  };

  return (
    <div className="root" style={rootStyle}>
      {view === "home" && (
        <figure className="hero-section__background">
          <div
            className="hero-section__graphic"
            role="img"
            aria-label="N Seoul Tower on Namsan, seen from the street, drawn in dots"
          />
          <figcaption className="scene-caption">Namsan, Seoul</figcaption>
        </figure>
      )}
      {view === "contact" && (
        <figure className="contact-section__background">
          <div
            className="contact-section__graphic"
            role="img"
            aria-label="Camels walking along the beach at sunset in Broome, drawn in dots"
          />
          <figcaption className="scene-caption">Broome, WA</figcaption>
        </figure>
      )}

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: "1040px",
          margin: "0 auto",
          padding: "24px clamp(20px, 5vw, 64px) 96px",
        }}
      >
        <header
          data-top=""
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px 24px",
            flexWrap: "wrap",
            paddingBottom: "8px",
          }}
        >
          <button
            className="navbtn"
            style={{ color: "var(--fg)", fontWeight: 600 }}
            onClick={() => go("home")}
          >
            Sangin Yoon
          </button>
          <nav aria-label="Sections" className="topnav">
            <button
              className={"navbtn" + cur("home")}
              onClick={() => go("home")}
            >
              Home
            </button>
            {SECTIONS.map(({ id, label }) => (
              <button
                key={id}
                className={"navbtn" + cur(id)}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}
          </nav>
        </header>

        <main className={"page-transition " + (leaving ? "page-transition--leaving" : "")}>
          {view === "home" && <Home onOpen={go} />}
          {view === "identity" && <About h1Cls={h1Cls} />}
          {view === "resume" && <Resume h1Cls={h1Cls} />}
          {view === "artefacts" && <Projects h1Cls={h1Cls} />}
          {view === "reflections" && !post && (
            <NotesList
              h1Cls={h1Cls}
              tag={tag}
              onTag={setTag}
              onOpen={(id) => go("reflections", id)}
            />
          )}
          {view === "reflections" && post && noteIdx >= 0 && (
            <NotePost
              note={NOTES[noteIdx]}
              onBack={() => go("reflections")}
              onPrev={() => step(-1)}
              onNext={() => step(1)}
            />
          )}
          {view === "contact" && <Contact h1Cls={h1Cls} />}
        </main>

        {view !== "contact" && (
          <footer
            className="meta"
            style={{
              marginTop: "120px",
              paddingTop: "20px",
              borderTop: "1px solid var(--line)",
              display: "flex",
              justifyContent: "space-between",
              gap: "16px",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <span>© 2026 Sangin Yoon</span>
            <nav className="footer-links" aria-label="Contact links">
              <a href={"mailto:" + email}>{email}</a>
              <a
                href="https://github.com/Inie-y"
                target="_blank"
                rel="noopener"
              >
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
        )}
      </div>
    </div>
  );
}
