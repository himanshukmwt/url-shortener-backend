# URL Shortener

A full stack URL shortener with authentication.

## Tech Stack
- Node.js, Express
- MongoDB, Mongoose
- EJS (Server Side Rendering)
- JWT Authentication
- bcrypt Password Hashing

## Features
- User Signup / Login
- Shorten any URL
- Track click count
- Protected routes with JWT

## Setup
1. Clone the repo
2. npm install
3. Create .env file:
   MONGO_URL=your_mongodb_url
   SECRET=your_jwt_secret
   PORT=8005
4. node index.js