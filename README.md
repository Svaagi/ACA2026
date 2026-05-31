# Recipe App

A Recipe & Ingredient management application split into two cleanly separated packages:

```
.
├── backend/    # Node.js + Express REST API (in-memory storage, seeded on start)
└── frontend/   # Vite + React + TypeScript single-page app
```

The two packages are independent: the backend exposes a REST API on
`http://localhost:3000`, and the frontend is a separate Vite app that talks to
it through a dev proxy (so there are no CORS issues in development).

## Running the app

Open two terminals.

### 1. Backend (`http://localhost:3000`)

```bash
cd backend
yarn install
yarn start
```

On startup the API seeds 12 recipes and 12 ingredients into its in-memory
store so the frontend has data to display.

### 2. Frontend (`http://localhost:5173`)

```bash
cd frontend
yarn install
yarn dev
```

Then open the printed URL (default `http://localhost:5173`). Requests to
`/recipe/*` and `/ingredient/*` are proxied to the backend automatically.

## Frontend routes

| Route | View |
|---|---|
| `/recipes` | Paginated recipe list with category & difficulty filters |
| `/recipes/:id` | Recipe detail |
| `/ingredients` | Paginated ingredient list with category filter |
| `/ingredients/:id` | Ingredient detail |

`/` redirects to `/recipes`.

## Notes

- The backend stores fields in `snake_case`; the frontend API layer
  (`frontend/src/features/*/api`) maps them to the `camelCase` types defined in
  `frontend/src/types`.
- List filters are applied on the client to the current page, since the backend
  `list` endpoint paginates but does not filter.
