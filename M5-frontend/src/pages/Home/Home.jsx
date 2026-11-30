import { Link } from "react-router";
import styles from "./Home.module.css";
import Footer from "../../sharedComponents/Footer";

// The four service buttons under "At the station".
// Each one uses an icon from public/icons.
const services = [
  { label: "Pay at Pump", icon: "/icons/fuel.png" },
  { label: "Car wash", icon: "/icons/carwash.png" },
  { label: "EV charging", icon: "/icons/ev.png" },
  { label: "LPG swap", icon: "/icons/lpg.png" },
];

function MobileHome1() {
  return (
    <div className={styles.page}>
      {/* 1. Top bar: logo on the left, search and menu on the right */}
      <header className={styles.topBar}>
        {/* TODO: swap this placeholder for the Z logo image when we have it */}
        <span className={styles.logo}>Z</span>

        <div className={styles.topBarIcons}>
          <button type="button" className={styles.iconButton} aria-label="Search">
            <img src="/icons/search.png" alt="" />
          </button>
          <button type="button" className={styles.iconButton} aria-label="Open menu">
            <img src="/icons/menu.png" alt="" />
          </button>
        </div>
      </header>

      {/* 2. Hero: photo with an orange text box on top */}
      {/* TODO: add the station photo as background-image in .hero */}
      <section className={styles.hero}>
        <div className={styles.heroBox}>
          <h1 className={styles.heroTitle}>Z is for New Zealand</h1>
          <p className={styles.heroText}>
            Powering better journeys, today and tomorrow
          </p>
          <button type="button" className={styles.scrollButton} aria-label="Scroll down">
            ↓
          </button>
        </div>
      </section>

      {/* 3. Orange card with the main call to action */}
      <section className={styles.findCard}>
        <h2 className={styles.findTitle}>There when you need us</h2>

        <Link to="/journey-hub" className={styles.findButton}>
          Find a Z Station
          <span className={styles.findArrow} aria-hidden="true">
            →
          </span>
        </Link>

        <p className={styles.findText}>
          Use our Journey Hub to find your closest Z, compare prices and plan
          your trip.
        </p>
      </section>

      {/* 4. "At the station" service buttons, two per row */}
      <section className={styles.services}>
        <h2 className={styles.sectionTitle}>At the station</h2>

        <div className={styles.chipGrid}>
          {services.map((service) => (
            <button type="button" key={service.label} className={styles.chip}>
              <img src={service.icon} alt="" className={styles.chipIcon} />
              {service.label}
            </button>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default MobileHome1;
