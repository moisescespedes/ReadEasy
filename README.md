# ReadEasy
Goodreads rework with better UI and analytics.

## Project layout
```
server/                 Flask API
  app.py                create_app() factory (auto-detected by `flask --app app`)
  config.py             settings, overridable via env vars
  routes/               one blueprint per feature, registered in routes/__init__.py
  requirements.txt
client/                 React + Vite
  src/api/client.js     fetch wrapper — call `api.get('/health')` etc.
  src/components/       shared UI (Layout, Header)
  src/pages/            one component per route, wired up in App.jsx
```

All API routes live under `/api`. In development, Vite proxies `/api/*` to Flask
on port 5000, so the client just calls relative paths.

## First-time setup
```
cd server
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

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
3. Open http://localhost:5173. The home page shows `API: ok` when both are running.

## Adding things
- **API endpoint:** create `server/routes/<feature>.py` with a Blueprint, then register it in `server/routes/__init__.py`.
- **Page:** create `client/src/pages/<page>.jsx` and add a `<Route>` in `client/src/App.jsx`.
