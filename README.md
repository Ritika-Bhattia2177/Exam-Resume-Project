# ResumeFinal (Vite + React + Tailwind)

This project scaffold uses Vite, React, Tailwind CSS and React Router DOM.

Quick start

1. Install dependencies:

```
cd /home/sama/Desktop/RESUMEFINAL
npm install
```

2. Start dev server:

```
npm run dev
```

Files added

- `index.html` - Vite entry
- `package.json` - scripts & deps
- `vite.config.js` - Vite config with React plugin
- `tailwind.config.cjs` & `postcss.config.cjs` - Tailwind/PostCSS config
- `src/main.jsx` - React entry (wraps `App` in `BrowserRouter`)
- `src/App.jsx` - App with sample routes
- `src/index.css` - Tailwind directives
- `src/pages/*` - sample pages
- `src/components/*` - sample components

Notes

- Tailwind is pre-configured via `tailwind.config.cjs`. If you prefer to initialize Tailwind via the CLI, you can run `npx tailwindcss init -p` instead (not necessary here since config is included).

