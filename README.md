# Recruitment Management API

A backend REST API system that helps companies manage their entire recruitment process — from posting jobs to tracking candidates through hiring stages.

---

## What Problem Does This Solve?

Many companies still track applicants manually using spreadsheets, which causes:
- Lost candidate information
- Slow hiring decisions
- Disorganized recruitment data

This API solves that by providing a structured digital recruitment system.

---

## the Features

- Recruiter authentication with JWT
- Create and manage job postings
- Candidates can apply with CV upload
- Track candidates through hiring stages
- Search and filter candidates
- View hiring statistics

---

## Technologies and stack Used

- **Node.js** — Runtime environment
- **Express.js** — Web framework
- **MongoDB** — Database
- **Mongoose** — MongoDB object modeling
- **JWT** — Authentication
- **Bcryptjs** — Password hashing
- **Multer** — File uploads
- **Morgan** — HTTP request logger

---

## Project Structure
```
recruitment-management-api/
├── config/          # Database connection
├── controllers/     # Request handlers and business logic
├── middlewares/     # Auth and error handling middleware
├── models/          # MongoDB schemas
├── routes/          # API route definitions
├── utils/           # Helper functions
├── uploads/         # Uploaded resume files
├── .env             # Environment variables (these are not pushed to GitHub)
└── index.js         # Entry point
```

---

## Getting Started

### The Prerequisites
- Node.js installed
- MongoDB installed locally or MongoDB Atlas account
- Postman for testing

### Installation

1. Clone the repository
```bash
git clone https://github.com/FrancisHenry/recruitment-management-api.git
```

2. Navigate into the project folder
```bash
cd recruitment-management-api
```

3. Install dependencies
```bash
npm install
```

4. Create a `.env` file in the root and add:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/recruitment-management
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=7d
```

5. Start the development server
```bash
npm run dev
```

---

## API Endpoints

### Base URL
```
http://localhost:3000/api/v1
```

### Auth Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /auth/register | Register a recruiter | No |
| POST | /auth/login | Login a recruiter | No |
| GET | /auth/me | Get logged in recruiter | Yes |

### Job Endpoints
| Method | Endpoint | Description            | Auth Required |
|--------|----------|-------------|------------------|
| POST | /jobs |      Create a job posting    | Yes |
| GET | /jobs | Get recruiter's jobs          | Yes |
| GET | /jobs/all | Browse all active jobs    | No |
| GET | /jobs/:id | Get single job details    | No |
| PATCH | /jobs/:id | Update a job            | Yes |
| PATCH | /jobs/:id/deactivate | Deactivate a job | Yes |

### Application Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /apply/:jobId | Apply for a job | No |
| GET | /jobs/:jobId/applicants | View job applicants | Yes |
| PATCH | /applications/:id/stage | Update candidate stage | Yes |
| GET | /candidates/search | Search candidates | Yes |
| GET | /hiring/stats | View hiring statistics | Yes |

---

## Hiring Stages

Candidates move through these stages:
```
Applied → Shortlisted → Interview → Hired → Rejected
```

## Search & Filter

Filter candidates by stage:

GET /api/v1/candidates/search?stage=shortlisted
__________________________________________

Search by name or email:

GET /api/v1/candidates/search?search=jane
__________________________________________

Filter by job:

GET /api/v1/candidates/search?jobId=YOUR_JOB_ID
______________________________________________



## Project contributors Or Authors

"Francis Henry" and "Saintdavid44"
Backend Engineers

---