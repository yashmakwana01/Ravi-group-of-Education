# Ravi Group of Education

Public-facing, multi-page education consultancy website migrated to a React/Vite frontend and an independent Express API.

## Requirements

- Node.js 20 or newer
- npm

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Vite serves the website at <http://localhost:5173>. Production assets can be built with `npm run build` and previewed with `npm run preview`.

## Backend

Open a second terminal:

```powershell
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

The API listens at <http://localhost:4000>. `GET /api/health` is the health check. `POST /api/enquiries` accepts admission enquiries; `POST /api/contact` accepts contact messages. The Vite website calls this API directly. Set `VITE_API_BASE_URL` in `frontend/.env` if the API is hosted elsewhere, and set `CORS_ORIGIN` in `backend/.env` to the frontend origin(s).

## Data and integrations

The backend uses a small in-memory repository by default (`DATABASE_PROVIDER=memory`) so the site runs without invented database credentials or a presumed database. In-memory records are lost when the backend restarts and are not suitable for production persistence. Add a repository adapter in `backend/models/` and select it through `backend/config/database.js` before configuring a real database. Never put database credentials in frontend environment variables.

The original browser-only duplicate check and sample WhatsApp delivery log were replaced with server-side validation, duplicate enquiry detection, and a real Lead ID response. A database and WhatsApp provider have not been configured; no WhatsApp delivery is claimed or simulated by the new application.

## Public routes

- `/` — Home
- `/about` — About Us
- `/approvals` — Approvals & Recognitions
- `/contact` — Contact
- `/courses` — Courses
- `/distance-education` — Distance Education
- `/faq` — Frequently Asked Questions
- `/online-universities` — Online Universities
- `/placement` — Placement & Career Support
- `/regular-colleges` — Regular Colleges
- `/testimonials` — Student Testimonials

Each route uses the shared responsive navigation and footer. The frontend and backend are installed and run independently.
