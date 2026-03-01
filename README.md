📋 Task Manager Application
📌 Project Overview
This is a Task Management application developed as part of an internship assignment.
The project demonstrates frontend–backend integration using Spring Boot and React (Vite).

The backend exposes REST APIs for managing tasks, and the frontend consumes these APIs to display task data in a user interface.

🛠️ Technology Stack
Backend
Java 17

Spring Boot

Spring Data JPA

PostgreSQL

REST API

Maven

Frontend
React

TypeScript

Vite

Axios

✨ Features Implemented
Backend (Spring Boot)
Task CRUD operations

Pagination support

DTO-based API responses

Global exception handling

CORS configuration for frontend access

REST endpoint:

GET /tasks
Frontend (React)
Fetches task data from backend using Axios

Displays task list in UI

Handles backend connection errors

Runs using Vite development server

🔗 API Example
Get All Tasks
GET http://localhost:8080/tasks
Sample Response:

{
  "content": [
    {
      "id": 1,
      "title": "Learn Spring Boot",
      "status": "TODO",
      "priority": "HIGH"
    }
  ],
  "totalElements": 1,
  "totalPages": 1
}
🚀 How to Run the Project
Backend
mvn spring-boot:run
Backend runs at:

http://localhost:8080
Frontend
npm install
npm run dev
Frontend runs at:

http://localhost:5173
🌐 Frontend–Backend Integration
React frontend fetches data from Spring Boot backend

CORS configured to allow requests from localhost:5173

Task data displayed successfully in UI

📸 Proof of Execution
Photos/screenshots are attached showing:

Backend API response

Frontend running with Vite

Task list rendered from backend data

CORS configuration

✅ Project Status
Completed and verified.
This project satisfies the internship task requirements.

👤 Author
Selva Kumar