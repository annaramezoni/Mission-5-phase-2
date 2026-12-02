import NavbarBottom from "../../sharedComponents/NavbarBottom";
import { Link, Outlet } from "react-router";
import NavbarTop from "../../sharedComponents/NavbarTop";

export default function JourneyHub() {
  return (
    <div>
      <NavbarTop />
      <h1>Journey Hub</h1>

      <nav>
        <Link to="/journey-hub/compare">Compare Prices</Link>

        <Link to="/journey-hub/station-details">Station Details</Link>

        <Link to="/journey-hub/stations">Station Results</Link>
      </nav>
      <Outlet />
      <NavbarBottom />
    </div>
  );
} //
