const ROUGH_ACCURACY_M = 5000;

function isInNewZealand({ latitude, longitude }) {
  return (
    latitude >= -47.5 &&
    latitude <= -34 &&
    longitude >= 166 &&
    longitude <= 178.6
  );
}

export function requestNzLocation({ onSuccess, onError }) {
  if (!navigator.geolocation) {
    onError("Your browser doesn't support location access.");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      const here = { latitude: coords.latitude, longitude: coords.longitude };

      if (!isInNewZealand(here)) {
        onError(
          "Your location looks like it's outside New Zealand. Search a suburb or town instead.",
        );
        return;
      }

      const warning =
        coords.accuracy > ROUGH_ACCURACY_M
          ? "Your location may not be exact. Search a suburb or town if these stations look wrong."
          : "";
      onSuccess(here, warning);
    },
    () =>
      onError(
        "We couldn't access your location. Search a suburb or town instead.",
      ),
    { timeout: 10000, maximumAge: 0 },
  );
}
