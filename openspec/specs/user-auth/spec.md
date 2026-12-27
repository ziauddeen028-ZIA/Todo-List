# user-auth Specification

## Purpose

Provides secure user registration, login, logout, session persistence, and route protection so each user can authenticate and access only their own private tasks.

## Requirements

### Requirement: User registration
The system SHALL allow a new user to register with a username, unique email address, and password. Passwords MUST be hashed before storage. Duplicate email registrations MUST be rejected with a `409` conflict response.

#### Scenario: Successful registration
- **WHEN** a user submits a valid username, unused email, and password to `POST /api/auth/register`
- **THEN** the system creates the user with a hashed password and returns `201`

#### Scenario: Duplicate email registration
- **WHEN** a user submits an email that already exists
- **THEN** the system rejects the request with status `409` and does not create a duplicate account

### Requirement: User login and JWT issuance
The system SHALL authenticate users via email and password at `POST /api/auth/login` and return a signed JWT token along with basic user information (`id`, `username`, `email`). Invalid credentials MUST be rejected with `401`.

#### Scenario: Successful login
- **WHEN** a user submits valid email and password credentials
- **THEN** the system returns a signed JWT token and the user's `id`, `username`, and `email`

#### Scenario: Invalid credentials
- **WHEN** a user submits an unregistered email or wrong password
- **THEN** the system returns status `401` with an error message and no token

### Requirement: Protected backend API routes
All endpoints under `/api/todos` MUST require a valid `Authorization: Bearer <token>` header. Requests without a valid token MUST be rejected with `401` or `403`.

#### Scenario: Missing or invalid token
- **WHEN** a client requests any `/api/todos` endpoint without a valid Bearer JWT
- **THEN** the server rejects the request and does not return or modify any task data

### Requirement: Protected frontend routes and session persistence
The frontend MUST redirect unauthenticated visitors from `/` to `/login`, persist the authenticated session across page reloads, and allow users to log out cleanly.

#### Scenario: Unauthenticated access to dashboard
- **WHEN** an unauthenticated user navigates to `/`
- **THEN** the app redirects them to `/login`

#### Scenario: User logs out
- **WHEN** an authenticated user clicks Logout
- **THEN** the app clears the stored token and user session and redirects to `/login`
