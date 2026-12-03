import { useFocusGroup } from "../hooks.js";
import { NOTES, TAGS } from "../data/notes.jsx";

const rowTitle = {
  fontFamily: "'Pretendard', system-ui, sans-serif",
  fontWeight: 600,
  fontSize: "clamp(20px, 2vw, 26px)",
  letterSpacing: "-0.015em",
  lineHeight: 1.25,
};

export function NotesList({ h1Cls, tag, onTag, onOpen }) {
  const g = useFocusGroup();
  const count = (t) => NOTES.filter((n) => n.tags.includes(t)).length;

  return (
    <div
      style={{
        paddingTop: "72px",
        display: "flex",
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <h1 eyebrow="Reflections" h1Cls={h1Cls}>
        Notes
      </h1>

      <nav aria-label="Filter by tag" className="tag-list rise-animation">
        <button
          className={"tag-list__item " + (tag === "all" ? "tag-list__item--active" : "")}
          onClick={() => onTag("all")}
        >
          All<sup>{NOTES.length}</sup>
        </button>
        {TAGS.map((t) => (
          <button
            key={t}
            className={"tag-list__item " + (tag === t ? "tag-list__item--active" : "")}
            onClick={() => onTag(t)}
          >
            #{t}
            <sup>{count(t)}</sup>
          </button>
        ))}
      </nav>

      <div
        className="item-list rise-animation"
        style={{ borderBottom: "1px solid var(--line)" }}
      >
        {NOTES.map((n) => {
          const hidden = tag !== "all" && !n.tags.includes(tag);
          const state = g.cls(n.id);
          return (
            <button
              key={n.id}
              className={`index-item item-list__item item-list__item${state}${hidden ? " item-list__item--hidden" : ""}`}
              {...g.pointer(n.id)}
              onFocus={g.focus(n.id).onFocus}
              onClick={() => (g.cur === n.id ? onOpen(n.id) : g.set(n.id))}
            >
              <span style={rowTitle}>{n.title}</span>
              <span className="meta opt">{n.date}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function NotePost({ note, onBack, onPrev, onNext }) {
  return (
    <article
      style={{
        paddingTop: "56px",
        display: "flex",
        flexDirection: "column",
        gap: "36px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        <button className="textbtn" onClick={onBack}>
          ← All reflections
        </button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <header
          style={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <p className="meta">
            {note.date} ·{" "}
            <span className="tag-list__label">
              {note.tags.map((t) => "#" + t).join(" ")}
            </span>
          </p>
          <h1
            className="rise-animation"
          >
            {note.title}
          </h1>
        </header>
        <div className="prose rise-animation">{note.body}</div>
      </div>

      <nav
        aria-label="More reflections"
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: "16px",
          flexWrap: "wrap",
          paddingTop: "16px",
          borderTop: "1px solid var(--line)",
        }}
      >
        <button className="textbtn" onClick={onPrev}>
          ← Previous
        </button>
        <button className="textbtn" onClick={onNext}>
          Next →
        </button>
      </nav>
    </article>
  );
}
