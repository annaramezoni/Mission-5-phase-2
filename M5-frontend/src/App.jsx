import { useState } from "react";
import { Outlet } from "react-router";
import "./App.css";

function App() {
  const [searchCenter, setSearchCenter] = useState(null);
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
