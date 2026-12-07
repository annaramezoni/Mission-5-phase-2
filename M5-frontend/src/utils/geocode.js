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
  const results = await res.json();

  if (!results.length) return null;

  return {
    latitude: Number(results[0].lat),
    longitude: Number(results[0].lon),
  };
}
