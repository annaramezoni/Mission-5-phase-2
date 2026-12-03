// OWNER: Shubhada – Screen 04 Station details

const Station = require("../models/Station");

const getStationById = async (req, res) => {
  try {
    const station = await Station.findById(req.params.id);

    if (!station) {
      return res.status(404).json({
        message: "Station not found",
      });
    }

    res.json({
      id: station._id,
      name: station.name,
      address: station.address,
      city: station.city,
      hours: station.hours,
      prices: station.prices,
      pricesUpdatedAt: station.pricesUpdatedAt,
      services: station.services,
      location: station.location,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getStationById,
};
