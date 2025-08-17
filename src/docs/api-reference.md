# API Reference

This document provides a comprehensive reference for the API endpoints available in the Enterprise Project Management Application.

## Authorization

- The API uses OAuth 2.0 for authentication.
- Obtain an access token by following the OAuth 2.0 authorization code flow.

## Error Handling

- All API responses include a status code and message.
- Common error codes include:
  - 400 Bad Request: Invalid request parameters.
  - 401 Unauthorized: Authentication required.
  - 403 Forbidden: Insufficient permissions.
  - 404 Not Found: Resource not found.
  - 500 Internal Server Error: Server error.

## Logging

- API request and response logs are maintained for auditing and debugging purposes.
- Logs include request timestamp, endpoint, response status, and execution time.

## Endpoint Details

### Projects

- **GET /api/projects**: Retrieves a list of projects.
  - **Parameters**: None
  - **Response**: Array of project objects

- **POST /api/projects**: Creates a new project.
  - **Parameters**: Project object in request body
  - **Response**: Created project object

- **GET /api/projects/{id}**: Retrieves a specific project.
  - **Parameters**: Project ID in URL path
  - **Response**: Project object

- **PUT /api/projects/{id}**: Updates a specific project.
  - **Parameters**: Project ID in URL path, updated project object in request body
  - **Response**: Updated project object

- **DELETE /api/projects/{id}**: Deletes a specific project.
  - **Parameters**: Project ID in URL path
  - **Response**: No content

### Tasks

- **GET /api/tasks**: Retrieves a list of tasks.
  - **Parameters**: None
  - **Response**: Array of task objects

- **POST /api/tasks**: Creates a new task.
  - **Parameters**: Task object in request body
  - **Response**: Created task object

- **GET /api/tasks/{id}**: Retrieves a specific task.
  - **Parameters**: Task ID in URL path
  - **Response**: Task object

- **PUT /api/tasks/{id}**: Updates a specific task.
  - **Parameters**: Task ID in URL path, updated task object in request body
  - **Response**: Updated task object

- **DELETE /api/tasks/{id}**: Deletes a specific task.
  - **Parameters**: Task ID in URL path
  - **Response**: No content

### Time Entries

- **POST /api/time-entries**: Logs time for a task.
  - **Parameters**: Time entry object in request body
  - **Response**: Created time entry object

- **GET /api/time-entries**: Retrieves time entries.
  - **Parameters**: None
  - **Response**: Array of time entry objects