# JWT Authentication API 🔐

A simple authentication API with **Express**, **MongoDB** and **JSON Web Tokens**. Passwords are hashed with bcrypt.

## Endpoints

| Method | Route | Body | Returns |
|---|---|---|---|
| POST | `/register` | `{ email, password }` | Creates a user |
| POST | `/login` | `{ email, password }` | A JWT token |

## Tech stack

Node.js · Express · MongoDB · Mongoose · bcryptjs · jsonwebtoken · dotenv

## Run locally

```bash
npm install
cp .env.example .env   # then fill in your own values
node server.js
```
