const express = require("express");
const router = express.Router();

let cart = [];

// Get cart items
router.get("/", (req, res) => res.json(cart));

// Add item
router.post("/", (req, res) => {
  const { id, name, price } = req.body;
  cart.push({ id, name, price });
  res.json({ message: "Item added to cart", cart });
});

// Clear cart
router.delete("/", (req, res) => {
  cart = [];
  res.json({ message: "Cart cleared" });
});

module.exports = router;
