import NavbarBottom from "../../sharedComponents/NavbarBottom";
import NavbarTop from "../../sharedComponents/NavbarTop"
import Footer from "../../sharedComponents/Footer"

import { useState, useEffect } from "react";
import { Link, useNavigate, useOutletContext } from "react-router";

import styles from "./JourneyHub.module.css"

import heroImage from "../../assets/journeyhubheader.jpg";

// messages to render depending on whether the site can access the user's location.
const locationMessages = {
  loading: "Loading...",
  success: "Location found.",
  denied: "Location access is blocked. Search for a town or postcode above, or allow location in your browser settings.",
  timeout: "Finding your location took too long. Please try again or search instead.",
  unavailable: "We couldn't work out your location. Please try again or search instead.",
  unsupported: "Your browser doesn't support location. Please search by town or postcode.",
};

const errorStatuses = ["denied", "timeout", "unavailable", "unsupported"];

export default function JourneyHub() {
  const navigate = useNavigate();
  const { searchCenter, setSearchCenter, setUserLocation } = useOutletContext();
  const [locationStatus, setLocationStatus] = useState("idle");
  const [nearby, setNearby] = useState({ status: "idle", stations: [] });

  function requestLocation() {
    if (!("geolocation" in navigator)) {
      setLocationStatus("unsupported");
      return;
    }

    setLocationStatus("loading");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ latitude, longitude });
        setSearchCenter({ latitude, longitude });
        navigate("/journey-hub/stations");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) setLocationStatus("denied");
        else if (error.code === error.TIMEOUT) setLocationStatus("timeout");
        else setLocationStatus("unavailable");
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  // Backend integration: when a location is already known, ask the same
  // /api/results endpoint the stations page uses for nearby prices.
  useEffect(() => {
    if (!searchCenter) return;
    const controller = new AbortController();

    async function loadNearby() {
      setNearby({ status: "loading", stations: [] });
      try {
        const params = new URLSearchParams({
          latitude: searchCenter.latitude,
          longitude: searchCenter.longitude,
          distance: "10",
          fuel: "z91",
          sort: "cheapest",
        });
        const res = await fetch(`/api/results?${params}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(res.statusText);
        const data = await res.json();
        setNearby({ status: "loaded", stations: data.stations ?? [] });
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("Failed to load nearby stations:", err);
        setNearby({ status: "error", stations: [] });
      }
    }

    loadNearby();
    return () => controller.abort();
  }, [searchCenter]);

  // One request answers both questions: results come back sorted by cheapest,
  // so the first is the cheapest and the nearest is found by distance.
  const cheapest = nearby.stations[0];
  const nearest = [...nearby.stations].sort(
    (a, b) => a.distanceKm - b.distanceKm
  )[0];

  return (
    <div className={styles.pageWide}>
      <NavbarTop/>
      <section className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeader}>Find your next fuel stop</h1>
          <h6 className={styles.heroSubHeader}>Check fuel prices and find the services you need.</h6>

          <div className={styles.heroActions}>
            {locationStatus !== "denied" && locationStatus !== "unsupported" && (
              <button
                className={styles.locationButton}
                onClick={requestLocation}
                disabled={locationStatus === "loading"}
              >
                {locationStatus === "loading" ? locationMessages.loading : "Use my location"}
              </button>
            )}
            <input
              type="search"
              placeholder="Search town, address or postcode"
              className={styles.locationSearch}
            />
          </div>

          {errorStatuses.includes(locationStatus) && (
            <p role="status" className={styles.locationMessage}>
              {locationMessages[locationStatus]}
            </p>
          )}
        </div>

        <img src={heroImage} alt="" className={styles.heroImage} />
      </section>

      {searchCenter && (
        <section className={styles.nearbySection}>
          <h2 className={styles.nearbyHeader}>Nearby right now</h2>
          {nearby.status === "loading" && <p>Checking nearby stations...</p>}
          {nearby.status === "error" && (
            <p role="alert">Service temporarily unavailable.</p>
          )}
          {nearby.status === "loaded" && !nearby.stations.length && (
            <p>No stations found within 10 km.</p>
          )}
          {nearby.status === "loaded" && cheapest && (
            <>
              <p>
                <strong>Nearest:</strong> {nearest.name} ({nearest.distanceKm} km)
              </p>
              <p>
                <strong>Cheapest Z91:</strong> {cheapest.name}
                {cheapest.price != null && ` at $${cheapest.price.toFixed(2)}`}
              </p>
            </>
          )}
        </section>
      )}

      <section className={styles.actionSection}>
        <h1 className={styles.actionHeader}>What do you need?</h1>
        <div className={styles.actionGrid}>
          <Link
            to="/journey-hub/stations"
            className={`${styles.actionButton} ${styles.findZStation}`}
          >
            <h2>Find a Z station</h2>
            <p>Map and list of stations near you</p>
          </Link>
          <Link
            to="/journey-hub/compare"
            className={`${styles.actionButton} ${styles.comparePrices}`}
          >
            <h2>Compare fuel prices</h2>
            <p>See the cheapest fuel near you</p>
          </Link>
        </div>
      </section>

      <section className={styles.stationServices}>
        <h1 className={styles.servicesHeader}>Station services</h1>
        <p>Tap a service to see stations that have it</p>
        <div className={styles.servicesGrid}>
          <button className={`${styles.servicesButton} ${styles.carWash}`}>
            <h2>Car Wash</h2>
          </button>
          <button className={`${styles.servicesButton} ${styles.evCharging}`}>
            <h2>EV Charging</h2>
          </button>
          <button className={`${styles.servicesButton} ${styles.lpgSwap}`}>
            <h2>LPG Swap</h2>
          </button>
          <button className={`${styles.servicesButton} ${styles.coffee}`}>
            <h2>Coffee</h2>
          </button>
        </div>
      </section>
      <Footer/>
      <NavbarBottom />
    </div>
  );
}
