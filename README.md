# BlogSpace APi

A RESTful BlogSpace APi built with **NestJS, TypeScript, PostgreSQL, and Drizzle ORM**. It provides user authentication, JWT-based authorization, and blog post management.

## Tech Stack

- **Backend:** NestJS 12
- **Language:** TypeScript
- **Database:** PostgreSQL
- **ORM:** Drizzle ORM
- **Authentication:** JWT
- **Password Security:** Password hashing
- **Validation:** class-validator
- **Package Manager:** npm

## Features

- User registration and login
- JWT-based authentication
- Protected API endpoints
- Password hashing for secure storage
- Create, read, update, and delete blog posts
- User-specific post ownership
- Request validation using DTOs
- Structured and modular NestJS architecture

## Project Structure

```text
blog-api/
├── src/
│   ├── auth/          # Authentication and JWT
│   ├── users/         # User management
│   ├── posts/         # Blog post operations
│   ├── database/      # Database configuration and schemas
│   ├── app.module.ts
│   └── main.ts
├── test/
├── package.json
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/ibala-dev/blog-api.git
cd blog-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and configure your database connection and JWT secret.

```env
DATABASE_URL=your_postgresql_connection_url
JWT_SECRET=your_secret_key
```

Make sure these names match the environment variables configured in your application.

### 4. Start the development server

```bash
npm run start:dev
```

The API will be available at:

```text
http://localhost:3000
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate a user and obtain a JWT |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| POST | `/posts` | Create a blog post |
| GET | `/posts` | Retrieve blog posts |
| GET | `/posts/:id` | Retrieve a specific post |
| PATCH | `/posts/:id` | Update a blog post |
| DELETE | `/posts/:id` | Delete a blog post |

**Authentication:** Protected endpoints require a valid JWT access token.

Include the token in the request header:

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

## Running Tests

Run unit tests:

```bash
npm run test
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Generate test coverage:

```bash
npm run test:cov
```

## Learning Outcomes

This project helped me gain practical experience with:

- Building REST APIs using NestJS
- Implementing authentication and authorization
- Working with JWT and password hashing
- Database integration using PostgreSQL and Drizzle ORM
- Implementing CRUD operations
- Organizing backend applications using modules, controllers, and services
- Handling request validation and exceptions

## Author

**Bala Ganesh**

- GitHub: [@ibala-dev](https://github.com/ibala-dev)

---

If you find this project useful, consider giving it a ⭐ on GitHub!
