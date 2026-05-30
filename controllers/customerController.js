const pool = require("../db/database");

exports.getCustomers = async (req, res) => {
  try {
    console.log("Fetching all customers...");

    const result = await pool.query(
      "SELECT * FROM customers"
    );

    console.log(
      "Customers fetched:",
      result.rows.length
    );

    res.json(result.rows);

  } catch (error) {

    console.error(
      "CUSTOMER API ERROR:"
    );

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
      error: error.toString(),
    });
  }
};

exports.getCustomer = async (req, res) => {
  try {

    const { id } = req.params;

    console.log(
      "Fetching customer ID:",
      id
    );

    const result = await pool.query(
      "SELECT * FROM customers WHERE customer_id = $1",
      [id]
    );

    res.json(result.rows);

  } catch (error) {

    console.error(
      "CUSTOMER BY ID ERROR:"
    );

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
      error: error.toString(),
    });
  }
};