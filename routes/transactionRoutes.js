const express = require("express");
const router = express.Router();

const {
 getTransactions
} = require("../controllers/transactionController");

router.get("/:id", getTransactions);

module.exports = router;
