# API Endpoints Documentation

## Project Endpoints

### GET /api/projects
- Retrieves a list of projects
- **Response:** 200 OK, returns an array of projects

### POST /api/projects
- Creates a new project
- **Request Body:**
  ```json
  {
    "projectName": "string",
    "description": "string",
    "startDate": "YYYY-MM-DD",
    "endDate": "YYYY-MM-DD",
    "ownerId": "integer"
  }
  ```
- **Response:** 201 Created

### GET /api/projects/{id}
- Retrieves details of a specific project
- **Response:** 200 OK, returns a project object

### PUT /api/projects/{id}
- Updates a specific project
- **Request Body:**
  ```json
  {
    "projectName": "string",
    "description": "string",
    "startDate": "YYYY-MM-DD",
    "endDate": "YYYY-MM-DD"
  }
  ```
- **Response:** 200 OK

### DELETE /api/projects/{id}
- Deletes a specific project
- **Response:** 204 No Content

## Task Endpoints

### GET /api/tasks
- Retrieves a list of tasks
- **Response:** 200 OK, returns an array of tasks

### POST /api/tasks
- Creates a new task
- **Request Body:**
  ```json
  {
    "taskName": "string",
    "description": "string",
    "status": "string",
    "priority": "string",
    "projectId": "integer",
    "assigneeId": "integer"
  }
  ```
- **Response:** 201 Created

### GET /api/tasks/{id}
- Retrieves details of a specific task
- **Response:** 200 OK, returns a task object

### PUT /api/tasks/{id}
- Updates a specific task
- **Request Body:**
  ```json
  {
    "taskName": "string",
    "description": "string",
    "status": "string",
    "priority": "string"
  }
  ```
- **Response:** 200 OK

### DELETE /api/tasks/{id}
- Deletes a specific task
- **Response:** 204 No Content

## Time Entry Endpoints

### POST /api/time-entries
- Logs time for a task
- **Request Body:**
  ```json
  {
    "taskId": "integer",
    "userId": "integer",
    "timeSpent": "decimal",
    "date": "YYYY-MM-DD"
  }
  ```
- **Response:** 201 Created

### GET /api/time-entries
- Retrieves time entries
- **Response:** 200 OK, returns an array of time entries