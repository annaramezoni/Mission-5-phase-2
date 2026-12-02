// OWNER: Anna – Screen 03 Station results

const Station = require("../models/Station"); // adjust path to match your project

const FUEL_FIELDS = {
  z91: "prices.z91",
  premium: "prices.zxPremium",
  diesel: "prices.diesel",
};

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
        // must be the first stage; coordinates are [longitude, latitude]
        $geoNear: {
          near: { type: "Point", coordinates: [lng, lat] },
          distanceField: "distanceMeters",
          maxDistance: km * 1000,
          spherical: true,
          query: serviceList.length ? { services: { $all: serviceList } } : {},
        },
      },
      {
        $addFields: {
          price: `$${fuelField}`,
          distanceKm: { $round: [{ $divide: ["$distanceMeters", 1000] }, 1] },
        },
      },
      { $match: { price: { $ne: null } } },
      {
        $sort:
          sort === "nearest"
            ? { distanceMeters: 1 }
            : { price: 1, distanceMeters: 1 },
      },
      { $limit: 50 },
    ]);

    res.status(200).json({ count: stations.length, stations });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch stations" });
  }
}

module.exports = { getLocation };
