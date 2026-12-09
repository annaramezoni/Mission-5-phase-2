import styles from "./StationResults.module.css";
import Buttons from "../../sharedComponents/Buttons";
import NavbarTop from "../../sharedComponents/NavbarTop";
import NavbarBottom from "../../sharedComponents/NavbarBottom";
import Footer from "../../sharedComponents/Footer";
import StationMap from "../../sharedComponents/StationMap";
import { useMediaQuery } from "../../utils/useMediaQuery";
import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router";
import { geocode } from "../../utils/geocode";
import { DEFAULT_CENTER } from "../../utils/constants";

// Converts a time from 24-hour format into 12-hour format for display.
function formatClosingTime(time) {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);

  // Convert the hour into 12-hour format.
  // The || 12 handles midnight and noon correctly.
  const suffix = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 || 12;
  // Include minutes only when they are not zero.
  return m
    ? `${hour12}:${String(m).padStart(2, "0")}${suffix}`
    : `${hour12}${suffix}`;
}

// Converts a timestamp into a relative time description
function timeAgo(date) {
  // Calculate how many minutes have passed since the given date.
  const mins = Math.floor((Date.now() - new Date(date)) / 60000);

  // Return the appropriate time format depending on how old the update is.
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function StationResults() {
  const [activeFilters, setActiveFilters] = useState([]); //["carwash", "atm"].
  const [selectedView, setSelectedView] = useState("map"); //Controls whether the map or list view is displayed.

  const [sortOpen, setSortOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [stations, setStations] = useState([]);
  const [selectedSort, setSelectedSort] = useState("cheapest");

  const {
    searchCenter,
    setSearchCenter,
    userLocation,
    setUserLocation,
    selectedDistance,
    setSelectedDistance,
    selectedFuel,
    setSelectedFuel,
    placeName,
    setPlaceName,
  } = useOutletContext();

  // Checks whether the screen width matches the desktop breakpoint.
  const isDesktop = useMediaQuery("(min-width: 1200px)");

  // On desktop, display both the map and station list.
  // On smaller screens, display only the view selected by the user.
  const showMap = isDesktop || selectedView === "map";
  const showList = isDesktop || selectedView === "list";

  // Filter label, change sort by on mobile to a string that shows the filters selected
  const FILTER_LABELS = {
    carwash: "car wash",
    ev: "EV charging",
    lpg: "LPG swap",
    coffee: "coffee",
  };

  // Creates a readable description of the active filters.
  // Intl.ListFormat formats multiple items naturally, using "and" where appropriate.
  const filterNames = activeFilters.map((f) => FILTER_LABELS[f] ?? f);
  const filterText = filterNames.length
    ? ` with ${new Intl.ListFormat("en-NZ", {
        style: "long",
        type: "conjunction",
      }).format(filterNames)}`
    : "";

  const stationCountText = `${stations.length} ${
    stations.length === 1 ? "station" : "stations"
  }${filterText} within ${selectedDistance} km`;

  // Adds a filter if it is not already selected.
  // If the filter is already active, removes it from the array.
  function toggleFilter(filter) {
    setActiveFilters((prev) => {
      return prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter];
    });
  }
  function isInNewZealand(place) {
    return (
      place.latitude >= -47.5 &&
      place.latitude <= -34 &&
      place.longitude >= 166 &&
      place.longitude <= 178.6
    );
  }

  function handleGetLocation() {
    if (!navigator.geolocation) {
      setSearchError("Your browser doesn't support location access.");
      return;
    }

    setSearchError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const here = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };

        if (!isInNewZealand(here)) {
          setSearchCenter(DEFAULT_CENTER);
          setSearchError(
            "Your location appears to be outside New Zealand. Showing stations near Christchurch.",
          );
          return;
        }

        setUserLocation(here);
        setSearchCenter(here);
        setPlaceName("Your location");

        if (position.coords.accuracy > 5000) {
          setSearchError(
            "Your location may not be exact. Try searching for a suburb or town instead.",
          );
        }
      },
      (error) => {
        setSearchError(
          error.code === error.PERMISSION_DENIED
            ? "Location access is blocked. Enable it in your browser's site settings, or search a suburb or town."
            : "We couldn't access your location. Try searching a suburb or town instead.",
        );
        if (!searchCenter) setSearchCenter(DEFAULT_CENTER);
      },
      { timeout: 10000, maximumAge: 0 },
    );
  }

  // Handles the location search form submission.
  async function handleSearch(e) {
    e.preventDefault();
    // Removes unnecessary spaces before searching.
    const query = searchQuery.trim();
    if (!query) return;

    try {
      // Converts the typed location into geographical coordinates.
      const coords = await geocode(query);

      if (!coords) {
        setSearchError(`Location not found. Please try another search.`);
        return;
      }

      setSearchError("");
      setSearchCenter(coords);
      setPlaceName(query);
    } catch (err) {
      console.error("Error searching for location:", err);
      setSearchError("Something went wrong. Please try again.");
    }
  }

  function handleClearSearch() {
    setSearchQuery("");
    setSearchError("");
  }

  // Fetches station results whenever the search location or selected options change.
  useEffect(() => {
    // Prevents an API request from being made before a location is selected.
    if (!searchCenter) return;

    // Creates a controller to cancel ongoing requests when the search changes.
    const controller = new AbortController();

    async function fetchStations() {
      setFetchError("");
      try {
        // Creates URL query parameters using the current search settings.
        const params = new URLSearchParams({
          latitude: searchCenter.latitude,
          longitude: searchCenter.longitude,
          distance: selectedDistance,
          fuel: selectedFuel,
          sort: selectedSort,
        });
        // Adds selected services to the request only when filters are active.
        if (activeFilters.length)
          params.set("services", activeFilters.join(","));

        // Sends the request to the backend API.
        const result = await fetch(
          `https://z-journey-hub-backend.onrender.com/api/results?${params}`, //`https://z-journey-hub-backend.onrender.com/api/results?${params}`//`http://localhost:5000/api/results?${params}`
          {
            signal: controller.signal,
          },
        );
        // Checks whether the HTTP response was successful.
        if (!result.ok) throw new Error(result.statusText);

        const data = await result.json();

        // Updates the station state with the API results.
        setStations(data.stations ?? []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to fetch stations:", err);
        setStations([]);
        setFetchError("We couldn't load stations. Please try again.");
      }
    }

    fetchStations();

    // Cleanup function: cancels the previous request when dependencies change
    // or when the component is removed from the page.
    return () => controller.abort();
  }, [
    searchCenter,
    selectedDistance,
    selectedFuel,
    selectedSort,
    activeFilters,
  ]);

  // Finds the most recent price update across all returned stations.
  const latestUpdate = stations.length
    ? new Date(Math.max(...stations.map((s) => new Date(s.pricesUpdatedAt))))
    : null;

  return (
    <>
      <NavbarTop />
      <main className={styles.main}>
        {/* ======== BREADCRUMB ======== */}
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
          <Link to="/journey-hub" className={styles.breadcrumbParent}>
            <img src="/icons/arrow-left.png" alt="" aria-hidden="true" />
            Journey Hub
          </Link>

          <span className={styles.breadcrumbDivider} aria-hidden="true">
            /
          </span>

          <span className={styles.breadcrumbCurrent} aria-current="page">
            Find a Z station
          </span>
        </nav>
        {/* ======== SEARCHINPUT ======== */}
        <form className={styles.searchInput} onSubmit={handleSearch}>
          <input
            type="search"
            placeholder="Enter your location"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setSearchError("");
            }}
          />

          <button type="submit" className={styles.searchIcon}>
            <img src="/icons/search.png" alt="Search" />
          </button>

          <button
            type="button"
            className={styles.closeIcon}
            onClick={handleClearSearch}>
            <img src="/icons/close.png" alt="Clear search" />
          </button>
        </form>
        {searchError && <p role="alert">{searchError}</p>}
        {fetchError && <p role="alert">{fetchError}</p>}
        {/* ======== FILTER BUTTONS ======== */}
        <div className={styles.buttons}>
          <div className={styles.radioButtons}>
            <Buttons
              variant={selectedFuel === "z91" ? "activeFilterChip" : "fuelChip"}
              onClick={() => setSelectedFuel("z91")}>
              Z91
            </Buttons>
            <Buttons
              variant={
                selectedFuel === "zxPremium" ? "activeFilterChip" : "fuelChip"
              }
              onClick={() => setSelectedFuel("zxPremium")}>
              ZX Premium
            </Buttons>
            <Buttons
              variant={
                selectedFuel === "diesel" ? "activeFilterChip" : "fuelChip"
              }
              onClick={() => setSelectedFuel("diesel")}>
              Diesel
            </Buttons>
          </div>
          <div className={styles.filters}>
            <div className={styles.filterButtons}>
              <Buttons className={styles.filterButton} variant="filterChip">
                <img src="/icons/filter.png" alt="filter" />
                Filters ({activeFilters.length})
              </Buttons>
              <Buttons
                variant={
                  activeFilters.includes("carwash")
                    ? "activeFilterChip"
                    : "fuelChip"
                }
                onClick={() => toggleFilter("carwash")}>
                {activeFilters.includes("carwash")
                  ? "Car wash x"
                  : "+ Car wash"}
              </Buttons>
              <Buttons
                variant={
                  activeFilters.includes("ev") ? "activeFilterChip" : "fuelChip"
                }
                onClick={() => toggleFilter("ev")}>
                {activeFilters.includes("ev")
                  ? "EV charging x"
                  : "+ EV charging"}
              </Buttons>
              <Buttons
                variant={
                  activeFilters.includes("lpg")
                    ? "activeFilterChip"
                    : "fuelChip"
                }
                onClick={() => toggleFilter("lpg")}>
                {activeFilters.includes("lpg") ? "LPG Swap x" : "+ LPG Swap"}
              </Buttons>
              <Buttons
                variant={
                  activeFilters.includes("coffee")
                    ? "activeFilterChip"
                    : "fuelChip"
                }
                onClick={() => toggleFilter("coffee")}>
                {activeFilters.includes("coffee") ? "Coffee x" : "+ Coffee"}
              </Buttons>
            </div>
            <button
              className={styles.clearButton}
              onClick={() => setActiveFilters([])}>
              Clear all
            </button>
          </div>
          <div className={styles.distanceButtons}>
            <p>Within</p>
            <Buttons
              variant={
                selectedDistance === "5" ? "activeFilterChip" : "distanceChip"
              }
              onClick={() => setSelectedDistance("5")}>
              5 km
            </Buttons>
            <Buttons
              variant={
                selectedDistance === "10" ? "activeFilterChip" : "distanceChip"
              }
              onClick={() => setSelectedDistance("10")}>
              10 km
            </Buttons>
            <Buttons
              variant={
                selectedDistance === "25" ? "activeFilterChip" : "distanceChip"
              }
              onClick={() => setSelectedDistance("25")}>
              25 km
            </Buttons>
            <Buttons
              variant={
                selectedDistance === "50" ? "activeFilterChip" : "distanceChip"
              }
              onClick={() => setSelectedDistance("50")}>
              50 km
            </Buttons>
          </div>
        </div>
        {/* ======== MAP/LIST BUTTONS======== */}
        <br></br>
        <p style={{ textAlign: "right", fontSize: "0.8rem" }}>
          Your location is only used to find stations near you. We don't save
          it.
        </p>{" "}
        <br></br>
        <p style={{ textAlign: "right", fontSize: "0.8rem" }}>
          These are not real prices, example only!
        </p>
        <div
          className={styles.viewToggle}
          role="group"
          aria-label="Station view">
          <button
            aria-pressed={selectedView === "map"}
            onClick={() => setSelectedView("map")}>
            Map
          </button>
          <button
            aria-pressed={selectedView === "list"}
            onClick={() => setSelectedView("list")}>
            List
          </button>
        </div>
        {/* ======== SORT BY / DIRECTIONS ======== */}
        <div className={styles.sortDirections}>
          <div className={styles.sortControl}>
            <label htmlFor="station-sort">
              {isDesktop ? stationCountText : "Sorted by:"}
            </label>
            <div className={styles.sortSelect}>
              <select
                id="station-sort"
                value={selectedSort}
                onMouseDown={() => setSortOpen((o) => !o)}
                onChange={(e) => {
                  setSelectedSort(e.target.value);
                  setSortOpen(false);
                }}
                onBlur={() => setSortOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSortOpen(false);
                  if (e.key === "Enter" || e.key === " ")
                    setSortOpen((o) => !o);
                }}>
                <option value="cheapest">Cheapest</option>
                <option value="nearest">Nearest</option>
              </select>
              <img
                src="/icons/arrow-down.png"
                alt=""
                aria-hidden="true"
                className={`${styles.arrow} ${sortOpen ? styles.arrowOpen : ""}`}
              />
            </div>
          </div>
          <Buttons variant="directions" className={styles.directionsButton}>
            <img src="/icons/directions.png" alt="directions" />
            Directions
          </Buttons>
        </div>
        {/* ======== SHOW MAP / LIST ======== */}
        <div className={styles.results}>
          {showList && (
            <section
              className={styles.stationList}
              aria-label="Station results">
              <ul>
                {stations.map((station) => (
                  <li key={station._id}>
                    <Link
                      to={`/journey-hub/station-details/${station._id}`}
                      state={{ distanceKm: station.distanceKm }}
                      className={styles.stationLink}>
                      <div>
                        <h2>{station.name}</h2>
                        <p>
                          {station.distanceKm} km ·{" "}
                          {station.hours?.open24_7
                            ? "Open 24/7"
                            : station.hours?.closesAt
                              ? `Until ${formatClosingTime(station.hours.closesAt)}`
                              : "Hours unavailable"}
                        </p>
                      </div>
                      <strong>
                        {station.price != null
                          ? `$${station.price.toFixed(2)}`
                          : "N/A"}
                      </strong>
                    </Link>
                  </li>
                ))}
              </ul>
              {latestUpdate && (
                <p className={styles.priceUpdated}>
                  Prices updated {timeAgo(latestUpdate)}
                </p>
              )}
              {!isDesktop && (
                <button
                  className={styles.showMap}
                  onClick={() => setSelectedView("map")}>
                  See all on the map
                  <img
                    style={{ width: "18px", height: "18px" }}
                    src="/icons/chevron.png"
                    alt=""
                    aria-hidden="true"
                  />
                </button>
              )}
            </section>
          )}

          {showMap && (
            <>
              <StationMap
                stations={stations}
                userLocation={userLocation}
                searchCenter={searchCenter}
                onLocate={handleGetLocation}
                distance={selectedDistance}
              />
              {/* On desktop I already have the text above the list, so I don't need it anymore */}
              <p className={styles.mapSummary}>{stationCountText}</p>
            </>
          )}
        </div>
      </main>
      <Footer />
      <NavbarBottom />
    </>
  );
}
