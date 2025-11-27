# CareConnect Backend API

This is the backend API for the CareConnect platform, built with Node.js, Express, and MongoDB.

## Features

- User authentication (registration and login)
- CRUD operations for Users, Events, Volunteers, and NGOs
- MongoDB integration for data persistence
- RESTful API design
- JWT-based authentication

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Tokens (JWT)
- Bcrypt.js for password hashing
- Dotenv for environment configuration

## Setup Instructions

1. Clone the repository
2. Navigate to the `backend` directory
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file based on `.env.example` (if available)
5. Start the development server:
   ```
   npm run dev
   ```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Events
- `GET /api/events` - Get all events
- `GET /api/events/:id` - Get event by ID
- `POST /api/events` - Create a new event
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event

### Volunteers
- `GET /api/volunteers` - Get all volunteers
- `GET /api/volunteers/:id` - Get volunteer by ID
- `PUT /api/volunteers/:id` - Update volunteer
- `DELETE /api/volunteers/:id` - Delete volunteer

### NGOs
- `GET /api/ngos` - Get all NGOs
- `GET /api/ngos/:id` - Get NGO by ID
- `PUT /api/ngos/:id` - Update NGO
- `DELETE /api/ngos/:id` - Delete NGO

## Environment Variables

- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 5000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT token generation

## Testing

Run the development server with `npm run dev` and use tools like Postman or curl to test the endpoints.