# Smart Notes Workspace API

A RESTful backend API for the **Smart Notes Workspace** full-stack project.

The API provides authentication, protected routes, notes CRUD operations, search, filtering, sorting, pagination, validation, ownership checks, and centralized error handling.

---

## Features

- User registration
- User login
- JWT authentication
- Protected routes
- Get current logged-in user
- Full notes CRUD
- Search notes
- Filter notes by category and status
- Sort notes
- Pagination
- User ownership checks
- Request validation
- Secure password hashing with bcrypt
- Centralized error handling
- Environment variables support
- MongoDB database with Mongoose

---

## Tech Stack

- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcrypt
- express-validator
- dotenv
- cors
- helmet
- morgan

---

## Project Structure

```txt
src/
├── app.ts
├── server.ts
├── config/
│   ├── db.ts
│   └── env.ts
├── controllers/
│   ├── auth.controller.ts
│   └── note.controller.ts
├── middlewares/
│   ├── auth.middleware.ts
│   ├── error.middleware.ts
│   ├── notFound.middleware.ts
│   └── validate.middleware.ts
├── models/
│   ├── User.model.ts
│   └── Note.model.ts
├── routes/
│   ├── auth.routes.ts
│   └── note.routes.ts
├── types/
│   └── express.d.ts
├── utils/
│   ├── AppError.ts
│   ├── catchAsync.ts
│   ├── generateToken.ts
│   └── pagination.ts
└── validators/
    ├── auth.validator.ts
    └── note.validator.ts
```

---

## Getting Started

### 1. Clone the repository

```bash
git clone <backend-repository-url>
cd smart-notes-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create environment file

Create a `.env` file in the root directory:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/smart-notes-workspace
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

You can also check `.env.example`.

### 4. Run MongoDB

Make sure MongoDB is running locally or use MongoDB Atlas.

Local MongoDB example:

```env
MONGO_URI=mongodb://127.0.0.1:27017/smart-notes-workspace
```

### 5. Run the development server

```bash
npm run dev
```

The API should run on:

```txt
http://localhost:5000
```

---

## Scripts

### Run development server

```bash
npm run dev
```

### Build TypeScript project

```bash
npm run build
```

### Run production build

```bash
npm start
```

---

## Environment Variables

| Variable         | Description               | Example                                           |
| ---------------- | ------------------------- | ------------------------------------------------- |
| `PORT`           | Server port               | `5000`                                            |
| `NODE_ENV`       | App environment           | `development`                                     |
| `MONGO_URI`      | MongoDB connection string | `mongodb://127.0.0.1:27017/smart-notes-workspace` |
| `JWT_SECRET`     | JWT secret key            | `your_jwt_secret_key`                             |
| `JWT_EXPIRES_IN` | JWT expiration time       | `7d`                                              |

---

## API Endpoints

### Auth Routes

| Method | Endpoint         | Description                | Protected |
| ------ | ---------------- | -------------------------- | --------- |
| POST   | `/auth/register` | Register a new user        | No        |
| POST   | `/auth/login`    | Login user                 | No        |
| GET    | `/auth/me`       | Get current logged-in user | Yes       |

### Notes Routes

| Method | Endpoint     | Description                      | Protected |
| ------ | ------------ | -------------------------------- | --------- |
| GET    | `/notes`     | Get all notes for logged-in user | Yes       |
| GET    | `/notes/:id` | Get a single note                | Yes       |
| POST   | `/notes`     | Create a note                    | Yes       |
| PATCH  | `/notes/:id` | Update a note                    | Yes       |
| DELETE | `/notes/:id` | Delete a note                    | Yes       |

---

## Authentication

Protected routes require a JWT token in the request header:

```txt
Authorization: Bearer YOUR_TOKEN
```

---

## Auth Examples

### Register

```http
POST /auth/register
```

Request body:

```json
{
    "name": "Samer Yousry",
    "email": "samer@example.com",
    "password": "123456"
}
```

### Login

```http
POST /auth/login
```

Request body:

```json
{
    "email": "samer@example.com",
    "password": "123456"
}
```

### Get Current User

```http
GET /auth/me
Authorization: Bearer YOUR_TOKEN
```

---

## Notes Examples

### Create Note

```http
POST /notes
Authorization: Bearer YOUR_TOKEN
```

Request body:

```json
{
    "title": "React Notes",
    "content": "Learning React Router, TanStack Query, and Redux Toolkit.",
    "category": "Study",
    "tags": ["react", "frontend", "query"],
    "status": "active",
    "isPinned": true
}
```

