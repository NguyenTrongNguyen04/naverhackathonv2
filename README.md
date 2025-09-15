[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)
# To-Do App – Preliminary Assignment Submission
⚠️ Please complete **all sections marked with the ✍️ icon** — these are required for your submission.

👀 Please Check ASSIGNMENT.md file in this repository for assignment requirements.

## 🚀 Project Setup & Usage
**How to install and run your project:**  
✍️ **Task Manager - Full Stack Application**

### Backend Setup
```bash
cd backend
npm install
# Create .env file with the following variables:
# MONGO_URI=your_mongodb_connection_string
# JWT_SECRET=your_jwt_secret_key
# ADMIN_INVITE_TOKEN=your_admin_invite_token
# CLIENT_URL=http://localhost:5173
# PORT=5000
# NODE_ENV=development
npm run dev
```

### Frontend Setup
```bash
cd frontend/Task-Manager
npm install
npm run dev
```

### Database Setup
- MongoDB database required
- Create a new database and update MONGO_URI in backend/.env

## 🔗 Deployed Web URL or APK file
- Frontend (Vercel/Netlify): https://your-frontend.vercel.app
- Backend (Railway/Heroku): https://your-backend.up.railway.app


## 🎥 Demo Video
**Demo video link (≤ 2 minutes):** https://youtu.be/your-unlisted-demo


## 💻 Project Introduction

### a. Overview

✍️ **Task Manager** is a comprehensive full-stack web application designed for efficient task management and team collaboration. The application provides role-based access control, allowing administrators to manage tasks and users, while team members can focus on their assigned tasks with progress tracking and detailed task management capabilities.

### b. Key Features & Function Manual

✍️ **Core Features:**
- **User Authentication**: Secure login/register with JWT tokens and role-based access
- **Task Management**: Create, edit, delete, and assign tasks with priority levels
- **Todo Checklist**: Break down tasks into manageable subtasks with progress tracking
- **Time Tracking**: Track estimated vs actual time with detailed analytics
- **File Attachments**: Upload and manage task-related files
- **Dashboard Analytics**: Visual charts showing task distribution and priority levels
- **Export Reports**: Generate Excel reports for tasks and user performance
- **Input Validation**: Comprehensive server-side validation and error handling
- **Rate Limiting**: Protection against abuse and spam
- **Mobile Optimization**: Touch-friendly interface with responsive design

**Function Manual:**
- **Admin Role**: Full system access, user management, task creation, and analytics
- **User Role**: View assigned tasks, update status, manage todo checklists
- **Task Status**: Pending → In Progress → Completed with automatic progress calculation
- **Priority Levels**: Low, Medium, High with visual indicators
- **Progress Tracking**: Automatic calculation based on completed todo items

### c. Unique Features (What's special about this app?) 

✍️ **Distinctive Features:**
- **Smart Progress Tracking**: Automatic progress calculation based on todo checklist completion
- **Role-Based Dashboard**: Different dashboard views for admins and users
- **Real-time Status Updates**: Instant status changes with visual feedback
- **Comprehensive Analytics**: Pie charts and bar charts for data visualization
- **Excel Export**: Generate detailed reports for project management
- **Admin Invite System**: Secure admin account creation with invite tokens
- **File Management**: Integrated file upload and attachment system
- **Responsive Design**: Seamless experience across all devices

### d. Technology Stack and Implementation Methods

✍️ **Backend Technologies:**
- **Node.js + Express.js**: RESTful API development
- **MongoDB + Mongoose**: NoSQL database with ODM
- **JWT**: Secure authentication and authorization
- **Multer**: File upload handling
- **ExcelJS**: Excel report generation
- **bcryptjs**: Password hashing and security

**Frontend Technologies:**
- **React 19**: Modern UI framework with hooks
- **Vite**: Fast build tool and development server
- **TailwindCSS**: Utility-first CSS framework
- **React Router DOM**: Client-side routing
- **Recharts**: Data visualization and charts
- **Axios**: HTTP client for API communication
- **React Hot Toast**: User notifications

**Implementation Methods:**
- **RESTful API Design**: Clean separation between frontend and backend
- **Component-Based Architecture**: Reusable React components
- **Context API**: Global state management for user authentication
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **File Upload**: Secure file handling with validation

### e. Service Architecture & Database structure (when used)

✍️ **Service Architecture:**
```
Frontend (React) ←→ Backend (Express.js) ←→ Database (MongoDB)
     ↓                    ↓                      ↓
- User Interface      - REST API              - User Collection
- State Management    - Authentication        - Task Collection
- Routing            - File Upload           - File Storage
- Charts & Analytics - Business Logic        - Indexes & Relations
```

**Database Structure:**
- **Users Collection**: name, email, password, profileImageUrl, role, timestamps
- **Tasks Collection**: title, description, priority, status, dueDate, assignedTo[], createdBy, attachments[], todoChecklist[], progress, timestamps
- **File Storage**: Uploaded files stored in backend/uploads directory
- **Relationships**: Tasks reference User IDs for assignedTo and createdBy fields

## 🧠 Reflection

### a. If you had more time, what would you expand?

✍️ **Future Enhancements:**
- **Real-time Collaboration**: WebSocket integration for live updates
- **Advanced Notifications**: Email and push notifications for task updates
- **Time Tracking**: Built-in time tracking for tasks and productivity analysis
- **Team Chat**: Integrated messaging system for task discussions
- **Advanced Analytics**: More detailed reporting and insights
- **Mobile App**: Native mobile application for better accessibility
- **API Integration**: Connect with external tools like Slack, Trello
- **Advanced Search**: Full-text search and filtering capabilities
- **Task Templates**: Pre-defined task templates for common workflows
- **Performance Optimization**: Caching and database optimization


### b. If you integrate AI APIs more for your app, what would you do?

✍️ **AI Integration Ideas:**
- **Smart Task Prioritization**: AI-powered priority suggestions based on deadlines and workload
- **Automated Task Assignment**: AI matching tasks to users based on skills and availability
- **Predictive Analytics**: AI forecasting for project completion and resource planning
- **Natural Language Processing**: Convert voice notes to task descriptions
- **Smart Notifications**: AI-powered notification timing based on user behavior
- **Task Categorization**: Automatic task categorization and tagging
- **Performance Insights**: AI analysis of team productivity and suggestions
- **Chatbot Assistant**: AI-powered help system for task management
- **Smart Scheduling**: AI-optimized task scheduling and deadline management
- **Content Generation**: AI-generated task descriptions and templates


## ✅ Checklist
- [x] Code runs without errors  
- [x] All required features implemented (add/edit/delete/complete tasks)  
- [x] All ✍️ sections are filled  
