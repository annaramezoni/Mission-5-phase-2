import { Link } from "react-router";
import styles from "./Home.module.css";
import Footer from "../../sharedComponents/Footer";

// The four service buttons under "At the station".
// Each one uses an icon from public/icons.
// "text" is the short line under the label. Only the desktop layout shows it.
const services = [
  { label: "Pay at Pump", text: "Fuel and go", icon: "/icons/fuel.png" },
  { label: "Car wash", text: "Find a car wash", icon: "/icons/carwash.png" },
  { label: "EV charging", text: "Charge your EV", icon: "/icons/ev.png" },
  { label: "LPG swap", text: "Swap your bottle", icon: "/icons/lpg.png" },
];

// Links in the desktop header. "hasMenu" adds a small down arrow.
// "to" is the page the link opens. Only Locations has a page so far.
const headerLinks = [
  { label: "At the station", hasMenu: true },
  { label: "Rewards and promotions", hasMenu: true },
  { label: "A App", hasMenu: true },
  { label: "Locations", hasMenu: false, to: "/journey-hub/stations" },
];

function MobileHome1() {
  return (
    <div className={styles.page}>
      {/* 1. Top bar: logo on the left, search and menu on the right.
             On desktop the header links show in the middle and the menu button hides. */}
      <header className={styles.topBar}>
        <img src="/images/a-logo.svg" alt="A Energy" className={styles.logo} />

        <nav className={styles.headerLinks} aria-label="Main">
          {headerLinks.map((link) =>
            // A link with a page uses <Link>, the others stay as buttons for now
            link.to ? (
              <Link key={link.label} to={link.to} className={styles.headerLink}>
                {link.label}
              </Link>
            ) : (
              <button
                type="button"
                key={link.label}
                className={styles.headerLink}>
                {link.label}
                {link.hasMenu && (
                  <img
                    src="/icons/chevron.png"
                    alt=""
                    className={styles.headerChevron}
                  />
                )}
              </button>
            ),
          )}
        </nav>

        <div className={styles.topBarIcons}>
          <button
            type="button"
            className={styles.iconButton}
            aria-label="Search">
            <img src="/icons/search.png" alt="" />
          </button>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.menuButton}`}
            aria-label="Open menu">
            <img src="/icons/menu.png" alt="" />
          </button>
        </div>
      </header>

      {/* 2. Hero. Mobile: photo behind an orange text box.
             Desktop: orange band, text on the left, rounded photo on the right. */}
      <section className={styles.hero}>
        <div className={styles.heroBox}>
          <h1 className={styles.heroTitle}>A is for New Zealand</h1>
          <p className={styles.heroText}>
            Powering better journeys, today and tomorrow
          </p>
          <button
            type="button"
            className={styles.scrollButton}
            aria-label="Scroll down">
            ↓
          </button>
        </div>

        <img
          src="/images/A-fuel-station.jpg"
          alt="A fuel station lit up at dusk"
          className={styles.heroImage}
        />
      </section>

      {/* 3. Orange card with the main call to action */}
      <section className={styles.findCard}>
        <h2 className={styles.findTitle}>There when you need us</h2>

        <Link to="/journey-hub" className={styles.findButton}>
          Find a A Station
          <span className={styles.findArrow} aria-hidden="true">
            →
          </span>
        </Link>

        <p className={styles.findText}>
          Use our Journey Hub to find your closest A, compare prices and plan
          your trip.
        </p>
      </section>

      {/* 4. "At the station" service buttons. Two per row on mobile, four on desktop. */}
      <section className={styles.services}>
        <h2 className={styles.sectionTitle}>At the station</h2>

        <div className={styles.chipGrid}>
          {services.map((service) => (
            <button type="button" key={service.label} className={styles.chip}>
              <img src={service.icon} alt="" className={styles.chipIcon} />
              <span className={styles.chipWords}>
                {service.label}
                <span className={styles.chipText}>{service.text}</span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* The footer sets its own width (see Footer.module.css) */}
      <Footer />
    </div>
  );
}

export default MobileHome1;
