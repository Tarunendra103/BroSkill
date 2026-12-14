# broskill website

React + Vite. Dark green, mint accent, Funnel Display + Funnel Sans.

## Run it
```
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production files in dist/
```

## Where to edit
- `src/data.js`: all text. Contact details, team, projects, services, process steps.
  - `projects`: `kind: 'build'` = made by the team, `kind: 'concept'` = sample job. Add real client work at the top.
  - New project mockups go in `src/components/Mockups.jsx` (add one and map it by the project id).
- `src/components/ZoomHero.jsx`: the zoom-through opening.
- `src/tokens.css`: colours, fonts, spacing, motion.
- `src/index.css`: layout and component styles.
- `src/components/BrowserWindow.jsx`: the scroll-driven browser window.

## Contact form
The form checks the fields and shows a confirmation, but doesn't send anywhere yet.
Hook it up in `Contact()` in `src/App.jsx` (look for the TODO): Formspree, a Zapier webhook to a Google Sheet, or your own API.
