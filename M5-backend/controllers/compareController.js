// OWNER: Sarita – Screen 05 Compare prices

const mongoose = require("mongoose");
const Station = require("../models/Station");

const FUELS = ["z91", "zxPremium", "diesel"];
const CHCH_CENTER = [172.6362, -43.5321]; // [longitude, latitude]
const RADII_KM = [5, 10, 25, 50]; // the distance chips in Figma
const DEFAULT_RADIUS_KM = 10; // the chip selected on the Journey Hub design

// Work out where the user is.
// Gives back [lng, lat], or null when the coordinates are not valid.
function getUserLocation(query) {
  // 1. No location sent at all: use Christchurch centre
  if (query.lat === undefined && query.lng === undefined) {
    return CHCH_CENTER;
  }

  // 2. Only one of them sent, or one is empty: not valid
  if (!query.lat || !query.lng) {
    return null;
  }

  // 3. Turn the text into numbers. "abc" becomes NaN.
  const lng = Number(query.lng);
  const lat = Number(query.lat);

  if (Number.isNaN(lng) || Number.isNaN(lat)) {
    return null;
  }

  // 4. Must be a real place on the map
  if (lng < -180 || lng > 180 || lat < -90 || lat > 90) {
    return null;
  }

  return [lng, lat];
}

const LOCATION_ERROR = "lat and lng must be valid coordinates (lat -90 to 90, lng -180 to 180)";

// GET /api/compare/options?fuel=z91&radius=10
// The station cards: name, distance and price, nearest first.
const getCompareOptions = async (req, res) => {
  // 1. Check the fuel
  const fuel = req.query.fuel || "z91";

  if (!FUELS.includes(fuel)) {
    return res.status(400).json({ message: "fuel must be z91, zxPremium or diesel" });
  }

  // 2. Check the distance. Only the four Figma chips are allowed.
  const radius = Number(req.query.radius || DEFAULT_RADIUS_KM);

  if (!RADII_KM.includes(radius)) {
    return res.status(400).json({ message: "radius must be 5, 10, 25 or 50" });
  }

  // 3. Check the location
  const location = getUserLocation(req.query);

  if (location === null) {
    return res.status(400).json({ message: LOCATION_ERROR });
  }

  try {
    // 4. Ask MongoDB for the stations inside the radius, nearest first
    const stations = await Station.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: location },
          distanceField: "distanceM", // distance in metres
          maxDistance: radius * 1000, // km -> metres
        },
      },
      {
        // 5. Only send back what the cards need
        $project: {
          name: 1,
          price: `$prices.${fuel}`,
          distanceKm: { $round: [{ $divide: ["$distanceM", 1000] }, 1] },
        },
      },
    ]);

    // 6. Send them to the page. An empty list means "No stations match".
    return res.status(200).json({ fuel, radius, location, stations });
  } catch (error) {
    return res.status(500).json({ message: "Could not compare fuel prices", error: error.message });
  }
};

// GET /api/compare?ids=a,b&fuel=z91
// The side by side table for the ticked stations.
const compareStations = async (req, res) => {
  // 1. Check the fuel
  const fuel = req.query.fuel || "z91";

  if (!FUELS.includes(fuel)) {
    return res.status(400).json({ message: "fuel must be z91, zxPremium or diesel" });
  }

  // 2. Check the ids: "a,b" becomes ["a", "b"]
  const ids = (req.query.ids || "").split(",").filter((id) => id !== "");

  if (ids.length < 2 || ids.length > 3) {
    return res.status(400).json({ message: "Pick 2 or 3 stations to compare" });
  }

  for (const id of ids) {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: `"${id}" is not a valid station id` });
    }
  }

  // aggregate() does NOT turn text into ObjectIds for us, so we do it here
  const objectIds = ids.map((id) => new mongoose.Types.ObjectId(id));

  // 3. Check the location
  const location = getUserLocation(req.query);

  if (location === null) {
    return res.status(400).json({ message: LOCATION_ERROR });
  }

  try {
    // 4. Find only the ticked stations, with their distance
    const stations = await Station.aggregate([
      {
        $geoNear: {
          near: { type: "Point", coordinates: location },
          distanceField: "distanceM",
          query: { _id: { $in: objectIds } },
        },
      },
      {
        // 5. Only send back what the table needs
        $project: {
          name: 1,
          hours: 1,
          price: `$prices.${fuel}`,
          distanceKm: { $round: [{ $divide: ["$distanceM", 1000] }, 1] },
          carWash: { $in: ["carwash", "$services"] }, // true or false
          evCharging: { $in: ["ev", "$services"] }, // true or false
        },
      },
    ]);

    // 6. One of the ids didn't match a station
    if (stations.length !== ids.length) {
      return res.status(404).json({ message: "One or more stations not found" });
    }

    return res.status(200).json({ fuel, location, stations });
  } catch (error) {
    return res.status(500).json({ message: "Could not compare fuel prices", error: error.message });
  }
};

module.exports = { getCompareOptions, compareStations };
