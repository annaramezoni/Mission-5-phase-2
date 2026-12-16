//takes a location entered by the user (such as an address, suburb, or city) and converts it into geographical coordinates (latitude and longitude)
export async function geocode(query) {
  const params = new URLSearchParams({
    q: query,
    format: "json",
    limit: "1",
    countrycodes: "nz",
  });
  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?${params}`,
  );
  if (!res.ok) throw new Error(`Geocoding failed: ${res.status}`);
  const results = await res.json();

  if (!results.length) return null;

  return {
    latitude: Number(results[0].lat),
    longitude: Number(results[0].lon),
  };
}

export async function submitLocationSearch(
  event,
  query,
  { setSearchCenter, setSearchMessage, onSearchSuccess },
) {
  event.preventDefault();

  const normalizedQuery = query.trim();
  if (!normalizedQuery) {
    setSearchMessage("Enter a suburb or town to search.");
    return;
  }

  setSearchMessage("");
  try {
    const coordinates = await geocode(normalizedQuery);
    if (!coordinates) {
      setSearchMessage(
        `We couldn't find "${normalizedQuery}". Check the spelling and try again.`,
      );
      return;
    }

    setSearchCenter(coordinates);
    onSearchSuccess?.(normalizedQuery, coordinates);
  } catch (error) {
    console.error("Error searching for location:", error);
    setSearchMessage("Search failed. Please try again.");
  }
}
