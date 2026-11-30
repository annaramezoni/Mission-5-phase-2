# CTRL Z – Dev assets (Z Energy Journey Hub)

Everything here is exported from our Figma file (**In Progress: Hi res Designs** and **UI Kit**), so it matches the designs.
Made by the CTRL Z UX team (Arleia, Luka, Iain, Bradley), 27 Nov 2026.

## Quick notes

- **Font:** Inter (free, Google Fonts). Weights 400, 500, 600, 700, 800. Not included as files, link it or `npm install @fontsource/inter`.
- **SVG colours are baked in** (e.g. `stroke="#353535"`). If you want icons to follow text colour, swap the stroke/fill to `currentColor`.
- **Nav tab icons** come as grey (inactive) and `-active` (navy).
- **Map pins** are PNG references only. We'd suggest building them in HTML/CSS (they show live prices), sizes are 44 px tall.
- **Map placeholder** is our fake drawn map. In the build use Leaflet + OpenStreetMap tiles instead.
- **Z logo and Z photos** belong to Z Energy, only for this student project.
- The station at night photo is a stock photo we used for the Journey Hub hero.

## Folders

| Folder | What's in it |
|---|---|
| `logo/` | Z logo, SVG + PNG |
| `icons/ui/` | General interface icons |
| `icons/nav-tabs/` | Home, Map, Services, Compare (grey + active navy) |
| `icons/nav-cards/` | Icons for the "What do you need?" cards |
| `icons/services/` | Service chip icons (white circle built in) |
| `icons/error-states/` | Icons on the error cards |
| `social/` | Footer social icons (white logo on orange) |
| `badges/` | App Store + Google Play |
| `map/` | Pin references + placeholder map |
| `images/` | Hero photos |
| `design-tokens.css` | Colours, fonts, shadows and sizes as CSS variables |

## Every file

