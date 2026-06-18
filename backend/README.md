# Resource API

Express, MongoDB, Mongoose, and JWT REST API.

## Setup

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

Update `.env` with a strong `JWT_SECRET` and your MongoDB connection string.

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/resources?page=1&limit=10`
- `GET /api/resources/:id`
- `POST /api/resources`
- `PUT /api/resources/:id`
- `DELETE /api/resources/:id`

Protected routes require:

```http
Authorization: Bearer <token>
```
