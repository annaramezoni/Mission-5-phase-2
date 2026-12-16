import styles from "./StationDetails.module.css";
import Buttons from "../../sharedComponents/Buttons";
import compareIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/compare-add.svg";
import directionsIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/directions.svg";
import clockIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/clock-open-hours.svg";
import reportFlagIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/flag-report-price.svg";
import carWashIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/car-wash.svg";
import coffeeIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/coffee.svg";
import evChargingIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/ev-charging.svg";
import lpgSwapIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/lpg-swap.svg";
import NavbarTop from "../../sharedComponents/NavbarTop";
import NavbarBottom from "../../sharedComponents/NavbarBottom";
import Footer from "../../sharedComponents/Footer";
import StationMap from "../../sharedComponents/StationMap";
import { API_URL } from "../../utils/api";

import { useNavigate, useParams, useLocation } from "react-router";
import { useEffect, useState } from "react";


const services = [
  {
    label: "Car wash",
    icon: carWashIcon,
  },
  {
    label: "EV charging",
    icon: evChargingIcon,
  },
  {
    label: "LPG swap",
    icon: lpgSwapIcon,
  },
  {
    label: "Coffee",
    icon: coffeeIcon,
  },
];

const getTimeAgo = (dateString) => {
  const updated = new Date(dateString);
  const now = new Date();

  const diffHours = Math.floor((now - updated) / (1000 * 60 * 60));

  if (diffHours < 1) {
    return "less than 1h ago";
  }

  return `${diffHours}h ago`;
};

