import Buttons from "../../sharedComponents/Buttons";
import styles from "./StationResults.module.css";
import { useState, useEffect } from "react";
import StationMap from "../../sharedComponents/StationMap";
import NavbarTop from "../../sharedComponents/NavbarTop";
import NavbarBottom from "../../sharedComponents/NavbarBottom";
import { Link, useOutletContext } from "react-router";
import { geocode } from "../../utils/geocode";

function formatClosingTime(time) {
  if (!time) return "";
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour12 = h % 12 || 12;
  return m
    ? `${hour12}:${String(m).padStart(2, "0")}${suffix}`
    : `${hour12}${suffix}`;
}

function timeAgo(date) {
  const mins = Math.floor((Date.now() - new Date(date)) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function StationResults() {
  const [selectedFuel, setSelectedFuel] = useState("z91");
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedDistance, setSelectedDistance] = useState("10");
  const [selectedView, setSelectedView] = useState("map");
  const [sortOpen, setSortOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchError, setSearchError] = useState("");
  const [fetchError, setFetchError] = useState("");
  const [stations, setStations] = useState([]);
  const [selectedSort, setSelectedSort] = useState("cheapest");

  const { searchCenter, setSearchCenter, userLocation, setUserLocation } =
    useOutletContext();

  function toggleFilter(filter) {
    setActiveFilters((prev) => {
      return prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter];
    });
  }

  function handleGetLocation() {
    if (!navigator.geolocation) {
      setSearchError("Your browser doesn't support location access.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setSearchCenter({ latitude, longitude });
        setSearchError("");
      },
      () => {
        setSearchError(
          "We couldn't access your location. Try entering it above.",
        );
      },
      { timeout: 10000 },
    );
  }

  async function handleSearch(e) {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    try {
      const coords = await geocode(query);

      if (!coords) {
        setSearchError(
          `We couldn't find "${query}". Check the spelling and try again.`,
        );
        return;
      }

      setSearchError("");
      setSearchCenter(coords);
    } catch (err) {
      console.error("Geocoding failed:", err);
      setSearchError("Search failed. Please try again.");
    }
  }

  function handleClearSearch() {
    setSearchQuery("");
    setSearchError("");
  }

  useEffect(() => {
    if (!searchCenter) return;

    const controller = new AbortController();

    async function fetchStations() {
      setFetchError("");
      try {
        const params = new URLSearchParams({
          latitude: searchCenter.latitude,
          longitude: searchCenter.longitude,
          distance: selectedDistance,
          fuel: selectedFuel,
          sort: selectedSort,
        });
        if (activeFilters.length)
          params.set("services", activeFilters.join(","));

        const result = await fetch(`/api/results?${params}`, {
          signal: controller.signal,
        });
        if (!result.ok) throw new Error(result.statusText);

        const data = await result.json();
        setStations(data.stations ?? []);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to fetch stations:", err);
        setStations([]);
        setFetchError("We couldn't load stations. Please try again.");
      }
    }

    fetchStations();
    return () => controller.abort();
  }, [
    searchCenter,
    selectedDistance,
    selectedFuel,
    selectedSort,
    activeFilters,
  ]);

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
            onChange={(e) => setSearchQuery(e.target.value)}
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
            <label htmlFor="station-sort">Sorted by:</label>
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
        {!searchCenter && (
          <p className={styles.emptyState}>Search a location to see stations</p>
        )}

        {selectedView === "map" ? (
          <StationMap
            stations={stations}
            userLocation={userLocation}
            searchCenter={searchCenter}
            onLocate={handleGetLocation}
            distance={selectedDistance}
          />
        ) : (
          <section className={styles.stationList} aria-label="Station results">
            <ul>
              {stations.map((station) => (
                <li key={station._id}>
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
                </li>
              ))}
            </ul>
            {latestUpdate && (
              <p className={styles.priceUpdated}>
                Prices updated {timeAgo(latestUpdate)}
              </p>
            )}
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
          </section>
        )}
      </main>
      <NavbarBottom />
    </>
  );
}