### Get All Notes

```http
GET /notes
Authorization: Bearer YOUR_TOKEN
```

### Get Single Note

```http
GET /notes/:id
Authorization: Bearer YOUR_TOKEN
```

### Update Note

```http
PATCH /notes/:id
Authorization: Bearer YOUR_TOKEN
```

Request body:

```json
{
    "title": "Updated React Notes",
    "content": "Updated note content.",
    "category": "Frontend",
    "tags": ["react", "typescript"],
    "status": "active",
    "isPinned": false
}
```

### Delete Note

```http
DELETE /notes/:id
Authorization: Bearer YOUR_TOKEN
```

---

## Notes Query Parameters

| Parameter   | Type   | Example            | Description                                  |
| ----------- | ------ | ------------------ | -------------------------------------------- |
| `search`    | string | `search=react`     | Search in title, content, category, and tags |
| `category`  | string | `category=Study`   | Filter notes by category                     |
| `status`    | string | `status=active`    | Filter notes by status                       |
| `sortBy`    | string | `sortBy=createdAt` | Sort notes by field                          |
| `sortOrder` | string | `sortOrder=desc`   | Sort ascending or descending                 |
| `page`      | number | `page=1`           | Current page                                 |
| `limit`     | number | `limit=6`          | Number of notes per page                     |

### Search Notes

```http
GET /notes?search=react
Authorization: Bearer YOUR_TOKEN
```

### Filter Notes

```http
GET /notes?category=Study&status=active
Authorization: Bearer YOUR_TOKEN
```

### Sort Notes

```http
GET /notes?sortBy=createdAt&sortOrder=desc
Authorization: Bearer YOUR_TOKEN
```

### Paginate Notes

```http
GET /notes?page=1&limit=6
Authorization: Bearer YOUR_TOKEN
```

### Combined Query

```http
GET /notes?search=react&category=Study&status=active&sortBy=createdAt&sortOrder=desc&page=1&limit=6
Authorization: Bearer YOUR_TOKEN
```

---

## Allowed Note Statuses

```txt
draft
active
archived
```

---

## Allowed Sort Fields

```txt
createdAt
updatedAt
title
category
status
isPinned
```

---

## Database Models

### User

| Field       | Type   | Required | Notes                 |
| ----------- | ------ | -------- | --------------------- |
| `name`      | String | Yes      | User full name        |
| `email`     | String | Yes      | Unique user email     |
| `password`  | String | Yes      | Hashed using bcrypt   |
| `createdAt` | Date   | Auto     | Created by timestamps |
| `updatedAt` | Date   | Auto     | Created by timestamps |

### Note

| Field       | Type     | Required | Notes                            |
| ----------- | -------- | -------- | -------------------------------- |
| `title`     | String   | Yes      | Note title                       |
| `content`   | String   | Yes      | Note content                     |
| `category`  | String   | Yes      | Default is `General`             |
| `tags`      | String[] | No       | Array of tags                    |
| `status`    | String   | No       | `draft`, `active`, or `archived` |
| `isPinned`  | Boolean  | No       | Default is `false`               |
| `userId`    | ObjectId | Yes      | Owner of the note                |
| `createdAt` | Date     | Auto     | Created by timestamps            |
| `updatedAt` | Date     | Auto     | Created by timestamps            |

---

## Error Response Format

Example validation or application error:

```json
{
    "success": false,
    "status": "fail",
    "message": "Invalid note ID"
}
```

Example server error:

```json
{
    "success": false,
    "status": "error",
    "message": "Something went wrong"
}
```

---

## Postman Collection

A Postman collection is included in:

```txt
postman/smart-notes-api.postman_collection.json
```

Recommended Postman environment variables:

```txt
baseUrl = http://localhost:5000
TOKEN =
noteId =
```

Use `{{baseUrl}}`, `{{TOKEN}}`, and `{{noteId}}` inside the collection requests.

---

## Security Notes

- Passwords are hashed before saving.
- JWT is required for protected routes.
- Users can only access their own notes.
- Update note payload is restricted to allowed note fields only.
- Environment variables are stored outside the source code.
- `.env` should not be committed to GitHub.

---

## Submission Notes

This backend is part of the **Smart Notes Workspace** full-stack project.

The full submission includes:

- Backend GitHub repository
- Frontend GitHub repository
- `.env.example`
- Postman collection
- README files
