const pool = require("../db/database");

exports.getAlerts = async (req,res) => {

 const { id } = req.params;

 const result = await pool.query(
   "SELECT * FROM alerts WHERE customer_id=$1",
   [id]
 );

 res.json(result.rows);
};
