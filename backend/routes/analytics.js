const express = require("express");
const router = express.Router();
const db = require("../models");

// Total revenue in date range
router.get("/revenue", (req, res) => {
  const { startDate, endDate } = req.query;
  if (!startDate || !endDate)
    return res.status(400).json({ error: "Provide startDate & endDate" });

  const query = `
    SELECT SUM(total_revenue) AS totalRevenue
    FROM sales
    WHERE report_date BETWEEN ? AND ?
  `;
  db.get(query, [startDate, endDate], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row);
  });
});

// Top 5 products
router.get("/top-products", (req, res) => {
  const { startDate, endDate } = req.query;
  const query = `
    SELECT p.name, SUM(s.quantity) AS totalSales
    FROM sales s
    JOIN products p ON s.product_id = p.id
    WHERE s.report_date BETWEEN ? AND ?
    GROUP BY p.name
    ORDER BY totalSales DESC
    LIMIT 5
  `;
  db.all(query, [startDate, endDate], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

module.exports = router;
