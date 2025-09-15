const express = require("express");
const router = express.Router();

const products = [
  { id: 1, name: "T-shirt", price: 500 },
  { id: 2, name: "Jeans", price: 1200 },
  { id: 3, name: "Shoes", price: 2000 }
];

router.get("/", (req, res) => res.json(products));

module.exports = router;
