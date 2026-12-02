import { useFocusGroup } from "../hooks.js";

const LINKS = [
  { id: "l1", label: "Email", href: "mailto:inie.yoon86@gmail.com" },
  {
    id: "l2",
    label: "GitHub",
    href: "https://github.com/Inie-y",
    external: true,
  },
  {
    id: "l3",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/yoon-sangin-824aa7451",
    external: true,
  },
  { id: "l4", label: "Brisbane QLD, Australia" },
];

export default function Contact({ h1Cls }) {
  const g = useFocusGroup();

  return (
    <div className="ct">
      <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
        <h1
          className={h1Cls}
        >
          Contact
        </h1>
        <ul
          className="list rise"
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            borderBottom: "1px solid var(--line)",
          }}
        >
          {LINKS.map(({ id, label, href, external }) => (
            <li
              key={id}
              className={"fx " + g.cls(id)}
              {...g.pointer(id)}
              style={{ padding: "22px 0", borderTop: "1px solid var(--line)" }}
            >
              {href ? (
                <a
                  className="emphasis"
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener" } : {})}
                  onFocus={g.focus(id).onFocus}
                >
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ) : (
                <span className="emphasis" style={{ textDecoration: "none" }}>
                  {label}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={"dmoon " + (g.cur ? "on" : "")}
        role="img"
        aria-label="The full moon over Roebuck Bay, Broome, with its staircase reflection, drawn in dots"
      />
    </div>
  );
}
