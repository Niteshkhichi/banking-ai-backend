const express = require("express");
const router = express.Router();

const {
 getAlerts
} = require("../controllers/alertController");

router.get("/:id", getAlerts);

module.exports = router;
