import { NOTES } from "./data/notes.jsx";

// hash addresses, so static hosting (GitHub Pages) needs no server rewrites
const SLUGS = {
  home: "",
  identity: "about",
  resume: "resume",
  artefacts: "projects",
  reflections: "notes",
  contact: "contact",
};

export function hashFor(view, post) {
  if (view === "home") return "";
  return "#/" + SLUGS[view] + (post ? "/" + post : "");
}

export function navFromHash(hash) {
  const [slug, id] = hash.replace(/^#\/?/, "").split("/");
  const view = Object.keys(SLUGS).find((v) => SLUGS[v] === slug) || "home";
  const known = view === "reflections" && NOTES.some((n) => n.id === id);
  return { view, post: known ? id : null };
}
