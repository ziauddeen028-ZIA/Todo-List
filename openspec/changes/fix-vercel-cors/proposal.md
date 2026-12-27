# Proposal

## Why

The deployed frontend at `https://todo-list-frontend-gold.vercel.app` reports a browser CORS error (`No 'Access-Control-Allow-Origin' header is present on the requested resource`) when calling the backend API. Investigation of Vercel deployment `dpl_BS7Z9gmcS6rXo3Beu6dQ5hAtPUQS` revealed the backend is in `ERROR` state with `invalid_function_name`:

> `A Serverless Function has an invalid name: "'Todo-List Backend/server.js'". They must be less than 128 characters long and must not contain any space.`

Because the backend function never deployed, requests hit Vercel's error response (no CORS headers). In addition, explicitly configuring CORS headers and `OPTIONS` preflight handling prevents future CORS issues on Vercel serverless.

## What Changes

- Rename `Todo-List Backend` directory to `todo-list-backend` (no spaces) OR add a space-free serverless entrypoint in `vercel.json` / rename the project directory so Vercel's function name contains no spaces.
- Update the Vercel `todo-list-backend` project `rootDirectory` to match the space-free directory name.
- Explicitly configure `cors` options in `server.js` (allowing the deployed frontend origins, local dev origin, standard methods, and `Content-Type` / `Authorization` headers) and handle `OPTIONS` preflight requests.
- Add a lightweight health check route (`GET /`) so the deployed backend can be verified directly.
- Push to GitHub and redeploy `todo-list-backend` on Vercel.

## Capabilities

### New Capabilities
- `vercel-deployment`: Space-free serverless backend deployment on Vercel with explicit CORS and preflight handling for the deployed frontend.

### Modified Capabilities
<!-- No existing requirement changes. -->

## Impact

- **Backend**: `Todo-List Backend/` (renamed to `todo-list-backend/`), `server.js`, `vercel.json`.
- **Vercel**: Update `rootDirectory` on project `todo-list-backend` (`prj_V08nVdG7VJSJcuTaGjSKhNzUQMii`) and redeploy.
- **GitHub**: Commit and push rename + CORS fix to `main`.
