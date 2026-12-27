# Tasks

## 1. Fix Function Name & CORS Configuration

- [ ] 1.1 Rename `Todo-List Backend/` to `todo-list-backend/` so the Vercel serverless function path has no spaces
- [ ] 1.2 Update `todo-list-backend/server.js` with explicit Express 5-compatible `cors(...)` configuration and a `GET /` health check route
- [ ] 1.3 Update `vercel.json` if needed inside `todo-list-backend/`

## 2. Deploy & Verify

- [ ] 2.1 Update Vercel project `todo-list-backend` `rootDirectory` to `todo-list-backend`
- [ ] 2.2 Commit and push changes to GitHub (`main`)
- [ ] 2.3 Redeploy `todo-list-backend` on Vercel and verify deployment reaches `READY` state
- [ ] 2.4 Verify `GET /` returns `200` and CORS headers are present on `/api/auth/login`
