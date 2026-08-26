# MERN Authentication System

A full-stack authentication system built with **MongoDB, Express.js, React, and Node.js (MERN)**. It supports user registration, login, logout, protected routes, and secure password handling using JWT-based authentication.

## Live link

https://authentication-two-psi.vercel.app/

## Features

- User registration with usrname, email and password
- Secure password hashing with bcrypt
- JWT-based authentication (access & refresh tokens)
- Login / Logout functionality
- Input validation & error handling
- Password reset / forgot password flow 
- Otp sent to the user over mail for validation


## Tech Stack

**Languages**
- HTML
- CSS
- Javascript

**Frameworks, Libraries and Database**
- React js
- Node js
- Express js
- Mongodb database
- Mongoose


**Frontend dependencies**
- react
- react-dom
- react-router-dom
- Axios
- Context API (state management)
- react-toastify
- tailwindcss


**Backend dependencies**
- express
- mongoose
- jsonwebtoken
- cookie-parser 
- bcrypt.js 
- dotenv
- cors
- nodemailer
- nodemon


## Getting Started

### Prerequisites

- Node.js (v16+)
- MongoDB (local or Atlas)
- npm 

### Installation

1. Install server dependencies
```bash
cd server
npm install
```

2. Install client dependencies
```bash
cd ../client
npm install
```

### Running the App

Start the backend:
```bash
cd server
npm run dev
```

Start the frontend:
```bash
cd client
npm start
```

The app will be running at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:4000`


## Authentication Flow

1. User registers → password is hashed with bcrypt and stored in MongoDB.
2. User logs in → server verifies credentials and issues a JWT.
3. JWT is sent to the client and stored.
4. Protected routes verify the JWT via middleware before granting access.
5. Token expires or user logs out → session ends.

## Scripts

**Server**
```bash
npm run dev     # Run with nodemon
npm start       # Run in production
```

**Client**
```bash
npm start       # Run development server
npm run build   # Build for production
```



Your Name — [GitHub](https://github.com/your-username)
