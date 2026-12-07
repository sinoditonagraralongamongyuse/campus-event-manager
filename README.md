<<<<<<< HEAD
# Campus Manager — Decoupled Headless Architecture

A full-stack **Campus Manager** web application built with a **decoupled / headless architecture**:

- **`api/`** — Headless **Laravel 13 JSON API** exposing structured REST endpoints (`/api/health`, `/api/events`), request validation via `FormRequest` classes, `JsonResource` serialization, server-side filtering/sorting, CORS support, and seeded sample data.
- **`client/`** — Standalone **React 19 + TypeScript + Vite** single-page application consuming the Laravel API over HTTP, featuring KPI summary cards, live search, category/status filters, a responsive card grid, and a create/edit modal with inline Laravel 422 validation feedback.

---

## Project Structure

```text
campus manager/
├── api/                         # Laravel 13 JSON API backend
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/EventController.php
│   │   │   ├── Requests/        # EventRequest, StoreEventRequest, UpdateEventRequest
│   │   │   └── Resources/EventResource.php
│   │   └── Models/Event.php
│   ├── config/cors.php
│   ├── database/
│   │   ├── migrations/2026_12_07_000001_create_events_table.php
│   │   └── seeders/EventSeeder.php
│   ├── routes/api.php
│   └── tests/Feature/EventApiTest.php
├── client/                      # Standalone React + TypeScript + Vite SPA
│   ├── src/
│   │   ├── components/          # StatsBar, FilterToolbar, EventCard, EventModal
│   │   ├── services/eventApi.ts
│   │   ├── types/event.ts
│   │   ├── utils/date.ts
│   │   ├── App.tsx
│   │   └── App.css
│   └── .env.example
└── README.md
```

---

## API Endpoints

Base URL (default): `http://127.0.0.1:8000/api`

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | API health check |
| `GET` | `/api/events` | List events with optional `?search=`, `?category=`, `?status=`, `?sort=soonest\|latest` and summary `meta` |
| `POST` | `/api/events` | Create a new campus event (returns `201` or `422` validation errors) |
| `GET` | `/api/events/{id}` | Fetch a single campus event |
| `PUT/PATCH` | `/api/events/{id}` | Update an existing campus event |
| `DELETE` | `/api/events/{id}` | Delete a campus event |

### Event Schema

- `title` (string, required)
- `category` (`Academic` | `Cultural` | `Sports` | `Workshop` | `Career` | `Community`, required)
- `location` (string, required)
- `organizer` (string, optional)
- `event_date` (`YYYY-MM-DD`, required)
- `event_time` (`HH:MM`, optional)
- `capacity` (integer >= 1, optional)
- `status` (`upcoming` | `ongoing` | `completed` | `cancelled`, default `upcoming`)
- `description` (text, optional)

---

## Running Locally

### 1. Start the Laravel JSON API (`api/`)

```powershell
cd "c:\xampp\htdocs\campus manager\api"
php artisan migrate --seed
php artisan serve --host=127.0.0.1 --port=8000
```

> **Using XAMPP MySQL instead of SQLite?**
> Update `api/.env` with `DB_CONNECTION=mysql`, `DB_HOST=127.0.0.1`, `DB_PORT=3306`, `DB_DATABASE=campus_manager`, `DB_USERNAME=root`, `DB_PASSWORD=`, create the database in phpMyAdmin, and run `php artisan migrate --seed`.

Run the backend feature tests:

```powershell
cd "c:\xampp\htdocs\campus manager\api"
php artisan test
```

### 2. Start the Standalone React Client (`client/`)

```powershell
cd "c:\xampp\htdocs\campus manager\client"
npm install
npm run dev
```

Open `http://127.0.0.1:5173` in your browser. To point the client at a different API host, copy `client/.env.example` to `client/.env` and set `VITE_API_BASE_URL`.

---

## Architecture Notes

1. **Why Decoupled API (Option B) over Inertia.js?**
   Separating the Laravel backend from the React SPA establishes a strict JSON contract (`EventResource` + `FormRequest` validation) so the frontend and backend can evolve, scale, and deploy independently without coupling Blade/server-rendered views to client state.
2. **Adding a React Native / Expo Mobile App Later:**
   Because all business logic, validation, filtering, and persistence live behind versionable `/api/*` JSON endpoints, a mobile client can reuse the exact same API and database with zero architectural rework—only adding token authentication (e.g., Sanctum) if user accounts are introduced.
=======
# campus-event-manager
for school
>>>>>>> 52b74f76c88fdcafcdd60e99747b6b5f63ec1e97
