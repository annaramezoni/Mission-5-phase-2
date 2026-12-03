// OWNER: Shubhada - Screen 04 Station details

const express = require("express");

const router = express.Router();

const { getStationById } = require("../controllers/detailsController");

router.get("/:id", getStationById);

module.exports = router;
