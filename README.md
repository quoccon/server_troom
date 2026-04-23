# Production-Ready Backend API

This is a Node.js/Express backend API with authentication, database integration, and security features.

## Features

- User authentication with JWT
- MongoDB database with Mongoose
- Security middleware (Helmet, CORS, rate limiting, etc.)
- Error handling and logging
- Input validation with Joi
- API documentation with Swagger

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   Create a `.env` file in the root directory and add:
   ```
   NODE_ENV=development
   PORT=3000
   MONGO_URI=mongodb://localhost:27017/myapp
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRE=7d
   JWT_COOKIE_EXPIRE=30
   ```

3. Start MongoDB (if using local):
   ```bash
   mongod
   ```

4. Run the server:
   ```bash
   npm run dev
   ```

## API Endpoints

- POST /api/auth/register - Register a new user
- POST /api/auth/login - Login user
- GET /api/users - Get all users (protected)

## Testing

Run tests with:
```bash
npm test
```

## Deployment

For production, set NODE_ENV=production and configure your MongoDB URI.
