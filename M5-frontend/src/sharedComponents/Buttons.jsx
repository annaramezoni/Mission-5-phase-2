import styles from "./Buttons.module.css";

/*
Available Variants

primary             -> Search 25 km Button
secondary           -> Clear Filters Button
outline             -> Use My Location Instead Button
directions          -> Directions Button
location            -> Use My Location Button
arrow               -> Find Your Closest Z Button

fuelChip            -> ZX Premium / Diesel / Z91
distanceChip        -> 5km / 10km / 25km / 50km
filterChip          -> Filters (1)
activeFilterChip    -> Car Wash Filter
*/

function Buttons({
  variant = "primary",
  children,
  active = false,
  onClick,
  type = "button",
  disabled = false,
}) {
  const activeClass = active ? styles[`${variant}Active`] : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${styles.button} ${styles[variant]} ${activeClass}`}
    >
      {children}
    </button>
  );
}

export default Buttons;
