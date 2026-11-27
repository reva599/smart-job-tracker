# Smart Job Tracker

A full-stack web application for managing job applications, tracking application statuses, and organizing your job search in one place.

## Project Overview

Smart Job Tracker helps users maintain their job application records, monitor progress through different recruitment stages, and manage their job search efficiently.

The application includes a frontend interface, a REST API backend, PostgreSQL database integration, and user authentication.

## Features

- User registration and login
- Secure password hashing
- JWT-based authentication
- Add job applications
- View job applications
- Update application details
- Delete job applications
- Track application statuses
- Dashboard statistics
- Input validation
- User-specific application management
- Responsive user interface

## Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- REST API

### Database
- PostgreSQL
- node-postgres (`pg`)

### Authentication & Security
- JSON Web Tokens (JWT)
- bcrypt
- CORS
- Environment variables

### Development Tools
- Visual Studio Code
- Postman
- Git
- GitHub

## Installation & Setup

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- PostgreSQL
- Git
- Visual Studio Code (recommended)

### Clone the Repository

```bash
git clone https://github.com/reva599/smart-job-tracker.git
cd smart-job-tracker
```

### Backend Setup

Navigate to the backend directory:

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory and configure your environment variables.

Start the development server:

```bash
npm run dev
```

The backend server runs at:

```text
http://localhost:3000
```

### Frontend Setup

Open the `FrontEnd` directory in Visual Studio Code.

Run the frontend using the Live Server extension, or your preferred local static web server.

### Database Configuration

Configure PostgreSQL and create the required database before starting the backend. See the Database Setup section for details.

## Demo

A live demo link will be added after deployment.
## API Documentation

### Base URL

```text
http://localhost:3000
```

### API Status

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/api/status` | Check API status |

### Authentication Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login and receive authentication token |

Registration and login endpoints are public.

### Job Application Endpoints

All application endpoints require authentication using a JWT Bearer token.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications for the authenticated user |
| GET | `/api/applications/:id` | Retrieve a specific application |
| POST | `/api/applications` | Create a new job application |
| PUT | `/api/applications/:id` | Update an existing application |
| DELETE | `/api/applications/:id` | Delete a job application |

### Authentication

Protected endpoints require the following HTTP header:

```http
Authorization: Bearer <your_jwt_token>
```

### HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request data |
| 401 | Unauthorized / authentication required |
| 403 | Request origin forbidden |
| 404 | Resource or route not found |
| 500 | Internal server error |

### API Testing

API endpoints were tested using Postman during development, including authentication, application CRUD operations, input validation, and error responses.

## Application Statuses

Job applications can be tracked using the following statuses:

- Applied
- Interview
- Pending
- Selected
- Rejected

## Project Structure

```text
job-application-tracker/
├── Backend/
├── FrontEnd/
├── .gitignore
└── README.md
```

## Project Goal

The goal of this project is to build and deploy a practical full-stack application while implementing frontend development, backend API development, database operations, authentication, validation, and version control.

## Project Status

- Frontend development: Completed
- Backend development: Completed
- Database integration: Completed
- Authentication: Implemented
- CRUD operations: Implemented
- Backend security audit: Completed
- GitHub repository: Created
- Deployment: Pending
## Screenshots

### Login Page
<!-- Add login screenshot here -->

### Dashboard
<!-- Add dashboard screenshot here -->

### Job Applications
<!-- Add applications list screenshot here -->

### Add / Edit Application
<!-- Add application form screenshot here -->

