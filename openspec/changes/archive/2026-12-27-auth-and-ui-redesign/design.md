# Design

## Context

See `proposal.md` for motivation and scope. The backend (`Express 5` + `Mongoose 9` + `JWT` + `bcryptjs`) already contains half-built auth and user-scoped todo routes, while the frontend (`React 19` + `Vite 8` + `MUI v9` + `Axios`) still calls legacy unauthenticated `/todos` endpoints with custom CSS that conflicts with Vite's default `index.css`.

## Goals / Non-Goals

**Goals:**
- Fix all blocking backend bugs in `User`, `Todo`, `authControllers`, `todoControllers`, and `server.js`.
- Implement clean, persistent JWT auth in the frontend using `AuthContext`, an Axios client with interceptors, and `react-router-dom`.
- Build a cohesive, responsive dashboard and auth UI using the already-installed MUI v9 library and a custom theme.

**Non-Goals:**
- Refresh token rotation, OAuth/social login, or email verification.
- Real-time collaboration or sharing tasks between users.
- Changing the database engine away from MongoDB.

## Decisions

1. **Reuse existing backend JWT auth architecture**
   - Fix `User` schema (`password: String`, `username` field name, `email` unique index).
   - Export `todoModel` in `Todo.js` and import it in `todoControllers.js`.
   - Use `findOneAndUpdate` / `findOneAndDelete` with `{ _id: id, user: req.user.userId }` instead of `findByIdAnd*`.
   - Return `{ token, user: { id, username, email } }` on login so the frontend can greet the user without an extra `/me` call.
   - *Alternative considered*: Rewriting auth with cookies/sessions. Rejected because JWT + `Authorization: Bearer` is already wired into `authMiddleware.js` and works cleanly for a SPA on Vite dev server.

2. **MUI v9 with a classic editorial warm theme & wide layout**
   - Use `@mui/material` and `@mui/icons-material` (already installed) with a timeless, warm classic aesthetic:
     - Background: warm parchment `#f6f2ea`, cards: cream `#fffdf9`, subtle warm borders `#ddd5c7`.
     - Text: deep charcoal-espresso `#1f1d1a`, muted taupe `#6b645c`.
     - Primary accent: classic forest green `#2c4a3e` (dark `#1f362d`), warm amber `#b45309` for active/pending accents.
     - Typography: classic serif headings (`"Georgia", "Times New Roman", serif`) paired with clean sans-serif body text.
   - Widen `Container` from `maxWidth="md"` to `maxWidth="lg"` (1200px) in both `Navbar` and `Dashboard`.
   - Use a balanced 2-column desktop layout in `Dashboard` (left column ~35% for greeting, stacked stats, and task input; right column ~65% for filter bar and task cards), collapsing to a single column on mobile.
   - Use a wider split-card layout (`maxWidth: 880px`) on `Login` and `Signup` pages on desktop, showing branding/tagline on the left and the form on the right.
   - Remove Vite template CSS rules from `src/index.css` so they don't collide with MUI `CssBaseline`.
   - *Alternative considered*: Keeping the narrow single-column SaaS blue theme. Rejected because it felt too narrow and generic.

3. **Modular frontend structure**
   - `src/api/client.js`: Axios instance with base URL (`http://localhost:4000/api`), Bearer token request interceptor, and `401` response handler.
   - `src/context/AuthContext.jsx`: Auth state (`user`, `token`, `loading`), `login`, `register`, `logout` persisted to `localStorage`.
   - `src/components/ProtectedRoute.jsx`: Guards `/` and redirects unauthenticated users to `/login`.
   - `src/pages/Login.jsx`, `src/pages/Signup.jsx`, `src/pages/Dashboard.jsx`.
   - `src/components/Navbar.jsx`, `StatsCards.jsx`, `TaskInput.jsx`, `FilterBar.jsx`, `TaskList.jsx`, `TaskCard.jsx`, `ConfirmDialog.jsx`.

## Risks / Trade-offs

- **Legacy unauthenticated todos in local MongoDB** -> Existing documents without a `user` field will not match user-scoped queries. They can be safely left alone or cleared manually during local testing.
- **Token expiration handling** -> If a stored JWT expires (`1d`), the Axios response interceptor catches `401`, clears `localStorage`, and redirects to `/login`.
- **Hardcoded API URL** -> Use `import.meta.env.VITE_API_URL || "http://localhost:4000/api"` so local dev works out of the box and deployment can override it.
