# Frontend Workspace

This folder groups the two frontend projects used by the RentalSystem backend:

- `customer` — previously `rental-frontend` (customer-facing app)
- `owner` — previously `rentify` (owner-facing app)

Quick tasks
- Install dependencies for each app
- Run either app separately, or run both concurrently from the backend

Install & run (per-app)

From the repo root (project_may_batch):

```bash
# Customer frontend (Vite)
cd frontend/customer
npm install
npm run dev

# In another terminal: Owner frontend (Vite)
cd ../../frontend/owner
npm install
npm run dev
```

Run from the backend (`RentalSystem`) using provided scripts

```bash
cd RentalSystem
# Runs customer dev server (script uses relative path to frontend/customer)
npm run dev:customer
# Runs owner dev server
npm run dev:owner
```

Run both frontends concurrently (optional)

1) Install `concurrently` in the `RentalSystem` folder:

```bash
cd RentalSystem
npm install --save-dev concurrently
```

2) Add this script to `RentalSystem/package.json` (optional):

```json
"dev:frontend": "concurrently \"npm run dev:customer\" \"npm run dev:owner\""
```

Then run:

```bash
npm run dev:frontend
```

Notes & troubleshooting
- Both frontends use Vite; if both attempt to use the same port you may be prompted to use another port. You can set explicit ports in each project's `package.json` `dev` script or in `vite.config.js`.
- The `RentalSystem` `dev:customer` and `dev:owner` scripts use relative `cd` to `../frontend/...` — run them from inside the `RentalSystem` folder.
- The original top-level folders were moved into this `frontend` folder. If you'd prefer them deleted or archived in a ZIP, tell me and I'll do that.

If you want, I can:
- Add the `dev:frontend` script to `RentalSystem/package.json` and install `concurrently`.
- Add example `.env` or port overrides to each frontend.
