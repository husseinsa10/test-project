# Database Seeding Guide

This document explains how to use the database seeding functionality in the NestJS Custom Services API.

## Overview

The seeding system allows you to populate your database with initial test data including users, items, and orders. This is particularly useful for development, testing, and demonstration purposes.

## Seed Data

### Users (5 users)

- **Admin User**: `admin@example.com` / `admin123`
- **John Doe**: `john.doe@example.com` / `password123`
- **Jane Smith**: `jane.smith@example.com` / `password123`
- **Bob Wilson**: `bob.wilson@example.com` / `password123`
- **Alice Brown**: `alice.brown@example.com` / `password123` (inactive)

### Items (11 items)

- Laptop Computer - $1,299.99 (50 in stock)
- Wireless Mouse - $29.99 (200 in stock)
- Mechanical Keyboard - $149.99 (75 in stock)
- Monitor 27" - $399.99 (30 in stock)
- Webcam HD - $79.99 (100 in stock)
- Gaming Headset - $199.99 (60 in stock)
- USB-C Hub - $49.99 (150 in stock)
- External SSD 1TB - $199.99 (40 in stock)
- Desk Lamp LED - $39.99 (80 in stock)
- Laptop Stand - $59.99 (90 in stock)
- Discontinued Product - $99.99 (0 in stock, inactive)

### Orders (10 orders)

Orders are created with various statuses:

- PENDING
- CONFIRMED
- SHIPPED
- DELIVERED
- CANCELLED

## Usage

### Command Line Seeding

#### Seed the database:

```bash
npm run seed
```

#### Clear the database:

```bash
npm run seed:clear
```

### API Endpoints (Development Only)

**Note**: These endpoints require authentication and should only be used in development.

#### Seed via API:

```bash
curl -X POST http://localhost:3000/seeder \
  -H "Authorization: Bearer <your-jwt-token>"
```

#### Clear via API:

```bash
curl -X DELETE http://localhost:3000/seeder \
  -H "Authorization: Bearer <your-jwt-token>"
```

## File Structure

```
src/database/seeds/
├── seeder.service.ts      # Main seeding logic
├── seeder.module.ts       # NestJS module configuration
├── seeder.controller.ts   # API endpoints for seeding
├── seed.command.ts        # Command line interface
├── user.seed.ts          # User seed data
├── item.seed.ts          # Item seed data
└── order.seed.ts         # Order seed data

scripts/
└── seed-database.ts      # Enhanced seeding script
```

## How It Works

1. **Clear Database**: Removes all existing data from users, items, and orders tables
2. **Seed Users**: Creates users with hashed passwords
3. **Seed Items**: Creates product catalog items
4. **Seed Orders**: Creates orders with random user and item assignments

## Security Notes

- All passwords are automatically hashed using bcryptjs
- The seeding controller is protected with JWT authentication
- In production, consider removing the seeding endpoints or restricting access

## Development Workflow

1. **Initial Setup**: After setting up your database, run `npm run seed` to populate it with test data
2. **Reset Data**: Use `npm run seed:clear` followed by `npm run seed` to reset to clean state
3. **Testing**: Use the seeded data for API testing and development

## Customization

To modify the seed data:

1. Edit the respective seed files:
   - `src/database/seeds/user.seed.ts`
   - `src/database/seeds/item.seed.ts`
   - `src/database/seeds/order.seed.ts`

2. Run the seeding command again

## Troubleshooting

### Common Issues

1. **Database Connection**: Ensure your database is running and the connection string in `.env` is correct
2. **Permissions**: Make sure the database user has CREATE, INSERT, UPDATE, and DELETE permissions
3. **Foreign Key Constraints**: The seeding process handles relationships automatically

### Error Messages

- `Cannot seed orders: no users or items found` - Run the full seeding process, not just orders
- `Database seeding failed` - Check database connection and permissions

## Production Considerations

- **Remove Seeding Endpoints**: Consider removing the seeder controller in production
- **Environment Variables**: Ensure proper environment configuration
- **Backup**: Always backup your production database before running any seeding operations
- **Access Control**: Restrict access to seeding functionality in production environments
