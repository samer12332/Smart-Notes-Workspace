# Smart Notes Workspace

Smart Notes Workspace is a full-stack notes application with:

- `smart-notes-client`: a React + Vite frontend
- `smart-notes-api`: an Express + TypeScript backend
- MongoDB for data storage

## Prerequisites

Before you start, make sure you have:

- Node.js 18 or later
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Workspace Structure

```txt
smart-notes-client/
smart-notes-api/
README.md
```

## Setup

### 1. Clone the project

```bash
git clone <your-repository-url>
cd "Smart Notes Workspace"
```

### 2. Install backend dependencies

```bash
cd smart-notes-api
npm install
```

### 3. Create the backend environment file

Create `smart-notes-api/.env` with:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/smart-notes-workspace
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d
```

If you use MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

### 4. Install frontend dependencies

Open a new terminal and run:

```bash
cd smart-notes-client
npm install
```

### 5. Create the frontend environment file

Create `smart-notes-client/.env` with:

```env
VITE_API_URL=http://localhost:5000
```

### 6. Start the backend server

From `smart-notes-api`:

```bash
npm run dev
```

The API will run at `http://localhost:5000`.

### 7. Start the frontend app

From `smart-notes-client`:

```bash
npm run dev
```

The client will run at `http://localhost:5173`.

## Available Scripts

### Backend

From `smart-notes-api`:

```bash
npm run dev
npm run build
npm start
npm run seed:notes
```

### Frontend

From `smart-notes-client`:

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Quick Start Summary

Use two terminals:

Terminal 1:

```bash
cd smart-notes-api
npm install
npm run dev
```

Terminal 2:

```bash
cd smart-notes-client
npm install
npm run dev
```

## Notes

- The frontend expects the backend to be available on port `5000`.
- The backend will not start correctly until `MONGO_URI` and `JWT_SECRET` are set.
- The frontend uses `VITE_API_URL` and falls back to `http://localhost:5000` if it is not set.

## Related Docs

- [Client README](./smart-notes-client/README.md)
- [API README](./smart-notes-api/README.md)
