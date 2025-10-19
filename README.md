# NestJS Custom Services API

A comprehensive NestJS application with authentication, user management, item catalog, and order processing.

## Features

- **Authentication**: JWT-based authentication with password encryption
- **User Management**: CRUD operations for users
- **Item Management**: Product catalog with stock management
- **Order Processing**: Order creation and management with stock updates
- **Database**: PostgreSQL with TypeORM
- **Validation**: Input validation using class-validator
- **Security**: Password hashing with bcryptjs

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database
- npm or yarn

## Installation

1. Clone the repository and navigate to the project directory:

```bash
cd nestjs-project
```

2. Install dependencies:

```bash
npm install
```

3. Set up your PostgreSQL database and update the `.env` file with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=your_username
DB_PASSWORD=your_password
DB_NAME=custom_services_db
```

4. Update the JWT secret in `.env`:

```env
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

5. (Optional) Seed the database with initial data:

```bash
npm run seed
```

## Running the Application

1. Start the development server:

```bash
npm run start:dev
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Authentication

- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user and get JWT token

### Users (Protected)

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `POST /users` - Create new user
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Delete user

### Items (Protected)

- `GET /items` - Get all items
- `GET /items/:id` - Get item by ID
- `POST /items` - Create new item
- `PATCH /items/:id` - Update item
- `DELETE /items/:id` - Delete item

### Orders (Protected)

- `GET /orders` - Get user's orders
- `GET /orders/:id` - Get order by ID
- `POST /orders` - Create new order
- `PATCH /orders/:id` - Update order status
- `DELETE /orders/:id` - Delete order

## Authentication

All endpoints except `/auth/*` require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Example Usage

### Register a new user:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }'
```

### Login:

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create an item (with JWT token):

```bash
curl -X POST http://localhost:3000/items \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "name": "Sample Item",
    "description": "A sample item description",
    "price": 29.99,
    "stock": 100
  }'
```

### Create an order (with JWT token):

```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your-jwt-token>" \
  -d '{
    "itemId": "<item-uuid>",
    "quantity": 2
  }'
```

## Database Schema

The application uses the following entities:

- **User**: User information with encrypted passwords
- **Item**: Product catalog with pricing and stock
- **Order**: Order management with user and item relationships

## Database Seeding

The application includes a comprehensive seeding system to populate the database with initial test data:

### Available Commands

- `npm run seed` - Populate database with test data
- `npm run seed:clear` - Clear all data from the database

### Seed Data Includes

- **5 Users** (including admin user)
- **11 Items** (product catalog with various categories)
- **10 Orders** (with different statuses and relationships)

### Default Admin Credentials

- Email: `admin@example.com`
- Password: `admin123`

For detailed seeding information, see [DATABASE_SEEDING.md](./DATABASE_SEEDING.md)

## Development

- The application uses TypeORM for database operations
- Passwords are encrypted using bcryptjs
- JWT tokens are used for authentication
- Input validation is handled by class-validator
- The database schema is automatically synchronized in development mode
- Database seeding system for development and testing

## Production Considerations

- Change the JWT secret to a secure random string
- Set `NODE_ENV=production` in your environment
- Disable database synchronization in production
- Use environment variables for all sensitive configuration
- Implement proper logging and monitoring
- Set up database migrations for production deployments
