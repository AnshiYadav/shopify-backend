const express = require("express");
const router = express.Router();

let orders = [];

// Get all orders
router.get("/", (req, res) => res.json(orders));

// Place an order
router.post("/", (req, res) => {
  const { items, total } = req.body;
  const newOrder = { id: orders.length + 1, items, total };
  orders.push(newOrder);
  res.json({ message: "Order placed", order: newOrder });
});

module.exports = router;