export default function StationDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const location = useLocation();
  const distanceKm = location.state?.distanceKm;

  const [station, setStation] = useState(null);
  const [stationError, setStationError] = useState("");

  const fuelPrices = station
    ? [
        {
          fuel: "A91",
          price:
            station.prices?.a91 != null
              ? `$${station.prices.a91.toFixed(2)}`
              : "Not available",
        },
        {
          fuel: "AX Premium",
          price:
            station.prices?.axPremium != null
              ? `$${station.prices.axPremium.toFixed(2)}`
              : "Not available",
        },
        {
          fuel: "Diesel",
          price:
            station.prices?.diesel != null
              ? `$${station.prices.diesel.toFixed(2)}`
              : "Not available",
        },
      ]
    : [];

  const serviceConfig = {
    carwash: {
      label: "Car wash",
      icon: carWashIcon,
    },
    ev: {
      label: "EV charging",
      icon: evChargingIcon,
    },
    lpg: {
      label: "LPG swap",
      icon: lpgSwapIcon,
    },
    coffee: {
      label: "Coffee",
      icon: coffeeIcon,
    },
  };

  const services = station
    ? station.services.map((service) => serviceConfig[service]).filter(Boolean)
    : [];

  useEffect(() => {
    const controller = new AbortController();
    setStationError("");
    setStation(null);

    if (!id) {
      setStationError("Station ID is missing.");
      return;
    }

    fetch(`${API_URL}/api/stations/${id}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Station request failed: ${response.status}`);
        }

        return response.json();
      })
      .then((data) => {
        setStation(data);
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        console.error(error);
        setStationError("We couldn't load this station. Please try again.");
      });

    return () => controller.abort();
  }, [id]);

  if (stationError) {
    return <div>{stationError}</div>;
  }

  if (!station) {
    return <div>Loading...</div>;
  }

  const openingHours = station.hours?.open24_7
    ? "Open 24/7"
    : `Until ${station.hours?.closesAt}`;

  return (
    <>
      <NavbarTop />
      <div className={styles.container}>
        {/* =========================
          Breadcrumb
      ========================= */}

        <div className={styles.breadcrumb}>
          <button
            type="button"
            className={styles.breadcrumbLink}
            onClick={() => navigate("/journey-hub/stations")}
          >
            Journey Hub
          </button>

          <span className={styles.breadcrumbDivider}>/</span>

          <span
            className={styles.breadcrumbCurrent}
            onClick={() => navigate("/journey-hub/stations")}
          >
            {station.name}
          </span>
        </div>

        {/* =========================
          Station Header
      ========================= */}

        <div className={styles.stationHeader}>
          {/* Back To Results */}
          <button
            type="button"
            className={styles.backToResults}
            onClick={() => navigate("/journey-hub/stations")}
          >
            <span className={styles.backArrow}>‹</span>

            <span className={styles.backText}>Back to results</span>
          </button>
          {/* Station Name */}

          <h1 className={styles.stationTitle}>{station.name}</h1>

          {/* Meta */}

          <div className={styles.stationMeta}>
            <img src={clockIcon} alt="Open" className={styles.metaIcon} />

            <span>{openingHours}</span>

            {distanceKm != null && (
              <>
                <span className={styles.metaDot}>•</span>
                <span>{distanceKm} km away</span>
              </>
            )}

            <span className={styles.metaDot}>•</span>

            <span>{station.address}</span>
          </div>

          {/* Actions */}

          <div className={styles.actions}>
            <Buttons
              variant="secondary"
              className={styles.actionButton}
              onClick={() => navigate("/journey-hub/compare")}
            >
              <span className={styles.buttonContent}>
                <img
                  src={compareIcon}
                  alt="Compare"
                  className={styles.buttonIcon}
                />
                Compare
              </span>
            </Buttons>

            <Buttons
              variant="primary"
              className={styles.actionButton}
              onClick={() =>
                window.open(
                  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    station.address,
                  )}`,
                  "_blank",
                )
              }
            >
              <span className={styles.buttonContent}>
                <img
                  src={directionsIcon}
                  alt="Directions"
                  className={styles.buttonIcon}
                />
                Directions
              </span>
            </Buttons>
          </div>
        </div>

        {/* =========================
          Fuel Prices
      ========================= */}

        <div className={styles.fuelPricesSection}>
          <h2 className={styles.fuelPricesTitle}>Fuel prices</h2>

          <div className={styles.priceCard}>
            {fuelPrices.map((fuel) => (
              <div key={fuel.fuel} className={styles.priceRow}>
                <span className={styles.fuelType}>{fuel.fuel}</span>

                <span className={styles.fuelPrice}>{fuel.price}</span>
              </div>
            ))}
          </div>

          <div className={styles.priceFooter}>
            <span className={styles.updatedText}>
              Updated {getTimeAgo(station.pricesUpdatedAt)}
            </span>

            <button className={styles.reportButton}>
              <img
                src={reportFlagIcon}
                alt="Report"
                className={styles.reportIcon}
              />
              Report wrong price
            </button>
          </div>
        </div>

        {/* =========================
    Services Here */}
        <div className={styles.servicesSection}>
          <h2 className={styles.servicesTitle}>Services here</h2>

          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <button
                key={service.label}
                type="button"
                className={styles.serviceChip}
                onClick={() => navigate("/journey-hub/stations")}
              >
                <div className={styles.serviceIconWrapper}>
                  <img
                    src={service.icon}
                    alt={service.label}
                    className={styles.serviceIcon}
                  />
                </div>

                <span className={styles.serviceText}>{service.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>{" "}
      {/*  Location container */}
      <div className={styles.locationSection}>
        <h2 className={styles.locationTitle}>Location</h2>

        <div className={styles.locationContent}>
          <StationMap
            stations={[
              {
                ...station,
                _id: station._id || station.id,
                price: station.prices.a91,
              },
            ]}
            searchCenter={{
              latitude: station.location.coordinates[1],
              longitude: station.location.coordinates[0],
            }}
            showDirections
            userLocation={null}
            distance={5}
            showSummary={false}
            showCheapestBadge={false}
            mapHeight="140px"
            allowMarkerNavigation={false}
          />
        </div>
      </div>
      <Footer />
      <NavbarBottom stationId={id} />
    </>
  );
}