| File | What it is | Where it's used | Format | Size (px) |
|---|---|---|---|---|
| `badges/app-store-badge@2x.png` | App Store badge | Footer, "Get the Z App" | PNG | 240 x 80 |
| `badges/google-play-badge@2x.png` | Google Play badge | Footer, "Get the Z App" | PNG | 271 x 80 |
| `design-tokens.css` | Colours, fonts, shadows, sizes as CSS variables | Paste into your CSS | CSS | - |
| `icons/error-states/location-off.svg` | Pin crossed out | Location blocked / off card | SVG | 24 x 24 |
| `icons/error-states/no-stations-match.svg` | Filter crossed out | No stations match card | SVG | 32 x 32 |
| `icons/error-states/place-not-found.svg` | Search with X | Place not found card | SVG | 32 x 32 |
| `icons/nav-cards/compare-prices.svg` | Dollar circle | Compare fuel prices card | SVG | 24 x 24 |
| `icons/nav-cards/find-a-station-pin.svg` | Location pin | Find a Z station card | SVG | 24 x 24 |
| `icons/nav-cards/plan-your-trip-route.svg` | Route | Plan your trip (MoSCoWed out, spare) | SVG | 24 x 24 |
| `icons/nav-tabs/compare-active.svg` | Compare tab (active navy) | Current page | SVG | 24 x 24 |
| `icons/nav-tabs/compare.svg` | Compare tab (inactive grey) | Mobile bottom bar + desktop header | SVG | 24 x 24 |
| `icons/nav-tabs/home-active.svg` | Home tab (active navy) | Current page | SVG | 24 x 24 |
| `icons/nav-tabs/home.svg` | Home tab (inactive grey) | Mobile bottom bar + desktop header | SVG | 24 x 24 |
| `icons/nav-tabs/map-active.svg` | Map tab (active navy) | Current page | SVG | 24 x 24 |
| `icons/nav-tabs/map.svg` | Map tab (inactive grey) | Mobile bottom bar + desktop header | SVG | 24 x 24 |
| `icons/nav-tabs/services-active.svg` | Services tab (active navy) | Current page | SVG | 24 x 24 |
| `icons/nav-tabs/services.svg` | Services tab (inactive grey) | Mobile bottom bar + desktop header | SVG | 24 x 24 |
| `icons/services/car-wash.svg` | Car wash, white circle | Service chips | SVG | 28 x 28 |
| `icons/services/coffee.svg` | Coffee, white circle | Service chips | SVG | 28 x 28 |
| `icons/services/ev-charging.svg` | EV charging, white circle | Service chips | SVG | 28 x 28 |
| `icons/services/lpg-swap.svg` | LPG swap, white circle | Service chips | SVG | 28 x 28 |
| `icons/services/pay-at-pump.svg` | Pay at Pump | Z Home "At the station" | SVG | 39 x 39 |
| `icons/ui/arrow-circle-button.svg` | Arrow in white circle | "Find a Z Station" button, Z Home | SVG | 36 x 36 |
| `icons/ui/arrow-scroll-down.svg` | Down arrow (white) | Scroll hint on Z Home hero | SVG | 13 x 13 |
| `icons/ui/back-to-results.svg` | Back arrow | Back to results link | SVG | 18 x 18 |
| `icons/ui/chevron-down.svg` | Chevron down | Sorted by dropdown, footer accordions | SVG | 16 x 16 |
| `icons/ui/chevron-left-breadcrumb.svg` | Chevron left | Breadcrumb | SVG | 16 x 16 |
| `icons/ui/chevron-right.svg` | Chevron right | Nav cards ("What do you need?") | SVG | 24 x 24 |
| `icons/ui/clock-open-hours.svg` | Clock | Opening hours on station details | SVG | 16 x 16 |
| `icons/ui/close-chip-remove.svg` | X (white) | Removes an active filter chip | SVG | 14 x 14 |
| `icons/ui/close-clear-search.svg` | X (grey) | Clears the search bar | SVG | 18 x 18 |
| `icons/ui/coffee.svg` | Coffee (plain) | Coffee filter chip | SVG | 20 x 20 |
| `icons/ui/compare-add.svg` | Dollar circle | Compare button on station details | SVG | 18 x 18 |
| `icons/ui/directions.svg` | Directions arrow (white) | Navy Directions button | SVG | 16 x 16 |
| `icons/ui/filter.svg` | Filter | Filters (1) button | SVG | 16 x 16 |
| `icons/ui/flag-report-price.svg` | Flag | Report wrong price | SVG | 14 x 14 |
| `icons/ui/fuel-pump.svg` | Fuel pump (white) | Inside map pins | SVG | 16 x 16 |
| `icons/ui/locate-me.svg` | Locate me (blue) | Locate button on maps | SVG | 20 x 20 |
| `icons/ui/menu.svg` | Hamburger menu | Mobile nav bar, opens the menu | SVG | 24 x 24 |
| `icons/ui/search-small.svg` | Search (inside search bar) | Search bars | SVG | 20 x 20 |
| `icons/ui/search.svg` | Search (header) | Mobile nav bar | SVG | 24 x 24 |
| `icons/ui/use-my-location.svg` | Use my location (white) | Orange Use my location button | SVG | 20 x 20 |
| `images/hero-station-at-night-1600w.jpg` | Station at night photo | Journey Hub hero (desktop + mobile) | JPG | 1600 x 1067 |
| `images/z-home-station-highbrook-1920w.jpg` | Z Highbrook station photo | Z Home hero | JPG | 1920 x 1280 |
| `logo/z-logo.svg` | Z logo (gradient) | Desktop header, mobile nav bar | SVG | 49 x 48 |
| `logo/z-logo@4x.png` | Z logo, PNG backup | Anywhere SVG is awkward, e.g. favicon | PNG | 193 x 192 |
| `map/locate-me-button@2x.png` | Locate button (reference) | Map, top right | PNG | 88 x 88 |
| `map/map-placeholder-christchurch-1600w.png` | Fake street map we drew | Only a placeholder, use Leaflet tiles in the build | PNG | 1600 x 960 |
| `map/pin-cheapest@2x.png` | Cheapest pin (reference) | Map, build in HTML/CSS | PNG | 272 x 98 |
| `map/pin-selected@2x.png` | Selected pin (reference) | Station details map | PNG | 160 x 98 |
| `map/pin@2x.png` | Price pin (reference) | Map, build in HTML/CSS | PNG | 160 x 98 |
| `map/you-are-here-label@2x.png` | You are here label (reference) | Map | PNG | 165 x 55 |
| `social/facebook.svg` | Facebook | Footer | SVG | 28 x 28 |
| `social/instagram.svg` | Instagram | Footer | SVG | 28 x 28 |
| `social/linkedin.svg` | LinkedIn | Footer | SVG | 28 x 28 |
| `social/tiktok.svg` | TikTok | Footer | SVG | 28 x 28 |

Questions: our Teams chat, or jump into a stand-up.
