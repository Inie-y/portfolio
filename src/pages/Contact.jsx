import { useFocusGroup } from "../hooks.js";

const LINKS = [
  { id: "l1", label: "inie.yoon86@gmail.com", href: "mailto:inie.yoon86@gmail.com" },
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
    <div className="contact-section">
      <div className="contact-section__intro">
        <h1
          className={h1Cls}
        >
          Contact
        </h1>
        <ul
          className="item-list contact-section__list rise-animation"
        >
          {LINKS.map(({ id, label, href, external }) => {
            const state = g.cls(id);
            return (
            <li
              key={id}
              className={`item-list__item item-list__item${state} contact-section__item`}
              {...g.pointer(id)}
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
                <span className="emphasis contact-section__label">
                  {label}
                </span>
              )}
            </li>
            );
          })}
        </ul>
      </div>
      <div
        className={"moon-graphic--dark " + (g.cur ? "moon-graphic--visible" : "")}
        role="img"
        aria-label="The full moon over Roebuck Bay, Broome, with its staircase reflection, drawn in dots"
      />
    </div>
  );
}
