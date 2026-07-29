# Ticket Booking

A simple ticket booking app with a React frontend and Express backend.

## Project structure

- `backend/` — Express API server
- `frontend/` — Vite + React app

## Getting started

### Backend

```bash
cd backend
npm install
npm test
npm run dev
```

The backend listens on port `4000` and exposes:

- `GET /api/events`
- `POST /api/book`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on port `3000` and proxies `/api` to the backend.

## Notes

- The backend uses in-memory event data.
- Booking decreases the available seat count for the selected event.
- The project currently supports a simple booking flow and validation.
