Z Energy Station Locator

Project Overview

The development team will bring the UX team's Figma redesign to life.

The goal is to improve the Z Energy station locator, making it easier to find stations, filter services, view fuel prices, and compare options across New Zealand.

Collaborators

annaramezoni

Cajun Hunia

Sarita-Jo Ryder

shubha1994-dev

Folder Structure

src/
│
├── pages/
│ ├── Home/
│ ├── JourneyHub/
│ ├── StationResults/
│ ├── StationDetails/
│ └── ComparePrices/
│
├── sharedComponents/
│ ├── Buttons.jsx
│ ├── Footer.jsx
│ ├── NavbarBottom.jsx
│ └── NavbarTop.jsx
│
├── App.css
├── App.jsx
├── index.css
├── main.jsx
└── router.jsx

Shared Components

The sharedComponents folder contains reusable UI components shared across different pages of the application.

NavbarTop

The top navigation bar includes:

Z Energy logo.

Search button.

Menu button that opens a full-screen navigation menu.

Navigation links to the Journey Hub, station map, and fuel comparison pages.

Automatic menu closing when a navigation link is selected.

NavbarBottom

The bottom navigation bar provides quick access to the main sections of the Journey Hub:

Home

Map

Services

Compare

The active navigation link is highlighted with a corresponding icon and text colour.

Technologies

React

JavaScript

CSS

React Router

Vite
