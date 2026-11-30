import { Link } from "react-router";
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
          <img src="/Z-mark.png" alt="Z station logo" />
        </div>
        <div className={styles.searchAndMenu}>
          <button>
            <img src="/icons/search.png" alt="search"></img>
          </button>
          <button onClick={handleMenu}>
            <img src="/icons/menu.png" alt="menu"></img>
          </button>
        </div>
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
                <h2>Find a Z station</h2>
                <p>Map and list of stations</p>
              </div>
              <Link
                to="/journey-hub/stations"
                aria-label="Find a Z station"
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
          <h3>MORE FROM Z</h3>
          <ul className={styles.moreFromZList}>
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
                <h2>Z App</h2>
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
                <h2>About Z</h2>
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
