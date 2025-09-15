# Task Manager API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a Bearer token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

## Rate Limiting
- **General API**: 100 requests per 15 minutes per IP
- **Authentication**: 5 requests per 15 minutes per IP
- **Task Operations**: 50 requests per 15 minutes per IP
- **File Uploads**: 10 requests per 15 minutes per IP

---

## Authentication Endpoints

### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "profileImageUrl": "https://example.com/image.jpg",
  "adminInviteToken": "optional-admin-token"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "member",
  "profileImageUrl": "https://example.com/image.jpg",
  "token": "jwt_token"
}
```

### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "member",
  "profileImageUrl": "https://example.com/image.jpg",
  "token": "jwt_token"
}
```

### Get User Profile
```http
GET /api/auth/profile
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "member",
  "profileImageUrl": "https://example.com/image.jpg"
}
```

### Update User Profile
```http
PUT /api/auth/profile
```

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "John Updated",
  "email": "john.updated@example.com",
  "password": "newpassword123"
}
```

### Upload Profile Image
```http
POST /api/auth/upload-image
```

**Headers:**
```
Content-Type: multipart/form-data
```

**Request Body:**
```
image: <file>
```

**Response:**
```json
{
  "imageUrl": "http://localhost:5000/uploads/filename.jpg"
}
```

---

## User Management Endpoints

### Get All Users (Admin Only)
```http
GET /api/users
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
[
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "member",
    "profileImageUrl": "https://example.com/image.jpg",
    "pendingTasks": 2,
    "inProgressTasks": 1,
    "completedTasks": 5
  }
]
```

### Get User by ID
```http
GET /api/users/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

### Delete User (Admin Only)
```http
DELETE /api/users/:id
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "message": "User deleted successfully"
}
```

---

## Task Management Endpoints

### Get All Tasks
```http
GET /api/tasks
```

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status` (optional): Filter by status (Pending, In Progress, Completed)

**Response:**
```json
{
  "tasks": [
    {
      "_id": "task_id",
      "title": "Task Title",
      "description": "Task Description",
      "priority": "High",
      "status": "In Progress",
      "dueDate": "2024-01-15T00:00:00.000Z",
      "assignedTo": [
        {
          "_id": "user_id",
          "name": "John Doe",
          "email": "john@example.com",
          "profileImageUrl": "https://example.com/image.jpg"
        }
      ],
      "createdBy": "creator_id",
      "attachments": ["file1.jpg", "file2.pdf"],
      "todoChecklist": [
        {
          "text": "Todo item 1",
          "completed": true,
          "completedAt": "2024-01-10T10:00:00.000Z",
          "estimatedTime": 30,
          "actualTime": 25
        }
      ],
      "progress": 50,
      "estimatedTime": 120,
      "actualTime": 60,
      "startedAt": "2024-01-10T09:00:00.000Z",
      "completedAt": null,
      "createdAt": "2024-01-10T08:00:00.000Z",
      "updatedAt": "2024-01-10T10:00:00.000Z",
      "completedTodoCount": 1
    }
  ],
  "statusSummary": {
    "all": 10,
    "pendingTasks": 3,
    "inProgressTasks": 4,
    "completedTasks": 3
  }
}
```

### Get Task by ID
```http
GET /api/tasks/:id
```

**Headers:**
```
Authorization: Bearer <token>
```

### Create Task
```http
POST /api/tasks
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Task",
  "description": "Task description",
  "priority": "High",
  "dueDate": "2024-01-15T00:00:00.000Z",
  "assignedTo": ["user_id_1", "user_id_2"],
  "attachments": ["file1.jpg"],
  "todoChecklist": [
    {
      "text": "Todo item 1",
      "estimatedTime": 30
    },
    {
      "text": "Todo item 2",
      "estimatedTime": 45
    }
  ]
}
```

### Update Task
```http
PUT /api/tasks/:id
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:** Same as create task

### Delete Task (Admin Only)
```http
DELETE /api/tasks/:id
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

### Update Task Status
```http
PUT /api/tasks/:id/status
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "In Progress"
}
```

### Update Todo Checklist
```http
PUT /api/tasks/:id/todo
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "todoChecklist": [
    {
      "text": "Updated todo item",
      "completed": true,
      "estimatedTime": 30,
      "actualTime": 25
    }
  ]
}
```

### Get Dashboard Data (Admin)
```http
GET /api/tasks/dashboard-data
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:**
```json
{
  "statistics": {
    "totalTasks": 50,
    "pendingTasks": 15,
    "completedTasks": 25,
    "overdueTasks": 5
  },
  "charts": {
    "taskDistribution": {
      "Pending": 15,
      "InProgress": 10,
      "Completed": 25,
      "All": 50
    },
    "taskPriorityLevels": {
      "Low": 10,
      "Medium": 25,
      "High": 15
    }
  },
  "recentTasks": [
    {
      "_id": "task_id",
      "title": "Recent Task",
      "status": "In Progress",
      "priority": "High",
      "dueDate": "2024-01-15T00:00:00.000Z",
      "createdAt": "2024-01-10T08:00:00.000Z"
    }
  ]
}
```

