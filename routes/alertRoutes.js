const express = require("express");
const router = express.Router();

const {
  getAllAlerts,
  getAlerts,
} = require("../controllers/alertController");

router.get("/", getAllAlerts);

router.get("/:id", getAlerts);

module.exports = router;