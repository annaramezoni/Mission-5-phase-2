import styles from "./StationDetails.module.css";
import Buttons from "../../sharedComponents/Buttons";
import compareIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/compare-add.svg";
import directionsIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/ui/directions.svg";
import carWashIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/car-wash.svg";
import coffeeIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/coffee.svg";
import evChargingIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/ev-charging.svg";
import lpgSwapIcon from "../../../../design-assets/CTRL-Z-dev-assets/icons/services/lpg-swap.svg";
import NavbarTop from "../../sharedComponents/NavbarTop";
import NavbarBottom from "../../sharedComponents/NavbarBottom";
import Footer from "../../sharedComponents/Footer";

import { useNavigate } from "react-router";

const fuelPrices = [
  {
    fuel: "Z91",
    price: "$2.79",
  },
  {
    fuel: "ZX Premium",
    price: "$2.99",
  },
  {
    fuel: "Diesel",
    price: "$2.09",
  },
];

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

export default function StationDetails() {
  const navigate = useNavigate();

  return (
    <>
      <NavbarTop />

      <div className={styles.container}>
        {/* =========================
          Breadcrumb
      ========================= */}

        <div className={styles.breadcrumb}>
          <span className={styles.breadcrumbParent}>Journey Hub</span>

          <span className={styles.breadcrumbDivider}>/</span>

          <span className={styles.breadcrumbCurrent}>Z Station 1</span>
        </div>

        {/* =========================
          Station Header
      ========================= */}

        <div className={styles.stationHeader}>
          {/* Back To Results */}

          <div className={styles.backToResults}>
            <span className={styles.backArrow}>‹</span>

            <span className={styles.backText}>Back to results</span>
          </div>

          {/* Station Name */}

          <h1 className={styles.stationTitle}>Z Station 1</h1>

          {/* Meta */}

          <div className={styles.stationMeta}>
            <span>Open 24/7</span>

            <span className={styles.metaDot}>•</span>

            <span>1.2 km away</span>

            <span className={styles.metaDot}>•</span>

            <span>12 Main Road</span>
          </div>

          {/* Actions */}

          <div className={styles.actions}>
            <Buttons variant="secondary" className={styles.actionButton}>
              <span className={styles.buttonContent}>
                <img
                  src={compareIcon}
                  alt="Compare"
                  className={styles.buttonIcon}
                />
                Compare
              </span>
            </Buttons>

            <Buttons variant="primary" className={styles.actionButton}>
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
            <span className={styles.updatedText}>Updated 2h ago •</span>

            <button className={styles.reportButton}>Report wrong price</button>
          </div>

          {/* =========================
    Services Here
========================= */}

          <div className={styles.servicesSection}>
            <h2 className={styles.servicesTitle}>Services here</h2>

            <div className={styles.servicesGrid}>
              <div className={styles.serviceRow}>
                {services.slice(0, 2).map((service) => (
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

              <div className={styles.serviceRow}>
                {services.slice(2, 4).map((service) => (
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
          </div>
        </div>
      </div>

      <Footer />

      <NavbarBottom />
    </>
  );
}
