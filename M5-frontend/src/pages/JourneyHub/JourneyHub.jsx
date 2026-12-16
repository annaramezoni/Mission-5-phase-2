import NavbarBottom from "../../sharedComponents/NavbarBottom";
import NavbarTop from "../../sharedComponents/NavbarTop";
import Footer from "../../sharedComponents/Footer";
import { Link, useNavigate } from "react-router";

import styles from "./JourneyHub.module.css";

import heroImage from "../../assets/journeyhubheader.jpg";

export default function JourneyHub() {
  const navigate = useNavigate();

  return (
    <div className={styles.pageWide}>
      <NavbarTop />
      <section className={styles.heroBanner}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeader}>Find your next fuel stop</h1>
          <h6 className={styles.heroSubHeader}>
            Check fuel prices and find the services you need.
          </h6>
          <button className={styles.locationButton}>Use my location</button>
          <input
            type="search"
            placeholder="Search town, address or postcode"
            className={styles.locationSearch}
          />
        </div>
        <img src={heroImage} alt="" className={styles.heroImage} />
      </section>

      <section className={styles.actionSection}>
        <h1 className={styles.actionHeader}>What do you need?</h1>
        <div className={styles.actionGrid}>
          <button
            className={`${styles.actionButton} ${styles.findAStation}`}
            onClick={() => navigate("/journey-hub/stations")}>
            <h2>Find a A station</h2>
            <p>Map and list of stations near you</p>
          </button>
          <button
            className={`${styles.actionButton} ${styles.comparePrices}`}
            onClick={() => navigate("/journey-hub/compare")}>
            <h2>Compare fuel prices</h2>
            <p>See the cheapest fuel near you</p>
          </button>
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
      <Footer />

      <nav>
        <Link to="/journey-hub/compare">Compare Prices</Link>

        <Link to="/journey-hub/station-details">Station Details</Link>

        <Link to="/journey-hub/stations">Station Results</Link>
      </nav>
      <NavbarBottom />
    </div>
  );
}
