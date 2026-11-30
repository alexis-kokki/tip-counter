# Tip Counter

A mobile-first Progressive Web App (PWA) designed for delivery riders, waiters, hospitality and food service workers, drivers, tour guides, and anyone who receives tips.

Easily track daily tips, manage customer records, view calendar-based earnings, and analyze income statistics with offline support and persistent local storage.

## Run locally

Serve the repository root with a local HTTP server (e.g. `python -m http.server 8000`). Open `http://localhost:8000`.

## Structure

- `index.html`: application shell
- `css/`: base styles and theme overrides
- `js/`: storage, counter, calendar, statistics and settings
- `app.js`: navigation, event handlers and startup
- `sw.js`: offline cache
- `manifest.json`: PWA metadata

## Data

Records are stored locally on the device. Export JSON backups regularly. No account or backend is required.
