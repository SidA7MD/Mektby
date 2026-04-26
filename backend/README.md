# Complete Backend Starter Project

A robust, production-ready backend starter template using Node.js, Express, and MongoDB.

## Features

- **Express Framework**: Fast, unopinionated web framework for Node.js
- **MongoDB & Mongoose**: Object Data Modeling (ODM) library for MongoDB
- **Authentication**: JWT (JSON Web Tokens) with bcryptjs password hashing
- **Layered Architecture**: Clean separation between Routes, Controllers, and Services
- **Error Handling**: Global error handling middleware for consistent JSON API responses

## Project Structure

```bash
> backend-starter
├── config/              # Configuration files (Database setup, etc.)
│   └── db.js            # MongoDB connection
├── controllers/         # Route handling functions
│   └── auth.controller.js
├── middleware/          # Express middlewares
│   ├── auth.js          # JWT protection middleware
│   └── errorHandler.js  # Global error handling
├── models/              # Mongoose schema definitions
│   └── User.js          
├── routes/              # Express routers defining endpoints
│   └── auth.routes.js   
├── services/            # Business logic
│   └── auth.service.js  
├── utils/               # Utility scripts and helpers
│   └── generateToken.js 
├── app.js               # Express application initialization
├── server.js            # Server entry point
├── .env                 # Environment variables (Add your credentials here)
├── .env.example         # Example format for .env
└── package.json         # NPM dependencies and scripts
```

## Getting Started

Follow these steps to run the application locally.

### 1. Configure Environment Variables
Rename the `.env.example` file to `.env` or just fill in the `.env` file with your details.
You will need a MongoDB URI (either MongoDB Atlas or local MongoDB).

Example `.env` configuration:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/starter-db
JWT_SECRET=supersecretjwtkey_change_in_production
JWT_EXPIRES_IN=30d
```

### 2. Install dependencies
Run npm install to install all the latest dependencies:
```bash
npm install
```

### 3. Run the application
To start the server in development mode (using nodemon for reloading):
```bash
npm run dev
```

To run the application in production mode:
```bash
npm start
```

## API Endpoints

### Authentication

*   **POST** `/api/auth/register` - Register a new user
    *   Body: `{ "name": "John Doe", "email": "john@example.com", "password": "password123" }`
*   **POST** `/api/auth/login` - Authenticate a user and get JWT
    *   Body: `{ "email": "john@example.com", "password": "password123" }`
*   **POST** `/api/auth/logout` - Logout a user (Protected Route)
    *   Headers: `Authorization: Bearer <Token>`
*   **GET** `/api/auth/me` - Get the current logged-in user's profile (Protected Route)
    *   Headers: `Authorization: Bearer <Token>`
