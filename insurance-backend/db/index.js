const { Pool } = require("pg");

const pool = new Pool({
  user: "vaibhavraj",
  host: "localhost",
  database: "insurance_funnel",
  port: 5432,
});

module.exports = pool;