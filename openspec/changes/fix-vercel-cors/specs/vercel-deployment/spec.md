# Spec Delta

## Purpose

Ensures the Express backend deploys cleanly as a Vercel Serverless Function without invalid function name errors and responds with proper CORS headers to browser requests from the deployed frontend.

## ADDED Requirements

### Requirement: Valid Vercel serverless function name
The backend Vercel project MUST deploy from a path containing no spaces so Vercel builds and serves the serverless function without `invalid_function_name` errors.

#### Scenario: Backend deployment succeeds
- **WHEN** the backend project is deployed on Vercel from the `main` branch
- **THEN** the deployment reaches `READY` state with no `invalid_function_name` error

### Requirement: CORS and preflight headers for API requests
The backend API SHALL include `Access-Control-Allow-Origin` and respond to `OPTIONS` preflight requests for the deployed frontend origins and local development origin.

#### Scenario: Browser preflight request
- **WHEN** the frontend sends an `OPTIONS` preflight request with `Authorization` and `Content-Type` headers
- **THEN** the backend responds with `200`/`204` and the required CORS headers allowing the frontend origin

#### Scenario: API request from deployed frontend
- **WHEN** `https://todo-list-frontend-gold.vercel.app` sends a `POST /api/auth/login` or `GET /api/todos` request
- **THEN** the response includes `Access-Control-Allow-Origin` and is not blocked by the browser
