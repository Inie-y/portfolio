import { useCallback, useEffect, useRef, useState } from "react";
import { THEMES } from "./constants.js";
import { NOTES } from "./data/notes.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Resume from "./pages/Resume.jsx";
import Projects from "./pages/Projects.jsx";
import { NotesList, NotePost } from "./pages/Notes.jsx";
import Contact from "./pages/Contact.jsx";
import { hashFor, navFromHash } from "./routes.js";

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

export default function App({ theme = "auto" }) {
  // view: 'home' | 'identity' | 'resume' | 'artefacts' | 'reflections' | 'contact'
  const [nav, setNav] = useState(() => navFromHash(window.location.hash));
  const [leaving, setLeaving] = useState(false);
  const [flew, setFlew] = useState(false); // false until the first page change: lets the page heading fade in once
  const [tag, setTag] = useState("all");
  const timer = useRef(null);
  const sysDark = useSystemDark();

  useEffect(() => () => clearTimeout(timer.current), []);

  // browser back/forward and hand-edited addresses
  useEffect(() => {
    const onPop = () => {
      clearTimeout(timer.current);
      setNav(navFromHash(window.location.hash));
      setFlew(true);
      setLeaving(false);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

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
        const { pathname, search } = window.location;
        window.history.pushState(null, "", pathname + search + hashFor(view, post));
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

  const rootStyle = {
    "--bg": t.bg,
    "--fg": t.fg,
    "--muted": t.muted,
    "--line": t.line,
    "--codebg": t.codebg,
    "--codekey": t.codekey,
    "--blur": "0px",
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
        </figure>
      )}
      {view === "reflections" && !post && (
        <figure className="notes-section__background">
          <div
            className="notes-section__graphic"
            role="img"
            aria-label="The 63 Building on Yeouido, seen across the Han River, drawn in dots"
          />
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

      <div className="page-container">
        {/* home has its own section links in the hero */}
        {view !== "home" && <Header view={view} onNavigate={go} />}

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

        {view !== "contact" && <Footer showProfile={view === "home"} />}
      </div>
    </div>
  );
}
