import Buttons from "../../sharedComponents/Buttons";
import styles from "./StationResults.module.css";
import { useState } from "react";
import { Link } from "react-router";
import StationMap from "./StationMap";

const sampleStations = [
  { name: "Z Station 5", distance: "8.7 km", hours: "Until 11pm", price: 2.77 },
  { name: "Z Station 1", distance: "1.2 km", hours: "Open 24/7", price: 2.79 },
  { name: "Z Station 2", distance: "2.8 km", hours: "Until 10pm", price: 2.81 },
];

export default function StationResults() {
  const [userLocation, setUserLocation] = useState(null);
  const [selectedFuel, setSelectedFuel] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedDistance, setSelectedDistance] = useState("10");
  const [selectedView, setSelectedView] = useState("map");
  const [sortOpen, setSortOpen] = useState(false);

  function toggleFilter(filter) {
    setActiveFilters((prev) => {
      return prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter];
    });
  }

  return (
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
      <div className={styles.searchInput}>
        <input type="search" placeholder="Enter your location" />
        <button className={styles.searchIcon}>
          <img src="/icons/search.png" alt="search" />
        </button>
        <button className={styles.closeIcon}>
          <img src="/icons/close.png" alt="clear search" />
        </button>
      </div>

      {/* ======== FILTER BUTTONS ======== */}
      <div className={styles.buttons}>
        <div className={styles.radioButtons}>
          <Buttons
            variant={selectedFuel === "Z91" ? "activeFilterChip" : "fuelChip"}
            onClick={() => setSelectedFuel("Z91")}
          >
            Z91
          </Buttons>
          <Buttons
            variant={
              selectedFuel === "premium" ? "activeFilterChip" : "fuelChip"
            }
            onClick={() => setSelectedFuel("premium")}
          >
            ZX Premium
          </Buttons>
          <Buttons
            variant={
              selectedFuel === "diesel" ? "activeFilterChip" : "fuelChip"
            }
            onClick={() => setSelectedFuel("diesel")}
          >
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
              onClick={() => toggleFilter("carwash")}
            >
              {activeFilters.includes("carwash") ? "Car wash x" : "+ Car wash"}
            </Buttons>
          </div>
          <button
            className={styles.clearButton}
            onClick={() => setActiveFilters([])}
          >
            Clear all
          </button>
        </div>
        <div className={styles.distanceButtons}>
          <p>Within</p>
          <Buttons
            variant={
              selectedDistance === "5" ? "activeFilterChip" : "distanceChip"
            }
            onClick={() => setSelectedDistance("5")}
          >
            5 km
          </Buttons>
          <Buttons
            variant={
              selectedDistance === "10" ? "activeFilterChip" : "distanceChip"
            }
            onClick={() => setSelectedDistance("10")}
          >
            10 km
          </Buttons>
          <Buttons
            variant={
              selectedDistance === "25" ? "activeFilterChip" : "distanceChip"
            }
            onClick={() => setSelectedDistance("25")}
          >
            25 km
          </Buttons>
          <Buttons
            variant={
              selectedDistance === "50" ? "activeFilterChip" : "distanceChip"
            }
            onClick={() => setSelectedDistance("50")}
          >
            50 km
          </Buttons>
        </div>
      </div>

      {/* ======== MAP/LIST BUTTONS======== */}
      <div className={styles.viewToggle} role="group" aria-label="Station view">
        <button
          aria-pressed={selectedView === "map"}
          onClick={() => setSelectedView("map")}
        >
          Map
        </button>
        <button
          aria-pressed={selectedView === "list"}
          onClick={() => setSelectedView("list")}
        >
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
              defaultValue="cheapest"
              onMouseDown={() => setSortOpen((o) => !o)}
              onChange={() => setSortOpen(false)}
              onBlur={() => setSortOpen(false)}
              onKeyDown={(e) => {
                if (e.key === "Escape") setSortOpen(false);
                if (e.key === "Enter" || e.key === " ") setSortOpen((o) => !o);
              }}
            >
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
      {selectedView === "map" ? (
        <StationMap
          userLocation={userLocation}
          onLocationChange={setUserLocation}
          distance={selectedDistance}
        />
      ) : (
        <section className={styles.stationList} aria-label="Station results">
          <ul>
            {sampleStations.map((station) => (
              <li key={station.name}>
                <div>
                  <h2>{station.name}</h2>
                  <p>
                    {station.distance} · {station.hours}
                  </p>
                </div>
                <strong>${station.price.toFixed(2)}</strong>
              </li>
            ))}
          </ul>
          <p className={styles.priceUpdated}>Prices updated 2h ago</p>
          <button
            className={styles.showMap}
            onClick={() => setSelectedView("map")}
          >
            See all on the map
            <img
              style={{ width: "18px", height: "18px" }}
              src="/icons/chevron.png"
              alt="locate me icon"
            />
          </button>
        </section>
      )}
    </main>
  );
}
