# Z Energy Station Locator

The Z Energy Station Locator helps users find nearby stations, filter by services, view fuel prices, and compare stations across New Zealand. The project is split into a React frontend and an Express/MongoDB backend.

## Collaborators

- annaramezoni
- Cajun Hunia
- Sarita-Jo Ryder
- shubha1994-dev

## Requirements

- Node.js and npm
- MongoDB (Atlas or a local instance)

## Run locally

Start the backend and frontend in separate terminals from the project root.

### 1. Configure and start the backend

Create the backend environment file:

```bash
cd M5-backend
npm install
cp .env.example .env
```

Set `MONGO_URI` in `M5-backend/.env` to your MongoDB connection string. The example uses the `z-journey-hub` database:

```dotenv
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/z-journey-hub
PORT=5000
```

Keep `.env` private; do not commit it. Start the API:

```bash
npm run dev
```

The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health` for `{"status":"ok"}`. Request and database connection logs appear in the backend terminal.

### 2. Start the frontend

In another terminal, from the project root:

```bash
cd M5-frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Relative `/api` requests are proxied to the local backend; the station-results page currently calls `http://localhost:5000` directly.

## Scripts

Run backend scripts from `M5-backend`:

| Command               | Description                                                                  |
| --------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`         | Start the API with nodemon.                                                  |
| `npm start`           | Start the API with Node.js.                                                  |
| `npm run seed`        | Add or update stations from `seed/stations.json` in the configured database. |
| `npm run cli -- help` | Show station-data CLI commands.                                              |

Run frontend scripts from `M5-frontend`:

| Command           | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the Vite development server.    |
| `npm run build`   | Create a production build in `dist/`. |
| `npm run lint`    | Run Oxlint.                           |
| `npm run preview` | Preview the production build locally. |

## Frontend features

- Search by location or use the browser's current location.
- Browse stations in map or list views and filter by fuel, distance, and services.
- View station details, prices, hours, and available services.
- Compare fuel prices between selected stations.
- Responsive navigation and interactive maps using React Leaflet and OpenStreetMap.

## API endpoints

The Express API is mounted in `M5-backend/server.js`:

| Method and path            | Purpose                                                                                                                                                                                                                             |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /api/health`          | Check server health.                                                                                                                                                                                                                |
| `GET /api/results`         | Find stations near a location. Requires `latitude` and `longitude`. Optional: `distance` (km, defaults to `10`), `fuel` (`z91`, `zxPremium`, or `diesel`), `sort` (`cheapest` or `nearest`), and `services` (comma-separated keys). |
| `GET /api/stations/:id`    | Get a station by its MongoDB ID.                                                                                                                                                                                                    |
| `GET /api/compare/options` | Get nearby station options. Optional: `fuel` (defaults to `z91`), `radius` (5, 10, 25, or 50 km; defaults to `10`), and `lat`/`lng` (default to Christchurch when both are omitted).                                                |
| `GET /api/compare`         | Compare 2 or 3 station IDs using `ids`; optional `fuel`, `lat`, and `lng` parameters.                                                                                                                                               |
| `GET /api/hub`             | Mounted, but no handler is currently implemented.                                                                                                                                                                                   |

Service keys are `carwash`, `ev`, `lpg`, and `coffee`. Example:

```text
http://localhost:5000/api/results?latitude=-43.5321&longitude=172.6362&distance=10&fuel=z91&sort=cheapest
```

## Project structure

```text
Mission-5-phase-2/
├── M5-frontend/       # React, Vite, and CSS Modules application
├── M5-backend/        # Express API, MongoDB model, seed data, and CLI
├── design-assets/     # Shared design files
└── docs/              # Project and sprint documentation
```
