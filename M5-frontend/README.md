# Z Energy Station Locator

## Project Overview

The development team will bring the UX team's Figma redesign to life.

The goal is to improve the Z Energy station locator, making it easier for users to find stations, filter available services, view fuel prices, and compare options across New Zealand.

## Collaborators

- annaramezoni
- Cajun Hunia
- Sarita-Jo Ryder
- shubha1994-dev

## Folder Structure

```text
M5-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── pages/
│   │   ├── Home/
│   │   ├── JourneyHub/
│   │   ├── StationResults/
│   │   ├── StationDetails/
│   │   └── ComparePrices/
│   │
│   ├── sharedComponents/
│   │   ├── Buttons.jsx
│   │   ├── Buttons.module.css
│   │   ├── Footer.jsx
│   │   ├── Footer.module.css
│   │   ├── NavbarBottom.jsx
│   │   ├── NavbarBottom.module.css
│   │   ├── NavbarTop.jsx
│   │   ├── NavbarTop.module.css
│   │   ├── StationMap.jsx
│   │   └── StationMap.module.css
│   │
│   ├── utils/
│   │   ├── constants.js
│   │   ├── geocode.js
│   │   └── useMediaQuery.js
│   │
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── router.jsx
│
├── index.html
├── package.json
└── README.md
```

## Shared Components

The `sharedComponents` folder contains reusable UI components shared across different pages of the application.

### NavbarTop

The top navigation bar includes:

- Z Energy logo.
- Search button.
- Menu button that opens a full-screen navigation menu.
- Navigation links to the Journey Hub, station map, and fuel comparison pages.
- Automatic menu closing when a navigation link is selected.

### NavbarBottom

The bottom navigation bar provides quick access to the main sections of the Journey Hub:

- Home
- Map
- Services
- Compare

The active navigation link is highlighted with a corresponding icon and text colour.

### Buttons

A reusable button component that supports different visual variants across the application, including fuel selection chips, filter chips, distance options, and navigation actions.

### StationMap

A reusable map component built with React Leaflet. It displays station locations, fuel prices, and the user's current location.

The component is configurable through props, allowing it to be reused across different pages with different map settings.

## Station Results and Map

The `StationResults` page allows users to explore nearby Z Energy stations through an interactive map or a list view.

### StationResults

The component manages the station search interface and user interactions using React state and shared application state provided through React Router's Outlet context.

Current features include:

- **Location search:** Users can enter a location, which is converted into geographical coordinates using the `geocode()` helper function.
- **Current location:** Uses the browser's Geolocation API to retrieve the user's current coordinates and update the search centre.
- **Fuel selection:** Options for Z91, ZX Premium, and Diesel.
- **Service filters:** Filter stations by available services, including car wash, EV charging, LPG swap, and coffee. Multiple filters can be selected simultaneously.
- **Distance filters:** Display stations within 5 km, 10 km, 25 km, or 50 km of the selected search location.
- **Map/List toggle:** Switch between the interactive map and station list on smaller screens. On desktop screens (1200px and above), both views are displayed simultaneously.
- **Sorting:** Sort station results by cheapest fuel price or nearest distance.
- **Station information:** Displays station names, distances, opening hours, and selected fuel prices.
- **Price updates:** Displays the relative time since the latest fuel price update across the returned stations.
- **Station navigation:** Selecting a station from the list navigates to its Station Details page.

Station results are retrieved dynamically from the backend API:

`GET /api/results`

The request includes query parameters for:

- Latitude and longitude of the search centre.
- Selected search distance.
- Selected fuel type.
- Sorting preference.
- Selected services (when applicable).

The station list automatically updates whenever the search location, fuel type, distance, sorting preference, or selected service filters change.

An AbortController is used to cancel previous API requests when the search settings change or the component is unmounted.

### StationMap

The `StationMap` component uses React Leaflet and OpenStreetMap to display an interactive map with station locations and fuel prices.

Current features include:

- **Interactive map:** Displays map tiles using OpenStreetMap.
- **Dynamic station markers:** Displays station locations using geographical coordinates returned by the backend.
- **Fuel price markers:** Custom Leaflet markers display the selected fuel price for each station.
- **Cheapest station indicator:** Automatically identifies the lowest available fuel price among the returned stations and highlights its marker with a Cheapest label.
- **Missing price handling:** Stations without a valid price for the selected fuel are excluded from the map markers.
- **User location:** Displays the user's current location using a blue circular marker with a "You are here" tooltip.
- **Map recentering:** Automatically updates the map centre when the search location or zoom level changes.
- **Dynamic zoom:** Adjusts the map zoom level according to the selected search distance.
- **Station navigation:** Clicking a station marker navigates to the corresponding Station Details page, passing the station's distance as navigation state.
- **Locate button:** Allows users to request their current location through the browser's Geolocation API.

The map uses a default centre in Christchurch when no search location has been selected.

Zoom levels are configured according to the selected search radius:

| Search distance | Map zoom |
| --------------- | -------- |
| 5 km            | 13       |
| 10 km           | 12       |
| 25 km           | 11       |
| 50 km           | 10       |

The map component also supports configurable properties, including:

- `mapHeight`: Controls the map container height.
- `showCheapestBadge`: Controls whether the cheapest station label is displayed.
- `allowMarkerNavigation`: Controls whether clicking a station marker navigates to its details page.

### Current Data

Station information, geographical coordinates, fuel prices, opening hours, and available services are retrieved from the backend API.

The frontend sends the selected search criteria to the backend, which returns the matching station results.

The map uses the returned station coordinates to position markers. Station coordinates are stored in GeoJSON format as `[longitude, latitude]` and converted into Leaflet's required `[latitude, longitude]` format when creating markers.

The default map centre is configured in `utils/constants.js` and is used when no search location is available.

## Technologies

- React
- JavaScript
- CSS Modules
- React Router
- Vite
- React Leaflet
- Leaflet
- OpenStreetMap
- Browser Geolocation API
- Fetch API
- AbortController
- URLSearchParams
