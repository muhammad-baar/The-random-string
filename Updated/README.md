## Random String Generator (Flask + React)

A minimal single-page app that serves a React UI from a Flask backend. Click the button to fetch a random alphanumeric string from the server; a server-side counter tracks how many times it has been pressed. You can also reset the counter.

### Project structure

```
Updated/
  back.py        # Flask server (serves static files and JSON APIs)
  index.html     # HTML entry (loads React via CDN and front.js via Babel)
  front.js       # React UI (axios to call Flask APIs)
  style.css      # Basic styles
```

### Prerequisites

- Python 3.8+
- pip (Python package manager)

### Install and run (Windows / macOS / Linux)

```bash
# 1) (Optional) Create and activate a virtual environment
python -m venv .venv
# Windows PowerShell
.\.venv\Scripts\Activate.ps1
# macOS/Linux
# source .venv/bin/activate

# 2) Install dependencies
pip install flask flask-cors

# 3) Start the server (opens browser automatically)
python back.py
```

By default the app runs at `http://127.0.0.1:5000/` and should open automatically. If it doesn’t, open the URL manually.

### API endpoints

- `GET /` — Serves `index.html` and the static assets from the project root
- `GET /counter` — Returns the current press count
  - Response: `{ "counter": number }`
- `GET /random-string` — Increments and returns the counter with a random string
  - Response: `{ "string": string, "counter": number }`
- `GET /reset-counter` — Resets the counter to zero
  - Response: `{ "message": string, "counter": 0 }`

### Development notes

- The frontend is plain React (UMD) loaded via CDN; no Node toolchain required.
- Static files are served directly by Flask from the project root. Edit `front.js`, `style.css`, or `index.html` and refresh the browser.
- Flask runs with debug mode enabled by default in `back.py` (auto-reload on backend changes).

### Troubleshooting

- Browser didn’t open: Navigate to `http://127.0.0.1:5000/` manually.
- Port already in use: Edit the `run()` call in `back.py` to change `port`.
- CORS issues: `flask-cors` is enabled in `back.py`.

### License

MIT


