const express = require("express");
const router = express.Router();

const {
  getAllTransactions,
  getTransactions,
} = require("../controllers/transactionController");

router.get("/", getAllTransactions);

router.get("/:id", getTransactions);

module.exports = router;