# GreenSpaces-Manolo

Frontend-only web GIS starter project for mapping urban green spaces in Manolo Fortich, Bukidnon, Philippines.

## Tech Stack

- React (Vite)
- Leaflet + react-leaflet
- OpenStreetMap tiles
- Local mock data (no backend, no database)

## Features

- Interactive map centered on Manolo Fortich
- Mock green-space markers rendered on map
- Marker popup with name, type, description, latitude, and longitude
- Filter markers by type using modern chip controls
- Add Marker Mode toggle and floating action button to prevent accidental placement
- Click map to capture coordinates, then submit marker from panel form
- Marker auto-popup after add and optional radius highlight on marker click
- Marker persistence in localStorage (survives page refresh)
- Component-based architecture for scalability

## Project Structure

```text
.
├── index.html
├── package.json
├── src
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   ├── components
│   │   ├── AddMarkerHandler.jsx
│   │   ├── ControlPanel.jsx
│   │   ├── FilterControl.jsx
│   │   ├── MapView.jsx
│   │   └── MarkerLayer.jsx
│   └── data
│       └── greenSpaces.js
└── vite.config.js
```

## How It Works

1. `src/data/greenSpaces.js` provides initial mock markers.
2. `src/App.jsx` manages global marker and filter state with React hooks.
3. `src/components/MapView.jsx` renders map, tile layer, controls, and marker interactions.
4. `src/components/MarkerLayer.jsx` renders marker set and popups.
5. `src/components/AddMarkerHandler.jsx` listens for map click events and creates new markers.
6. `src/components/FilterControl.jsx` filters marker display by selected type.
7. Marker data is loaded from and synced to localStorage under the key `greenspaces-markers-v1`.

## Run Locally

1. Install dependencies:

	```bash
	npm install
	```

2. Start development server:

	```bash
	npm run dev
	```

3. Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Deploy To Vercel

This project is pre-configured for Vercel using `vercel.json`.

### Option 1: Deploy from Vercel dashboard

1. Push this repo/branch to GitHub.
2. In Vercel, click **Add New Project** and import this repository.
3. Framework preset: **Vite** (auto-detected).
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

### Option 2: Deploy with Vercel CLI

```bash
npm i -g vercel
vercel
```

Then for production:

```bash
vercel --prod
```

### Notes

- SPA rewrite support is configured in `vercel.json`.
- Marker data persistence uses browser `localStorage`, so it is per-device/per-browser.

## Notes For Future Backend Integration

- Current marker model is API-ready (`id`, `name`, `type`, `description`, `latitude`, `longitude`).
- Replace localStorage with API calls in `App.jsx` later.
- Keep component interfaces stable while swapping data source.