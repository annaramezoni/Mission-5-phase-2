// OWNER: Anna – Screen 03 Station results
// Mounted at /api/results in server.js
const router = require("express").Router();
const { getFilteredStations } = require("../controllers/resultsController");

router.get("/", getFilteredStations);

module.exports = router;
