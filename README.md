# Workmate Frontend (React + Vite)

Modern UI for Todos / Notes / Reminders with JWT auth, email verification, i18n, and a Typora‑like Markdown editor.

—

## Features

- Auth flows
  - Password login, register with email verification, email‑code login
  - Top‑center toast feedback (react‑hot‑toast)
- Core pages
  - Todos: add, toggle, delete, filters (All/Open/Done)
  - Notes: fullscreen‑ish split view — left WYSIWYG editor, right live preview
    - JetBrains Mono font, dark theme, code highlighting
    - Export current note as `.md`
    - History drawer: load or delete past notes
  - Reminders: add with calendar/time picker, filter (All/Upcoming/Due/Sent), delete
- i18n (English/中文)
  - Language pill switch in the top bar; all UI strings and toasts switch instantly
- DX
  - Vite dev server with optional proxy to backend

## Tech Stack

- React 18, React Router 6
- Vite 5
- react‑hot‑toast (toasts)
- Toast UI Editor (WYSIWYG Markdown)
- react‑markdown + remark‑gfm + rehype‑highlight (preview)

## Getting Started

```bash
cd fronted

# Install deps
npm install

# Dev server (http://localhost:3000)
npm run dev

# Build / Preview
npm run build
npm run preview
```

## Backend Connection

- By default, Vite runs a dev proxy for `/api` to `http://localhost:8080`.
- To directly hit the backend (bypassing the proxy), set an absolute base URL:

Create `fronted/.env.local`:

```
VITE_API_BASE_URL=http://localhost:8080
```

Notes
- When `VITE_API_BASE_URL` is an absolute URL, the proxy is disabled automatically.
- If not set (or relative), the dev proxy stays enabled.

## Environment Summary

- `VITE_API_BASE_URL` — absolute API base (optional in dev; recommended in production)

## UI Notes

- Font: JetBrains Mono across the app
- Toasts: top‑center, themed to match the dark palette
- Notes page: wide container (1200px), editor toolbar hidden for a clean, immersive feel

## Scripts

- `npm run dev` — start Vite dev server
- `npm run build` — build production assets
- `npm run preview` — preview built site

## Troubleshooting

- No API responses in dev:
  - Ensure backend is running on `:8080` (proxy) or set `VITE_API_BASE_URL` and restart dev server
- Email code not sending:
  - Check backend SMTP config and cooldown (60s) / expiry (10 min); frontend shows error details

## License

See repository root for license information.

