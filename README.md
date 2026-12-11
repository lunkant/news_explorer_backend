# News Explorer API (Backend)

REST API for News Explorer: users sign up, sign in, and save news articles to their profile.

**API:** TODO https://api.news-explorer.ftp.sh
**Frontend:** TODO https://news-explorer.ftp.sh
**Frontend repo:** https://github.com/lunkant/news_explorer_frontend

## Tech

Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs, celebrate/Joi, winston, helmet, express-rate-limit. Deployed on Google Cloud (Compute Engine, nginx, PM2, Let's Encrypt HTTPS).

## Routes

| Method | Route                | Auth | What it does                              |
| ------ | -------------------- | ---- | ----------------------------------------- |
| POST   | /signup              | no   | Create a user (name, email, password)     |
| POST   | /signin              | no   | Returns a JWT                             |
| GET    | /users/me            | yes  | Returns the current user's name and email |
| GET    | /articles            | yes  |                                           |
| POST   | /articles            | yes  |                                           |
| DELETE | /articles/:articleId | yes  |                                           |

## Run locally

npm install
npm run dev # http://localhost:3000 with hot reload
npm run start # without hot reload

## Features

- Passwords stored hashed; the hash is never returned
- Requests validated with celebrate before reaching controllers
- Centralized error handler with custom error classes (400, 401, 403, 404, 409, 500)
- Request and error logs in request.log and error.log (not committed)
- TODO: add one more line once articles work
