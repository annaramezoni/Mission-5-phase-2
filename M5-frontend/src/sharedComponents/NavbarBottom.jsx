import { NavLink } from "react-router";
import styles from "./NavbarBottom.module.css";
export default function NavbarBottom({ stationId }) {
  return (
    <nav className={styles.navBottom}>
      <NavLink
        className={({ isActive }) => (isActive ? styles.active : "")}
        to="/journey-hub"
        end>
        {({ isActive }) => (
          <>
            <img
              alt="House-shaped home icon"
              src={
                isActive
                  ? "/icons/nav-home-blue.png"
                  : "/icons/nav-home-grey.png"
              }
            />
            Home
          </>
        )}
      </NavLink>
      <NavLink
        className={({ isActive }) => (isActive ? styles.active : "")}
        to="/journey-hub/stations">
        {({ isActive }) => (
          <>
            <img
              alt="Folded map icon"
              src={
                isActive ? "/icons/nav-map-blue.png" : "/icons/nav-map-grey.png"
              }
            />
            Map
          </>
        )}
      </NavLink>
      {/* // To go to station-details the user need to click on a station located on
      the station-results page. It doesn't make sense that a button can directly
      navigate to station-details  */}
      {/* // Disabled for now */}
      <span className={styles.disabled} aria-disabled="true">
        <img alt="Four-tile services icon" src="/icons/nav-services-grey.png" />
        Services
      </span>
      <NavLink
        className={({ isActive }) => (isActive ? styles.active : "")}
        to="/journey-hub/compare">
        {({ isActive }) => (
          <>
            <img
              alt="Dollar coin price icon"
              src={
                isActive
                  ? "/icons/nav-price-blue.png"
                  : "/icons/nav-price-grey.png"
              }
            />
            Compare
          </>
        )}
      </NavLink>
    </nav>
  );
}
