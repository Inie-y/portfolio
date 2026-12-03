import { SECTIONS } from "../constants.js";

export default function Header({ view, onNavigate }) {
  const cur = (id) => (view === id ? " navbtn--current" : "");

  return (
    <header data-top="" className="site-header">
      <button
        className={"navbtn navbtn--brand" + (view === "home" ? " navbtn--hidden" : "")}
        onClick={() => onNavigate("home")}
      >
        Sangin Yoon
      </button>
      <nav aria-label="Sections" className="topnav">
        <button
          className={"navbtn" + cur("home")}
          onClick={() => onNavigate("home")}
        >
          Home
        </button>
        {SECTIONS.map(({ id, label }) => (
          <button
            key={id}
            className={"navbtn" + cur(id)}
            onClick={() => onNavigate(id)}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}
