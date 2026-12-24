# Campus Facility Complaint Management System (FSD3 MT2)
BY Anjali Raghav

Full-stack web application built with React.js (Vite), Node.js, Express.js, MongoDB, and Mongoose.

## Features
- Submit campus facility complaints with validation (default status: `Pending`)
- Dashboard showing Total, Pending, In Progress, and Resolved counts
- View all complaints, search by roll number, filter by category and status
- View complaint details, update status (`Pending`, `In Progress`, `Resolved`), and delete complaints

## Folder Structure
- `frontend/` – React (Vite) application
- `backend/` – Node.js / Express REST API with Mongoose

## How to Run Locally
- **Backend:** `cd backend`, `npm install`, add `.env` from `.env.example`, `npm run dev`
- **Frontend:** `cd frontend`, `npm install`, add `.env` from `.env.example`, `npm run dev`
