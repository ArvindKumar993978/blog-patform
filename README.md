# Blog Platform

A full-stack blog application where users can register, log in, publish posts, and comment on other people's posts.

## Tech Stack

- **Frontend:** React.js, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens), bcrypt for password hashing
- **Containerization:** Docker & Docker Compose

## Features

- User registration and login (JWT-based auth)
- Create, edit, and delete your own blog posts
- View all posts on the home page, with basic text search
- Comment on posts
- Profile page showing a user's own posts
- Author-only permissions enforced on the backend (can't edit/delete someone else's post)

## Project Structure

```
blog-platform/
├── server/          # Express + MongoDB API
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   └── middleware/
├── client/           # React frontend
│   └── src/
│       ├── api/
│       ├── context/
│       ├── components/
│       └── pages/
├── docker-compose.yml
└── README.md
```

## Running Locally (without Docker)

### 1. Backend
```bash
cd server
cp .env.example .env      # edit JWT_SECRET and MONGO_URI if needed
npm install
npm run dev                # requires nodemon, or use: npm start
```
Make sure MongoDB is running locally (or point MONGO_URI to a MongoDB Atlas cluster).

### 2. Frontend
```bash
cd client
cp .env.example .env
npm install
npm start
```
The app will run at `http://localhost:3000` and talk to the API at `http://localhost:5000/api`.

## Running with Docker

From the project root:
```bash
docker-compose up --build
```
This starts three containers: MongoDB, the Express API (port 5000), and the React app (port 3000).

## API Endpoints

| Method | Endpoint                          | Auth | Description              |
|--------|------------------------------------|------|---------------------------|
| POST   | /api/auth/register                 | No   | Create a new account      |
| POST   | /api/auth/login                    | No   | Log in, get a JWT         |
| GET    | /api/auth/me                       | Yes  | Get current user          |
| GET    | /api/posts                         | No   | List all posts (`?search=`) |
| GET    | /api/posts/:id                     | No   | Get a single post         |
| POST   | /api/posts                         | Yes  | Create a post              |
| PUT    | /api/posts/:id                     | Yes  | Update your own post       |
| DELETE | /api/posts/:id                     | Yes  | Delete your own post       |
| GET    | /api/posts/:postId/comments        | No   | List comments on a post   |
| POST   | /api/posts/:postId/comments        | Yes  | Add a comment              |
| DELETE | /api/posts/:postId/comments/:id    | Yes  | Delete your own comment   |

## Possible Next Steps

- Deploy backend to Render/Railway and frontend to Vercel/Netlify
- Add pagination to the post list
- Add image uploads for posts
- Add likes/bookmarks

## Author

Arvind Kumar Singh
