# Tasks

## 1. Backend Auth & Todo Fixes

- [x] 1.1 Fix `Todo-List Backend/models/User.js` (`username` field name, `email` unique: true, `password: String`) and verify the schema matches `authControllers.js`
- [x] 1.2 Export `todoModel` in `Todo-List Backend/models/Todo.js` and import it in `Todo-List Backend/controllers/todoControllers.js`
- [x] 1.3 Fix `Todo-List Backend/controllers/todoControllers.js` (`error.message` in `getTodo`, `findOneAndUpdate` / `findOneAndDelete` scoped by `{ _id, user }`, and clean `204` responses without body)
- [x] 1.4 Fix `Todo-List Backend/controllers/authControllers.js` (duplicate check by `email`, `409` on conflict, `401` on invalid credentials, return `{ token, user: { id, username, email } }` on login)
- [x] 1.5 Centralize `dotenv.config()` and read `PORT` / `MONGO_URI` from `process.env` in `Todo-List Backend/server.js` (with local defaults) and verify the server starts cleanly

## 2. Frontend Setup, Auth State & Routing

- [x] 2.1 Install `react-router-dom` in `Todo-List Frontend` and verify `package.json` updates cleanly
- [x] 2.2 Create `src/api/client.js` Axios instance using `VITE_API_URL` (default `http://localhost:4000/api`) with Bearer token request interceptor and `401` logout/redirect handling
- [x] 2.3 Create `src/context/AuthContext.jsx` managing `user`, `token`, `login`, `register`, and `logout` persisted in `localStorage`
- [x] 2.4 Create `src/components/ProtectedRoute.jsx` and configure `/login`, `/signup`, and protected `/` routes in `src/App.jsx`

## 3. UI/UX Redesign (MUI v9)

- [x] 3.1 Create `src/theme.js`, wrap the app with `ThemeProvider` and `CssBaseline` in `src/main.jsx`, and clean up conflicting Vite default rules in `src/index.css`
- [x] 3.2 Build `src/pages/Login.jsx` and `src/pages/Signup.jsx` with clean centered card layouts, inline validation, password visibility toggle, and error feedback
- [x] 3.3 Build modular dashboard components (`Navbar`, `StatsCards`, `TaskInput`, `FilterBar`, `TaskList`, `TaskCard`, `ConfirmDialog`) using MUI v9
- [x] 3.4 Build `src/pages/Dashboard.jsx` connecting all components to `/api/todos` with loading states, `Snackbar` toasts, empty-input validation, and Clear All confirmation

## 4. Verification & Cleanup

- [x] 4.1 Run `npm run build` in `Todo-List Frontend` to verify there are no compile or bundling errors
- [ ] 4.2 Verify end-to-end flow: register a new user, login, create/edit/toggle/filter/delete tasks, confirm user isolation with a second account, logout, and verify `/` redirects to `/login`
## 5. Classic UI & Wide Layout Refinement

- [x] 5.1 Update `src/theme.js` and `src/index.css` with the classic warm palette (`#f6f2ea`, `#fffdf9`, `#ddd5c7`, `#2c4a3e` forest green) and serif heading typography
- [x] 5.2 Widen `Navbar.jsx` and `Dashboard.jsx` to `maxWidth="lg"` and refactor `Dashboard.jsx` into a balanced 2-column desktop layout (left sidebar for greeting, stats, and task input; right main panel for filters and task list)
- [x] 5.3 Update `src/pages/Login.jsx` and `src/pages/Signup.jsx` to a wider classic split-card layout (`maxWidth: 880px`) on desktop
- [x] 5.4 Run `npm run build` in `Todo-List Frontend` to verify the refined UI compiles cleanly