### Get User Dashboard Data
```http
GET /api/tasks/user-dashboard-data
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:** Same structure as admin dashboard but filtered for the user

---

## Time Tracking Endpoints

### Start Time Tracking
```http
POST /api/time/:taskId/time/start
```

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "description": "Working on task feature"
}
```

**Response:**
```json
{
  "message": "Time tracking started",
  "timeLogId": "time_log_id"
}
```

### Stop Time Tracking
```http
POST /api/time/:taskId/time/stop
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "message": "Time tracking stopped",
  "duration": 45,
  "totalActualTime": 120
}
```

### Get Time Tracking Data
```http
GET /api/time/:taskId/time
```

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "taskId": "task_id",
  "title": "Task Title",
  "estimatedTime": 120,
  "actualTime": 90,
  "timeEfficiency": 75,
  "timeLogs": [
    {
      "_id": "time_log_id",
      "userId": {
        "_id": "user_id",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "startTime": "2024-01-10T09:00:00.000Z",
      "endTime": "2024-01-10T10:30:00.000Z",
      "duration": 90,
      "description": "Working on task feature"
    }
  ],
  "isTracking": false
}
```

### Get Time Analytics
```http
GET /api/time/analytics
```

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `period` (optional): week, month, year (default: week)

**Response:**
```json
{
  "period": "week",
  "totalTasks": 10,
  "completedTasks": 7,
  "completionRate": 70,
  "totalEstimatedTime": 600,
  "totalActualTime": 720,
  "timeEfficiency": 120,
  "averageTaskTime": 72
}
```

---

## Report Endpoints

### Export Tasks Report (Admin Only)
```http
GET /api/reports/export/tasks
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:** Excel file download

### Export Users Report (Admin Only)
```http
GET /api/reports/export/users
```

**Headers:**
```
Authorization: Bearer <admin-token>
```

**Response:** Excel file download

---

## Error Responses

### Validation Error (400)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Name must be at least 2 characters long",
    "Please provide a valid email address"
  ]
}
```

### Unauthorized (401)
```json
{
  "success": false,
  "message": "Not authorized, no token"
}
```

### Forbidden (403)
```json
{
  "success": false,
  "message": "Access denied, admin only"
}
```

### Not Found (404)
```json
{
  "success": false,
  "message": "Task not found"
}
```

### Rate Limit Exceeded (429)
```json
{
  "success": false,
  "message": "Too many requests from this IP, please try again later."
}
```

### Server Error (500)
```json
{
  "success": false,
  "message": "Server Error"
}
```

---

## Data Models

### User Model
```json
{
  "_id": "ObjectId",
  "name": "String (required)",
  "email": "String (required, unique)",
  "password": "String (required, hashed)",
  "profileImageUrl": "String (optional)",
  "role": "String (enum: ['admin', 'member'], default: 'member')",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Task Model
```json
{
  "_id": "ObjectId",
  "title": "String (required)",
  "description": "String (optional)",
  "priority": "String (enum: ['Low', 'Medium', 'High'], default: 'Medium')",
  "status": "String (enum: ['Pending', 'In Progress', 'Completed'], default: 'Pending')",
  "dueDate": "Date (required)",
  "assignedTo": "Array of ObjectId (ref: User)",
  "createdBy": "ObjectId (ref: User)",
  "attachments": "Array of String",
  "todoChecklist": "Array of TodoItem",
  "progress": "Number (default: 0)",
  "estimatedTime": "Number (default: 0, in minutes)",
  "actualTime": "Number (default: 0, in minutes)",
  "timeLogs": "Array of TimeLog",
  "startedAt": "Date (optional)",
  "completedAt": "Date (optional)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### TodoItem Model
```json
{
  "text": "String (required)",
  "completed": "Boolean (default: false)",
  "completedAt": "Date (optional)",
  "estimatedTime": "Number (default: 0, in minutes)",
  "actualTime": "Number (default: 0, in minutes)"
}
```

### TimeLog Model
```json
{
  "userId": "ObjectId (ref: User, required)",
  "startTime": "Date (required)",
  "endTime": "Date (optional)",
  "duration": "Number (default: 0, in minutes)",
  "description": "String (optional)"
}
```
