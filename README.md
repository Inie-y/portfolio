# Portfolio

Sangin Yoon's personal portfolio, a React + Vite single-page site.

**Live site: https://inie-y.github.io/portfolio/**

## Setup

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
```

## Structure

- `src/pages/` — Home, About, Resume, Projects, Notes, Contact
- `src/components/` — Header, Footer
- `src/data/notes.jsx` — Notes (reflections); add a note by adding an entry
- `src/css/` — `base.css` (shared styles), `header.css`, `footer.css`, and one file per page (`home`, `about`, `resume`, `projects`, `notes`, `contact`)
- `public/images/` — Organized by page/purpose

## Add a Note

Edit `src/data/notes.jsx` and add an entry to `entries`. The list is sorted by date (newest first), and the tag filter is built from the tags of all notes.

```jsx
{
  id: "p7",
  date: "2026-12-15",
  tags: ["tag"],
  title: "Title",
  body: (
    <>
      <p>Content...</p>
    </>
  ),
},
```

## Deployment

The site is deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Pages must be set to **Source: GitHub Actions** in the repository settings. The base path (`/portfolio/`) is set in `vite.config.js`.

## Preview

![Home Page](public/screenshots/home-desktop.png)
