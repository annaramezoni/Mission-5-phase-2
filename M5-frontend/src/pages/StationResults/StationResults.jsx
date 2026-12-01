import Buttons from "../../sharedComponents/Buttons";
import styles from "./StationResults.module.css";
import { useState } from "react";
import { useOutletContext } from "react-router";
import StationMap from "./StationMap";

const sampleStations = [
  { name: "Z Station 5", distance: "8.7 km", hours: "Until 11pm", price: 2.77 },
  { name: "Z Station 1", distance: "1.2 km", hours: "Open 24/7", price: 2.79 },
  { name: "Z Station 2", distance: "2.8 km", hours: "Until 10pm", price: 2.81 },
];

export default function StationResults() {
  const { userLocation, setUserLocation } = useOutletContext();
  const [selectedFuel, setSelectedFuel] = useState("");
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedDistance, setSelectedDistance] = useState("");
  const [selectedView, setSelectedView] = useState("map");

  function toggleFilter(filter) {
    setActiveFilters((prev) => {
      return prev.includes(filter)
        ? prev.filter((item) => item !== filter)
        : [...prev, filter];
    });
  }

  return (
    <main className={styles.main}>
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
      {/*
Available Variants

primary             -> Search 25 km Button
secondary           -> Clear Filters Button
outline             -> Use My Location Instead Button
directions          -> Directions Button
location            -> Use My Location Button
arrow               -> Find Your Closest Z Button

fuelChip            -> ZX Premium / Diesel
distanceChip        -> 5km / 10km / 25km / 50km
filterChip          -> Filters (1)
activeFilterChip    -> Car Wash Filter
 */}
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
    </main>
  );
}
