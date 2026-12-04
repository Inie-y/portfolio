import { useFocusGroup } from "../hooks.js";
import { NOTES, TAGS } from "../data/notes.jsx";

export function NotesList({ h1Cls, tag, onTag, onOpen }) {
  const g = useFocusGroup();
  const count = (t) => NOTES.filter((n) => n.tags.includes(t)).length;

  return (
    <div className="notes-page">
      {/* inside the page, so the drawing ends at the footer line */}
      <figure className="notes-section__background">
        <div
          className="notes-section__graphic"
          role="img"
          aria-label="The 63 Building on Yeouido, seen across the Han River, drawn in dots"
        />
      </figure>
      <p className="scene-caption">Yeouido, Seoul</p>
      <header className="page-header">
        <h1 className={h1Cls}>Notes</h1>
      </header>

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

      <div className="item-list note-list rise-animation">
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
              <span className="index-item__title">{n.title}</span>
              <span className="meta index-item__date">{n.date}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function NotePost({ note, onBack, onPrev, onNext }) {
  return (
    <article className="note-post">
      <div className="note-post__top">
        <button className="textbtn" onClick={onBack}>
          ← All reflections
        </button>
      </div>

      <div className="note-post__content">
        <header className="note-post__header">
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

      <nav aria-label="More reflections" className="note-post__nav">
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
