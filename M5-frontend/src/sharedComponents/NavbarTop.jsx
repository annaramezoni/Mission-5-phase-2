import { Link, NavLink } from "react-router";
import styles from "./NavbarTop.module.css";
import { useState } from "react";

export default function NavbarTop() {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleMenu() {
    setMenuOpen(!menuOpen);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <div className={styles.navbar}>
        <div className={styles.header}>
          <img className={styles.logo} src="/A-mark.png" alt="A station logo" />
        </div>
        {/* mobile screen */}
        <div className={styles.searchAndMenu}>
          <button>
            <img src="/icons/search.png" alt="search"></img>
          </button>
          <button onClick={handleMenu}>
            <img src="/icons/menu.png" alt="menu"></img>
          </button>
        </div>
        {/* desktop screen */}
        <nav className={styles.desktopNavbar}>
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
                    isActive
                      ? "/icons/nav-map-blue.png"
                      : "/icons/nav-map-grey.png"
                  }
                />
                Map
              </>
            )}
          </NavLink>
          <NavLink
            className={({ isActive }) => (isActive ? styles.active : "")}
            to="/journey-hub/station-details">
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
      </div>
      {menuOpen && (
        <div className={styles.openMenu}>
          <h3>JOURNEY HUB</h3>
          <ul className={styles.journeyHubList}>
            <li>
              <div>
                <h2>Journey Hub</h2>
                <p>Stations, prices and trips</p>
              </div>
              <Link
                to="/journey-hub"
                aria-label="Journey Hub"
                onClick={closeMenu}>
                <img src="/icons/chevron.png" alt="arrow shaped icon" />
              </Link>
            </li>
            <li>
              <div>
                <h2>Find a A station</h2>
                <p>Map and list of stations</p>
              </div>
              <Link
                to="/journey-hub/stations"
                aria-label="Find a A station"
                onClick={closeMenu}>
                <img src="/icons/chevron.png" alt="arrow shaped icon" />
              </Link>
            </li>
            <li>
              <div>
                <h2>Journey Hub</h2>
                <p>Cheapest fuel near you</p>
              </div>
              <Link
                to="/journey-hub/compare"
                aria-label="Cheapest fuel near you"
                onClick={closeMenu}>
                <img src="/icons/chevron.png" alt="arrow shaped icon" />
              </Link>
            </li>
          </ul>
          <h3>MORE FROM A</h3>
          <ul className={styles.moreFromAList}>
            <li>
              <div>
                <h2>At the station</h2>
              </div>
              <div>
                <img src="/icons/chevron-grey.png"></img>
              </div>
            </li>
            <li>
              <div>
                <h2>Rewards and promotions</h2>
              </div>
              <div>
                <img src="/icons/chevron-grey.png"></img>
              </div>
            </li>
            <li>
              <div>
                <h2>A App</h2>
              </div>
              <div>
                <img src="/icons/chevron-grey.png"></img>
              </div>
            </li>
            <li>
              <div>
                <h2>For business</h2>
              </div>
              <div>
                <img src="/icons/chevron-grey.png"></img>
              </div>
            </li>
            <li>
              <div>
                <h2>About A</h2>
              </div>
              <div>
                <img src="/icons/chevron-grey.png"></img>
              </div>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
