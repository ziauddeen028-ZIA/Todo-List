# Spec Delta

## Purpose

Gives the TaskFlow web application a consistent visual identity using the custom brand logo in the browser tab favicon, dashboard navigation bar, and authentication pages.

## ADDED Requirements

### Requirement: Custom favicon and page title
The application's HTML document SHALL display `TaskFlow — Todo List App` as the page title and use the TaskFlow brand image as the favicon.

#### Scenario: Browser tab branding
- **WHEN** a user opens any route in the application
- **THEN** the browser tab displays the TaskFlow favicon and updated title

### Requirement: Custom logo in navigation and auth pages
The dashboard navbar, login page, and signup page SHALL render the TaskFlow logo image in place of the generic placeholder icon.

#### Scenario: Logo renders on navbar and auth screens
- **WHEN** a user views `/`, `/login`, or `/signup`
- **THEN** the TaskFlow logo image is visibly rendered with proper rounded framing and no broken image link
