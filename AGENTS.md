# AGENTS.md

Single-package Express API (ESM) — notes service. No tests, linter, or typecheck scripts exist.

## Commands

- `npm start` — run server
- `npm run dev` — watch mode (`node --watch`, requires Node >= 18.11)
- Verify changes by starting the server and hitting endpoints; `GET /notas` / `POST /notas` without a token must return 401.

## Architecture

Request flow: route → middleware → controller → service → repository → model.

- Entry: `src/server.js` → `src/app.js` (global middleware, error handler) → `src/routes/index.js` (mounts `/notas`)
- Layers under `src/`:
  - `routes/` — HTTP wiring
  - `controllers/` — req/res handling only
  - `services/` — business logic
  - `data/` — in-memory repository (`notas.db.js`)
  - `models/` — entity + validation (`nota.model.js`)
  - `middleware/` — `auth.middleware.js`, `error.middleware.js`
  - `config/` — `env.js`, `keys.js`

New endpoint recipe: add logic to `services/notas.service.js` (and `data/notas.db.js` if it touches data), expose a handler in `controllers/notas.controller.js`, wire it in `routes/notas.routes.js`.

## Conventions

- ESM imports must include the `.js` extension.
- Code comments, variable names, and API response fields are in Spanish (e.g. `titulo`, `contenido`, `mensaje`). Keep new code consistent.
- Services throw `new Error(msg)` with `error.status = 4xx`; `error.middleware.js` serializes as `{ error }`. Do not handle errors inline in controllers.
- In-memory DB in `data/notas.db.js` resets on every restart — no real persistence.
- All `/notas` routes are protected by `authenticateJWT` (RS256, verified with the public key).

## Gotchas

- `keys/public.pem` is read synchronously at boot in `src/config/keys.js`; if missing, the server crashes on start.
- Only the public key lives in the repo — valid RS256 test tokens cannot be minted locally, so only the 401 (missing token) and 403 (invalid token) paths are testable.
- Port = `PORT` (`.env` or env var), default 4000 (`src/config/env.js`).
