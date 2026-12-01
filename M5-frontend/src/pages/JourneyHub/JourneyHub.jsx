import NavbarBottom from "../../sharedComponents/NavbarBottom";
import { Link, Outlet } from "react-router";

import styles from "./JourneyHub.module.css"
import searchIcon from "../../../public/icons/search.png"

export default function JourneyHub() {
  return (
    <div>
        <div className={styles.heroBanner}>
          <h1 className={styles.heroHeader}>Find your next fuel stop</h1>
          <h6 className={styles.heroSubHeader}>Check fuel prices and find the services you need.</h6>
          <button className={styles.locationButton}>Use my location</button>
          <input type="search" placeholder="Search town, address or postcode" className={styles.locationSearch}/>
        </div>
        
      
    <nav>
	      <Link to="/journey-hub/compare">Compare Prices</Link>

        <Link to="/journey-hub/station-details">Station Details</Link>

        <Link to="/journey-hub/stations">Station Results</Link>
    </nav>
      {/* <Outlet context={{ userLocation }}/> */}
      <NavbarBottom />
    </div>
  );
}