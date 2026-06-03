<<<<<<< HEAD
# skillscanjobs
=======
# Job Scan

Resume Intelligence and Job Matching platform built with FastAPI, React, Tailwind, MongoDB, React Router, Recharts, and Gemini-ready structured analysis.

## Features

- Resume upload for `PDF`, `DOCX`, and text input
- Resume parsing into structured sections
- JD parsing for required skills, preferred skills, keywords, and role type
- Resume vs JD matching with weighted scoring
- ATS analysis with issues, improvements, and keyword suggestions
- Role prediction, job recommendations, company suggestions, and career insights
- Saved history and recommendation feed backed by MongoDB
- Improved resume PDF export from the frontend
- Strict JSON response contract for UI and future exports

## Backend

Path: [backend/app/main.py](/c:/Users/CHARAN/OneDrive/Desktop/Job-Scan/backend/app/main.py)

Install and run:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

API endpoints:

- `POST /api/upload-resume`
- `POST /api/analyze`
- `POST /api/match`
- `POST /api/ats`
- `GET /api/recommendations`
- `GET /api/history`

MongoDB collections used:

- `users`
- `resumes`
- `job_descriptions`
- `analysis_results`

## Frontend

Path: [frontend/src/App.jsx](/c:/Users/CHARAN/OneDrive/Desktop/Job-Scan/frontend/src/App.jsx)

Install and run:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

## Environment

Root example: [.env.example](/c:/Users/CHARAN/OneDrive/Desktop/Job-Scan/.env.example)

Important variables:

- `GEMINI_API_KEY`
- `MONGODB_URI`
- `MONGODB_DB_NAME`
- `VITE_API_BASE_URL`

If `GEMINI_API_KEY` is missing, the backend falls back to deterministic heuristic analysis so the app still works locally.

## Frontend Structure

- `frontend/src/components`
- `frontend/src/pages`
- `frontend/src/services`
- `frontend/src/hooks`
- `frontend/src/utils`

## Backend Structure

- `backend/app/routes`
- `backend/app/controllers`
- `backend/app/services`
- `backend/app/models`
- `backend/app/schemas`
- `backend/app/utils`
>>>>>>> master
