# Design

## Context

See `proposal.md`. Vercel rejects serverless function paths containing spaces (`'Todo-List Backend/server.js'`). Because the backend deployment failed, the browser receives a non-CORS error response from Vercel when calling `/api/*`.

## Decisions

1. **Rename `Todo-List Backend/` -> `todo-list-backend/`**
   - Clean, permanent fix that avoids spaces in any Vercel serverless path.
   - Update `rootDirectory` of Vercel project `prj_V08nVdG7VJSJcuTaGjSKhNzUQMii` to `todo-list-backend`.
   - *Alternative considered*: Keep `Todo-List Backend` and use a wrapper at the repo root. Rejected because renaming is simpler and matches the Vercel project name.

2. **Explicit CORS middleware in `server.js`**
   - Configure `cors({ origin: true, credentials: true, methods: ['GET','POST','PUT','DELETE','OPTIONS'], allowedHeaders: ['Content-Type','Authorization'] })` and `app.options('*', cors())` (using Express 5-compatible regex or middleware rather than bare `'*'` string which throws in `path-to-regexp` v8).
   - Add `GET /` returning `{ status: 'ok' }` for quick live verification.

## Risks / Trade-offs

- **Express 5 wildcard route syntax** -> Avoid `app.options('*', ...)` in Express 5 (throws `PathError`). Rely on `app.use(cors(...))` before routes, which automatically intercepts and answers `OPTIONS` preflight requests.
