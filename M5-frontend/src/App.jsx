import { useState } from "react";
import { Outlet } from "react-router";
import { DEFAULT_CENTER } from "./utils/constants";
import "./App.css";

function App() {
  const [searchCenter, setSearchCenter] = useState(DEFAULT_CENTER);
  const [userLocation, setUserLocation] = useState(null);
  return (
    <>
      <Outlet
        context={{
          searchCenter,
          setSearchCenter,
          userLocation,
          setUserLocation,
        }}
      />
    </>
  );
}

export default App;
