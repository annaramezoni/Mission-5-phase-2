import { useEffect } from "react";
import L from "leaflet";
import {
  CircleMarker,
  MapContainer,
  Marker,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import styles from "./StationMap.module.css";

const defaultCenter = [-43.5321, 172.6362];

export const demoStations = [
  { id: 1, price: 2.85, offset: [0.0017, -0.0027] },
  { id: 2, price: 2.79, offset: [-0.001, 0.0013], cheapest: true },
  { id: 3, price: 2.81, offset: [-0.002, 0.0026] },
  { id: 4, price: 2.89, offset: [-0.003, -0.003] },
];

function createPriceIcon({ price, cheapest }) {
  const markerContent = `
    <div class="${styles.pricePill} ${cheapest ? styles.cheapest : ""}">
      <img src="/icons/fuel-orange.png" alt="" />
      <span>$${price.toFixed(2)}</span>
      ${cheapest ? "<small>Cheapest</small>" : ""}
    </div>
  `;
  const width = cheapest ? 148 : 88;

  return L.divIcon({
    className: styles.priceMarker,
    html: markerContent,
    iconSize: [width, 36],
    iconAnchor: [width / 2, 18],
  });
}

function RecenterMap({ center }) {
  const map = useMap();
  const [latitude, longitude] = center;

  useEffect(() => {
    map.setView([latitude, longitude], 16, { animate: true });
  }, [latitude, longitude, map]);

  return null;
}

export default function StationMap({
  userLocation,
  onLocationChange,
  distance,
}) {
  const center =
    userLocation &&
    Number.isFinite(userLocation.lat) &&
    Number.isFinite(userLocation.lng)
      ? [userLocation.lat, userLocation.lng]
      : defaultCenter;
  const stations = demoStations.map((station) => ({
    ...station,
    position: [center[0] + station.offset[0], center[1] + station.offset[1]],
  }));

  function locateUser() {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        onLocationChange({
          lat: coords.latitude,
          lng: coords.longitude,
        });
      },
      undefined,
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <section className={styles.mapSection}>
      <div className={styles.mapFrame}>
        <MapContainer
          center={center}
          zoom={16}
          className={styles.map}
          zoomControl={false}
          scrollWheelZoom={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap center={center} />
          {stations.map((station) => (
            <Marker
              key={station.id}
              position={station.position}
              icon={createPriceIcon(station)}
              title={`$${station.price.toFixed(2)}${station.cheapest ? ", cheapest" : ""}`}
            />
          ))}
          {userLocation && (
            <CircleMarker
              center={[userLocation.lat, userLocation.lng]}
              radius={8}
              pathOptions={{
                color: "#fff",
                weight: 3,
                fillColor: "#4285f4",
                fillOpacity: 1,
              }}>
              <Tooltip
                permanent
                direction="bottom"
                offset={[0, 10]}
                className={styles.locationTooltip}>
                You are here
              </Tooltip>
            </CircleMarker>
          )}
        </MapContainer>
        <button
          className={styles.locateButton}
          aria-label="Show my location"
          onClick={locateUser}>
          <img src="/icons/locate-me.png" alt="" />
        </button>
      </div>
      <p className={styles.mapSummary}>
        {demoStations.length} stations with car wash within {distance} km
      </p>
    </section>
  );
}
