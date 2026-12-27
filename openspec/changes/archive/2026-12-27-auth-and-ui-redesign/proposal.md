# Proposal

## Why

The Todo-List application currently exposes a single unauthenticated frontend pointed at deprecated `/todos` endpoints, while the backend already contains a partially built JWT authentication system with blocking bugs. Adding working multi-user authentication and a modern, responsive MUI-based dashboard will let each user manage private tasks securely with a clean, professional experience on both desktop and mobile.

## What Changes

- **Backend Authentication & Private Tasks (Bug Fixes & Hardening)**:
  - Fix `User` schema (`password: String`, consistent `username` field, unique `email`).
  - Export `todoModel` from `Todo.js` and import it in `todoControllers.js`.
  - Fix Mongoose query methods (`findOneAndUpdate`, `findOneAndDelete`), error handling (`err` vs `error`), and `204` responses in `todoControllers.js`.
  - Fix `authControllers.js` duplicate check (by `email`), status codes (`409` conflict, `401` invalid credentials), and include basic user info (`id`, `username`, `email`) in login responses.
  - Centralize `dotenv` loading and read `PORT` / `MONGO_URI` from environment variables in `server.js`.
  - Remove unused backend dependencies (`bcrypt`, `router`) if no longer needed.
- **Frontend Authentication & Routing**:
  - Install `react-router-dom` and add `/login`, `/signup`, and protected `/` routes.
  - Add a centralized Axios client that attaches `Authorization: Bearer <token>` and handles `401` responses by clearing auth state and redirecting to `/login`.
  - Add `AuthContext` to manage `user`, `token`, `login`, `register`, and `logout` persisted in `localStorage`.
  - Add `ProtectedRoute` wrapper to guard the task dashboard.
- **UI/UX Redesign (Classic Editorial MUI v9)**:
  - Replace the monolithic `Todo.jsx` and conflicting Vite default `index.css` styles with a warm, classic editorial MUI v9 theme (parchment background, cream cards, serif headings, deep forest green accent) and modular components (`Navbar`, `StatsCards`, `TaskInput`, `FilterBar`, `TaskList`, `TaskCard`).
  - Add wide, classic split-card `/login` and `/signup` pages with validation and password visibility toggle.
  - Use a wide (`maxWidth="lg"`) 2-column desktop dashboard layout (left sidebar for greeting, stats, and task input; right main panel for filters and task list) with a user header/Logout button, confirmation dialog for Clear All, loading states, and toast feedback (`Snackbar`).
  - Ensure responsive layouts across desktop and mobile viewports.
- **BREAKING**: All task API endpoints are served under `/api/todos` and require a valid JWT `Bearer` token; unauthenticated requests to task endpoints are rejected.

## Capabilities

### New Capabilities
- `user-auth`: User registration (signup), login with JWT issuance, logout, authenticated session persistence, and route protection on both backend and frontend.
- `todo-dashboard`: Private per-user task CRUD, filtering (all, active, completed), summary stats, responsive MUI dashboard UI, confirmation dialogs, and feedback states.

### Modified Capabilities
<!-- No existing specs exist in openspec/specs/. -->

## Impact

- **Backend**: `server.js`, `models/User.js`, `models/Todo.js`, `controllers/authControllers.js`, `controllers/todoControllers.js`, `middleware/authMiddleware.js`, `package.json`.
- **Frontend**: `package.json` (add `react-router-dom`), `src/index.css`, `src/App.jsx`, `src/main.jsx`, `src/Todo.jsx` (replaced by modular components), new `src/api/`, `src/context/`, `src/pages/`, `src/components/`, and `src/theme.js`.
- **Database**: Local MongoDB (`mongodb://localhost:27017/todo`). Existing unauthenticated todo documents lack a required `user` reference and will not be visible under user-scoped queries.
