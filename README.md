# Workshop Booking App (React + Express)

GitHub repository: https://github.com/Zara0011/workshop-booking-app.git   <!-- replace with your link -->

A small full-stack app. The Express API keeps workshops and bookings in memory;
the React (Vite) front end lists workshops and lets a student book one.

## Requirements
Node.js 18 or newer.

## Install and run

### 1. API (`api` folder)
```bash
cd api
npm install
cp .env.example .env     # optional, PORT falls back to 3000
npm start                # http://localhost:3000
```

### 2. Client (`client` folder), in a second terminal
```bash
cd client
npm install
npm run dev              # http://localhost:5173
```
The Vite dev server proxies `/api` to `http://localhost:3000`, so start the API first.

## API
| Method | Route            | Description                                   |
|--------|------------------|-----------------------------------------------|
| GET    | /api/workshops   | list of workshops                             |
| GET    | /api/bookings    | all bookings made so far                      |
| POST   | /api/bookings    | body `{ name, workshopId }` -> 201 / 400 / 404 |

## Lighthouse
Run `npm run build && npm run preview` in `client` and audit http://localhost:4173.
See `evaluation.md` for the results.
