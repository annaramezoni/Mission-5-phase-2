import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router";
import styles from "./ComparePrices.module.css";
import Footer from "../../sharedComponents/Footer";
import Buttons from "../../sharedComponents/Buttons";
import NavbarTop from "../../sharedComponents/NavbarTop";
import NavbarBottom from "../../sharedComponents/NavbarBottom";
import { DEFAULT_CENTER } from "../../utils/constants";
import { geocode } from "../../utils/geocode";

// Backend address.
// - VITE_API_URL set (e.g. in Vercel): use it
// - deployed build without it: fall back to the Render backend
// - local dev: leave it unset; Vite's proxy (vite.config.js) forwards /api to port 5000
const RENDER_API_URL = "https://z-journey-hub-backend.onrender.com";
const API_URL =
  import.meta.env.VITE_API_URL || (import.meta.env.PROD ? RENDER_API_URL : "");

// The three fuel types. "key" matches the price names in the backend
// Station model (prices.z91, prices.zxPremium, prices.diesel).
const fuels = [
  { key: "z91", label: "Z91" },
  { key: "zxPremium", label: "ZX Premium" },
  { key: "diesel", label: "Diesel" },
];

const MAX_STATIONS = 3;

// How many station cards show at first, like the Figma design.
// "Show more stations" adds this many again.
const VISIBLE_STEP = 4;

// Start at 50 km, the widest distance on Station Results, so Compare
// shows every station Results can show (e.g. Taupō: 4 stations, not 2).
// Only 4 cards show at first; "Show more stations" adds the rest.
const DEFAULT_RADIUS_KM = 50;
// The "Search 25 km" button on the "No stations match" design.
const WIDER_RADIUS_KM = 25;
// The widest distance the backend accepts.
const MAX_RADIUS_KM = 50;

// The next distance to try when no station is found.
// 10 -> 25, 25 -> 50, 50 -> null (nothing wider to try).
function getNextRadius(radius) {
  if (radius < WIDER_RADIUS_KM) {
    return WIDER_RADIUS_KM;
  }
  if (radius < MAX_RADIUS_KM) {
    return MAX_RADIUS_KM;
  }
  return null;
}

// Above this many metres, the browser's position is only a rough guess
// (a laptop guessing from the internet connection). Phones with GPS
// are usually within a few metres.
const ROUGH_ACCURACY_M = 5000;

// True when a place is inside a box around New Zealand.
// Rotorua (-38.14, 176.25): inside. Melbourne (-37.89, 144.59): outside.
function isInNewZealand(place) {
  return (
    place.latitude >= -47.5 &&
    place.latitude <= -34 &&
    place.longitude >= 166 &&
    place.longitude <= 178.6
  );
}

// True when two places have the same latitude and longitude.
// False when one of them is missing (null).
function isSamePlace(placeA, placeB) {
  if (!placeA || !placeB) {
    return false;
  }
  return (
    placeA.latitude === placeB.latitude &&
    placeA.longitude === placeB.longitude
  );
}

// 2.79 -> "$2.79". null -> "Not listed" (the design's wording).
function formatPrice(price) {
  if (price === null) {
    return "Not listed";
  }
  return "$" + price.toFixed(2);
}

// "22:00" -> "10pm", "09:00" -> "9am"
function formatTime(time) {
  const hour = Number(time.split(":")[0]);
  if (hour === 0) return "12am";
  if (hour === 12) return "12pm";
  if (hour > 12) return hour - 12 + "pm";
  return hour + "am";
}

function formatOpenHours(hours) {
  if (hours.open24_7) {
    return "24/7";
  }
  return "Until " + formatTime(hours.closesAt);
}

