import styles from "./StationDetails.module.css";
import Buttons from "../../sharedComponents/Buttons";

export default function StationDetails() {
  return (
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
            Compare
          </Buttons>

          <Buttons variant="primary" className={styles.actionButton}>
            Directions
          </Buttons>
        </div>
      </div>
    </div>
  );
}
