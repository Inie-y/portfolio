# Sangin Yoon — Portfolio

React + Vite single-page portfolio.

## Setup

```bash
npm install
npm run dev      
npm run build
```

## Structure

- `src/pages/` — Home, About, Resume, Projects, Notes, Contact
- `src/data/notes.jsx` — Add a note by adding an entry
- `src/css/` — base, home, layout, contact (organized, no !important)
- `public/images/` — Organized by page/purpose

## Add a Note

Edit `src/data/notes.jsx`:

```jsx
{
  id: "2026-12-15",
  title: "Title",
  content: "Content...",
  tags: ["tag"]
}
```

## Preview

![Home Page](public/screenshots/home-desktop.png)

## Customization

- Theme colors: `src/constants.js` → `THEMES`
- Typography: `src/css/base.css`
- Navigation: `src/constants.js` → `SECTIONS`