// Builds the line under the table, e.g.
// "Z Rotorua Central is the cheapest: 3c less per litre than Z Fairy Springs".
// Returns "" when there is nothing useful to say.
function getCheapestMessage(compared) {
  // 1. Find the cheapest and the dearest station. Skip "Not listed" (null).
  let cheapest = null;
  let dearest = null;

  for (let i = 0; i < compared.length; i++) {
    const price = compared[i].price;
    if (price === null) continue;

    if (cheapest === null || price < compared[cheapest].price) cheapest = i;
    if (dearest === null || price > compared[dearest].price) dearest = i;
  }

  // 2. Fewer than 2 prices, or all the same price: no winner.
  if (cheapest === null || cheapest === dearest) {
    return "";
  }

  // 3. Difference in cents. Math.round fixes tiny decimal errors (2.85 - 2.79).
  const cents = Math.round(
    (compared[dearest].price - compared[cheapest].price) * 100,
  );
  if (cents === 0) {
    return "";
  }

  // Use the real names, the same as the table headings and the cards.
  return `${compared[cheapest].name} is the cheapest: ${cents}c less per litre than ${compared[dearest].name}`;
}

export default function ComparePrices() {
  // App.jsx shares two places with every page, both { latitude, longitude }:
  // - searchCenter: where to look for stations. Christchurch centre at first,
  //   the typed place after a search on Journey Hub (e.g. "Tauranga"),
  //   or the user's own spot after "Use my location".
  // - userLocation: where the user is, once they share it. null before that.
  // So a search on Journey Hub also changes the stations on this page.
  const shared = useOutletContext();

  // Backup for when App.jsx does not share them.
  const [ownCenter, setOwnCenter] = useState(DEFAULT_CENTER);
  const [ownLocation, setOwnLocation] = useState(null);

  let searchCenter = ownCenter;
  let setSearchCenter = setOwnCenter;
  let userLocation = ownLocation;
  let setUserLocation = setOwnLocation;

  if (shared) {
    searchCenter = shared.searchCenter;
    setSearchCenter = shared.setSearchCenter;
    userLocation = shared.userLocation;
    setUserLocation = shared.setUserLocation;
  }

  // The suburb or town typed in the search box on this page.
  const [searchQuery, setSearchQuery] = useState("");
  // The place the last search found, e.g. { name: "Riccarton", latitude, longitude }.
  // Kept so the note at the top can say "near Riccarton".
  const [searchedPlace, setSearchedPlace] = useState(null);

  // Which place the stations are near, for the note at the top:
  // near the user, near Christchurch (nothing chosen yet, or no location
  // in New Zealand), near a suburb typed on this page,
  // or near a place typed on another page.
  let centerNote = "Showing stations near the place you searched.";
  if (isSamePlace(searchCenter, userLocation)) {
    centerNote = "Showing stations near you.";
  } else if (isSamePlace(searchCenter, searchedPlace)) {
    centerNote = `Showing stations near ${searchedPlace.name}.`;
  } else if (isSamePlace(searchCenter, DEFAULT_CENTER)) {
    centerNote = "Showing stations near Christchurch centre.";
  }

  // Shown when the browser cannot give us a location.
  const [locationMessage, setLocationMessage] = useState("");

  // Ask the browser where the user is.
  // The browser shows its own "allow location?" popup first.
  function askForLocation() {
    if (!navigator.geolocation) {
      setLocationMessage("Your browser cannot share a location.");
      return;
    }

    setLocationMessage("");
    navigator.geolocation.getCurrentPosition(
      // Allowed: save the position as both the user's location and the
      // search centre, the same as Journey Hub does.
      // The useEffects below then fetch again.
      (position) => {
        const here = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        // Outside New Zealand (e.g. Melbourne): no Z stations there,
        // so search around Christchurch centre instead.
        if (!isInNewZealand(here)) {
          setSearchCenter(DEFAULT_CENTER);
          setLocationMessage(
            "Your location looks like it is outside New Zealand, so we are showing stations near Christchurch centre.",
          );
          return;
        }

        setUserLocation(here);
        setSearchCenter(here);

        // A rough guess (e.g. 20000 m): use it, but warn the user.
        if (position.coords.accuracy > ROUGH_ACCURACY_M) {
          setLocationMessage(
            "Your location may not be exact. If these stations look wrong, search a suburb or town instead.",
          );
        }
      },
      // Blocked or failed: search around Christchurch centre instead.
      () => {
        setSearchCenter(DEFAULT_CENTER);
        setLocationMessage(
          "We could not get your location, so we are showing stations near Christchurch centre.",
        );
      },
      // maximumAge 0: always ask for a fresh position, never an old saved one.
      { timeout: 10000, maximumAge: 0 },
    );
  }

  // Search by suburb or town, for users who prefer not to share a location.
  // Example: "Riccarton" -> geocode() asks OpenStreetMap ->
  // { latitude: -43.53, longitude: 172.59 } -> new search centre.
  // The useEffects below then fetch the stations near it.
  async function searchPlace(event) {
    // Stop the form reloading the page.
    event.preventDefault();

    const query = searchQuery.trim();
    if (query === "") {
      setLocationMessage("Type a suburb or town first.");
      return;
    }

    setLocationMessage("");
    try {
      const place = await geocode(query);

      if (!place) {
        setLocationMessage(
          `We couldn't find "${query}". Check the spelling and try again.`,
        );
        return;
      }

      setSearchedPlace({ name: query, ...place });
      setSearchCenter(place);
    } catch (error) {
      setLocationMessage("Search failed. Please try again.");
      console.error(error);
    }
  }

  // The fuel type. App.jsx shares it, so a fuel picked on Station Results
  // (e.g. Diesel) is already picked here, and a change here shows there too.
  // Backup for when App.jsx does not share it: start at Z91.
  const [ownFuel, setOwnFuel] = useState("z91");
  const fuelKey = shared ? shared.selectedFuel : ownFuel;
  const setFuelKey = shared ? shared.setSelectedFuel : setOwnFuel;

  // Search distance in km. The backend accepts 5, 10, 25 or 50 (the Figma chips).
  const [radius, setRadius] = useState(DEFAULT_RADIUS_KM);

  // The _id of each ticked station. Filled in once the stations load.
  const [selectedIds, setSelectedIds] = useState([]);

  // How many station cards are on screen. Starts at 4, "Show more" adds 4.
  const [visibleCount, setVisibleCount] = useState(VISIBLE_STEP);

  // Data from the backend.
  const [stations, setStations] = useState([]); // the cards
  const [compared, setCompared] = useState([]); // the side by side table
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const currentFuel = fuels.find((fuel) => fuel.key === fuelKey);
  const cheapestMessage = getCheapestMessage(compared);
  const nextRadius = getNextRadius(radius);

  // The cards to show. The backend sends the nearest station first,
  // so the first few cards are the closest ones.
  // A ticked station always stays on screen, so the user can untick it.
  const visibleStations = stations.filter(
    (station, index) =>
      index < visibleCount || selectedIds.includes(station._id),
  );
  const hiddenCount = stations.length - visibleStations.length;

  // "&lat=-37.6878&lng=176.1651" for a search centre in Tauranga.
  // "" if there is no search centre, so the backend uses Christchurch centre.
  let locationQuery = "";
  if (searchCenter) {
    locationQuery = `&lat=${searchCenter.latitude}&lng=${searchCenter.longitude}`;
  }

  // A. Load the station cards. Runs when the page opens, and again
  //    when the fuel, the distance or the user's location changes.
  useEffect(() => {
    async function loadStations() {
      try {
        setLoading(true);
        setErrorMessage("");

        const response = await fetch(
          `${API_URL}/api/compare/options?fuel=${fuelKey}&radius=${radius}${locationQuery}`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setStations(data.stations);
        // New list (new fuel or new location): start with 4 cards again.
        setVisibleCount(VISIBLE_STEP);

        // Keep the ticked stations that are still in the list.
        // If none are left (first load, or a new area), tick the 2 nearest, like the design.
        setSelectedIds((current) => {
          const stillInList = current.filter((id) =>
            data.stations.some((station) => station._id === id),
          );
          if (stillInList.length > 0) return stillInList;
          return data.stations.slice(0, 2).map((station) => station._id);
        });
      } catch (error) {
        setErrorMessage("Could not load stations. Is the backend running?");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadStations();
  }, [fuelKey, radius, locationQuery]);

  // B. Load the side by side table. Runs every time a station is
  //    ticked or unticked, or the fuel or location changes.
  useEffect(() => {
    // The backend needs at least 2 stations to compare.
    if (selectedIds.length < 2) {
      return;
    }

    async function loadComparison() {
      try {
        const response = await fetch(
          `${API_URL}/api/compare?ids=${selectedIds.join(",")}&fuel=${fuelKey}${locationQuery}`,
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setCompared(data.stations);
      } catch (error) {
        setErrorMessage("Could not load the comparison.");
        console.error(error);
      }
    }

    loadComparison();
  }, [selectedIds, fuelKey, locationQuery]);

  // Tick or untick a station.
  function toggleStation(id) {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
    } else if (selectedIds.length < MAX_STATIONS) {
      setSelectedIds([...selectedIds, id]);
    }
  }

  return (
    <>
    {/* Shared navbars: this route is not inside JourneyHub's <Outlet />,
        so the page adds them itself. */}
    <NavbarTop />
    <main className={styles.page}>
      {/* 1. Breadcrumb: back to Journey Hub */}
      <nav className={styles.breadcrumb} aria-label="Breadcrumb">
        <Link to="/journey-hub" className={styles.breadcrumbBack}>
          <img src="/icons/chevron.png" alt="" className={styles.backArrow} />
          Journey Hub
        </Link>
        <span aria-hidden="true">/</span>
        <span className={styles.breadcrumbCurrent} aria-current="page">
          Compare fuel prices
        </span>
      </nav>

      {/* 2. Heading */}
      <h1 className={styles.title}>Compare fuel prices</h1>
      <p className={styles.subtitle}>
        Pick up to {MAX_STATIONS} stations to compare.
      </p>

      {/* Say which area the stations are from. The "Use my location" button
          always stays, so the user can ask again if they have moved
          or the first position was wrong. */}
      <div>
        <p className={styles.locationNote} role="status">
          {centerNote}
        </p>
        <Buttons variant="location" onClick={askForLocation}>
          Use my location
        </Buttons>
        {/* Says what really happens to the location: it goes to our
            backend only to find stations, nothing saves it, and it is gone
            when the page closes. */}
        <p className={styles.locationHelp}>
          We only use your location to find nearby Z stations. We don't save
          it, and it's cleared when you close the page. Prefer not to share?
          Search a suburb or town instead. All prices are example prices only
        </p>

        {/* Search by suburb or town. Pressing Enter also submits the form. */}
        <form className={styles.searchForm} onSubmit={searchPlace}>
          <label htmlFor="place-search" className={styles.visuallyHidden}>
            Suburb or town
          </label>
          <input
            id="place-search"
            type="search"
            className={styles.searchInput}
            placeholder="Suburb or town, e.g. Riccarton"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
          />
          <Buttons
            type="submit"
            variant="primary"
            className={styles.sharedButton}
          >
            Search
          </Buttons>
        </form>
        {locationMessage && (
          <p className={styles.locationNote} role="alert">
            {locationMessage}
          </p>
        )}
      </div>

      {/* 3. Fuel type chips */}
      <div className={styles.fuelChips} role="group" aria-label="Fuel type">
        {fuels.map((fuel) => (
          // Shared chip from Buttons.jsx. "active" makes it navy and sets aria-pressed.
          <Buttons
            key={fuel.key}
            variant="fuelChip"
            active={fuel.key === fuelKey}
            className={styles.sharedButton}
            onClick={() => setFuelKey(fuel.key)}
          >
            {fuel.label}
          </Buttons>
        ))}
      </div>

      {/* Loading and error messages */}
      {loading && <p className={styles.emptyMessage}>Loading stations…</p>}
      {errorMessage && (
        <p className={styles.errorMessage} role="alert">
          {errorMessage}
        </p>
      )}

      {/* No station inside the search distance */}
      {!loading && !errorMessage && stations.length === 0 && (
        <div className={styles.emptyMessage} role="status">
          <p>No stations match within {radius} km.</p>
          {nextRadius && (
            // "primary" is the shared "Search 25 km" button in Buttons.jsx.
            <Buttons
              variant="primary"
              className={styles.sharedButton}
              onClick={() => setRadius(nextRadius)}
            >
              Search {nextRadius} km
            </Buttons>
          )}
          {!nextRadius && <p>{MAX_RADIUS_KM} km is the widest search.</p>}
        </div>
      )}

      {/* Cards and table are wrapped in .columns.
          Phone: one under the other. Desktop: side by side. */}
      <div className={styles.columns}>
        {/* 4. Station cards. The whole card is a <label>,
            so tapping anywhere on it ticks the checkbox. */}
        <div className={styles.stationList}>
          {visibleStations.map((station) => {
            const isSelected = selectedIds.includes(station._id);
            const isFull = !isSelected && selectedIds.length >= MAX_STATIONS;

            return (
              <label
                key={station._id}
                className={
                  isSelected
                    ? `${styles.stationCard} ${styles.stationCardSelected}`
                    : styles.stationCard
                }
              >
                <input
                  type="checkbox"
                  className={styles.checkbox}
                  checked={isSelected}
                  disabled={isFull}
                  onChange={() => toggleStation(station._id)}
                />
                <span className={styles.stationInfo}>
                  <span className={styles.stationName}>{station.name}</span>
                  <span className={styles.stationDistance}>
                    {station.distanceKm} km
                  </span>
                </span>
                <span className={styles.stationPrice}>
                  {formatPrice(station.price)}
                </span>
              </label>
            );
          })}

          {/* More stations nearby: the user can add 4 more cards at a time */}
          {hiddenCount > 0 && (
            <Buttons
              variant="outline"
              className={styles.sharedButton}
              onClick={() => setVisibleCount(visibleCount + VISIBLE_STEP)}
            >
              Show more stations ({hiddenCount})
            </Buttons>
          )}
        </div>

        {/* 5. Side by side table of the ticked stations */}
        <section className={styles.comparePanel}>
          <h2 className={styles.sectionTitle}>Side by side</h2>

          {selectedIds.length < 2 ? (
            <p className={styles.emptyMessage}>
              Tick at least 2 stations to see them side by side.
            </p>
          ) : (
            <div className={styles.tableCard}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <td></td>
                    {/* Real station names, so each column matches a card.
                        (Figma shows "Station 1" because its cards are
                        placeholders called "Z Station 1".) */}
                    {compared.map((station) => (
                      <th key={station._id} scope="col">
                        {station.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">{currentFuel.label}</th>
                    {compared.map((station) => (
                      <td key={station._id}>
                        {formatPrice(station.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Distance</th>
                    {compared.map((station) => (
                      <td key={station._id}>{station.distanceKm} km</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Open</th>
                    {compared.map((station) => (
                      <td key={station._id}>{formatOpenHours(station.hours)}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Car wash</th>
                    {compared.map((station) => (
                      <td key={station._id}>
                        {station.carWash ? "Yes" : "No"}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">EV charging</th>
                    {compared.map((station) => (
                      <td key={station._id}>
                        {station.evCharging ? "Yes" : "No"}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {/* 6. Which station is cheapest */}
          {selectedIds.length >= 2 && cheapestMessage && (
            <p className={styles.cheapest}>
              <span aria-hidden="true">✓</span> {cheapestMessage}
            </p>
          )}
        </section>
      </div>
    </main>
    {/* Footer sits outside .page, so the page's side padding does not
        make it narrower than on other pages. The wrapper leaves room for
        NavbarBottom, which is fixed to the bottom of the screen. */}
    <div className={styles.footerArea}>
      <Footer />
    </div>
    <NavbarBottom />
    </>
  );
}
