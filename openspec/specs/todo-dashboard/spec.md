# todo-dashboard Specification

## Purpose

Provides authenticated users with private task management (CRUD, filtering, and summary counts) inside a modern, responsive dashboard interface.

## Requirements

### Requirement: Private per-user task CRUD
Authenticated users SHALL be able to create, read, update, toggle completion, delete a single task, and delete all of their own tasks via `/api/todos`. Users MUST NOT be able to read, modify, or delete another user's tasks.

#### Scenario: Create and fetch private tasks
- **WHEN** an authenticated user creates a task and fetches `/api/todos`
- **THEN** the task is saved with the user's ID and returned only to that user

#### Scenario: Isolation between users
- **WHEN** user B attempts to update or delete a task ID owned by user A
- **THEN** the server responds with `404` and leaves user A's task unchanged

### Requirement: Task filtering and summary stats
The dashboard SHALL display summary counts for Total, Active, and Completed tasks and allow filtering the visible task list by All, Active, or Completed.

#### Scenario: Filtering active tasks
- **WHEN** a user selects the Active filter
- **THEN** only incomplete tasks are displayed while the summary cards continue showing overall totals

### Requirement: Responsive dashboard UX and feedback
The dashboard SHALL present a wide, classic two-column layout on desktop viewports and stack cleanly on mobile viewports, show loading states during API calls, display error or success feedback, and require confirmation before deleting all tasks.

#### Scenario: Clear all confirmation
- **WHEN** a user clicks Clear All
- **THEN** a confirmation dialog appears and tasks are deleted only after confirmation

#### Scenario: Empty input validation
- **WHEN** a user tries to add or update a task with empty or whitespace-only text
- **THEN** the app prevents the API request and displays an inline validation message
