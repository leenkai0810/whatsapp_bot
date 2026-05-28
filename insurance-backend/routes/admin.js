const express = require("express");

const router = express.Router();

const pool = require("../db");

router.get("/leads", async (req, res) => {

  const result = await pool.query(
    "SELECT * FROM leads ORDER BY id DESC"
  );

  res.render("leads", {
    leads: result.rows,
  });
});

module.exports = router;