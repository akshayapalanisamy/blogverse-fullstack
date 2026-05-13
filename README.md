# BlogVerse — Full Stack Blogging Platform

A modern blogging platform where users can register, login, create/edit/delete posts, and comment on blogs.

## Features

- User registration and login
- JWT authentication
- Create, read, update, delete blog posts
- Add and view comments
- Search posts by title, content, or tags
- RESTful backend APIs
- MongoDB database integration
- Modern responsive React UI

## Tech Stack

### Frontend
- React
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Folder Structure

```txt
blogverse_fullstack/
  backend/
    src/
      config/
      controllers/
      middleware/
      models/
      routes/
    server.js
    package.json
    .env.example

  frontend/
    src/
      api/
      components/
      context/
      pages/
    package.json
    .env.example
```

## Setup Instructions

### 1. Start MongoDB

Use local MongoDB or MongoDB Atlas.

For local MongoDB:

```bash
mongod
```

### 2. Run Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

### 3. Run Frontend

Open a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

## API Endpoints

### Auth

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get logged-in user |

### Posts

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/posts` | Get all posts |
| GET | `/api/posts/:id` | Get one post with comments |
| POST | `/api/posts` | Create post |
| PUT | `/api/posts/:id` | Update post |
| DELETE | `/api/posts/:id` | Delete post |

### Comments

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/comments` | Add comment |
| DELETE | `/api/comments/:id` | Delete comment |

## Sample Test User

Register from the UI with any name, email, and password.

## Internship Submission Points

This project demonstrates:

- Full-stack development
- RESTful API design
- Database modelling
- Authentication and authorization
- CRUD operations
- User interaction through comments
- Responsive UI design

## Future Improvements

- Rich text editor
- Profile pages
- Like system
- Image uploads
- Dark/light mode
