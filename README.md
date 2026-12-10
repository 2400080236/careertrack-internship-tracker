
# CareerTrack – Internship Application Tracker

CareerTrack is a full-stack MERN application designed to help students organize, manage, and track their internship applications from a single dashboard.

The application provides a simple interface to maintain application details, monitor recruitment progress, and manage multiple internship opportunities.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcryptjs
- Add new internship applications
- Edit existing internship details
- Delete internship applications
- Track application status
- Search by company name or role
- Filter applications by status
- Dashboard with application statistics
- User-specific internship records
- MongoDB Atlas database integration

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
internship-tracker/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── Auth.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── models/
│   │   ├── User.js
│   │   └── Internship.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── internshipRoutes.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── index.js
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── add-internship.png
│   └── login.png
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd internship-tracker
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

Add the following:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_jwt_secret
PORT=5000
```

Replace the example values with your actual credentials.

**Important:** Never upload your `.env` file or expose your database credentials.

### 5. Start the backend server

From the server directory:

```bash
node index.js
```

Backend runs at:

http://localhost:5000

### 6. Start the frontend

From the client directory:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## API Documentation

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |

### Internship APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Retrieve user's internships |
| POST | `/api/internships` | Add a new internship |
| PUT | `/api/internships/:id` | Update internship details |
| DELETE | `/api/internships/:id` | Delete an internship |

All internship endpoints require JWT authentication using a Bearer token.

## Application Screenshots

### 1. Dashboard

![CareerTrack Dashboard](screenshots/dashboard.png)

### 2. Add Internship

![Add Internship](screenshots/add-internship.png)

### 3. Login Page

![CareerTrack Login](screenshots/login.png)

## Security Features

- Password hashing using bcryptjs
- JWT-based user authentication
- Protected internship API routes
- User-specific database queries
- Environment variables for sensitive configuration
- Input validation through Mongoose schemas

## CodeZero Usage

This section will document the actual CodeZero activities performed during project development, including prompts, tasks, and outcomes.

## Future Enhancements

- Internship deadline reminders
- Email notifications
- Resume and document management
- Advanced application analytics
- Cloud deployment

## Project Objective

The objective of CareerTrack is to simplify internship application management for students by providing a centralized platform to organize opportunities and monitor recruitment progress.

## Author

Developed as a MERN Stack Full-Stack Web Development Project.
