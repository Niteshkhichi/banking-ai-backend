const pool = require("../db/database");

exports.getAllAlerts = async (req, res) => {
  try {

    const result = await pool.query(
      "SELECT * FROM alerts"
    );

    res.json(result.rows);

  } catch (error) {

    console.error(
      "ALERT ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getAlerts = async (req, res) => {
  try {

    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM alerts WHERE customer_id=$1",
      [id]
    );

    res.json(result.rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};