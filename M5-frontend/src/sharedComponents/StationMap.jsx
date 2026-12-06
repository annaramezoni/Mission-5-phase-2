import { useEffect } from "react";
import { useNavigate } from "react-router";
import Buttons from "./Buttons";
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

import { DEFAULT_CENTER } from "../utils/constants";
import styles from "./StationMap.module.css";

// Leaflet expects coordinates in [latitude, longitude] order.
const defaultCenter = [DEFAULT_CENTER.latitude, DEFAULT_CENTER.longitude];

// Defines the zoom level based on the selected search radius.
// A smaller search radius zooms in closer, while a larger radius zooms out.
const ZOOM_BY_DISTANCE = { 5: 13, 10: 12, 25: 11, 50: 10 };

function createPriceIcon({ price, cheapest, showCheapestBadge = true }) {
  const markerContent = `
  <div class="${styles.pricePill} ${
    cheapest && showCheapestBadge ? styles.cheapest : ""
  }">
      <img src="/icons/fuel-orange.png" alt="" />
      <span>$${price.toFixed(2)}</span>
      ${cheapest && showCheapestBadge ? "<small>Cheapest</small>" : ""}
    </div>
  `;
  // The cheapest marker needs extra width to fit its additional label.
  const width = cheapest && showCheapestBadge ? 148 : 88;

  return L.divIcon({
    className: styles.priceMarker,
    html: markerContent,
    iconSize: [width, 36],
    // Positions the marker so its bottom centre aligns with the station coordinates.
    iconAnchor: [width / 2, 18],
  });
}

// A helper component that updates the map whenever the search centre or zoom changes.
// useMap() gives access to the Leaflet map instance created by MapContainer.
function RecenterMap({ center, zoom }) {
  const map = useMap();
  const [latitude, longitude] = center;

  useEffect(() => {
    // Moves the map to the new search location with an animation.
    // This is needed because MapContainer's initial center prop
    // does not automatically update when the center changes.
    map.setView([latitude, longitude], zoom, { animate: true });
  }, [latitude, longitude, zoom, map]);

  // This component only controls the map and does not render visible content.
  return null;
}

export default function StationMap({
  stations = [],
  userLocation,
  searchCenter,
  onLocate,
  distance,
  showSummary = true,
  showCheapestBadge = true,
  mapHeight = "240px",
  allowMarkerNavigation = true,
}) {
  const navigate = useNavigate();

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
  // Find the lowest fuel price among the stations that passed the filter.
  // Math.min() is only called when there is at least one station.
  const cheapestPrice = priced.length
    ? Math.min(...priced.map((s) => s.price))
    : null;

  // Transform the station data into the format needed by the map markers.
  const markers = priced.map((station) => ({
    id: station._id,
    distanceKm: station.distanceKm,
    price: station.price,
    cheapest: station.price === cheapestPrice,

    // GeoJSON stores coordinates as [longitude, latitude],
    // but Leaflet expects [latitude, longitude].
    position: [
      station.location.coordinates[1],
      station.location.coordinates[0],
    ],
  }));

  return (
    <section className={styles.mapSection}>
      <div
        className={styles.mapFrame}
        style={{
          "--map-height": mapHeight,
        }}
      >
        <MapContainer
          center={center}
          zoom={zoom}
          className={styles.map}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <RecenterMap center={center} zoom={zoom} />
          {markers.map((marker) => (
            <Marker
              key={marker.id}
              position={marker.position}
              icon={createPriceIcon({
                ...marker,
                showCheapestBadge,
              })}
              title={`$${marker.price.toFixed(2)}${marker.cheapest ? ", cheapest" : ""}`}
              eventHandlers={
                allowMarkerNavigation
                  ? {
                      click: () =>
                        navigate(`/journey-hub/station-details/${marker.id}`, {
                          state: {
                            distanceKm: marker.distanceKm,
                          },
                        }),
                    }
                  : undefined
              }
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
              }}
            >
              <Tooltip
                permanent
                direction="bottom"
                offset={[0, 10]}
                className={styles.locationTooltip}
              >
                You are here
              </Tooltip>
            </CircleMarker>
          )}
        </MapContainer>
        <button
          className={styles.locateButton}
          aria-label="Show my location"
          onClick={onLocate}
        >
          <img src="/icons/locate-me.png" alt="" />
        </button>
        <Buttons variant="directions" className={styles.directionsButton}>
          <img src="/icons/directions.png" alt="directions" />
          Directions
        </Buttons>
      </div>
      {/* Only show the station count when a search centre has been provided. */}

      {showSummary && searchCenter && (
        <p className={styles.mapSummary}>
          {markers.length} stations within {distance} km
        </p>
      )}
    </section>
  );
}
