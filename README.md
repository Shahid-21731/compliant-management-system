# Complaint Management System

## Project Overview
A full-stack web application where users raise complaints and support staff manage their resolution. All data is stored in MongoDB.

**Critical business rule:** feedback can be submitted only after a complaint is marked **CLOSED**. The backend rejects any earlier attempt with a `400` response, whatever the frontend shows.

## Live Links
- Frontend: https://compliant-management-system.vercel.app
- Backend: https://compliant-management-system-1.onrender.com

The backend runs on a free Render instance, so the first request after a period of inactivity can take about a minute.

## Tech Stack
- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Atlas in production), Mongoose
- **Authentication:** JWT, bcryptjs
- **Hosting:** Vercel (frontend), Render (backend), MongoDB Atlas (database)

## User Roles and Permissions
| Role | Permissions |
|---|---|
| USER | Register, log in, raise complaints, view own complaints, submit feedback (only after CLOSED) |
| SUPPORT | Log in, view all complaints, update complaint status |

Role checks are enforced on the backend APIs (JWT plus role middleware) and on the frontend routes.

## API Endpoints
| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | /api/auth/register | Public | Register a user |
| POST | /api/auth/login | Public | Log in and receive a JWT |
| POST | /api/complaints | USER | Raise a complaint |
| GET | /api/complaints/my | USER | View own complaints |
| GET | /api/complaints | SUPPORT | View all complaints |
| PATCH | /api/complaints/:id/status | SUPPORT | Update status (OPEN, IN_PROGRESS, RESOLVED, CLOSED) |
| POST | /api/feedback | USER | Submit feedback (400 unless the complaint is CLOSED, 409 if already submitted, 403 if not the owner) |

Protected routes need the header `Authorization: Bearer <token>`.

## Database Schema
**User:** name, email (unique), password (hashed), role (USER or SUPPORT), timestamps

**Complaint:** title, description, category, status (OPEN, IN_PROGRESS, RESOLVED, CLOSED), user (reference to User), timestamps

**Feedback:** complaint (reference to Complaint, unique), user (reference to User), rating (1 to 5), comment, timestamps

## Run Locally
1. Install Node.js and MongoDB, then clone the repository.
2. Backend:
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```
3. Frontend (in a second terminal):
   ```bash
   cd frontend
   npm install
   cp .env.example .env
   npm run dev
   ```
4. Open http://localhost:5173

### Environment variables
Backend `.env`: `PORT`, `MONGO_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`

Frontend `.env`: `VITE_API_URL` (for example `http://localhost:5000/api`)