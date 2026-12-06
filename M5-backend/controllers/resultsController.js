// OWNER: Anna – Screen 03 Station results

const Station = require("../models/Station"); // adjust path to match your project

const FUEL_FIELDS = {
  z91: "prices.z91",
  zxPremium: "prices.zxPremium",
  diesel: "prices.diesel",
};

const fuelField = FUEL_FIELDS[fuel];
if (!fuelField) {
  return res.status(400).json({ error: "Invalid fuel type" });
}

async function getLocation(req, res) {
  try {
    const {
      latitude,
      longitude,
      distance = "10",
      fuel = "z91",
      services = "",
      sort = "cheapest",
    } = req.query;

    if (!latitude || !longitude) {
      return res.status(400).json({ error: "Location is required" });
    }

    const lat = Number(latitude);
    const lng = Number(longitude);
    const km = Number(distance);

    if ([lat, lng, km].some(Number.isNaN)) {
      return res.status(400).json({ error: "invalid number" });
    }

    const fuelField = FUEL_FIELDS[fuel] ?? FUEL_FIELDS.z91;
    const serviceList = services ? services.split(",") : [];

    const stations = await Station.aggregate([
      {
        // Find stations within the requested radius and filter by services.
        // Coordinates must be in [longitude, latitude] order.
        $geoNear: {
          near: { type: "Point", coordinates: [lng, lat] },
          distanceField: "distanceMeters",
          maxDistance: km * 1000,
          spherical: true,
          query: serviceList.length ? { services: { $all: serviceList } } : {},
        },
      },
      {
        // Add the selected fuel price and convert distance from metres to km.
        $addFields: {
          price: `$${fuelField}`,
          distanceKm: { $round: [{ $divide: ["$distanceMeters", 1000] }, 1] },
        },
      },
      // Exclude stations without a price for the selected fuel type.
      { $match: { price: { $ne: null } } },
      {
        // Sort by distance or price, depending on the user's selection.
        $sort:
          sort === "nearest"
            ? { distanceMeters: 1 }
            : { price: 1, distanceMeters: 1 },
      },
      // Limit the response to a maximum of 50 stations.
      { $limit: 50 },
    ]);

    res.status(200).json({ count: stations.length, stations });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch stations" });
  }
}

module.exports = { getLocation };
