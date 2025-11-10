const express = require("express");
const router = express.Router();
const products = require("../models/Product");

// GET all products
router.get("/products", (req, res) => {
  res.json(products);
});

module.exports = router;
