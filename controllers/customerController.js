const pool = require("../db/database");

exports.getCustomer = async (req,res) => {

  const { id } = req.params;

  const result = await pool.query(
    "SELECT * FROM customers WHERE customer_id=$1",
    [id]
  );

  res.json(result.rows);
};
