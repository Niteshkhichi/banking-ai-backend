const pool = require("../db/database");

exports.getTransactions = async (req,res) => {

 const { id } = req.params;

 const result = await pool.query(
   "SELECT * FROM transactions WHERE customer_id=$1",
   [id]
 );

 res.json(result.rows);
};
