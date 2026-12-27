# Proposal

## Why

The web application currently uses Vite's default favicon and a generic Material UI icon (`TaskAltIcon`) as the brand mark in the navbar and auth pages. Replacing them with the custom TaskFlow brand image gives the app a cohesive, recognizable identity across browser tabs, the dashboard navbar, and the Login/Signup pages.

## What Changes

- Add the uploaded TaskFlow image into `Todo-List Frontend/public/taskflow-logo.jpg` (and/or `src/assets/taskflow-logo.jpg`).
- Update `Todo-List Frontend/index.html` to set `<title>TaskFlow — Todo List App</title>` and reference the TaskFlow image as the favicon (`<link rel="icon" ...>`).
- Replace the placeholder `TaskAltIcon` box in `Navbar.jsx`, `Login.jsx`, and `Signup.jsx` with the TaskFlow logo image.
- Rebuild and push to GitHub so Vercel automatically redeploys the frontend with the new branding.

## Capabilities

### New Capabilities
- `branding`: Custom TaskFlow favicon, page title, and brand logo across the navbar and authentication pages.

### Modified Capabilities
<!-- No existing requirement changes. -->

## Impact

- **Frontend**: `public/taskflow-logo.jpg`, `index.html`, `src/components/Navbar.jsx`, `src/pages/Login.jsx`, `src/pages/Signup.jsx`.
- **Deployment**: Commit & push to `main` triggers automatic Vercel frontend redeployment.
