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
      <NavLink
        className={({ isActive }) => (isActive ? styles.active : "")}
        to={
          stationId
            ? `/journey-hub/station-details/${stationId}`
            : "/journey-hub/stations"
        }>
        {({ isActive }) => (
          <>
            <img
              alt="Four-tile services icon"
              src={
                isActive
                  ? "/icons/nav-services-blue.png"
                  : "/icons/nav-services-grey.png"
              }
            />
            Services
          </>
        )}
      </NavLink>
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
