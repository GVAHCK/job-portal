# Mini Job Portal

## Project Overview
Mini Job Portal is a production-ready full-stack recruiting application with a React frontend and an Express/MongoDB backend. Recruiters can manage job postings and review applicants, while candidates can search, filter, inspect, and apply for roles.

## Features
- Browse jobs with search, job type filtering, salary sorting, and pagination
- Create, edit, and delete job postings
- View complete job details
- Submit applications with validated contact details
- View applications for each job
- Responsive SaaS-style user interface
- Dark mode with persisted preference
- Centralized API responses and error handling
- Request validation, rate limiting, security headers, CORS, and input sanitization

## Tech Stack
Frontend: React 19, React Router, Context API, CSS Modules, Fetch API, Vite

Backend: Node.js, Express.js, MongoDB, Mongoose, Zod, Helmet, CORS, Express Rate Limit

## Folder Structure
```text
root
├── client
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── context
│   │   ├── hooks
│   │   ├── layouts
│   │   ├── pages
│   │   ├── routes
│   │   ├── services
│   │   ├── styles
│   │   ├── utils
│   │   └── App.jsx
│   ├── index.html
│   ├── package.json
│   └── .env.example
├── server
│   ├── src
│   │   ├── config
│   │   ├── controllers
│   │   ├── middleware
│   │   ├── models
│   │   ├── routes
│   │   ├── services
│   │   ├── validators
│   │   ├── utils
│   │   └── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Environment Variables
Frontend:
```env
VITE_API_URL=http://localhost:5000/api
```

Backend:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/mini-job-portal
```

## Installation
Backend:
```bash
cd server
npm install
npm run dev
```

Frontend:
```bash
cd client
npm install
npm run dev
```

## API Documentation
Base URL:
```text
http://localhost:5000/api
```

GET `/jobs`

Returns paginated jobs.

Query parameters:
- `search`: searches title and company
- `jobType`: `Full-time`, `Part-time`, `Contract`, `Internship`, or `Remote`
- `page`: positive integer
- `limit`: positive integer up to 50
- `sortSalary`: `asc` or `desc`

POST `/jobs`

Creates a job.

Request body:
```json
{
  "title": "Frontend Engineer",
  "company": "Acme Inc",
  "location": "Remote",
  "jobType": "Remote",
  "salary": 90000,
  "description": "Build user-facing web applications."
}
```

GET `/jobs/:id`

Returns one job by id.

PUT `/jobs/:id`

Updates one job by id using the same body as `POST /jobs`.

DELETE `/jobs/:id`

Deletes one job and its related applications.

POST `/jobs/:id/apply`

Creates an application for a job.

Request body:
```json
{
  "fullName": "Jordan Lee",
  "email": "jordan@example.com",
  "phone": "+1 555 010 1234"
}
```

GET `/jobs/:id/applications`

Returns all applications for a job.

Success response:
```json
{
  "success": true,
  "data": {}
}
```

Error response:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Search Examples
Search by title:
```text
GET /api/jobs?search=engineer
```

Search by company:
```text
GET /api/jobs?search=acme
```

## Filter Examples
Filter by remote jobs:
```text
GET /api/jobs?jobType=Remote
```

Filter and sort:
```text
GET /api/jobs?jobType=Full-time&sortSalary=desc
```

## Pagination Examples
First page:
```text
GET /api/jobs?page=1&limit=9
```

Second page with salary sorting:
```text
GET /api/jobs?page=2&limit=9&sortSalary=asc
```

## Production Build
Backend:
```bash
cd server
npm install --omit=dev
npm start
```

Frontend:
```bash
cd client
npm install
npm run build
npm run preview
```

## Deployment Guide
1. Create a MongoDB database locally or with a managed provider.
2. Deploy the backend to a Node.js hosting provider.
3. Set `PORT`, `MONGODB_URI`, and optionally `CLIENT_ORIGIN` on the backend host.
4. Deploy the frontend build output from `client/dist`.
5. Set `VITE_API_URL` to the deployed backend API base URL.
6. Configure the backend CORS origin to allow the deployed frontend URL.
7. Verify all endpoints with the production API URL before release.

## Future Improvements
- Authentication and role-based access control
- Resume uploads with secure file storage
- Recruiter dashboards and applicant status tracking
- Email notifications for new applications
- Saved jobs and candidate profiles
- Server-side audit logs
