// OWNER: Anna – Screen 03 Station results
// Mounted at /api/results in server.js
const router = require("express").Router();
const { getLocation } = require("../controllers/resultsController");

router.get("/", getLocation);

module.exports = router;
