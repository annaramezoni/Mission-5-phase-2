import { useState } from "react";
import { Outlet } from "react-router";
import { DEFAULT_CENTER } from "./utils/constants";
import "./App.css";

function App() {
  const [searchCenter, setSearchCenter] = useState(DEFAULT_CENTER);
  const [userLocation, setUserLocation] = useState(null);

  // Shared search filters
  const [selectedDistance, setSelectedDistance] = useState("10");
  const [selectedStationDistance, setSelectedStationDistance] = useState(null);
  const [selectedFuel, setSelectedFuel] = useState("a91");
  const [placeName, setPlaceName] = useState("");
  return (
    <>
      <Outlet
        context={{
          searchCenter,
          setSearchCenter,
          userLocation,
          setUserLocation,
          selectedDistance,
          setSelectedDistance,
          selectedStationDistance,
          setSelectedStationDistance,
          selectedFuel,
          setSelectedFuel,
          placeName,
          setPlaceName,
        }}
      />
    </>
  );
}

export default App;
