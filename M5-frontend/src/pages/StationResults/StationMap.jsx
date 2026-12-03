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

const ZOOM_BY_DISTANCE = { 5: 13, 10: 12, 25: 11, 50: 10 };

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

function RecenterMap({ center, zoom }) {
  const map = useMap();
  const [latitude, longitude] = center;

  useEffect(() => {
    map.setView([latitude, longitude], zoom, { animate: true });
  }, [latitude, longitude, zoom, map]);

  return null;
}

export default function StationMap({
  stations = [],
  userLocation,
  searchCenter,
  onLocate,
  distance,
}) {
  const userPosition =
    userLocation &&
    Number.isFinite(userLocation.latitude) &&
    Number.isFinite(userLocation.longitude)
      ? [userLocation.latitude, userLocation.longitude]
      : null;

  const center = searchCenter
    ? [searchCenter.latitude, searchCenter.longitude]
    : defaultCenter;
  const zoom = ZOOM_BY_DISTANCE[distance] ?? 12;

  // Ignore stations with no price for the selected fuel
  const priced = stations.filter(
    (s) => s.price != null && Array.isArray(s.location?.coordinates),
  );
  const cheapestPrice = priced.length
    ? Math.min(...priced.map((s) => s.price))
    : null;

  const markers = priced.map((station) => ({
    id: station._id,
    price: station.price,
    cheapest: station.price === cheapestPrice,
    // GeoJSON is [lng, lat], Leaflet wants [lat, lng]
    position: [
      station.location.coordinates[1],
      station.location.coordinates[0],
    ],
  }));

  return (
    <section className={styles.mapSection}>
      <div className={styles.mapFrame}>
        <MapContainer
          center={center}
          zoom={zoom}
          className={styles.map}
          zoomControl={false}
          scrollWheelZoom={false}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap center={center} zoom={zoom} />
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              icon={createPriceIcon(marker)}
              title={`$${marker.price.toFixed(2)}${marker.cheapest ? ", cheapest" : ""}`}
            />
          ))}
          {userPosition && (
            <CircleMarker
              center={userPosition}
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
          onClick={onLocate}>
          <img src="/icons/locate-me.png" alt="" />
        </button>
      </div>
      {searchCenter && (
        <p className={styles.mapSummary}>
          {markers.length} stations within {distance} km
        </p>
      )}
    </section>
  );
}
