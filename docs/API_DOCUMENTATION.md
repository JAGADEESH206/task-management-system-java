# Task Management System - API Documentation

## Overview

This document provides comprehensive API documentation for the Task Management System backend REST API.

## Base URL

```
http://localhost:8080/api
```

## Authentication

Currently, authentication is disabled for development purposes. In a production environment, JWT tokens would be required for all API endpoints.

## Endpoints

### 1. Get All Tasks

**Endpoint:** `GET /tasks`

**Description:** Retrieve all tasks ordered by creation date (newest first).

**Response:**
```json
[
  {
    "id": 1,
    "title": "Complete Spring Boot Project",
    "description": "Finish building the full-stack task management application",
    "dueDate": "2026-12-25",
    "priority": "HIGH",
    "status": "IN_PROGRESS",
    "createdAt": "2026-12-20T10:00:00",
    "updatedAt": "2026-12-20T10:00:00"
  }
]
```

---

### 2. Get Task by ID

**Endpoint:** `GET /tasks/{id}`

**Description:** Retrieve a specific task by its ID.

**Parameters:**
- `id` (path): The unique identifier of the task

**Response:**
```json
{
  "id": 1,
  "title": "Task Title",
  "description": "Task description",
  "dueDate": "2026-12-25",
  "priority": "HIGH",
  "status": "PENDING",
  "createdAt": "2026-12-20T10:00:00",
  "updatedAt": "2026-12-20T10:00:00"
}
```

**Error Responses:**
- `404 Not Found`: Task with given ID does not exist

---

### 3. Create a New Task

**Endpoint:** `POST /tasks`

**Description:** Create a new task.

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description (optional)",
  "dueDate": "2026-12-25",
  "priority": "HIGH",
  "status": "PENDING"
}
```

**Required Fields:**
- `title`: Task title
- `dueDate`: Due date in YYYY-MM-DD format
- `priority`: One of LOW, MEDIUM, HIGH, CRITICAL

**Optional Fields:**
- `description`: Task description
- `status`: Defaults to PENDING if not provided

**Response:**
- `201 Created`: Task created successfully
- `400 Bad Request`: Validation error

---

### 4. Update a Task

**Endpoint:** `PUT /tasks/{id}`

**Description:** Update an existing task.

**Parameters:**
- `id` (path): The unique identifier of the task

**Request Body:**
```json
{
  "title": "Updated Task",
  "description": "Updated description",
  "dueDate": "2026-12-28",
  "priority": "MEDIUM",
  "status": "IN_PROGRESS"
}
```

**Response:**
- `200 OK`: Task updated successfully
- `404 Not Found`: Task with given ID does not exist

---

### 5. Delete a Task

**Endpoint:** `DELETE /tasks/{id}`

**Description:** Delete a task by its ID.

**Parameters:**
- `id` (path): The unique identifier of the task

**Response:**
- `204 No Content`: Task deleted successfully
- `404 Not Found`: Task with given ID does not exist

---

### 6. Search Tasks

**Endpoint:** `GET /tasks/search/{keyword}`

**Description:** Search tasks by title or description.

**Parameters:**
- `keyword` (path): Search keyword

**Response:**
```json
[
  {
    "id": 1,
    "title": "Task matching keyword",
    "description": "...",
    "dueDate": "2026-12-25",
    "priority": "HIGH",
    "status": "PENDING",
    "createdAt": "2026-12-20T10:00:00",
    "updatedAt": "2026-12-20T10:00:00"
  }
]
```

---

### 7. Get Tasks by Status

**Endpoint:** `GET /tasks/status/{status}`

**Description:** Get all tasks with a specific status.

**Parameters:**
- `status` (path): One of PENDING, IN_PROGRESS, COMPLETED, OVERDUE

**Response:** Array of tasks with the specified status

---

### 8. Get Tasks by Priority

**Endpoint:** `GET /tasks/priority/{priority}`

**Description:** Get all tasks with a specific priority.

**Parameters:**
- `priority` (path): One of LOW, MEDIUM, HIGH, CRITICAL

**Response:** Array of tasks with the specified priority

---

### 9. Get Overdue Tasks

**Endpoint:** `GET /tasks/overdue`

**Description:** Get all tasks that are past their due date and not completed.

**Response:** Array of overdue tasks

---

### 10. Get Task Statistics

**Endpoint:** `GET /tasks/statistics`

**Description:** Get summary statistics about tasks.

**Response:**
```json
{
  "totalTasks": 10,
  "completedTasks": 5,
  "pendingTasks": 3,
  "overdueTasks": 2,
  "completionRate": 50.0
}
```

---

### 11. Mark Task as Completed

**Endpoint:** `PATCH /tasks/{id}/complete`

**Description:** Mark a task as completed.

**Parameters:**
- `id` (path): The unique identifier of the task

**Response:**
- `200 OK`: Task marked as completed
- `404 Not Found`: Task with given ID does not exist

---

### 12. Mark Task as In Progress

**Endpoint:** `PATCH /tasks/{id}/in-progress`

**Description:** Mark a task as in progress.

**Parameters:**
- `id` (path): The unique identifier of the task

**Response:**
- `200 OK`: Task marked as in progress
- `404 Not Found`: Task with given ID does not exist

## Error Responses

### Common Error Format

```json
{
  "timestamp": "2026-12-20T10:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Task with id 999 not found",
  "path": "/api/tasks/999"
}
```

### HTTP Status Codes

| Code | Description |
|------|-------------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 204 | No Content - Resource deleted successfully |
| 400 | Bad Request - Invalid input data |
| 404 | Not Found - Resource not found |
| 500 | Internal Server Error - Server error |

## Data Models

### Task Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | Long | auto | Unique identifier |
| title | String | Yes | Task title |
| description | String | No | Task description |
| dueDate | String | Yes | Due date (YYYY-MM-DD) |
| priority | Enum | Yes | LOW, MEDIUM, HIGH, CRITICAL |
| status | Enum | Yes | PENDING, IN_PROGRESS, COMPLETED, OVERDUE |
| createdAt | String | auto | Creation timestamp |
| updatedAt | String | auto | Last update timestamp |

## Examples with cURL

### Get all tasks
```bash
curl -X GET http://localhost:8080/api/tasks
```

### Create a new task
```bash
curl -X POST http://localhost:8080/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "dueDate": "2026-12-25",
    "priority": "HIGH"
  }'
```

### Update a task
```bash
curl -X PUT http://localhost:8080/api/tasks/1 \
  -H 'Content-Type: application/json' \
  -d '{
    "title": "Updated Task",
    "description": "Updated description",
    "dueDate": "2026-12-28",
    "priority": "MEDIUM",
    "status": "IN_PROGRESS"
  }'
```

### Delete a task
```bash
curl -X DELETE http://localhost:8080/api/tasks/1
```

## Database Configuration

The application uses H2 in-memory database by default.

### H2 Console
Access the H2 console at: http://localhost:8080/h2-console

Configuration:
- JDBC URL: `jdbc:h2:mem:taskdb`
- Username: `sa`
- Password: (empty)

## Running the Application

### Using Maven
```bash
cd backend
mvn spring-boot:run
```

### Using JAR file
```bash
cd backend
java -jar target/task-management-system-1.0.0.jar
```

### Using Windows batch file
Double-click `run-backend.bat` or `run-backend.cmd`