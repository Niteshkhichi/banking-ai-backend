const { Pool } = require("pg");
require("dotenv").config();

console.log(
  "DATABASE_URL exists:",
  !!process.env.DATABASE_URL
);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

pool
  .query("SELECT NOW()")
  .then(() => {
    console.log(
      "PostgreSQL Connected Successfully"
    );
  })
  .catch((err) => {
    console.error(
      "DATABASE CONNECTION ERROR:"
    );
    console.error(err);
  });

module.exports = pool;