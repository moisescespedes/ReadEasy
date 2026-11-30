# ReadEasy
Goodreads rework with better UI and analytics.

## Project layout
```
server/                 Flask API
  app.py                create_app() factory (auto-detected by `flask --app app`)
  config.py             settings, read from server/.env
  extensions.py         db, migrations, JWT objects
  models/               SQLAlchemy models (User, ...)
  routes/               one blueprint per feature, registered in routes/__init__.py
  validation.py         input rules (email, password, 13+ birthday)
  migrations/           database schema history (Flask-Migrate / Alembic)
  .env                  secrets, NOT committed (template: .env.example)
  .flaskenv             Flask CLI defaults, e.g. port 5001
  requirements.txt
client/                 React + Vite
  src/api/client.js     fetch wrapper — call `api.get('/health')` etc.
  src/auth/             login state (useAuth), route guards, form validation
  src/components/       shared UI (Layout, AuthLayout, Header, FormField, ...)
  src/pages/            one component per route, wired up in App.jsx
```

All API routes live under `/api`. In development, Vite proxies `/api/*` to Flask
on port 5001 (5000 is taken by macOS AirPlay), so the client just calls relative paths.

Auth: `/api/auth/register`, `/login`, `/logout`, `/refresh`, `/me`. Tokens are JWTs in
HttpOnly cookies; the client sends the `csrf_*` cookie back as `X-CSRF-TOKEN`.

## First-time setup
MySQL (official installer, start it from System Settings → MySQL), then as root create
the database and an app user whose password matches `DATABASE_URL` in `server/.env`:
```sql
CREATE DATABASE readeasy CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
CREATE USER 'readeasy'@'localhost' IDENTIFIED BY '<password>';
CREATE USER 'readeasy'@'127.0.0.1' IDENTIFIED BY '<password>';
GRANT ALL PRIVILEGES ON readeasy.* TO 'readeasy'@'localhost';
GRANT ALL PRIVILEGES ON readeasy.* TO 'readeasy'@'127.0.0.1';
```

```
cd server
cp .env.example .env        # then fill in the values
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
flask --app app db upgrade  # create/update tables

cd ../client
npm install
```

## Running the application
1. Flask server (in `server/`):
    ```
    source .venv/bin/activate
    flask --app app --debug run
    ```
2. Client (in `client/`):
    ```
    npm run dev
    ```
3. Open http://localhost:5173. Signed-out visitors land on `/register`; the footer shows `API ok` when Flask is reachable.

## Adding things
- **API endpoint:** create `server/routes/<feature>.py` with a Blueprint, then register it in `server/routes/__init__.py`. Protect it with `@jwt_required()`.
- **Database change:** edit/add a model in `server/models/`, then `flask --app app db migrate -m "describe it"` and `flask --app app db upgrade`.
- **Page:** create `client/src/pages/<page>.jsx` and add a `<Route>` in `client/src/App.jsx`.
