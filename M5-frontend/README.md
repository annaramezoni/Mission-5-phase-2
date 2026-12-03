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
src/
│
├── pages/
│   ├── Home/
│   ├── JourneyHub/
│   ├── StationResults/
│   │   ├── StationResults.jsx
│   │   ├── StationResults.module.css
│   │   ├── StationMap.jsx
│   │   └── StationMap.module.css
│   ├── StationDetails/
│   └── ComparePrices/
│
├── sharedComponents/
│   ├── Buttons.jsx
│   ├── Footer.jsx
│   ├── NavbarBottom.jsx
│   └── NavbarTop.jsx
│
├── App.css
├── App.jsx
├── index.css
├── main.jsx
└── router.jsx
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

## Station Results and Map

The `StationResults` page allows users to explore nearby Z Energy stations through an interactive map or a list view.

### StationResults

The component manages the station search interface and user interactions using React state.

Current features include:

- **Location search:** Search input for entering a location.
- **Fuel selection:** Options for Z91, ZX Premium, and Diesel.
- **Service filters:** Filter options, including car wash, with an active filter count and a Clear All action.
- **Distance filters:** Display stations within 5 km, 10 km, 25 km, or 50 km.
- **Map/List toggle:** Switch between the interactive map and a list of station results.
- **Sorting:** Options to sort stations by cheapest or nearest.
- **Directions:** A button for accessing station directions.

### StationMap

The `StationMap` component uses React Leaflet to display an interactive map with station locations and fuel prices.

Current features include:

- **Interactive map:** Displays map tiles using OpenStreetMap.
- **Station markers:** Shows station locations with custom markers displaying fuel prices.
- **Cheapest station indicator:** Highlights the cheapest station with a distinct marker and label.
- **User location:** Uses the browser's Geolocation API to retrieve the user's current coordinates when the locate button is selected.
- **Map recentering:** Automatically updates the map centre when the user's location changes.
- **Distance summary:** Displays the number of stations with car wash within the selected distance.

### Current Data

Station information and fuel prices currently use sample data for demonstration purposes.

The map uses a default centre in Christchurch when user location is unavailable. Station marker positions are generated relative to the map centre using predefined coordinate offsets.

These values can be replaced with dynamic station information and coordinates when backend integration is implemented.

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
