const express = require("express");
const router = express.Router();

const {
  getCustomers,
  getCustomer,
} = require("../controllers/customerController");

router.get("/", getCustomers);

router.get("/:id", getCustomer);

module.exports = router;