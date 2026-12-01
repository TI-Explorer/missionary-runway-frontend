# Missionary Runway Manager: Front End

A Vue 3 web app for churches that have sent missionaries abroad. It shows how many months each missionary's funds will last (their *runway*), taking currency exchange rates into account, so a church can see who is running low before it becomes a problem.

Built for **BMIS 530**.

The calculations and data live in the companion REST API: [missionary-runway-backend](https://github.com/TI-Explorer/missionary-runway-backend).

## Features

- **Dashboard** listing every missionary with their region, current balance, monthly cost, and runway in months. A runway under 3 months is shown in a pulsing red badge.
- **Add Missionary** form for name, balance, monthly cost, region, and currency (USD, KES, EUR, or THB)
- **Add Donation** form: pick a missionary and add funds to their balance. A yearly pledge is divided by 12 so only the monthly portion is added.
- **Currency-aware runway.** The back end converts the balance using the missionary's currency and applies a safety buffer; this app displays the result.

## Screens

| Route | Screen | Purpose |
|---|---|---|
| `/` | Dashboard (`MissionaryList.vue`) | View all missionaries and their runway |
| `/add-missionary` | Add Missionary (`AddMissionary.vue`) | Create a missionary |
| `/add-donation` | Add Donation (`AddDonation.vue`) | Add funds to a missionary's balance |
| `/about` | About (`AboutView.vue`) | Short description of the project |

## Tech Stack

| Area | Technology |
|---|---|
| Framework | Vue 3 (single-file components) |
| Routing | Vue Router 4 |
| Build tool | Vite 7 |
| Data fetching | Browser `fetch` API (no extra HTTP library) |
| Styling | Plain CSS, split by area in `src/assets` |

## Project Structure

```
.
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.js                  App entry point: creates the Vue app and installs the router
    ├── App.vue                  Root component with the navigation bar
    ├── router/index.js          Route definitions
    ├── views/
    │   ├── MissionaryList.vue   Dashboard
    │   ├── AddMissionary.vue
    │   ├── AddDonation.vue
    │   └── AboutView.vue
    └── assets/
        ├── main.css, base.css          Global styles
        ├── navigation.css              Navigation bar
        ├── dashboard_styles.css        Dashboard table and runway badge
        └── forms.css                   Add Missionary and Add Donation forms
```

### How it works

Each screen loads its own data when it opens. The dashboard first requests the list of missionaries, then requests each missionary's runway separately, so a row shows "Calculating..." until its number arrives. The Add Missionary form loads the list of regions to fill its dropdown, and submits the new missionary as JSON.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) `^20.19.0` or `22.12.0` and newer (required by Vite 7)
- The back end running locally (see its README), which in turn needs PostgreSQL

### Run the app

Start the back end first, then:

```bash
git clone https://github.com/TI-Explorer/missionary-runway-frontend.git
cd missionary-runway-frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

The back end only accepts requests from `http://localhost:5173`, which is Vite's default port. If another program is already using that port, Vite quietly picks the next one and the browser will block the requests. To make Vite fail instead of switching ports, use:

```bash
npm run dev -- --strictPort
```

### Other commands

| Command | What it does |
|---|---|
| `npm run build` | Builds the app for production into `dist/` |
| `npm run preview` | Serves the production build locally |

## Back End API

The app expects the back end at `http://localhost:8080` and uses these endpoints:

| Method | Endpoint | Used by | Notes |
|---|---|---|---|
| GET | `/missionaries` | Dashboard, Add Donation | Returns a list of missionaries |
| GET | `/missionaries/{id}/runway` | Dashboard | Returns the runway in months as a number |
| GET | `/regions` | Add Missionary | Returns regions, each with an `id` and `regionName` |
| POST | `/missionaries` | Add Missionary, Add Donation | Saves a missionary. Add Donation re-posts the record, including its `id`, with the updated balance. |

**Regions must exist before you add a missionary.** The Region dropdown is filled from the database, so add at least one region first. For example, in PostgreSQL:

```sql
INSERT INTO region (region_name, director_name) VALUES ('East Africa', 'Example Director');
```

**Currency types.** The currency choices on the Add Missionary form map to the positions in the back end's exchange rate table: `0` USD, `1` KES (Kenyan shilling), `2` EUR, `3` THB (Thai baht).

## Known Limitations and Next Steps

- **The API address is hardcoded** (`http://localhost:8080`) in three views. Moving it to a Vite environment variable such as `VITE_API_URL` would make deployment easier.
- **The dashboard assumes every missionary has a region.** A missionary saved without one will break the table row.
- **Donations only change the balance.** The Add Donation screen re-saves the missionary with a larger balance but does not yet record the gift as a donation (the back end already has donor and donation models).
- **Feedback uses browser alerts**, and there are no loading or error messages beyond "Calculating...".
- **No automated tests or linting** are set up yet.
- **Leftover starter files.** The icon components in `src/components/icons` came with the Vite template and are not used.

