# Sangin Yoon — Portfolio

Plain React (Vite) single-page site.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

- `src/App.jsx` — layout, page switching (with the fade), theme
- `src/pages/` — Home, About, Resume, Projects, Notes, Contact
- `src/data/notes.jsx` — the note posts (add a post by adding an entry)
- `src/css/` — styles (unchanged from the original design)
- `public/` — images and the résumé PDF, served from `/`
- `_legacy/` — the old `_runtime` / `Main.dc.html` version, kept for reference. Safe to delete.
