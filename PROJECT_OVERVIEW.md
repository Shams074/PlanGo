# PlanGo — Project Overview

## What is PlanGo?

PlanGo is a travel-planning and expense-estimation web application focused on trips within Pakistan. It helps a traveler choose a destination, enter a departure point and trip length, select a budget style, and view an estimated cost breakdown. A destination gallery highlights places to visit around the country.

## What the application does

The current frontend lets a visitor:

- Enter a departure city, choose a destination, and specify the number of days.
- Select an Economy, Mid-Range, or Luxury travel style.
- See an estimated transport, accommodation, and food/miscellaneous cost in Pakistani rupees (PKR).
- Browse ten featured destinations, including Hunza Valley, Skardu, Swat Valley, Lahore, and Gwadar. Selecting a destination card fills it into the destination field.
- Use a responsive interface with animated imagery and destination cards.

The estimates are calculated in the browser from fixed example rates. They are useful for demonstrating the planning flow, but they are not live quotes and do not account for the actual route, current prices, or the number of travelers.

## What we built

The project has two parts:

1. **React frontend:** The main user experience, including the trip form, client-side estimate calculation, and destination gallery.
2. **Express/MongoDB backend:** A REST API for storing and managing destination records. It seeds a starter set of destinations when the database is empty.

**Current integration note:** The frontend currently uses destination data and images bundled with the app, and calculates estimates locally. It does not call the backend API yet. The backend is a separate capability available for a future frontend integration.

## Technology stack

| Area | Frameworks and libraries | Purpose |
| --- | --- | --- |
| Frontend | React 18, React DOM | Build and render the user interface with reusable components. |
| Frontend build tooling | Create React App (`react-scripts`) | Run the development server and create production builds. |
| Styling | Tailwind CSS, PostCSS, Autoprefixer | Compose responsive utility-based styles and process CSS. |
| Animation | Framer Motion | Animate the hero background, estimate panel, and destination cards. |
| Backend | Node.js, Express 5 | Run the HTTP server and expose the places REST API. |
| Database | MongoDB, Mongoose 9 | Store destination records and define their schema. |
| Backend middleware | CORS, body-parser | Allow cross-origin requests and parse JSON request bodies. |
| Other backend configuration | EJS | Registered as the Express view engine; the current routes return JSON and do not render EJS templates. |

## How the estimate works

When all four form fields are filled, the frontend applies a fixed transport amount and per-day accommodation and food/miscellaneous rates:

| Budget style | Transport (fixed) | Accommodation (per day) | Food and miscellaneous (per day) |
| --- | ---: | ---: | ---: |
| Economy | PKR 4,000 | PKR 2,500 | PKR 1,500 |
| Mid-Range | PKR 12,000 | PKR 8,000 | PKR 4,000 |
| Luxury | PKR 35,000 | PKR 25,000 | PKR 10,000 |

The total is calculated as:

**Transport + (accommodation per day × trip days) + (food/miscellaneous per day × trip days)**

The short loading state is a frontend demonstration; it does not represent a live calculation service.

## Backend API

The Express server mounts the places API at `/api/places`.

| Method | Route | Purpose |
| --- | --- | --- |
| `GET` | `/api/places` | Return all saved places. |
| `GET` | `/api/places/:id` | Return one place by its MongoDB ID. |
| `POST` | `/api/places` | Create a place from JSON fields: `name`, `description`, `image`, and `location`. |
| `PUT` | `/api/places/:id` | Update a saved place. |
| `DELETE` | `/api/places/:id` | Delete a saved place. |

Each place has a required name, optional description, image path, and location, plus a creation timestamp. On startup, the backend connects to the local MongoDB database `mernproject` and inserts starter destinations if the places collection is empty.

## Project layout

```text
PlanGo/
├── src/
│   ├── App.js                    # Root React component
│   ├── components/HeroSection.jsx # Trip form, estimate, and destination gallery
│   ├── assets/                   # Destination photographs used by the frontend
│   ├── index.css                 # Tailwind CSS entry point
│   └── index.js                  # React application entry point
├── public/                       # Static frontend files
├── backend/
│   ├── server.js                 # Express server, MongoDB connection, and seeding
│   ├── routes/places.js          # Places REST API
│   ├── models/Place.js           # Mongoose place model
│   └── public/images/            # Backend-served destination images
├── package.json                  # Frontend dependencies and scripts
└── PROJECT_OVERVIEW.md            # Project and presentation notes
```

## Running the project locally

### Frontend

From the repository root:

```bash
npm install
npm start
```

The development server opens at [http://localhost:3000](http://localhost:3000).

### Backend

In another terminal, with MongoDB running locally:

```bash
cd backend
npm install
node server.js
```

The backend listens on port `5000` by default. It uses `PORT` if that environment variable is set. The MongoDB connection is currently configured for `mongodb://localhost:27017/mernproject`.

## Short presentation script

> “PlanGo is a travel-planning web app focused on destinations in Pakistan. A traveler can enter a starting point, choose a destination, set the trip duration and budget style, and see an estimated breakdown for transport, accommodation, and food in Pakistani rupees. The interface is built with React, styled with Tailwind CSS, and animated with Framer Motion. We also built an Express and MongoDB backend that provides a REST API for managing destinations. Right now, the estimate and destination gallery run from frontend data, so connecting the UI to the backend and replacing example rates with current travel prices are natural next steps.”

## Possible next steps

- Connect the destination gallery to the places API.
- Replace fixed estimate values with configurable or current destination and route pricing.
- Add validation for positive trip durations and clearer user-facing error states.
- Add environment-based backend configuration and document deployment requirements.
